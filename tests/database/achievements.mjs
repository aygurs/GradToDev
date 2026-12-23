// Disposable in-memory PostgreSQL regression test. Never targets a live project.
import { URL } from 'node:url';
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { env, stdout } from 'node:process';
const { PGlite } = await import(env.PGLITE_MODULE || '@electric-sql/pglite');
const db = new PGlite();
const run = (sql, params = []) => db.query(sql, params);
const migrations = new URL('../../supabase/migrations/', import.meta.url);
const catalog = JSON.parse(
  readFileSync(new URL('../../src/features/achievements/catalog.json', import.meta.url), 'utf8'),
);
const ownerA = '11111111-1111-4111-8111-111111111111';
const ownerB = '22222222-2222-4222-8222-222222222222';
const ownerC = '33333333-3333-4333-8333-333333333333';
const topic = 'js-core-syntax';
const award = (snapshot, id) => snapshot.badges.find((badge) => badge.id === id);
const earned = (snapshot, id) => Boolean(award(snapshot, id).earnedAt);
const sync = async (owner, events = []) =>
  (
    await run('select public.sync_study_progress($1::jsonb,$2::uuid) as result', [
      JSON.stringify(events),
      owner,
    ])
  ).rows[0].result;
const signIn = async (owner) =>
  db.exec(`reset role; set role authenticated; set request.jwt.claim.sub = '${owner}';`);
const admin = async () => db.exec('reset role;');
const event = (type, fields) => ({ id: randomUUID(), type, ...fields });
const allEarned = (snapshot) => snapshot.badges.filter((x) => x.earnedAt).length;

