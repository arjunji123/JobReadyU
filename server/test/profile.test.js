import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';

process.env.PGLITE_DIR = 'memory';
process.env.NO_LISTEN = '1'; // import the app without it listening on a port
const { initDb, query } = await import('../db.js');
const { SECRET } = await import('../auth.js');
const { default: app } = await import('../index.js');
await initDb();

const server = app.listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
after(() => server.close());

const mk = async (email, name) => {
  const [{ id }] = await query('INSERT INTO users (email, name, onboarded) VALUES ($1,$2,TRUE) RETURNING id', [email, name]);
  return { id, cookie: `jru_token=${jwt.sign({ uid: id }, SECRET)}` };
};
const call = (path, { who, method = 'GET', body } = {}) => fetch(base + path, {
  method, headers: { 'content-type': 'application/json', ...(who && { cookie: who.cookie }) }, body: body && JSON.stringify(body),
});
const ann = await mk('ann@test.dev', 'Ann Lee');
const bob = await mk('bob@test.dev', 'Bob Roy');

test('a profile is private until switched on, and needs a link first', async () => {
  assert.equal((await call('/api/profile/u/ann-lee')).status, 404);
  const r = await call('/api/profile/me', { who: ann, method: 'PUT', body: { public: true } });
  assert.equal(r.status, 400);
});

test('bad and reserved links are refused, good ones saved, duplicates blocked', async () => {
  for (const h of ['a', 'ab-', 'a--b', 'admin', '<script>']) {
    assert.equal((await call('/api/profile/me', { who: ann, method: 'PUT', body: { handle: h } })).status, 400, h);
  }
  const ok = await call('/api/profile/me', { who: ann, method: 'PUT', body: { handle: 'Ann-Lee', public: true, headline: 'Learning <b>React</b>' } });
  assert.equal((await ok.json()).handle, 'ann-lee');
  const dup = await call('/api/profile/me', { who: bob, method: 'PUT', body: { handle: 'ANN-LEE' } });
  assert.equal(dup.status, 409);
});

test('the public page shows earned things only, never contact details', async () => {
  const r = await call('/api/profile/u/Ann-Lee');
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.name, 'Ann Lee');
  assert.deepEqual(Object.keys(j).sort(), ['badgeTotal', 'badges', 'certificates', 'goal', 'handle', 'headline', 'heat', 'joined', 'level', 'name', 'projects', 'skills', 'stats']);
  assert.ok(!JSON.stringify(j).includes('ann@test.dev'));
});

test('the share link escapes what people typed', async () => {
  const html = await (await fetch(`${base}/u/ann-lee`)).text();
  assert.ok(html.includes('og:title'));
  assert.ok(!html.includes('<b>React</b>'));
});

test('switching off makes the link stop working', async () => {
  await call('/api/profile/me', { who: ann, method: 'PUT', body: { public: false } });
  assert.equal((await call('/api/profile/u/ann-lee')).status, 404);
});

test('journey: a new user starts at zero on all eight stops', async () => {
  const j = await (await call('/api/journey', { who: bob })).json();
  assert.equal(j.stops.length, 8);
  assert.ok(j.stops.every((s) => s.have === 0 && s.need > 0));
  assert.equal((await call('/api/journey')).status, 401);
});

test('search: needs login, ignores short or odd input, finds real content', async () => {
  assert.equal((await call('/api/search-all?q=react')).status, 401);
  for (const q of ['a', '%', '(', '%5C']) {
    const r = await call(`/api/search-all?q=${q}`, { who: bob });
    assert.equal(r.status, 200, q);
  }
  const j = await (await call('/api/search-all?q=closure', { who: bob })).json();
  assert.ok(j.total > 0 && j.groups[0].items[0].to);
});

test('badges: tiers follow real numbers, locked ones show progress, levels climb', async () => {
  const { badgesFor, levelOf } = await import('../badges.js');
  const zero = { lectures: 0, daysStudied: 0, bestStreak: 0, topicsDone: 0, projects: 0, certificates: 0, quizzes: 0, perfectQuizzes: 0, nailed: 0, mocks: 0, revised: 0, bestAts: 0 };
  assert.ok(badgesFor(zero).every((b) => !b.earned && b.palette === 'locked' && b.have === 0));
  const b = badgesFor({ ...zero, bestStreak: 9, lectures: 400, projects: 6, perfectQuizzes: 1 });
  const by = Object.fromEntries(b.map((x) => [x.id, x]));
  assert.equal(by.streak.name, 'Blaze'); assert.equal(by.streak.palette, 'silver'); assert.equal(by.streak.next.need, 'Study 30 days in a row');
  assert.equal(by.lectures.palette, 'emerald'); assert.equal(by.lectures.next, null);
  assert.equal(by.projects.palette, 'gold'); assert.equal(by.flawless.palette, 'special');
  assert.equal(levelOf(zero).name, 'Starter');
  assert.equal(levelOf({ ...zero, lectures: 100 }).name, 'Builder');
});

test('the owner sees all badges with progress; the public page lists earned ones only', async () => {
  const mine = await (await call('/api/profile/badges', { who: ann })).json();
  assert.ok(mine.badges.length >= 10 && mine.level.n >= 1);
  assert.equal((await call('/api/profile/badges')).status, 401);
  await call('/api/profile/me', { who: ann, method: 'PUT', body: { public: true } });
  const j = await (await call('/api/profile/u/ann-lee')).json();
  assert.ok(j.badges.every((x) => x.earned) && j.badgeTotal === mine.badges.length);
  assert.equal(j.heat.days.length, 140);
  await call('/api/profile/me', { who: ann, method: 'PUT', body: { public: false } });
});

test('announcement: goes once to people who kept emails on, never twice, test sends do not use up a turn', async () => {
  const { runAnnouncement } = await import('../announce.js');
  const cid = 'profile-launch-2026-12';
  await query("INSERT INTO users (email,name,onboarded,remind) VALUES ('opt@test.dev','Opt Out',TRUE,FALSE), ('new@test.dev','New Person',FALSE,TRUE)");
  const got = [];
  const send = async (m) => { got.push(m); return { dev: false }; };
  const dry = await runAnnouncement(cid, { dry: true, send });
  assert.ok(dry.list.includes('ann@test.dev') && !dry.list.includes('opt@test.dev') && !dry.list.includes('new@test.dev'));
  assert.equal(got.length, 0);
  await runAnnouncement(cid, { only: 'ann@test.dev', send });
  assert.equal(got.length, 1);
  assert.ok(got[0].subject && got[0].html.includes('Set up my profile') && got[0].headers['List-Unsubscribe']);
  const one = await runAnnouncement(cid, { send });
  assert.ok(one.sent >= 2 && got.every((m) => m.to !== 'opt@test.dev'));
  const again = await runAnnouncement(cid, { send });
  assert.equal(again.waiting, 0);
  assert.equal((await runAnnouncement(cid, { dry: true, send })).waiting, 0);
});
