// Practice questions, taken from the quiz and interview blocks already written inside the lectures.
import { catalog, getLecture } from './content/index.js';

// A few lecture quizzes point at something printed just above them, which makes no sense on their own.
const NEEDS_CONTEXT = /\b(program|code|tree|table|diagram|messages|snippet|example|output)\s+(above|below)\b|\b(above|below)\s+(program|code|tree|table|diagram|snippet|example)\b/i;

export const bank = new Map();

for (const t of catalog().topics.filter((t) => t.available)) {
  const quiz = [], interview = [];
  for (const meta of t.lectures) {
    const { lecture } = getLecture(t.id, meta.id);
    const from = { lecture: meta.id, lectureTitle: meta.title };
    for (const b of lecture.blocks) {
      if (b.t === 'quiz' && !NEEDS_CONTEXT.test(b.q)) quiz.push({ ...from, q: b.q, options: b.options, answer: b.answer, why: b.why });
      if (b.t === 'qa') for (const { q, a } of b.items) interview.push({ ...from, q, a });
    }
  }
  if (quiz.length || interview.length) bank.set(t.id, { quiz, interview });
}