try {
  await db.exec(`
    create role anon;
    create role authenticated;
    create role supabase_auth_admin;
    create schema auth;
    create table auth.users(id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
    grant usage on schema auth to authenticated, anon, supabase_auth_admin;
    grant usage on schema public to authenticated, anon;
  `);
  const names = readdirSync(migrations).sort();
  for (const name of names.filter((n) => n < '20261222220000_achievements.sql')) {
    await db.exec(readFileSync(new URL(name, migrations), 'utf8'));
  }
  await run('insert into auth.users(id) values($1),($2),($3)', [ownerA, ownerB, ownerC]);
  const cards = (
    await run(
      "select item_id from public.study_items where topic_id=$1 and mode='flashcards' order by item_id",
      [topic],
    )
  ).rows;
  const answers = (
    await run(
      'select item_id,answers from gradtodev_private.answer_keys where topic_id=$1 order by item_id',
      [topic],
    )
  ).rows;
  const imports = (
    await run(
      'select distinct on(topic_id) topic_id as "topicId", mode, item_id as "itemId" from public.study_items order by topic_id, item_id',
    )
  ).rows;
  const allTopics = (await run('select id from public.topics order by id')).rows;
  // Record a real partial review before applying the migration (historical data).
  await signIn(ownerA);
  const firstReview = event('review-card', { topicId: topic, cardId: cards[0].item_id });
  await sync(ownerA, [firstReview]);
  await admin();
  await db.exec(
    readFileSync(
      new URL(
        names.find((name) => name.includes('_achievements.sql')),
        migrations,
      ),
      'utf8',
    ),
  );
  const definitions = (
    await run('select id,name,description from public.badges order by sort_order')
  ).rows;
  assert.deepEqual(definitions, catalog);
  await signIn(ownerA);
  let snapshot = await sync(ownerA);
  assert.equal(snapshot.badges.length, 9);
  assert.equal(allEarned(snapshot), 0);
  assert.equal(award(snapshot, 'curious-mind').current, 1);
  assert.equal(award(snapshot, 'consistency').current, 1);
  snapshot = await sync(ownerA, [event('import-coverage', { items: imports })]);
  assert.equal(award(snapshot, 'curious-mind').current, 1);
  assert.equal(allEarned(snapshot), 0);
  stdout.write('PASS catalog, historical study activity, imported coverage cannot earn awards\n');

  snapshot = await sync(
    ownerA,
    cards.slice(1).map((card) => event('review-card', { topicId: topic, cardId: card.item_id })),
  );
  assert.equal(earned(snapshot, 'bookworm'), true);
  assert.equal(allEarned(snapshot), 1);
  const sessionId = randomUUID();
  const quiz = answers.map((q, index) =>
    event('answer-question', {
      topicId: topic,
      sessionId,
      questionId: q.item_id,
      answer: index === 0 ? 'definitely not the expected answer' : q.answers[0],
    }),
  );
  snapshot = await sync(ownerA, quiz);
  assert.equal(earned(snapshot, 'quiz-champion'), false);
  assert.equal(earned(snapshot, 'perfect-score'), false);
  const finish = event('complete-quiz', { topicId: topic, sessionId, correct: 25, total: 25 });
  snapshot = await sync(ownerA, [finish]);
  assert.equal(earned(snapshot, 'quiz-champion'), true);
  assert.equal(earned(snapshot, 'perfect-score'), false);
  assert.equal(award(snapshot, 'perfect-score').current, 96);
  const secondSessionId = randomUUID();
  const perfectQuiz = answers.map((q) =>
    event('answer-question', {
      topicId: topic,
      sessionId: secondSessionId,
      questionId: q.item_id,
      answer: q.answers[0],
    }),
  );
  const perfectFinish = event('complete-quiz', { topicId: topic, sessionId: secondSessionId });
  snapshot = await sync(ownerA, [...perfectQuiz, perfectFinish]);
  for (const id of ['first-chapter', 'bookworm', 'quiz-champion', 'perfect-score'])
    assert.equal(earned(snapshot, id), true, id);
  assert.equal(award(snapshot, 'dedicated-learner').current, 1);
  const original = snapshot.badges;
  snapshot = await sync(ownerA, [firstReview, ...quiz, finish, ...perfectQuiz, perfectFinish]);
  assert.deepEqual(snapshot.badges, original);
  assert.equal(
    (await run('select count(*)::int as count from public.user_badges')).rows[0].count,
    4,
  );
  await assert.rejects(
    () =>
      run("insert into public.user_badges(user_id,badge_id) values ($1,'gradtodev-scholar')", [
        ownerA,
      ]),
    /permission denied/,
  );
  await assert.rejects(
    () => run('update public.user_badges set awarded_at=now()'),
    /permission denied/,
  );
  await assert.rejects(() => run('delete from public.user_badges'), /permission denied/);
  await assert.rejects(
    () => run("select gradtodev_private.attach_achievements($1,'{}'::jsonb)", [ownerA]),
    /permission denied/,
  );
  await assert.rejects(
    () => run("select gradtodev_private.badge_requirements($1,'{}'::jsonb)", [ownerA]),
    /permission denied/,
  );
  await assert.rejects(
    () => run("select gradtodev_private.sync_study_progress('[]'::jsonb,$1)", [ownerA]),
    /permission denied/,
  );
  stdout.write(
    'PASS real RPC awards, incomplete quizzes, immutable awards and retry idempotency\n',
  );

  await signIn(ownerB);
  assert.equal(
    (await run('select count(*)::int as count from public.user_badges')).rows[0].count,
    0,
  );
  await assert.rejects(() => sync(ownerA), /Authentication required/);
  snapshot = await sync(ownerB);
  assert.equal(allEarned(snapshot), 0);
  await admin();

  // Administrator-created *test fixtures* of completed study sessions. These
  // are not writable by the client; only the real RPC above is client-facing.
  async function completed(owner, topicId, mode, day, minute, correct = true) {
    const id = randomUUID();
    const at = `${day}T12:${String(minute).padStart(2, '0')}:00Z`;
    await run(
      'insert into public.study_sessions(id,user_id,topic_id,mode,started_at,completed_at) values($1,$2,$3,$4,$5,$5)',
      [id, owner, topicId, mode, at],
    );
    await run(
      `insert into public.study_responses(session_id,user_id,topic_id,mode,item_id,is_correct,reviewed_at)
      select $1,$2,topic_id,mode,item_id,case when mode='questions' then $6::boolean end,$5
      from public.study_items where topic_id=$3 and mode=$4`,
      [id, owner, topicId, mode, at, correct],
    );
  }
  for (let i = 0; i < 10; i++) await completed(ownerB, topic, 'flashcards', '2026-01-01', i);
  for (let i = 0; i < 10; i++)
    await completed(ownerB, 'js-array-methods', 'questions', '2026-01-01', i + 10);
  await signIn(ownerB);
  snapshot = await sync(ownerB);
  assert.equal(award(snapshot, 'dedicated-learner').current, 0);
  await admin();
  for (let i = 0; i < 9; i++) await completed(ownerB, topic, 'questions', '2026-01-01', i + 20);
  await signIn(ownerB);
  snapshot = await sync(ownerB);
  assert.equal(award(snapshot, 'dedicated-learner').current, 9);
  assert.equal(earned(snapshot, 'dedicated-learner'), false);
  await admin();
  await completed(ownerB, topic, 'questions', '2026-01-01', 29);
  for (const id of ['async-fetch', 'api-http-basics']) {
    await completed(ownerB, id, 'flashcards', '2026-01-01', 30);
    await completed(ownerB, id, 'questions', '2026-01-01', 31);
  }
  await signIn(ownerB);
  snapshot = await sync(ownerB);
  assert.equal(earned(snapshot, 'dedicated-learner'), true);
  assert.equal(award(snapshot, 'subject-specialist').current, 2);
  assert.equal(award(snapshot, 'subject-specialist').target, 3);
  assert.equal(award(snapshot, 'subject-specialist').contextId, 'apis');
  await admin();
  await completed(ownerB, 'api-auth-errors', 'flashcards', '2026-01-01', 32);
  await completed(ownerB, 'api-auth-errors', 'questions', '2026-01-01', 33);
  // Explore all topics, on six additional distinct dates, with real responses.
  for (const [i, t] of allTopics.entries()) {
    // Use question sessions to avoid the existing one-open-deck constraint.
    const id = randomUUID();
    const date = `2026-01-${String(2 + 2 * (i % 6)).padStart(2, '0')}T12:00:00Z`;
    await run(
      "insert into public.study_sessions(id,user_id,topic_id,mode,started_at) values($1,$2,$3,'questions',$4)",
      [id, ownerB, t.id, date],
    );
    await run(
      `insert into public.study_responses(session_id,user_id,topic_id,mode,item_id,is_correct,reviewed_at)
      select $1,$2,topic_id,mode,item_id,false,$4 from public.study_items where topic_id=$3 and mode='questions' limit 1`,
      [id, ownerB, t.id, date],
    );
  }
  await signIn(ownerB);
  snapshot = await sync(ownerB);
  for (const id of ['dedicated-learner', 'subject-specialist', 'curious-mind', 'consistency'])
    assert.equal(earned(snapshot, id), true, id);
  assert.equal(earned(snapshot, 'gradtodev-scholar'), false);
  stdout.write(
    'PASS distinct paired repetitions, closest category, exploration and seven unique study days\n',
  );

  await admin();
  // Seed five spaced reviews across every topic for the mastery milestone.
  await run(
    `insert into public.study_sessions(user_id,topic_id,mode,started_at,completed_at)
    select $1,t.id,m.mode,d.day::timestamptz + m.delay, d.day::timestamptz + m.delay
    from public.topics t cross join (values ('flashcards','12 hours'::interval),('questions','13 hours'::interval)) m(mode,delay)
    cross join (values ('2026-01-01'),('2026-01-02'),('2026-01-05'),('2026-01-12'),('2026-01-26')) d(day)`,
    [ownerC],
  );
  await run(
    `insert into public.study_responses(session_id,user_id,topic_id,mode,item_id,is_correct,reviewed_at)
    select s.id,s.user_id,s.topic_id,s.mode,i.item_id,case when s.mode='questions' then true end,s.completed_at
    from public.study_sessions s join public.study_items i on i.topic_id=s.topic_id and i.mode=s.mode where s.user_id=$1`,
    [ownerC],
  );
  await signIn(ownerC);
  snapshot = await sync(ownerC);
  const scholar = award(snapshot, 'gradtodev-scholar');
  assert.equal(scholar.current, 19);
  assert.ok(scholar.earnedAt);
  await admin();
  await completed(ownerC, topic, 'questions', '2026-02-01', 0, false);
  await signIn(ownerC);
  snapshot = await sync(ownerC);
  assert.equal(award(snapshot, 'gradtodev-scholar').current, 18);
  assert.equal(award(snapshot, 'gradtodev-scholar').earnedAt, scholar.earnedAt);
  await db.exec('reset role; set role anon;');
  assert.equal((await run('select count(*)::int as count from public.badges')).rows[0].count, 9);
  await assert.rejects(() => run('select * from public.user_badges'), /permission denied/);
  await assert.rejects(() => sync(ownerA), /permission denied/);
  stdout.write(
    'PASS scholar award survives mastery setback; private user awards and public catalog isolated\n',
  );
} finally {
  await db.close();
}
