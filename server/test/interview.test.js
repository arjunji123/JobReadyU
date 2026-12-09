import { test } from 'node:test';
import assert from 'node:assert/strict';
import { interviewIndex, getQuestion, questions } from '../content/interview/index.js';
import { tiers, companies } from '../content/interview/companies.js';

test('every question file loads and the bank is large enough', () => {
  assert.ok(questions.size >= 400, `only ${questions.size} questions`);
});

test('each tier has a healthy number of questions and every company is known', () => {
  const idx = interviewIndex();
  for (const t of tiers) {
    const row = idx.tiers.find((x) => x.id === t.id);
    assert.ok(row && row.count >= 100, `tier ${t.id} is thin`);
  }
  const known = new Set(companies.map((c) => c.id));
  for (const q of idx.questions) for (const c of q.companies) assert.ok(known.has(c), `${q.id}: ${c}`);
});

test('question detail has a short answer and answer blocks', () => {
  const idx = interviewIndex();
  for (const m of idx.questions.slice(0, 50)) {
    const q = getQuestion(m.id);
    assert.ok(q.short.length >= 60);
    assert.ok(Array.isArray(q.answer) && q.answer.length > 0);
  }
});
