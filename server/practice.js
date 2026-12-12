// Practice questions, taken from the quiz and interview blocks already written inside the lectures.
import crypto from 'node:crypto';
import { catalog, getLecture } from './content/index.js';

// A few lecture quizzes point at something printed just above them, which makes no sense on their own.
const NEEDS_CONTEXT = /\b(program|code|tree|table|diagram|messages|snippet|example|output)\s+(above|below)\b|\b(above|below)\s+(program|code|tree|table|diagram|snippet|example)\b/i;

export const bank = new Map();
// Every quiz question gets a stable short id (from its topic, lecture and text), so a wrong answer can come back later.
export const quizById = new Map();
const qid = (topic, lecture, q) => crypto.createHash('sha1').update(`${topic}|${lecture}|${q}`).digest('hex').slice(0, 10);

for (const t of catalog().topics.filter((t) => t.available)) {
  const quiz = [], interview = [];
  for (const meta of t.lectures) {
    const { lecture } = getLecture(t.id, meta.id);
    const from = { lecture: meta.id, lectureTitle: meta.title };
    for (const b of lecture.blocks) {
      if (b.t === 'quiz' && !NEEDS_CONTEXT.test(b.q)) {
        const item = { id: qid(t.id, meta.id, b.q), ...from, q: b.q, options: b.options, answer: b.answer, why: b.why };
        quiz.push(item);
        quizById.set(item.id, { ...item, topic: t.id });
      }
      if (b.t === 'qa') for (const { q, a } of b.items) interview.push({ ...from, q, a });
    }
  }
  if (quiz.length || interview.length) bank.set(t.id, { quiz, interview });
}
