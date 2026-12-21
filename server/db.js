import pg from 'pg';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import thoughts from './content/thoughts.js';
import tips from './content/tips.js';

const here = path.dirname(fileURLToPath(import.meta.url));
let run;

if (process.env.DATABASE_URL) {
  const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    max: 8,
  });
  run = async (text, params = []) => (await pool.query(text, params)).rows;
  console.log('[db] Connected to PostgreSQL (Neon)');
} else if (process.env.VERCEL) {
  run = async () => { throw new Error('DATABASE_URL missing'); };
} else {
  const { PGlite } = await import('@electric-sql/pglite');
  let lite;
  if (process.env.PGLITE_DIR === 'memory') lite = new PGlite(); // tests: a throwaway database
  else {
    const dataDir = path.join(here, '.data', 'pglite');
    fs.mkdirSync(dataDir, { recursive: true });
    lite = new PGlite(dataDir);
  }
  run = async (text, params = []) => (await lite.query(text, params)).rows;
  console.log('[db] DATABASE_URL not set -> using embedded PGlite (dev only)');
}

export const query = run;

export async function initDb() {
  await run(`CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    status TEXT,
    city TEXT,
    goal TEXT,
    onboarded BOOLEAN NOT NULL DEFAULT FALSE,
    last_topic TEXT,
    last_lecture TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_login TIMESTAMPTZ
  )`);
  await run(`CREATE TABLE IF NOT EXISTS otps (
    email TEXT PRIMARY KEY,
    code_hash TEXT NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    attempts INT NOT NULL DEFAULT 0,
    last_sent TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE TABLE IF NOT EXISTS progress (
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    topic_id TEXT NOT NULL,
    lecture_id TEXT NOT NULL,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, topic_id, lecture_id)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS bookmarks (
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    topic_id TEXT NOT NULL,
    lecture_id TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, topic_id, lecture_id)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS user_notes (
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    topic_id TEXT NOT NULL,
    lecture_id TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, topic_id, lecture_id)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS daily_thoughts (
    day_no INT PRIMARY KEY,
    body TEXT NOT NULL
  )`);
  const [{ n }] = await run('SELECT COUNT(*)::int AS n FROM daily_thoughts');
  if (n < thoughts.length) {
    await run(
      `INSERT INTO daily_thoughts (day_no, body) VALUES ${thoughts.map((_, i) => `(${i + 1}, $${i + 1})`).join(',')}
       ON CONFLICT (day_no) DO NOTHING`,
      thoughts
    );
  }
  await run(`CREATE TABLE IF NOT EXISTS daily_tips (
    day_no INT PRIMARY KEY,
    title TEXT NOT NULL,
    body TEXT NOT NULL
  )`);
  const [{ t }] = await run('SELECT COUNT(*)::int AS t FROM daily_tips');
  if (t < tips.length) {
    await run(
      `INSERT INTO daily_tips (day_no, title, body) VALUES ${tips.map((_, i) => `(${i + 1}, $${i * 2 + 1}, $${i * 2 + 2})`).join(',')}
       ON CONFLICT (day_no) DO NOTHING`,
      tips.flat()
    );
  }
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS phone TEXT`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen TIMESTAMPTZ`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS linkedin TEXT`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS details JSONB NOT NULL DEFAULT '{}'::jsonb`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS skipped JSONB NOT NULL DEFAULT '[]'::jsonb`);
  // study habit: time zone (sent by the browser), reminder switch, weekly goal in study days, and the last reminder sent
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS tz TEXT`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS remind BOOLEAN NOT NULL DEFAULT TRUE`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS weekly_goal INT NOT NULL DEFAULT 4`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS last_reminder_on TEXT`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS last_reminder_kind TEXT`);
  // one-off announcements: the id of the last one this person was sent, so a re-run never mails anybody twice
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS announced TEXT`);
  // company interview questions: a learner's own mark on each question, plus a log of the marks (they count as study days)
  await run(`CREATE TABLE IF NOT EXISTS interview_status (
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    qid TEXT NOT NULL,
    state TEXT,
    saved BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, qid)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS interview_events (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    qid TEXT NOT NULL,
    state TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE INDEX IF NOT EXISTS interview_events_user ON interview_events (user_id)`);
  await run(`CREATE TABLE IF NOT EXISTS certificates (
    id TEXT PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    field_id TEXT NOT NULL,
    name TEXT NOT NULL,
    lectures INT NOT NULL,
    topics INT NOT NULL,
    issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, field_id)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS feedback (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    kind TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE TABLE IF NOT EXISTS quiz_attempts (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    topic_id TEXT NOT NULL,
    score INT NOT NULL,
    total INT NOT NULL,
    weak JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE TABLE IF NOT EXISTS project_steps (
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    project_id TEXT NOT NULL,
    step INT NOT NULL,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, project_id, step)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS resumes (
    user_id INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    data JSONB NOT NULL DEFAULT '{}'::jsonb,
    template TEXT NOT NULL DEFAULT 'classic',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE TABLE IF NOT EXISTS resume_checks (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score INT NOT NULL,
    target TEXT,
    jd_rate INT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE INDEX IF NOT EXISTS resume_checks_user ON resume_checks (user_id, created_at)`);
  // public profile: a short link (/u/handle) that shows certificates, finished projects and skills, only when the person switches it on
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_public BOOLEAN NOT NULL DEFAULT FALSE`);
  await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS headline TEXT`);
  await run(`CREATE UNIQUE INDEX IF NOT EXISTS users_handle_uq ON users (LOWER(handle)) WHERE handle IS NOT NULL`);
  // spaced revision: a quiz question answered wrongly comes back after 1, 3 and 7 days (box 0, 1, 2); box 3 means mastered
  await run(`CREATE TABLE IF NOT EXISTS revision_items (
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    qid TEXT NOT NULL,
    topic_id TEXT NOT NULL,
    box INT NOT NULL DEFAULT 0,
    due_at TIMESTAMPTZ,
    misses INT NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, qid)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS revision_events (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    qid TEXT NOT NULL,
    correct BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE INDEX IF NOT EXISTS revision_events_user ON revision_events (user_id, created_at)`);
  await run(`CREATE TABLE IF NOT EXISTS mock_rounds (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total INT NOT NULL,
    nailed INT NOT NULL,
    answered INT NOT NULL DEFAULT 0,
    secs INT NOT NULL DEFAULT 0,
    label TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE INDEX IF NOT EXISTS mock_rounds_user ON mock_rounds (user_id, created_at)`);
  // a copy of the resume tailored to one job
  await run(`CREATE TABLE IF NOT EXISTS resume_versions (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    jd TEXT NOT NULL DEFAULT '',
    role TEXT,
    data JSONB NOT NULL DEFAULT '{}'::jsonb,
    template TEXT NOT NULL DEFAULT 'classic',
    score INT,
    jd_rate INT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await run(`CREATE INDEX IF NOT EXISTS resume_versions_user ON resume_versions (user_id, updated_at)`);
}
