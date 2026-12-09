import test from 'node:test';
import assert from 'node:assert/strict';

process.env.PGLITE_DIR = 'memory';
process.env.JWT_SECRET = 'test-secret';
const { initDb, query } = await import('../db.js');
const { runReminders, readUnsubToken, unsubToken } = await import('../reminders.js');
await initDb();

const WED_EVENING = new Date('2026-12-09T13:30:00Z'); // 19:00 in India
const at = (iso) => `${iso}T06:00:00Z`;
const mkUser = async (email, o = {}) => {
  const [u] = await query(
    `INSERT INTO users (email,name,tz,onboarded,remind,created_at,goal) VALUES ($1,$2,$3,$4,$5,$6,'fullstack') RETURNING id`,
    [email, o.name ?? 'Test User', o.tz ?? 'Asia/Kolkata', o.onboarded ?? true, o.remind ?? true, o.created ?? '2026-10-01T00:00:00Z']);
  for (const d of o.days || []) await query('INSERT INTO progress (user_id,topic_id,lecture_id,completed_at) VALUES ($1,$2,$3,$4)', [u.id, 'javascript', `l-${d}`, at(d)]);
  return u.id;
};

await mkUser('streak@x.com', { days: ['2026-12-06', '2026-12-07', '2026-12-08'] });
await mkUser('today@x.com', { days: ['2026-12-09'] });
await mkUser('off@x.com', { days: ['2026-12-08'], remind: false });
await mkUser('newyork@x.com', { days: ['2026-12-08'], tz: 'America/New_York' });
await mkUser('new@x.com', { created: '2026-12-06T00:00:00Z' });          // 3 days old, never studied
await mkUser('ghost@x.com', { onboarded: false, days: ['2026-12-08'] });
await mkUser('lapsed@x.com', { days: ['2026-12-02'] });                  // 7 days of silence
await mkUser('gone@x.com', { days: ['2026-10-20'] });                    // long gone: stay quiet

const sent = [];
const send = async (m) => { sent.push(m); return { dev: false }; };

test('the right people get the right email, once', async () => {
  const dry = await runReminders({ now: WED_EVENING, dry: true });
  assert.deepEqual(dry.list.sort(), ['lapsed@x.com:comeback', 'new@x.com:first', 'streak@x.com:streak']);

  const r = await runReminders({ now: WED_EVENING, send });
  assert.equal(r.sent, 3); assert.equal(r.failed, 0);
  const by = Object.fromEntries(sent.map((m) => [m.to, m]));
  assert.match(by['streak@x.com'].subject, /Test|3 days|streak|tonight|bed/i);
  for (const m of sent) {
    assert.match(m.html, /JobReadyU/); assert.match(m.html, /icon-192\.png/); assert.match(m.html, /\/api\/unsubscribe\?t=/);
    assert.match(m.headers['List-Unsubscribe'], /^<https?:\/\/.+\/api\/unsubscribe\?t=.+>$/);
    assert.equal(m.headers['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click');
    assert.ok(m.text.includes('Unsubscribe:'));
  }
  const again = await runReminders({ now: WED_EVENING, send });
  assert.equal(again.planned, 0, 'a second run the same evening sends nothing');
});

test('a failing mail server does not stop the rest, and is retried next run', async () => {
  await query('UPDATE users SET last_reminder_on=NULL');
  let n = 0;
  const flaky = async () => { if (n++ === 0) throw new Error('smtp down'); return { dev: false }; };
  const r = await runReminders({ now: WED_EVENING, send: flaky });
  assert.equal(r.failed, 1); assert.equal(r.sent, 2);
  const retry = await runReminders({ now: WED_EVENING, send });
  assert.equal(retry.sent, 1);
});

test('Sunday evening brings the weekly recap to people who studied lately', async () => {
  await query('UPDATE users SET last_reminder_on=NULL');
  const dry = await runReminders({ now: new Date('2026-12-13T13:30:00Z'), dry: true });
  assert.ok(dry.list.includes('streak@x.com:weekly'));
  assert.ok(!dry.list.some((x) => x.startsWith('gone@x.com')));
});

test('only people whose own clock says evening are considered', async () => {
  await query('UPDATE users SET last_reminder_on=NULL');
  // 03:00 UTC is 8:30 in the morning in India but 10 pm in New York
  const morning = await runReminders({ now: new Date('2026-12-09T03:00:00Z'), dry: true });
  assert.equal(morning.inWindow, 1);
  assert.ok(!morning.list.some((x) => x.endsWith('@x.com') && !x.startsWith('newyork')));
});

test('unsubscribe tokens only work for the person they were made for', () => {
  assert.equal(readUnsubToken(unsubToken(42)), 42);
  assert.equal(readUnsubToken('garbage'), null);
  assert.equal(readUnsubToken(undefined), null);
});
