import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fromText } from '../resume/extract.js';
import { analyze, rateBullet, toBuilderData } from '../resume/analyze.js';

const GOOD = `Riya Sharma
riya.sharma@gmail.com | +91 98765 43210 | Pune
linkedin.com/in/riya-sharma | github.com/riyasharma

SUMMARY
Final-year CS student who builds full stack apps with React and Node.js.

SKILLS
Languages: JavaScript, TypeScript, Python, SQL
Frameworks: React, Node.js, Express
Tools: Git, Docker, PostgreSQL, REST API, HTML, CSS

PROJECTS
TaskFlow - Task manager | Jan 2025 - Mar 2025
- Built a React and Node.js app used by 300 students, with JWT login.
- Reduced API response time by 40% by adding Redis caching.

EXPERIENCE
Software Engineering Intern - Acme Tech | Jun 2024 - Aug 2024
- Developed 6 REST endpoints in Express and PostgreSQL for the billing team.

EDUCATION
B.Tech Computer Science, Pune University | 2021 - 2025`;

test('a clean resume scores well and finds its parts', () => {
  const r = analyze({ file: fromText(GOOD), role: 'fullstack' });
  assert.ok(r.score >= 70, `score ${r.score}`);
  assert.equal(r.parsed.email, 'riya.sharma@gmail.com');
  assert.ok(r.parsed.skills.length >= 8);
  assert.equal(r.categories.reduce((n, c) => n + c.max, 0), 100);
});

test('an empty or tiny resume is flagged, not crashed on', () => {
  const r = analyze({ file: fromText('hello'), role: '' });
  assert.ok(r.score <= 15);
  assert.ok(r.issues.some((i) => i.severity === 'high'));
});

test('weak bullets are rated lower than strong ones', () => {
  const weak = rateBullet('Responsible for working on the website');
  const strong = rateBullet('Reduced page load time by 40% by lazy loading images in React');
  assert.ok(strong.score > weak.score + 30);
  assert.ok(strong.metric && strong.action && !weak.action);
});

test('job match separates matched and missing skills', () => {
  const jd = 'We are hiring a Full Stack Developer.\nRequirements:\n- React and Node.js\n- Kubernetes\nNice to have:\n- GraphQL';
  const r = analyze({ file: fromText(GOOD), jd });
  const by = (n) => r.jd.required.find((x) => x.name === n)?.status;
  assert.equal(by('Kubernetes'), 'missing');
  assert.ok(['matched', 'listed'].includes(by('React')));
  assert.ok(r.jd.optional.some((x) => x.name === 'GraphQL'));
  assert.ok(r.jd.rate > 0 && r.jd.rate < 100);
});

test('toBuilderData returns editable sections', () => {
  const d = toBuilderData(fromText(GOOD));
  assert.equal(d.name, 'Riya Sharma');
  assert.ok(d.projects.length >= 1 && d.skills.length >= 1);
});

import { suggest } from '../resume/suggest.js';
test('suggestions come only from topics and projects the learner has progressed in', () => {
  const topics = [{ id: 'react', title: 'React', lectures: [{ id: 'a' }, { id: 'b' }] }, { id: 'docker-deploy', title: 'Docker', lectures: [{ id: 'x' }, { id: 'y' }] }];
  const projects = [{ id: 'p1', title: 'Todo app', skills: ['react'], steps: [1, 2], resume: 'Built a todo app.' }, { id: 'p2', title: 'Other', skills: [], steps: [1], resume: 'x' }];
  const r = suggest({ topics, done: ['react/a', 'react/b'], projects, steps: { p1: [0] } });
  assert.deepEqual(r.skills.map((s) => s.name), ['React']);
  assert.equal(r.projects.length, 1);
  assert.equal(r.projects[0].status, 'started');
  assert.match(r.projects[0].entry.title, /Todo app - React/);
});
