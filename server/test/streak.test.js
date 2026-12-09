import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize, localDay } from '../streak.js';
import { pickKind } from '../reminders.js';

// 2026-12-09 is a Wednesday. Times are noon UTC, which is the same calendar day in India (UTC+5:30).
const at = (iso) => new Date(`${iso}T12:00:00Z`);
const now = at('2026-12-09');
const run = (days, opts = {}) => summarize(days.map(at), 'Asia/Kolkata', opts.now || now, opts.goal || 4);

test('no activity: nothing to protect', () => {
  const h = run([]);
  assert.equal(h.streak, 0); assert.equal(h.atRisk, false); assert.equal(h.daysSince, null);
});

test('consecutive days build the streak, today included', () => {
  const h = run(['2026-12-07', '2026-12-08', '2026-12-09']);
  assert.equal(h.streak, 3); assert.equal(h.todayDone, true); assert.equal(h.weekCount, 3);
});

test('not studied yet today keeps the streak but marks it at risk', () => {
  const h = run(['2026-12-07', '2026-12-08']);
  assert.equal(h.streak, 2); assert.equal(h.atRisk, true); assert.equal(h.todayDone, false);
});

test('one missed day in a week is covered by the Rest day pass', () => {
  const h = run(['2026-12-07', '2026-12-09']); // Mon, (Tue missed), Wed
  assert.equal(h.streak, 2);
  assert.equal(h.week[1].state, 'rest');
});

test('a second miss in the same week breaks the streak', () => {
  const h = run(['2026-12-03', '2026-12-04', '2026-12-09'], { now: at('2026-12-09') }); // Thu Fri, then Sat..Tue missed
  assert.equal(h.streak, 1);
});

test('best streak is remembered after a break', () => {
  const h = run(['2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05', '2026-12-09']);
  assert.equal(h.best, 4); assert.equal(h.streak, 1);
});

test('the pass resets every Monday', () => {
  // Sat missed (week of Dec 1) and Tue missed (week of Dec 8): two different weeks, so one pass each
  const h = run(['2026-12-04', '2026-12-06', '2026-12-07', '2026-12-09']);
  assert.equal(h.streak, 4);
});

test('week goal and week strip', () => {
  const h = run(['2026-12-07', '2026-12-08', '2026-12-09'], { goal: 3 });
  assert.equal(h.goalMet, true);
  assert.deepEqual(h.week.map((d) => d.state), ['done', 'done', 'done', 'future', 'future', 'future', 'future']);
  assert.equal(h.week[2].letter, 'W');
});

test('days follow the person time zone, not UTC', () => {
  const late = new Date('2026-12-08T20:30:00Z'); // 2:00 am on the 9th in India, still the 8th in New York
  assert.equal(localDay(late, 'Asia/Kolkata'), '2026-12-09');
  assert.equal(localDay(late, 'America/New_York'), '2026-12-08');
});

test('reminder kinds follow the cadence', () => {
  assert.equal(pickKind(run(['2026-12-07', '2026-12-08']), 30), 'streak');
  assert.equal(pickKind(run(['2026-12-08']), 30), 'nudge');
  assert.equal(pickKind(run(['2026-12-07']), 30), 'comeback'); // 2 days of silence, streak 1
  assert.equal(pickKind(run(['2026-12-02']), 30), 'comeback'); // 7 days
  assert.equal(pickKind(run(['2026-12-04']), 30), null);       // 5 days: stay quiet
  assert.equal(pickKind(run(['2026-11-01']), 30), null);       // long gone: stop writing
  assert.equal(pickKind(run([]), 3), 'first');
  assert.equal(pickKind(run([]), 2), null);
  assert.equal(pickKind(run(['2026-12-09']), 30), null);       // already studied today
  const sunday = at('2026-12-13');
  assert.equal(pickKind(summarize([at('2026-12-13')], 'Asia/Kolkata', sunday, 4), 30), 'weekly');
});
