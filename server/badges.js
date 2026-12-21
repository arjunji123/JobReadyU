// Badges and levels for the public profile. Everything here is computed from real activity, so a badge can never be faked.
// A "family" is one kind of achievement with several tiers (bronze, silver, gold, emerald). The profile shows the highest tier reached.

const T = ['Bronze', 'Silver', 'Gold', 'Emerald'];

// [id, name for each tier, what it takes, shape + glyph the client draws, stat key, tier targets]
const FAMILIES = [
  { id: 'streak', shape: 'flame', title: ['Spark', 'Blaze', 'Inferno', 'Eternal Flame'], stat: 'bestStreak', goals: [3, 7, 30, 100], need: (n) => `Study ${n} days in a row`, unit: 'day streak' },
  { id: 'lectures', shape: 'book', title: ['Page Turner', 'Bookworm', 'Scholar', 'Sage'], stat: 'lectures', goals: [10, 50, 150, 400], need: (n) => `Finish ${n} lectures`, unit: 'lectures' },
  { id: 'days', shape: 'calendar', title: ['Showing Up', 'Regular', 'Dedicated', 'Unstoppable'], stat: 'daysStudied', goals: [7, 30, 100, 250], need: (n) => `Study on ${n} different days`, unit: 'study days' },
  { id: 'topics', shape: 'target', title: ['Topic Cleared', 'Full Stack Mind', 'Polymath', 'Grandmaster'], stat: 'topicsDone', goals: [1, 4, 8, 14], need: (n) => `Finish every lecture of ${n} topic${n === 1 ? '' : 's'}`, unit: 'topics cleared' },
  { id: 'projects', shape: 'cube', title: ['Builder', 'Maker', 'Architect'], stat: 'projects', goals: [1, 3, 6], need: (n) => `Finish ${n} guided project${n === 1 ? '' : 's'}`, unit: 'projects' },
  { id: 'certs', shape: 'medal', title: ['Certified', 'Double Certified', 'Triple Crown'], stat: 'certificates', goals: [1, 2, 3], need: (n) => `Earn ${n} verified certificate${n === 1 ? '' : 's'}`, unit: 'certificates' },
  { id: 'quiz', shape: 'bolt', title: ['Quiz Taker', 'Sharp Mind', 'Quiz Master'], stat: 'quizzes', goals: [3, 15, 50], need: (n) => `Take ${n} practice quizzes`, unit: 'quizzes' },
  { id: 'interview', shape: 'mic', title: ['Confident', 'Interview Ready', 'Interview Pro'], stat: 'nailed', goals: [10, 50, 150], need: (n) => `Nail ${n} interview questions`, unit: 'questions nailed' },
  { id: 'mock', shape: 'bubble', title: ['Hot Seat', 'Mock Regular', 'Battle Tested'], stat: 'mocks', goals: [1, 5, 15], need: (n) => `Finish ${n} mock interview round${n === 1 ? '' : 's'}`, unit: 'mock rounds' },
  { id: 'revision', shape: 'loop', title: ['Second Look', 'Memory Lane', 'Never Forgets'], stat: 'revised', goals: [10, 50, 150], need: (n) => `Answer ${n} revision questions correctly`, unit: 'revised right' },
  // One-off badges: a single tier each.
  { id: 'flawless', shape: 'gem', title: ['Flawless'], stat: 'perfectQuizzes', goals: [1], need: () => 'Score full marks on a practice quiz', unit: 'perfect quizzes', rare: true },
  { id: 'ats', shape: 'shield', title: ['ATS Ace'], stat: 'bestAts', goals: [80], need: () => 'Score 80 or more on the resume ATS check', unit: 'best ATS score', rare: true },
];

export const LEVELS = [
  { name: 'Starter', at: 0 }, { name: 'Explorer', at: 150 }, { name: 'Builder', at: 500 }, { name: 'Achiever', at: 1200 }, { name: 'Pro', at: 2600 }, { name: 'Legend', at: 5500 },
];

export const points = (s) => s.lectures * 10 + s.daysStudied * 5 + s.quizzes * 12 + s.nailed * 5 + s.mocks * 30 + s.projects * 150 + s.certificates * 300 + s.topicsDone * 40;

export function levelOf(s) {
  const pts = points(s);
  let i = 0;
  while (i < LEVELS.length - 1 && pts >= LEVELS[i + 1].at) i++;
  const next = LEVELS[i + 1];
  return { n: i + 1, name: LEVELS[i].name, points: pts, from: LEVELS[i].at, to: next ? next.at : null, pct: next ? Math.round(((pts - LEVELS[i].at) / (next.at - LEVELS[i].at)) * 100) : 100 };
}

/** stats: the numbers named in FAMILIES. Returns every family with the tier reached, and progress to the next one. */
export function badgesFor(stats) {
  return FAMILIES.map((f) => {
    const have = stats[f.stat] || 0;
    const tier = f.goals.filter((g) => have >= g).length; // 0 = locked
    const top = tier === f.goals.length;
    const nextGoal = top ? null : f.goals[tier];
    const shown = Math.max(tier, 1) - 1;
    return {
      id: f.id, shape: f.shape, rare: !!f.rare,
      name: f.title[shown], tier, tiers: f.goals.length,
      tierName: f.goals.length === 1 ? 'Special' : T[Math.max(tier, 1) - 1],
      palette: f.goals.length === 1 ? (tier ? 'special' : 'locked') : tier === 0 ? 'locked' : T[tier - 1].toLowerCase(),
      earned: tier > 0,
      need: f.need(tier === 0 ? f.goals[0] : f.goals[tier - 1]),
      next: nextGoal === null ? null : { name: f.title[tier], need: f.need(nextGoal) },
      have: Math.min(have, nextGoal ?? have), goal: nextGoal ?? f.goals[f.goals.length - 1], unit: f.unit,
    };
  });
}
