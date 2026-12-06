import pg from 'pg';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import thoughts from './content/thoughts.js';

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
  const dataDir = path.join(here, '.data', 'pglite');
  fs.mkdirSync(dataDir, { recursive: true });
  const { PGlite } = await import('@electric-sql/pglite');
  const lite = new PGlite(dataDir);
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
}
