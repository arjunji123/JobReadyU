// The HR question themes. A question joins a theme when its first tag is a theme id; older questions are matched by id.
export const THEMES = [
  { id: 'intro', label: 'About you', hint: 'Tell me about yourself, your project, your story', rx: /tell-me-about-yourself|project-two-minutes|resume|introduc/ },
  { id: 'motivation', label: 'Why us, why you', hint: 'Why this company, why hire you, five years from now', rx: /why-this-company|why-should-we|five-years|why-leaving|gap-year|why-a-startup|willing-to-learn|why-it/ },
  { id: 'strengths', label: 'Strengths and feedback', hint: 'Strengths, weaknesses, handling feedback and pressure', rx: /strengths|tough-feedback/ },
  { id: 'behavioural', label: 'Tell me about a time', hint: 'Behavioural stories in the STAR shape', rx: /deadline|incident|conflict|lead-without|ambiguity|disagree|build-x|take-home/ },
  { id: 'amazon', label: 'Leadership Principles', hint: 'The Amazon style of behavioural round', rx: /^hr-lp-/ },
  { id: 'pay', label: 'Salary and offers', hint: 'Expected CTC, negotiation, notice period, joining', rx: /salary|ctc|offer|notice|negotiat|bond|joining/ },
  { id: 'referral', label: 'Referrals', hint: 'Asking for a referral and what to do after', rx: /referr/ },
  { id: 'workplace', label: 'Work style and policies', hint: 'Relocation, shifts, remote work, startups', rx: /relocation|many-hats|remote|gd-|shift/ },
  { id: 'ethics', label: 'Ethics and judgement', hint: 'What would you do when the right thing is not easy', rx: /ethics/ },
  { id: 'askback', label: 'Your questions for them', hint: 'What to ask the interviewer or HR', rx: /questions-for-us|ask-the|questions-to-ask/ },
];
const ids = new Set(THEMES.map((t) => t.id));
export const themeOf = (q) => {
  const t = q.tags?.find((x) => ids.has(x));
  if (t) return t;
  return THEMES.find((th) => th.rx.test(q.id))?.id || 'behavioural';
};
