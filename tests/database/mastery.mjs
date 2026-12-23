import { URL } from 'node:url';
// Run against disposable PostgreSQL in WASM, not a production database.
// Optionally set PGLITE_MODULE to the path of an externally installed package entry.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { env, stdout } from 'node:process';
const { PGlite } = await import(env.PGLITE_MODULE || '@electric-sql/pglite');
const db = new PGlite();
const run = (sql, params = []) => db.query(sql, params);
const migrations = new URL('../../supabase/migrations/', import.meta.url);
const scenarios = JSON.parse(
  readFileSync(new URL('../fixtures/mastery-scenarios.json', import.meta.url), 'utf8'),
);
const topic = 'js-core-syntax';
const ownerA = '11111111-1111-4111-8111-111111111111';
const ownerB = '22222222-2222-4222-8222-222222222222';

try {
  await db.exec(`
    create role anon;
    create role authenticated;
    create role supabase_auth_admin;
    create schema auth;
    create table auth.users(id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
    grant usage on schema auth to authenticated, anon, supabase_auth_admin;
    grant usage on schema public to authenticated, anon;
  `);
  const names = readdirSync(migrations)
    .filter((name) => name <= '20261222210000_mastery.sql')
    .sort();
  for (const name of names.filter((name) => !name.includes('_mastery.sql'))) {
    await db.exec(readFileSync(new URL(name, migrations), 'utf8'));
  }
  await run('insert into auth.users(id) values ($1),($2)', [ownerA, ownerB]);
  // Existing study history before the migration is retained and replayed.
  const cards = (
    await run(
      "select item_id from public.study_items where topic_id=$1 and mode='flashcards' order by item_id",
      [topic],
    )
  ).rows;
  const questions = (
    await run(
      "select item_id from public.study_items where topic_id=$1 and mode='questions' order by item_id",
      [topic],
    )
  ).rows;
  async function addSession(owner, event, order, completed = true) {
    const id = randomUUID();
    const mode = event.type === 'deck' ? 'flashcards' : 'questions';
    const at = event.day + 'T12:' + String(order).padStart(2, '0') + ':00Z';
    await run(
      'insert into public.study_sessions(id,user_id,topic_id,mode,started_at,completed_at) values($1,$2,$3,$4,$5,$6)',
      [id, owner, topic, mode, at, completed ? at : null],
    );
    const items = mode === 'flashcards' ? cards : questions;
    const count = Math.round((event.score * items.length) / 100);
    for (const [i, item] of items.entries()) {
      await run(
        'insert into public.study_responses(session_id,user_id,topic_id,mode,item_id,is_correct,reviewed_at) values($1,$2,$3,$4,$5,$6,$7)',
        [id, owner, topic, mode, item.item_id, mode === 'flashcards' ? null : i < count, at],
      );
    }
  }
  // Apply first two events before the new migration.
  await addSession(ownerA, scenarios[0].events[0], 0);
  await addSession(ownerA, scenarios[0].events[1], 1);
  await db.exec(
    readFileSync(
      new URL(
        names.find((name) => name.includes('_mastery.sql')),
        migrations,
      ),
      'utf8',
    ),
  );
  for (const [ix, scenario] of scenarios.entries()) {
    const owner = ix === 0 ? ownerA : ownerB;
    for (const [i, event] of scenario.events.entries()) {
      if (ix !== 0 || i >= 2) await addSession(owner, event, i);
      // The first two events were recorded before migration; verify the
      // snapshot starts with their combined state on step 2.
      if (ix === 0 && i === 0) continue;
      const state = (
        await run('select gradtodev_private.topic_mastery($1,$2) as result', [owner, topic])
      ).rows[0].result;
      assert.equal(state.stage, event.stage, scenario.name);
      assert.equal(state.nextReviewOn, event.due, scenario.name);
      assert.equal(state.deckReady, event.ready, scenario.name);
      if (event.type === 'quiz') assert.equal(state.lastQuizScore, event.score);
    }
    stdout.write('PASS ' + scenario.name + '\n');
  }
  await addSession(ownerB, { type: 'deck', day: '2027-01-06' }, 0, false);
  await addSession(ownerB, { type: 'quiz', day: '2027-01-06', score: 100 }, 1, false);
  await db.exec(`set role authenticated; set request.jwt.claim.sub = '${ownerB}';`);
  const sync = async (owner, events = []) =>
    (
      await run('select public.sync_study_progress($1::jsonb,$2::uuid) as result', [
        JSON.stringify(events),
        owner,
      ])
    ).rows[0].result;
  const state = (await sync(ownerB)).progress[topic].mastery;
  assert.equal(state.stage, 2);
  assert.equal(state.deckReady, false);
  assert.equal(state.nextReviewOn, '2027-01-05');
  await assert.rejects(() => sync(ownerA), /Authentication required/);
  await assert.rejects(
    () => run('select gradtodev_private.topic_mastery($1,$2)', [ownerA, topic]),
    /permission denied/,
  );
  const imported = await sync(ownerB, [
    {
      id: randomUUID(),
      type: 'import-coverage',
      items: [
        {
          topicId: 'html-semantics-good-practices',
          mode: 'flashcards',
          itemId: 'html-semantics-card-01',
        },
      ],
    },
  ]);
  assert.equal(imported.progress['html-semantics-good-practices'].mastery.stage, 0);
  assert.equal(imported.progress['html-semantics-good-practices'].mastery.deckReady, false);
  // Exercise the actual write RPC as a new account, rather than only replaying fixtures.
  await db.exec('reset role;');
  const freshOwner = '33333333-3333-4333-8333-333333333333';
  await run('insert into auth.users(id) values ($1)', [freshOwner]);
  const answerKeys = (
    await run(
      'select item_id, answers from gradtodev_private.answer_keys where topic_id=$1 order by item_id',
      [topic],
    )
  ).rows;
  const sessionId = randomUUID();
  const events = [
    ...cards.map((card) => ({
      id: randomUUID(),
      type: 'review-card',
      topicId: topic,
      cardId: card.item_id,
    })),
    ...answerKeys.map((question) => ({
      id: randomUUID(),
      type: 'answer-question',
      topicId: topic,
      sessionId,
      questionId: question.item_id,
      answer: question.answers[0],
    })),
    { id: randomUUID(), type: 'complete-quiz', topicId: topic, sessionId },
  ];
  await db.exec(`set role authenticated; set request.jwt.claim.sub = '${freshOwner}';`);
  const recorded = await sync(freshOwner, events);
  assert.equal(recorded.progress[topic].mastery.stage, 1);
  assert.equal(recorded.progress[topic].mastery.lastQuizScore, 100);
  assert.equal(recorded.progress[topic].flashcardRounds, 1);
  assert.equal(recorded.progress[topic].quizAttempts, 1);
  const repeated = await sync(freshOwner, events);
  assert.deepEqual(repeated.progress[topic].mastery, recorded.progress[topic].mastery);
  assert.equal(repeated.progress[topic].quizAttempts, 1);
  stdout.write('PASS actual study RPC and idempotent retries\n');
  await db.exec('reset role; set role anon;');
  await assert.rejects(() => sync(ownerB), /permission denied/);
  stdout.write(
    'PASS historical sessions, incomplete sessions, import isolation, authenticated snapshot and private permissions\n',
  );
} finally {
  await db.close();
}
