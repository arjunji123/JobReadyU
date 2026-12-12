// The eight stops of the journey. The landing page tells this story and the dashboard shows where you are in it,
// so both read from this one list.
export const STOPS = [
  { id: 'learn', short: 'Learn', tag: 'Start here', title: 'Learn it properly', to: '/app/notes', cta: 'Read a lecture', ask: 'Read your first lectures' },
  { id: 'keep', short: 'Keep', tag: 'Keep it', title: 'Save it. Write your own notes.', to: '/app/notes', cta: 'Open the notes', ask: 'Bookmark a lecture or write a note beside it' },
  { id: 'practise', short: 'Practise', tag: 'Test yourself', title: 'Quiz it, then see what to re-read', to: '/app/practice', cta: 'Try a quiz', ask: 'Take one quiz' },
  { id: 'build', short: 'Build', tag: 'Build', title: 'Turn it into projects', to: '/app/projects', cta: 'See project ideas', ask: 'Start a guided project' },
  { id: 'resume', short: 'Resume', tag: 'Resume', title: 'Check it free. Fix it. Build it.', to: '/app/resume', cta: 'Check my resume free', landing: '/ats-check', ask: 'Check your resume, then build it' },
  { id: 'proof', short: 'Proof', tag: 'Proof', title: 'Your certificate goes on the resume', to: '/app/certificate', cta: 'See the certificate', ask: 'Finish your role roadmap to earn the certificate' },
  { id: 'hr', short: 'HR round', tag: 'Interview', title: 'Be ready for the HR round', to: '/app/hr', cta: 'Open the HR guide', ask: 'Read a chapter of the HR guide' },
  { id: 'company', short: 'Companies', tag: 'Interview', title: 'Practise the questions each company asks', to: '/app/interview', cta: 'Browse by company', ask: 'Mark a few company questions' },
];

// "2 of 3 lectures" for a stop, from what the server reports.
export const progressLine = (stop, s) => (s.id === 'proof' && s.have < s.need ? `${s.pct || 0}% of your roadmap` : s.have >= s.need ? 'Done' : `${s.have} of ${s.need} ${s.unit}`);
