// Disposable PostgreSQL test: no live credentials or real accounts.
import { URL } from 'node:url';
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { env, stdout } from 'node:process';
const { PGlite } = await import(env.PGLITE_MODULE || '@electric-sql/pglite');
const db = new PGlite();
const migrations = new URL('../../supabase/migrations/', import.meta.url);
const a = '11111111-1111-4111-8111-111111111111';
const b = '22222222-2222-4222-8222-222222222222';
const run = (sql, args = []) => db.query(sql, args);
const result = async (sql, args) => (await run(sql, args)).rows[0].result;
const as = async (owner) =>
  db.exec(
    `reset role; set role ${owner ? 'authenticated' : 'anon'}; set request.jwt.claim.sub = '${owner || ''}';`,
  );
const own = (id) => result('select public.get_my_profile($1::uuid) as result', [id]);
const visit = (slug) => result('select public.get_public_profile($1) as result', [slug]);
const save = (id, enabled, share, slots) =>
  result('select public.save_profile_settings($1::uuid,$2,$3,$4::jsonb) as result', [
    id,
    enabled,
    share,
    JSON.stringify(slots),
  ]);
const empty = [null, null, null, null];
try {
  await db.exec(`
    create role anon; create role authenticated; create role supabase_auth_admin;
    create schema auth; create table auth.users(id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
    grant usage on schema auth to authenticated, anon, supabase_auth_admin;
    grant usage on schema public to authenticated, anon;
  `);
  const migrationNames = readdirSync(migrations).sort();
  for (const name of migrationNames.filter((name) => !name.endsWith('_public_profiles.sql')))
    await db.exec(readFileSync(new URL(name, migrations), 'utf8'));
  await run('insert into auth.users(id,email) values($1,$2),($3,$4)', [
    a,
    'private-a@example.com',
    b,
    'private-b@example.com',
  ]);
  // Seed trusted awards to isolate profile logic from award eligibility tests.
  await run(
    "insert into public.user_badges(user_id,badge_id) values($1,'bookworm'),($1,'quiz-champion'),($2,'perfect-score')",
    [a, b],
  );
  const originalSlug = (await run('select profile_slug from public.profiles where user_id=$1', [a]))
    .rows[0].profile_slug;
  await run(
    "update public.profiles set is_public=true, display_name='Existing name' where user_id=$1",
    [a],
  );
  // Trusted fixture records, including another account and an incomplete quiz.
  await run(
    `insert into public.study_sessions(user_id, topic_id, mode, completed_at) values
    ($1,'js-core-syntax','flashcards',now()),
    ($1,'js-core-syntax','questions',now()),
    ($1,'js-array-methods','questions',null),
    ($2,'js-core-syntax','questions',now())`,
    [a, b],
  );
  await db.exec(
    readFileSync(
      new URL(
        migrationNames.find((name) => name.endsWith('_public_profiles.sql')),
        migrations,
      ),
      'utf8',
    ),
  );
  await as(a);
  const initial = await own(a);
  assert.equal(initial.isPublic, false);
  assert.equal(initial.shareStats, false);
  assert.deepEqual(initial.featured, empty);
  assert.equal(initial.stats.totalTopics, 19);
  assert.equal(initial.stats.badgesEarned, 2);
  assert.equal(initial.stats.completedTopics, 1);
  assert.equal(initial.stats.flashcardRounds, 1);
  assert.equal(initial.stats.quizzesCompleted, 1);
  assert.equal(initial.slug, originalSlug);
  assert.equal(initial.displayName, 'Existing name');
  await assert.rejects(own(b));
  await assert.rejects(save(b, true, true, empty));
  await assert.rejects(run('update public.profiles set is_public=true where user_id=$1', [a]));
  await assert.rejects(
    run('update public.profiles set share_learning_stats=true where user_id=$1', [a]),
  );
  await assert.rejects(run("insert into public.featured_badges values($1,1,'bookworm')", [a]));
  await assert.rejects(save(a, true, true, ['bookworm', 'perfect-score', null, null]));
  await assert.rejects(save(a, true, true, ['bookworm', 'bookworm', null, null]));
  await assert.rejects(save(a, true, true, ['bookworm']));
  await assert.rejects(save(a, true, true, ['bookworm', 1, null, null]));
  assert.deepEqual(await own(a), initial);
  await as(null);
  assert.equal(await visit(initial.slug), null);
  assert.equal(await visit('missing-profile'), null);
  await assert.rejects(own(a));
  await assert.rejects(save(a, true, false, empty));
  await assert.rejects(run('select * from public.profiles'));
  await assert.rejects(run('select * from public.user_badges'));
  await assert.rejects(run('select * from public.study_sessions'));
  await assert.rejects(run('select * from public.study_responses'));
  await assert.rejects(run('select * from public.topic_progress'));
  await assert.rejects(run('select * from gradtodev_private.profile_stats($1)', [a]));
  stdout.write(
    'PASS defaults, denied cross-account reads/writes, unearned and duplicate badges rejected\n',
  );

  await as(a);
  await run(
    "update public.profiles set display_name='Aydin', bio='Learning JavaScript' where user_id=$1",
    [a],
  );
  const slots = ['bookworm', null, 'quiz-champion', null];
  const saved = await save(a, true, false, slots);
  assert.equal(saved.isPublic, true);
  assert.deepEqual(saved.featured, slots);
  assert.deepEqual(await save(a, true, false, slots), saved);
  await as(null);
  const published = await visit(initial.slug);
  assert.deepEqual(published, {
    slug: initial.slug,
    displayName: 'Aydin',
    bio: 'Learning JavaScript',
    featured: slots,
    stats: null,
  });
  assert.ok(!JSON.stringify(published).includes(a));
  assert.ok(!JSON.stringify(published).includes('private-a@example.com'));
  await assert.rejects(run('select * from public.featured_badges'));
  await as(b);
  assert.deepEqual((await run('select * from public.featured_badges')).rows, []);
  assert.equal((await run('select * from public.profiles')).rows.length, 1);
  assert.equal((await run('select * from public.user_badges')).rows.length, 1);
  assert.deepEqual(await visit(initial.slug), published);
  await as(a);
  await save(a, true, true, slots);
  await as(null);
  assert.deepEqual((await visit(initial.slug)).stats, initial.stats);
  await as(a);
  await save(a, false, true, slots);
  await as(null);
  assert.equal(await visit(initial.slug), null);
  await as(a);
  assert.deepEqual((await own(a)).featured, slots);
  await save(a, true, false, empty);
  await as(null);
  assert.deepEqual((await visit(initial.slug)).featured, empty);
  assert.equal((await visit(initial.slug)).stats, null);
  stdout.write(
    'PASS exact public field projection, separate statistics consent, slot order, idempotence and privacy revocation\n',
  );

  await as(a);
  await save(a, true, true, slots);
  await db.exec('reset role');
  await run('delete from auth.users where id=$1', [a]);
  await as(null);
  assert.equal(await visit(initial.slug), null);
  await db.exec('reset role');
  assert.equal(
    (await run('select * from public.featured_badges where user_id=$1', [a])).rows.length,
    0,
  );
  stdout.write('PASS account deletion cascades through published profile and badge slots\n');
} finally {
  await db.close();
}
