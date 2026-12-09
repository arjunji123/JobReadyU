import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hrChapters, hrTemplates, GROUPS } from '../content/hr/index.js';
import { THEMES, themeOf } from '../content/hr/themes.js';
import { questions } from '../content/interview/index.js';

test('the HR guide has chapters in order and templates in every group', () => {
  assert.ok(hrChapters.length >= 11);
  assert.deepEqual(hrChapters.map((c) => c.order), [...hrChapters.map((c) => c.order)].sort((a, b) => a - b));
  for (const g of GROUPS) assert.ok(hrTemplates.filter((t) => t.group === g.id).length >= 3, `group ${g.id} is thin`);
});

test('every HR question lands in a known theme and every theme has questions', () => {
  const hr = [...questions.values()].filter((q) => q.topic === 'behavioural');
  assert.ok(hr.length >= 80, `only ${hr.length} HR questions`);
  const used = new Set(hr.map(themeOf));
  for (const t of THEMES) assert.ok(used.has(t.id), `theme ${t.id} has no questions`);
});
