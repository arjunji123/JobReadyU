import { test } from 'node:test';
import assert from 'node:assert/strict';

process.env.PGLITE_DIR = 'memory'; // a throwaway database
const { initDb, query } = await import('../db.js');
const { recordQuiz, dueCount, STEPS } = await import('../revision.js');
const { quizById } = await import('../practice.js');
await initDb();

const [first, second] = [...quizById.values()].filter((q) => q.topic === [...quizById.values()][0].topic);
const topic = first.topic;
const [{ id: uid }] = await query(`INSERT INTO users (email) VALUES ('rev@test.dev') RETURNING id`);
const row = async (id) => (await query('SELECT box, due_at, misses FROM revision_items WHERE user_id=$1 AND qid=$2', [uid, id]))[0];
const hours = (d) => (new Date(d) - Date.now()) / 36e5;
const makeDue = (id) => query(`UPDATE revision_items SET due_at = NOW() - INTERVAL '1 minute' WHERE user_id=$1 AND qid=$2`, [uid, id]);

test('every quiz question has a unique stable id', () => {
  assert.ok(quizById.size > 50);
  assert.match(first.id, /^[0-9a-f]{10}$/);
});

test('a wrong answer comes back in about a day, not now', async () => {
  await recordQuiz(uid, topic, [first.id], []);
  const r = await row(first.id);
  assert.equal(r.box, 0);
  assert.ok(hours(r.due_at) > 18 && hours(r.due_at) < 24, `due in ${hours(r.due_at)}h`);
  assert.equal(await dueCount(uid), 0);
});

test('ids from another topic, or made up, are ignored', async () => {
  await recordQuiz(uid, 'no-such-topic', [second.id], []);
  await recordQuiz(uid, topic, ['nonsense'], []);
  assert.equal(await row(second.id), undefined);
});

test('right answers walk it through 3 days, 7 days and then retire it', async () => {
  await recordQuiz(uid, topic, [], [first.id]); // not due yet: a quiz answer does nothing
  assert.equal((await row(first.id)).box, 0);
  await makeDue(first.id);
  assert.equal(await dueCount(uid), 1);
  await recordQuiz(uid, topic, [], [first.id]);
  let r = await row(first.id);
  assert.equal(r.box, 1); assert.ok(Math.abs(hours(r.due_at) - (STEPS[1] * 24 - 4)) < 1);
  await makeDue(first.id); await recordQuiz(uid, topic, [], [first.id]);
  r = await row(first.id);
  assert.equal(r.box, 2); assert.ok(Math.abs(hours(r.due_at) - (STEPS[2] * 24 - 4)) < 1);
  await makeDue(first.id); await recordQuiz(uid, topic, [], [first.id]);
  r = await row(first.id);
  assert.equal(r.box, 3); assert.equal(r.due_at, null);
  assert.equal(await dueCount(uid), 0);
});

test('missing it again starts over from one day and counts the miss', async () => {
  await recordQuiz(uid, topic, [first.id], []);
  const r = await row(first.id);
  assert.equal(r.box, 0); assert.equal(r.misses, 2); assert.ok(r.due_at);
});
