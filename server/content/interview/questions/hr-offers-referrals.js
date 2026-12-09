// Offers, pay, notice periods and referrals. Same answer shape as behavioural.js:
// direct opening, a worked example, weak versus strong, the common mistake, and a closing recap.
// All numbers are fictional round figures. Tax, PF and gratuity rules change, so always check current rules.
const Q = ({ pre = [], open, demo, weak, strong, mistake, mistakeTitle = 'The common mistake', keys, ...rest }) => ({
  topic: 'behavioural',
  ...rest,
  answer: [
    { t: 'p', text: open },
    ...pre,
    ...demo,
    { t: 'compare', left: { title: 'Weak answer', tone: 'bad', items: weak }, right: { title: 'Strong answer', tone: 'good', items: strong } },
    { t: 'callout', kind: 'mistake', title: mistakeTitle, text: mistake },
    { t: 'keypoints', items: keys },
  ],
});
const say = (title, code) => ({ t: 'code', lang: 'text', title, code });
const steps = (items) => ({ t: 'steps', items: items.map(([title, text]) => ({ title, text })) });

export default [
  // ---------------------------------------------------------------- PAY
  Q({
    id: 'hr-current-salary-why-asked',
    q: 'What is your current salary? Why do recruiters ask this, and how should you answer?',
    level: 'medium', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'capgemini', 'growth-startup', 'amazon'],
    mins: 3,
    tags: ['pay', 'salary', 'screening'],
    short: 'Recruiters ask it to judge whether you fit the budget and to anchor the offer. Answer honestly and briefly, then move to what you expect for the new role and why. Never state a false number, because offers are often verified with payslips or the previous employer.',
    open: 'Recruiters ask for your current pay to check that you are inside the budget and, sometimes, to base the offer on it. You do not need to hide the number, but you do not need to let it set your future pay either. State the truth, then bring the talk back to the role.',
    demo: [
      say('If you are an experienced candidate', `"My current fixed pay is 8 lakh a year, and I get about 1 lakh as variable, so around 9 lakh in total.
I am looking at this role because it has more ownership and a bigger tech scope,
so I am expecting something in the range of 11 to 12 lakh. I am open to discussing the full package."`),
      say('If you are a fresher or an intern', `"I am a final-year student, so I do not have a current salary. My internship stipend was 15,000 a month.
For this role I would like to understand the pay band first, and I am happy to share my expectation after that."`),
    ],
    weak: ['Inflates the number "to be safe". It can be caught at background verification.', 'Refuses to answer with "that is confidential" and ends the discussion.', 'Gives only the in-hand figure and leaves out variable pay, or the other way round.'],
    strong: ['States fixed and variable separately and accurately.', 'Links the next step to growth in scope, not only money.', 'Gives an expectation range so the number is not anchored to the old one.'],
    mistake: 'Lying about current pay. Many companies ask for payslips, bank statements or a call to the previous employer. A mismatch can lead to a withdrawn offer, even after you have resigned. If the number is low, say so and focus on your skills and the market range.',
    keys: ['Be honest and specific: fixed, variable and total.', 'Redirect to your expectation for the new role.', 'Freshers have no current salary; say so and ask for the band.', 'Some regions restrict asking for pay history, so the rules can differ. Check current local rules.'],
    followups: ['Your current pay is much lower than our budget. Why is that?', 'Can you share your payslips?', 'What if your expectation is higher than your current pay by 50 percent?'],
  }),

  Q({
    id: 'hr-expectation-above-budget',
    q: 'Your expected salary is above our budget. Can you come down?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['tcs', 'wipro', 'cognizant', 'hcltech', 'flipkart', 'swiggy', 'early-startup', 'growth-startup'],
    mins: 3,
    tags: ['pay', 'negotiation', 'budget'],
    short: 'Do not just say yes or no. Ask what the budget is, then explain what your number is based on: skills, market range and the scope of the role. If the gap is small, look at other parts of the package, such as joining bonus, review cycle or learning budget. Say honestly if it is below your limit.',
    open: 'This is a negotiation, not a test of obedience. Collapsing at once looks like you were bluffing, and refusing at once closes the door. Ask for the number, check how far apart you are, and look at the whole package.',
    demo: [
      steps([
        ['Ask for the budget', '"Could you share the range for this role? That will help me see how close we are."'],
        ['Explain your basis', 'Your skills, the market for similar roles, and what you will bring in the first year.'],
        ['Check the gap', 'Small gap: negotiate other parts. Large gap: be polite and honest that it does not work.'],
        ['Trade, do not just drop', 'Ask for a salary review at six months, a joining bonus or a faster title review in return for flexibility.'],
      ]),
      say('Sample reply', `"I understand the budget is fixed. I based my number on what similar roles are paying and on the
backend experience I bring. If 12 lakh is the limit, I could work with it if we add a performance review at six months.
If that is not possible, I will need to think about it, and I will tell you by Friday."`),
    ],
    weak: ['"Okay, I will take whatever you offer." Then feels resentful later.', '"No, that is my number." and nothing else.', 'Gets angry and says the company is underpaying everyone.'],
    strong: ['Asks for the range before reacting.', 'Gives reasons, not just a number.', 'Offers a clear next step and a date for the reply.'],
    mistake: 'Dropping your number immediately to avoid awkwardness. Once you accept a lower figure with no change in role or benefits, it is very hard to raise later.',
    keys: ['Ask first, then explain.', 'Negotiate the package, not only the base.', 'Know your lowest acceptable number before the call.', 'Stay polite even if you decline.'],
    followups: ['What is the lowest figure you would accept?', 'What if we offer equity instead of a higher salary?', 'Would you accept less now if there is a review in six months?'],
  }),

  Q({
    id: 'hr-other-offers-honest-answer',
    q: 'Do you have any other offers? How do you answer honestly without losing your leverage?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['amazon', 'google', 'microsoft', 'razorpay', 'phonepe', 'cred', 'meesho', 'ai-startup'],
    mins: 3,
    tags: ['pay', 'offers', 'negotiation'],
    short: 'Tell the truth. If you have an offer, say so, with the rough timeline, but you do not have to share the company name or the exact numbers. If you have none, say you are in process with other companies and this role is a top choice. Never invent an offer to pressure them.',
    open: 'The interviewer wants to know how serious you are and how fast they need to move. Truth is also practical: companies talk to each other more than you expect, and a made-up offer ends badly the moment they ask for a letter.',
    demo: [
      say('When you have an offer', `"Yes, I have one offer in hand, and it has a deadline of next Friday. I am more excited about this role
because of the team and the work, so I wanted to let you know about the timeline.
If it is possible to finish the process by then, that would help me a lot."`),
      say('When you have no offer yet', `"I am in the final stages with two companies, but I do not have a written offer yet.
This role is one of my top choices because of the project work, and I would be glad to move quickly."`),
    ],
    weak: ['Invents an offer with a high number.', 'Names the competing company and shares its letter in detail without being asked.', '"Yes, many offers," with no honesty about what is real.'],
    strong: ['Gives a true status and a timeline.', 'Keeps the other company confidential.', 'Shows genuine interest in this role in one sentence.'],
    mistake: 'Bluffing about an offer. If they say "Great, please share the letter," you have nothing to show. Trust is lost, and in a small industry that reputation travels.',
    keys: ['Share the status, not every detail.', 'A real deadline helps both sides move faster.', 'Show interest in this role, not only in leverage.', 'Never fake an offer or inflate its number.'],
    followups: ['What would make you choose us over the other offer?', 'Can you share the other offer letter?', 'What if the other company offers more money?'],
  }),

  Q({
    id: 'hr-ask-for-higher-offer',
    q: 'You have received an offer. How do you ask for a higher number politely?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['microsoft', 'adobe', 'atlassian', 'razorpay', 'swiggy', 'growth-startup', 'ai-startup', 'early-startup'],
    mins: 4,
    tags: ['pay', 'negotiation', 'offer'],
    short: 'Start with thanks and clear interest, then ask whether there is flexibility, with one or two reasons for your number. Do it by email or on the call within a day or two, and be ready to accept if the answer is no. Ask once, calmly, with facts.',
    open: 'Asking is normal and most hiring teams expect it. What matters is tone and timing: thank them, show you want to join, give your reasons, and make one clear request. Then listen.',
    demo: [
      say('Email you can adapt', `Subject: Offer for Software Engineer role

Hi Meera,

Thank you very much for the offer. I am excited about the team and the work and would love to join.
Before I confirm, I wanted to ask whether there is any room on the base salary. Based on the roles I have been
interviewing for and the skills I bring in Java and cloud deployment, I was hoping for around 14 lakh.
If the number is fixed, I would like to understand if the review cycle or a joining bonus can be discussed.

Thanks again for your time.
Rahul`),
      steps([
        ['Thank and affirm', 'Say you are excited about the offer.'],
        ['Make one clear ask', 'A number or a range, with one or two facts behind it.'],
        ['Offer another route', 'If base is fixed, ask about bonus, review date or learning budget.'],
        ['Decide your answer', 'Know what you will do if the answer is no.'],
      ]),
    ],
    weak: ['Threatens to leave if they do not match immediately.', 'Compares the number to a friend at another company.', 'Takes weeks to reply and goes silent.'],
    strong: ['Thanks them and shows real interest.', 'Gives facts: skills, market range, the role scope.', 'Accepts the answer gracefully.'],
    mistake: 'Negotiating before you really want the job. If you push, and they match, you are expected to accept. Negotiate only when you would say yes at the improved number.',
    keys: ['One polite, specific request.', 'Base is not the only lever.', 'Ask promptly, within a day or two.', 'Be ready for a no.'],
    followups: ['What number would make you accept today?', 'What if we cannot change the base at all?', 'Would you join without negotiation if we offered the same number?'],
  }),

  Q({
    id: 'hr-offer-lower-than-expected',
    q: 'The offer you received is lower than you expected. How do you respond in the next conversation?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['infosys', 'wipro', 'techmahindra', 'capgemini', 'flipkart', 'zomato', 'early-startup', 'agency'],
    mins: 3,
    tags: ['pay', 'offer', 'decision'],
    short: 'Do not react on the spot. Thank them, say you need a day, and compare the offer with your expectation, the role and the learning. Then reply with a clear request or a polite decline. Decide first what you are willing to accept.',
    open: 'A low offer feels bad, but your first reaction is rarely your best one. Pause, check what is in the package, and decide whether the gap is about money, the role or something else.',
    demo: [
      steps([
        ['Pause', '"Thank you, I would like a day to go through the details."'],
        ['Check the breakdown', 'Fixed, variable, joining bonus, benefits. A low base can hide good extras, or the other way round.'],
        ['Compare with your options', 'Other offers, your current pay, the market range, and the learning in the role.'],
        ['Respond with a clear message', 'Ask for a specific change, accept, or decline politely.']
      ]),
      say('Reply if the gap is moderate', `"Thank you for the offer. I am very interested in the role. The base is about 1.5 lakh lower than I expected.
Is there flexibility on the base, or on a joining bonus to bridge the difference?"`),
    ],
    weak: ['Says "this is an insult" or reacts angrily.', 'Accepts immediately and complains to friends later.', 'Ignores the email for a week.'],
    strong: ['Takes a day and replies calmly.', 'Looks at the whole package.', 'Makes a specific, polite request, or declines kindly.'],
    mistake: 'Treating pay as the only measure. A first job with strong mentors and good projects can be worth more than a slightly higher number in a weak team. Weigh both, but never ignore the number if you cannot live on it.',
    keys: ['Pause before you answer.', 'Read the full breakdown.', 'Ask once, politely, with a number.', 'Decline kindly if it does not work.'],
    followups: ['What would you do if they say they cannot change anything?', 'How do you decide if the learning is worth a lower salary?', 'Would you accept and then look for a better offer?'],
  }),

  Q({
    id: 'hr-ctc-vs-in-hand-explained',
    q: 'Explain CTC versus in-hand salary to a friend who just got their first offer.',
    level: 'easy', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'hcltech', 'capgemini', 'techmahindra'],
    mins: 4,
    tags: ['pay', 'ctc', 'in-hand'],
    short: 'CTC is the total yearly cost to the company, and it includes things you do not receive monthly: employer PF, insurance, gratuity and variable pay. In-hand is what reaches your bank account each month after PF, tax and other deductions. So a 6 lakh CTC does not mean 50,000 a month.',
    open: 'CTC (cost to company) is what the company spends on you in a year. In-hand (take-home) is what you actually receive each month. The difference is deductions, benefits you cannot spend directly, and pay that is not guaranteed.',
    pre: [{
      t: 'table', title: 'Fictional example: a 6,00,000 CTC (check your own offer letter)',
      head: ['Part', 'Per year', 'Do you get it monthly?'],
      rows: [
        ['Basic and allowances (fixed)', '4,80,000', 'Yes, before deductions'],
        ['Employer PF contribution', '30,000', 'No, goes to your PF account'],
        ['Insurance and gratuity provision', '20,000', 'No, a benefit'],
        ['Variable pay', '60,000', 'Only if targets and the company allow'],
        ['Employee PF, tax and other deductions', 'about 60,000 deducted', 'Reduces your take-home'],
      ],
    }],
    demo: [
      say('What you can say to your friend', `"CTC is the total the company spends on you. Your monthly credit is lower because PF, tax and professional tax come out,
and some of the CTC, like variable pay or gratuity, is not paid monthly. Ask HR for the salary breakup
and a sample monthly payslip. That shows the real number."`),
    ],
    weak: ['"6 lakh CTC means 50,000 a month."', 'Never asks for the breakup.', 'Compares CTC across companies without checking the fixed part.'],
    strong: ['Explains each component simply.', 'Asks for the breakup and a sample payslip.', 'Compares fixed pay, not only the CTC headline.'],
    mistake: 'Comparing two offers by CTC alone. One may have 90 percent fixed and the other 70 percent fixed with a variable part and a retention bonus. Always compare the guaranteed monthly figure. Tax, PF and gratuity rules change, so check current rules.',
    keys: ['CTC is a total cost, not a monthly salary.', 'Ask for the breakup and a sample payslip.', 'Compare fixed pay and in-hand across offers.', 'Check the current tax and PF rules.'],
    followups: ['What is the difference between gross and net salary?', 'What is gratuity and when do you get it?', 'Which part of CTC would you negotiate first?'],
  }),

  Q({
    id: 'hr-fixed-vs-variable-pay',
    q: 'The offer has a fixed and a variable component. How do you judge the variable part?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['amazon', 'microsoft', 'adobe', 'uber', 'razorpay', 'phonepe', 'cognizant', 'growth-startup'],
    mins: 4,
    tags: ['pay', 'variable', 'ctc'],
    short: 'Treat fixed pay as the number you can plan around and variable as a bonus that may not arrive. Ask how it is calculated, what the payout was for the team in the past years, whether it is tied to your performance or the company results, and when it is paid. Compare offers by their fixed part first.',
    open: 'Variable pay is real money only when it is paid. Fixed pay is what you can rely on for rent and EMIs. A good question is not "how much variable" but "how is it decided and how often is it paid in full".',
    pre: [{
      t: 'table', title: 'Questions to ask about a variable component',
      head: ['Ask', 'Why it matters'],
      rows: [
        ['How is it calculated?', 'Individual, team or company results change the risk.'],
        ['What was the average payout for this role in past years?', 'Shows the realistic number, not the maximum.'],
        ['When is it paid and is there a joining-date rule?', 'Some pay only if you are still employed at the payout date.'],
        ['Is it counted inside the CTC?', 'If yes, your guaranteed pay is lower than the headline.'],
        ['Can it be reduced during the year?', 'Ask in writing if possible.'],
      ],
    }],
    demo: [
      say('How you can ask', `"Could you tell me how the variable component is calculated, and what percentage of the target
people in this role usually receive? Also, is it paid only if I am still employed on the payout date?"`),
    ],
    weak: ['Counts the maximum variable as guaranteed income.', 'Does not ask how it is measured.', 'Signs without seeing a sample.'],
    strong: ['Plans with fixed pay only.', 'Asks about calculation, timing and history.', 'Compares offers on fixed pay first, then variable.'],
    mistake: 'Adding variable pay into your monthly budget. If the target is missed or the company changes the plan, the amount can be lower or zero. Plan with fixed, treat variable as a bonus.',
    keys: ['Fixed is for planning; variable is a possible extra.', 'Ask the calculation, history and payout conditions.', 'Get terms in writing.', 'Compare on guaranteed pay.'],
    followups: ['Would you pick 10 lakh fixed or 8 lakh fixed plus 3 lakh variable?', 'What if the variable is cut after you join?', 'What is a retention bonus?'],
  }),

  Q({
    id: 'hr-esops-and-rsus-for-freshers',
    q: 'The offer includes ESOPs or RSUs. What are they, and how should a fresher value them?',
    level: 'hard', kind: 'scenario', round: 'managerial',
    companies: ['google', 'microsoft', 'amazon', 'atlassian', 'uber', 'early-startup', 'growth-startup', 'ai-startup'],
    mins: 5,
    tags: ['pay', 'equity', 'esop', 'rsu'],
    short: 'Both are a share of the company given over time. RSUs in a listed company can be sold once vested, so they are close to cash. ESOPs in an unlisted startup are options to buy shares at a fixed price, and they are worth something only if the company grows and there is a way to sell. Value RSUs at a discount and startup ESOPs at close to zero in your budget.',
    open: 'RSUs (restricted stock units) are shares that become yours on a schedule, called vesting. ESOPs (employee stock options) are the right to buy shares at a set price later. The key difference for a fresher is liquidity: can you actually sell, and when?',
    pre: [{
      t: 'table', title: 'RSU versus ESOP in simple terms',
      head: ['Point', 'RSU (usually listed companies)', 'ESOP (usually startups)'],
      rows: [
        ['What you get', 'Shares delivered as they vest', 'Option to buy shares at a fixed price'],
        ['Can you sell?', 'Usually yes, once vested', 'Often only at an exit, a buyback or a listing'],
        ['Main risk', 'Share price moves', 'Company may never exit, and options may expire'],
        ['Tax', 'Rules differ; check current rules', 'Rules differ; check current rules'],
      ],
    }],
    demo: [
      say('Questions to ask', `"How many units or options are in my grant, and over how many years do they vest?
Is there a one-year cliff? What is the exercise price and the expiry period after I leave?
Is there any way to sell before an exit? Could I see the grant document?"`),
    ],
    weak: ['"4 lakh of ESOPs" added to the salary as if it is cash.', 'Never asks about vesting or exit.', 'Takes a much lower salary for ESOPs in a company with no funding.'],
    strong: ['Asks about vesting, cliff, exercise price and exit.', 'Values startup ESOPs as a possible bonus, not as income.', 'Checks current tax rules before deciding.'],
    mistake: 'Counting the paper value of equity as part of your salary. It can be worth a lot, or nothing. Take a decision on the cash part first, then treat equity as an upside.',
    keys: ['Vesting and cliff decide when it is yours.', 'Listed RSUs are close to cash; startup ESOPs are not.', 'Ask about exercise price and expiry after you leave.', 'Check current tax rules.'],
    followups: ['What is a vesting cliff?', 'What happens to your options if you leave in year two?', 'Would you take a lower salary for equity?'],
  }),

  Q({
    id: 'hr-joining-bond-what-to-check',
    q: 'A company asks you to sign a joining bond or training-cost recovery agreement. What do you check before signing?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcltech', 'techmahindra', 'capgemini', 'agency'],
    mins: 4,
    tags: ['pay', 'bond', 'agreement', 'joining'],
    short: 'Read the whole document and check five things: the duration, the amount, the exact trigger, what the company must provide in return, and what happens if the company ends your job. Ask for a copy before the joining date, ask questions in writing, and do not sign something you do not understand. Never pay to join.',
    open: 'A bond is a legal contract, so treat it like one. Do not decide in the room. Take the draft home and read it slowly. This question is different from "are you comfortable with a bond": here the offer is on the table and the document is in your hand.',
    pre: [{
      t: 'table', title: 'Bond checklist',
      head: ['Check', 'What to look for'],
      rows: [
        ['Duration and amount', 'Is the amount reasonable and does it reduce over time?'],
        ['Trigger', 'Does it apply only to resignation, or also to termination or project change?'],
        ['What you receive', 'Is the training or sponsorship described in writing?'],
        ['Documents', 'Are original certificates held? Ask what the law and company policy say; check current rules.'],
        ['Exit terms', 'Notice period, pro-rata recovery, and no recovery if the company ends your job.'],
      ],
    }],
    demo: [
      say('Words you can say', `"Thank you for the offer. Could you please share the service agreement before the joining date?
I would like to read the duration, the recovery amount and the conditions. If I have questions, may I send them to you by email?"`),
    ],
    weak: ['Signs on the first day without reading.', 'Argues about the bond with HR without reading the terms.', 'Pays an upfront fee for a job offer.'],
    strong: ['Reads and asks questions in writing.', 'Checks the trigger and exit terms.', 'Asks a trusted senior or a lawyer if anything is unclear.'],
    mistake: 'Treating the bond as a formality. If you resign early without understanding it, the recovery claim can be large. Also, a genuine employer does not ask you to pay money to get a job.',
    keys: ['Get the draft early and read all of it.', 'Check duration, amount, trigger and exit terms.', 'Questions go in writing.', 'Terms and law change, so check current rules.'],
    followups: ['What would you do if you want to leave in year one?', 'Would you accept a bond in a startup?', 'Is it normal for a company to hold your original certificates?'],
  }),

  Q({
    id: 'hr-notice-period-and-buyout',
    q: 'What is your notice period, and can it be reduced or bought out?',
    level: 'medium', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'infosys', 'accenture', 'capgemini', 'amazon', 'swiggy', 'flipkart', 'growth-startup'],
    mins: 3,
    tags: ['pay', 'notice-period', 'buyout'],
    short: 'State the exact notice from your appointment letter. Then say honestly what is possible: some employers allow early release, some accept a buyout (you pay the remaining days), and some need the full period. Offer a clear handover plan, and promise only what your current employer will agree to in writing.',
    open: 'Hiring teams ask this to plan the joining date. Give the contractual number first. Then explain the options: negotiate an early release with your manager, offer a handover plan, or check whether a buyout is possible in your contract.',
    pre: [{
      t: 'diagram', kind: 'flow', title: 'How a notice period can be shortened',
      steps: [
        { label: 'Read your letter', sub: 'Notice days, buyout clause', tone: 'violet' },
        { label: 'Resign formally', sub: 'In writing, with a date', tone: 'cyan' },
        { label: 'Ask for early release', sub: 'Offer handover plan', tone: 'amber' },
        { label: 'Get it in writing', sub: 'Last working day, relieving', tone: 'green' },
      ],
    }],
    demo: [
      say('Sample answer', `"My notice period is 60 days as per my appointment letter. I will ask my manager about early release,
and I can offer a handover document and a knowledge transfer in the first month. A buyout may also be possible,
and I will confirm that with HR after I resign. I will update you on the final last working day as soon as I have it in writing."`),
    ],
    weak: ['"I can join next week" without checking the contract.', 'Resigns and leaves without serving the period.', 'Promises a date that depends on a manager who has not agreed.'],
    strong: ['Quotes the exact notice from the letter.', 'Lists realistic options: early release, buyout.', 'Offers a handover plan.'],
    mistake: 'Promising a short joining date and then failing to deliver. It damages trust with the new company, and skipping the notice period can affect your relieving letter and experience records.',
    keys: ['Know your contractual notice.', 'Early release and buyout depend on the employer; check your letter.', 'Offer a handover.', 'Share only dates you can confirm.'],
    followups: ['What if your employer refuses early release?', 'Who pays for a buyout?', 'Can you join part-time before the notice ends?'],
  }),

  Q({
    id: 'hr-counter-offer-from-current-employer',
    q: 'Your current employer makes a counter-offer after you resign. What do you do?',
    level: 'hard', kind: 'scenario', round: 'managerial',
    companies: ['amazon', 'google', 'meta', 'flipkart', 'phonepe', 'cognizant', 'accenture', 'growth-startup'],
    mins: 4,
    tags: ['pay', 'counter-offer', 'decision'],
    short: 'Pause and ask why you were looking in the first place. If money was the only reason and the counter fixes it for the long term, you may stay; if the reasons were growth, work or manager, money rarely fixes them. Decide with a clear list, and treat the new company with respect either way.',
    open: 'A counter-offer is flattering, and that is the danger. Go back to the reasons you started looking. If the counter solves those reasons with real changes in role and growth, it is worth considering. If it is just more money to keep you quiet, think carefully.',
    pre: [{
      t: 'table', title: 'Decision table',
      head: ['Why you wanted to leave', 'Does a counter-offer fix it?'],
      rows: [
        ['Pay below market', 'Possibly, if the raise is real and written.'],
        ['No growth or boring work', 'Only if the role and projects change in writing.'],
        ['Manager or culture problems', 'Rarely.'],
        ['Better opportunity elsewhere', 'Compare the two roles honestly.'],
      ],
    }],
    demo: [
      say('Words to the current manager', `"Thank you, I really appreciate that you want me to stay. I resigned after a lot of thought, mainly because
I wanted to work on larger systems. If that can change in a clear, written way, I am happy to discuss. Otherwise I will continue with my decision."`),
    ],
    weak: ['Accepts instantly because the raise is big, without checking the real reasons.', 'Uses a fake resignation to get a raise.', 'Ghosts the new employer.'],
    strong: ['Reviews the original reasons with a calm head.', 'Gets any promise in writing.', 'Informs the new company politely and early if changing the decision.'],
    mistake: 'Resigning only to get a raise. It damages trust on both sides. Also, accepting a counter-offer after a signed offer elsewhere affects your credibility with a company that closed a hiring seat for you.',
    keys: ['Return to why you wanted to leave.', 'Money rarely solves growth or culture problems.', 'Get every promise in writing.', 'Be professional with both companies.'],
    followups: ['What if the new company has already given you a joining date?', 'Have you ever used an offer to get a raise?', 'What if your manager is upset that you resigned?'],
  }),

  Q({
    id: 'hr-two-offers-need-time',
    q: 'You have two offers and need more time to decide. How do you handle it?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['google', 'microsoft', 'adobe', 'zomato', 'meesho', 'cred', 'ai-startup', 'early-startup'],
    mins: 4,
    tags: ['pay', 'offers', 'decision'],
    short: 'Ask each company for a reasonable extension politely and with a date, and tell the other company about the timeline if it helps. Compare the offers with a simple table: fixed pay, learning, team, stability and growth. Decide by the deadline, and thank the company you decline.',
    open: 'Asking for time is normal, but ask early and give a date. Meanwhile, replace the gut feeling with a table of the things that matter to you. Then decide and respond promptly to both companies.',
    pre: [{
      t: 'table', title: 'Fictional decision table (score 1 to 5)',
      head: ['Factor', 'Offer A', 'Offer B'],
      rows: [
        ['Fixed pay (monthly)', '4', '3'],
        ['Learning and mentors', '3', '5'],
        ['Team and manager (spoke to them)', '3', '4'],
        ['Stability and notice terms (bond, probation)', '5', '3'],
        ['Location and commute', '4', '2'],
      ],
    }],
    demo: [
      say('Asking for time', `"Thank you again for the offer. I am very interested, and I am finishing a final conversation with
another company. Could I please have until next Wednesday to confirm? I will reply by then, whatever my decision."`),
    ],
    weak: ['Asks for two weeks without a reason and goes silent.', 'Accepts both and decides on the joining day.', 'Chooses only by the highest number.'],
    strong: ['Asks politely with a specific date.', 'Uses a table to compare the offers.', 'Informs the other company quickly.'],
    mistake: 'Accepting two offers and hoping one falls away. Each company holds a seat for you, and doing this hurts the next candidate and your reputation.',
    keys: ['Ask for time with a date.', 'Compare on pay, learning, team, stability and location.', 'Reply to both by the deadline.', 'Decline kindly.'],
    followups: ['What if one company will not give you more time?', 'How do you weigh learning against pay?', 'Would you talk to your future team before deciding?'],
  }),

  Q({
    id: 'hr-join-in-two-weeks-notice-60',
    q: 'We need you to join in two weeks, but your notice period is 60 days. What do you do?',
    level: 'hard', kind: 'scenario', round: 'managerial',
    companies: ['accenture', 'capgemini', 'wipro', 'hcltech', 'flipkart', 'swiggy', 'agency', 'growth-startup'],
    mins: 4,
    tags: ['pay', 'notice-period', 'joining'],
    short: 'Be honest that the date depends on your employer. Offer a plan: ask for early release, propose a buyout if allowed, and give the new company a realistic date or a range. Do not leave without the relieving letter, and do not promise something you cannot control.',
    open: 'Both sides have a problem to solve. The new company needs a start date, your current employer needs a proper handover. Your job is to make an honest plan and speak to both.',
    demo: [
      steps([
        ['Tell the new company the truth', '"My contract says 60 days. I will ask for early release and tell you the real date by Friday."'],
        ['Resign in writing', 'Do it first, with a clear last day requested.'],
        ['Offer a handover', 'A document, a demo, and a named person to take over.'],
        ['Check the buyout clause', 'If allowed, ask HR about the cost and process.'],
        ['Agree the final date in writing', 'Then inform the new company.'],
      ]),
      say('What to say to the new company', `"I want to join as early as I can. My notice is 60 days, and I am requesting early release with a full handover.
I expect to have a confirmed last day within a week, and I will share it immediately. Could you check
whether a later start, like the first of next month, works from your side?"`),
    ],
    weak: ['Agrees to two weeks and then fails.', 'Stops going to work to force a release.', 'Hides the notice period from the new company.'],
    strong: ['Honest about the constraint.', 'Proposes concrete steps and a date for an update.', 'Protects the relieving letter and the relationship.'],
    mistake: 'Abandoning your current job. It can lead to a missing relieving letter, a recovery claim and a failed background check, all of which follow you to the next company.',
    keys: ['Honest date, honest process.', 'Resign formally and offer a handover.', 'Ask about early release and buyout.', 'Always secure the relieving letter.'],
    followups: ['What if the new company will not wait?', 'What if your manager asks you to stay for a critical release?', 'Is it ethical to ask the new company to wait?'],
  }),

  Q({
    id: 'hr-salary-non-negotiable-for-freshers',
    q: 'The HR says the salary is non-negotiable for freshers. What do you do?',
    level: 'easy', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcltech', 'techmahindra', 'capgemini', 'accenture'],
    mins: 3,
    tags: ['pay', 'freshers', 'negotiation'],
    short: 'Accept that the band is fixed, and do not argue. Ask about things that can move: a different role or profile within the same intake, the review cycle, training and certification support, and joining dates. Then judge the offer on learning and growth and decide calmly.',
    open: 'In large fresher hiring drives, the pay is usually the same for a whole batch, and arguing wastes goodwill. Instead, ask good questions about the things that are in the HR and manager hands.',
    pre: [{
      t: 'table', title: 'What can still be asked when base pay is fixed',
      head: ['Topic', 'Example question'],
      rows: [
        ['Role or profile', '"Is there a higher-band profile that I can qualify for through an assessment?"'],
        ['Review cycle', '"When is the first appraisal, and what is it based on?"'],
        ['Training and learning', '"Is there certification support or time for learning?"'],
        ['Location and joining', '"Can the location or joining date be adjusted?"'],
      ],
    }],
    demo: [
      say('How to ask politely', `"Thank you for explaining. I understand the fresher band is standard. Could you tell me
if there is a higher-profile track that I can apply for, and when the first performance review happens?"`),
    ],
    weak: ['Argues that a friend got more at another company.', 'Rejects the offer without checking the profile.', 'Accepts silently and feels resentful.'],
    strong: ['Respects the policy.', 'Asks about role, review and learning.', 'Makes a calm decision.'],
    mistake: 'Making it personal or comparing with other companies in an aggressive way. It rarely changes a fixed band and can hurt your first impression.',
    keys: ['Respect fixed bands.', 'Ask about profile, review cycle and learning.', 'Compare offers on growth too.', 'Stay polite.'],
    followups: ['What would make you take a lower-paying fresher offer?', 'How do you increase pay quickly after joining?', 'Would you join and switch after one year?'],
  }),

  Q({
    id: 'hr-accepted-offer-then-better-offer',
    q: 'You accepted an offer, and then a better one arrives. What is the honest way to handle it?',
    level: 'hard', kind: 'scenario', round: 'managerial',
    companies: ['tcs', 'cognizant', 'accenture', 'amazon', 'microsoft', 'razorpay', 'early-startup', 'growth-startup'],
    mins: 5,
    tags: ['pay', 'offer', 'ethics', 'decision'],
    short: 'A signed commitment matters, so pause and think about whether you truly want to change. If you do, tell the first company early, personally and respectfully, apologise, and avoid last-minute silence. Check the offer letter for any penalty, and know that reneging costs reputation. If the difference is small, honour your word.',
    open: 'There is no perfect answer, only the least harmful path. Companies do plan with your acceptance, and other candidates may have been rejected. So the honest route is early, direct and respectful communication, and a decision made only if the gap is truly important to your career.',
    demo: [
      steps([
        ['Check the gap', 'Is the new offer clearly better in role, growth or pay, or just a little more money?'],
        ['Read your first letter', 'Look for conditions, a joining bonus to repay or a bond.'],
        ['Decide fast', 'Every day of delay makes it harder for the first company.'],
        ['Tell them directly', 'A phone call to your recruiter, followed by an email.'],
        ['Accept the consequences', 'They may be upset, and you may not be considered again.'],
      ]),
      say('The call', `"Hi Neha, I need to share something difficult. After I accepted your offer, I received another one
for a role that is a very big step for my career, and I have decided to take it. I am sorry for the inconvenience, and
I wanted to tell you immediately so that you can reach out to other candidates. Thank you for your time."`),
    ],
    weak: ['Avoids the recruiter and does not show up on the joining day.', 'Uses the new offer to bargain with the first company, having already accepted.', 'Accepts both and hopes it works out.'],
    strong: ['Decides early and communicates directly.', 'Apologises without making excuses.', 'Thinks about the long-term effect on reputation.'],
    mistake: 'Silence. A no-show hurts the recruiter, the team and other candidates, and your name stays in the hiring records. A respectful early call is the kind way to break a commitment.',
    keys: ['A small pay gap rarely justifies breaking your word.', 'If you must change, tell them early and personally.', 'Check the letter for penalties.', 'Expect some consequences.'],
    followups: ['What gap would justify changing your mind?', 'What if the first company has paid a joining bonus?', 'Would you work with someone who did this to you?'],
  }),

  Q({
    id: 'hr-what-to-ask-before-accepting-offer',
    q: 'What do you check and ask before accepting an offer?',
    level: 'easy', kind: 'scenario', round: 'managerial',
    companies: ['tcs', 'infosys', 'wipro', 'google', 'amazon', 'flipkart', 'growth-startup', 'ai-startup'],
    mins: 4,
    tags: ['pay', 'offer', 'checklist'],
    short: 'Check the offer in writing: fixed and variable pay, role and location, joining date, probation, notice period, bond, benefits and the background verification process. Then ask about the team, the first six months and the growth path. Accept only after the details are in a signed letter.',
    open: 'Never accept on a phone call alone. A signed offer letter is the only thing that counts, and a short checklist will catch problems while it is still easy to fix them.',
    pre: [{
      t: 'table', title: 'Offer checklist',
      head: ['Area', 'What to confirm in writing'],
      rows: [
        ['Pay', 'Fixed, variable, joining bonus, review date, a sample payslip'],
        ['Role', 'Job title, team, technology, location, remote or hybrid policy'],
        ['Dates', 'Joining date, probation length, notice period during and after probation'],
        ['Agreements', 'Bond, training recovery, non-compete or notice terms'],
        ['Benefits', 'Insurance, leave, relocation help, learning budget'],
        ['Process', 'Documents needed, background check, what happens if it is delayed'],
      ],
    }],
    demo: [
      say('Questions to ask the HR or manager', `"Could you share the full offer letter with the salary breakup and a sample payslip?
Which team will I join, and what will I work on in the first six months?
What is the probation period, the notice period and is there any service agreement?"`),
    ],
    weak: ['Accepts by phone and checks details later.', 'Looks only at the headline CTC.', 'Never asks about the team or role.'],
    strong: ['Reads the entire letter.', 'Asks about role, team and growth.', 'Confirms dates, terms and benefits in writing.'],
    mistake: 'Resigning from your current job before you hold a signed offer and a confirmed joining date. Offers can be delayed or withdrawn, and you may be left with nothing.',
    keys: ['Get it in writing before you act.', 'Check pay, role, dates, agreements and benefits.', 'Ask about the team and the first six months.', 'Resign only after you hold the signed letter.'],
    followups: ['What if the joining date keeps moving?', 'What would you do if the role is different from what was discussed?', 'How do you check if a company is genuine?'],
  }),

  // ---------------------------------------------------------------- REFERRAL
  Q({
    id: 'hr-ask-stranger-for-referral',
    q: 'How do you ask someone you barely know for a referral?',
    level: 'medium', kind: 'scenario', round: 'screening',
    companies: ['google', 'amazon', 'microsoft', 'flipkart', 'razorpay', 'cred', 'growth-startup', 'ai-startup'],
    mins: 4,
    tags: ['referral', 'networking', 'outreach'],
    short: 'Keep the first message short, specific and easy to say no to. Introduce yourself in one line, name the exact role, show one proof of work, and ask for advice or a look at your profile before asking for a referral. Make it easy by attaching your resume and the job link.',
    open: 'A stranger owes you nothing, so your message must earn a minute of their time. Be specific, be brief and be useful to them. A referral is a favour that puts their name on your profile, so earn some trust first.',
    demo: [
      say('Message you can adapt', `Hi Karthik, I am Priya, a final-year student from a tier-3 college in Nashik. I saw that you work on the
payments team at XYZ. I am applying for the Software Engineer role (job ID 1234) and built a small
payment-split app in Node.js (link). If you think my profile is a fit, would you be open to referring me?
If not, even a short tip on how to improve my resume would help a lot. Resume attached. Thank you for your time.`),
      steps([
        ['Research first', 'Read their profile and the job post. Be sure the role is a real match.'],
        ['Short message', 'Under 100 words, one clear ask.'],
        ['Proof of work', 'One link to a project or a profile.'],
        ['Easy exit', 'Make it fine for them to say no.'],
      ]),
    ],
    weak: ['"Hi sir, please refer me" with no context.', 'Sends the same message to 50 people.', 'Asks for a referral for a role that does not fit.'],
    strong: ['Specific job and a reason.', 'One piece of proof.', 'Polite, short and easy to decline.'],
    mistake: 'Opening with a request for a referral and nothing else. A better first ask is often advice or a quick look at your profile. The referral can follow naturally.',
    keys: ['Short, specific, easy to refuse.', 'Attach resume and job link.', 'Show one real piece of work.', 'Thank them whatever the answer.'],
    followups: ['What if they do not reply?', 'How many people would you message for one role?', 'Would you offer anything in return?'],
  }),

  Q({
    id: 'hr-prepare-when-friend-refers-you',
    q: 'A friend offers to refer you. What do you prepare so you do not waste their goodwill?',
    level: 'easy', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'infosys', 'cognizant', 'flipkart', 'swiggy', 'zomato', 'early-startup', 'growth-startup'],
    mins: 3,
    tags: ['referral', 'preparation', 'friends'],
    short: 'Make it easy for your friend: a clean resume tailored to the role, the job ID, a short note about your strengths, and some practice on the usual interview rounds before the referral goes in. A referral gets you noticed, but your preparation decides whether your friend is glad to have referred you.',
    open: 'A referral puts your friend\'s credibility behind you. If you go in unprepared, they can look careless. Do your homework first, and send everything in one tidy message.',
    pre: [{
      t: 'table', title: 'Referral pack to send your friend',
      head: ['Item', 'Example'],
      rows: [
        ['Resume (PDF, one page)', 'Tailored to the role, no spelling errors'],
        ['Job link and ID', 'Copy from the careers page'],
        ['Three-line summary', 'Skills, one project, why this team'],
        ['Links', 'GitHub, portfolio or LinkedIn that work'],
        ['Preparation status', 'Topics you have covered and mock interviews done'],
      ],
    }],
    demo: [
      say('Message to your friend', `"Thanks a lot for offering to refer me. Here is my resume and the job link (ID 5678). In short, I have worked on a
Spring Boot inventory app and solved around 150 DSA problems. I have also done two mock interviews. Please let me know
if the resume needs anything changed before you submit it."`),
    ],
    weak: ['Sends an old resume with no job link.', 'Starts preparing only after the referral goes in.', 'Expects the friend to coach you through everything.'],
    strong: ['Sends a complete, tailored pack.', 'Has prepared before the referral.', 'Asks for feedback on the resume.'],
    mistake: 'Treating the referral as the finish line. It only opens a door. If you fail badly, your friend gets the impression you did not respect their effort.',
    keys: ['Prepare before the referral, not after.', 'Send a tidy pack in one message.', 'Tailor the resume to the role.', 'Thank your friend and share the result.'],
    followups: ['What if your friend suggests a different role?', 'How do you thank a referrer?', 'What if you are not ready yet?'],
  }),

  Q({
    id: 'hr-referrer-says-cannot-refer',
    q: 'The person says they cannot refer you. How do you respond?',
    level: 'easy', kind: 'behavioural', round: 'screening',
    companies: ['amazon', 'google', 'microsoft', 'swiggy', 'phonepe', 'infosys', 'growth-startup', 'early-startup'],
    mins: 2,
    tags: ['referral', 'rejection', 'professionalism'],
    short: 'Thank them warmly and do not push. People refuse for many reasons: policy, no openings, not knowing you well enough. Ask if they can suggest another contact or a tip, and stay in touch. A graceful reply keeps the door open for later.',
    open: 'A no is not about you most of the time. Some companies limit referrals, some people only refer colleagues they have worked with, and some simply do not know your work. A polite reply protects the relationship.',
    demo: [
      say('Reply you can send', `"Thank you for letting me know, Karthik, and for your time. I understand completely.
If you know anyone on a team that is hiring, or if there is anything on my resume you would change, I would be grateful for a tip.
I will keep working on my skills and hope to stay in touch."`),
    ],
    weak: ['Pushes again and again.', 'Shows irritation or sends a rude reply.', 'Never replies and disappears.'],
    strong: ['Thanks them and accepts.', 'Asks for one small tip or a contact.', 'Keeps the relationship alive.'],
    mistake: 'Taking it personally and arguing. Pressure turns a polite refusal into a permanent one, and the person may warn others.',
    keys: ['Thank them and stay gracious.', 'Ask for advice instead of pressing.', 'Apply directly in the meantime.', 'Keep in touch for later.'],
    followups: ['Would you still apply without a referral?', 'How do you find another referrer?', 'What would you improve before asking again?'],
  }),

  Q({
    id: 'hr-behave-in-interview-after-referral',
    q: 'You applied through a referral. How should you behave in the interview?',
    level: 'easy', kind: 'behavioural', round: 'managerial',
    companies: ['tcs', 'wipro', 'accenture', 'microsoft', 'adobe', 'uber', 'ai-startup', 'early-startup'],
    mins: 3,
    tags: ['referral', 'interview', 'conduct'],
    short: 'Act as if there were no referral. Do not name-drop or assume you will pass. Mention the referrer once, if asked, and speak about them with respect. Answer on your own merit, because the interviewers judge you, not your referrer.',
    open: 'The referral got your resume read. After that, the interview is the same for everybody. The best behaviour is humble, prepared and honest about how you heard of the role.',
    demo: [
      say('If asked how you heard about the role', `"A friend, Sameer, who works in the platform team, told me about the opening. He spoke about
the engineering culture, and that is why I applied. I have prepared well, and I am happy to be here."`),
    ],
    weak: ['"Sameer told me I am already selected."', 'Drops names to avoid answering a question.', 'Treats the interview casually.'],
    strong: ['Mentions the referrer briefly and respectfully.', 'Prepares as if there is no safety net.', 'Does not speak badly about other candidates or the process.'],
    mistake: 'Assuming the referral is a guarantee. It leads to weak preparation and an arrogant tone, and interviewers are quick to notice both.',
    keys: ['Same bar as everyone else.', 'Mention the referrer once, kindly.', 'No name-dropping.', 'Prepare fully.'],
    followups: ['What if the interviewer knows your referrer well?', 'What if you do not know the referrer personally?', 'What would you do if you realise you are not a fit?'],
  }),

  Q({
    id: 'hr-refer-friend-responsibly',
    q: 'Your company asks you to refer candidates. How do you refer a friend responsibly, and what if they fail?',
    level: 'medium', kind: 'scenario', round: 'managerial',
    companies: ['tcs', 'infosys', 'cognizant', 'amazon', 'microsoft', 'swiggy', 'razorpay', 'growth-startup'],
    mins: 4,
    tags: ['referral', 'ethics', 'team'],
    short: 'Refer only people whose skills you know and who fit an actual opening. Be honest in your note about what you have seen them do, and tell them that you cannot promise a result. If they fail, support them, do not take it personally and keep the friendship separate from the hiring decision.',
    open: 'A referral spends your credibility, so refer people you can speak about with specifics. Be honest about both their strengths and what you have not seen. After that, step back and let the process work.',
    pre: [{
      t: 'diagram', kind: 'flow', title: 'How a referral travels',
      steps: [
        { label: 'Friend sends resume', sub: 'You check fit', tone: 'violet' },
        { label: 'You submit it in the portal', sub: 'With an honest note', tone: 'cyan' },
        { label: 'Recruiter screens', sub: 'Same bar for all', tone: 'amber' },
        { label: 'Interviews', sub: 'You stay out of it', tone: 'pink' },
        { label: 'Outcome', sub: 'Support them either way', tone: 'green' },
      ],
    }],
    demo: [
      say('Honest note you can submit', `"I worked with Arjun for six months on a college project. He is strong in React and takes feedback well.
I have not seen his backend work, so I cannot comment on that. I think he is a good fit for the frontend role."`),
    ],
    weak: ['Refers anyone who asks, to collect a bonus.', 'Exaggerates the person\'s skills.', 'Turns angry or distant if they fail.'],
    strong: ['Refers only for a real fit.', 'Gives an honest, specific note.', 'Supports the friend after the result.'],
    mistake: 'Promising your friend a job. You do not control the outcome, and a broken promise hurts the friendship. Say clearly: "I can refer you, and the interview is up to you."',
    keys: ['Refer on knowledge, not on pity or bonus.', 'Be honest about what you have not seen.', 'Do not interfere in the process.', 'Support them if they fail.'],
    followups: ['What if the friend asks for interview questions in advance?', 'Would you refer someone you think is not ready?', 'What if the referral bonus tempts you?'],
  }),

  Q({
    id: 'hr-do-referrals-skip-interview',
    q: 'Do referrals mean you can skip the interview? Give an honest answer.',
    level: 'easy', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'google', 'amazon', 'flipkart', 'early-startup', 'ai-startup'],
    mins: 2,
    tags: ['referral', 'myths', 'hiring-process'],
    short: 'Almost never. A referral usually helps your resume get seen and sometimes speeds up the first step, but you still go through the same interviews and tests. In some small startups the process can be shorter, though the bar for skills stays. Treat a referral as a door opener and nothing more.',
    open: 'The honest answer is no. A referral helps with visibility, since many applications are never read closely. It does not replace the technical rounds, and a hiring manager will not hire someone who cannot do the work.',
    pre: [{
      t: 'table', title: 'What a referral usually changes',
      head: ['Stage', 'With a referral', 'Still the same'],
      rows: [
        ['Resume screening', 'More likely to be read quickly', 'Needs a clear, matching resume'],
        ['Interviews', 'Sometimes scheduled sooner', 'Same technical and HR bar'],
        ['Offer', 'No automatic offer', 'Based on performance and budget'],
      ],
    }],
    demo: [
      say('If someone tells you "referral means no interview"', `"A referral helps my application get noticed, but I still expect to go through the normal rounds,
so I am preparing for them as usual."`),
    ],
    weak: ['Skips preparation because of the referral.', 'Believes claims that a paid referral guarantees a job.', 'Pays a stranger for a referral.'],
    strong: ['Understands that skills decide the outcome.', 'Prepares as usual.', 'Uses the referral for visibility.'],
    mistake: 'Paying someone for a referral or a job guarantee. Genuine referrals are free, and a person who promises a job for money is a scam risk.',
    keys: ['A referral opens a door; skills get you through.', 'Same rounds, same bar.', 'Never pay for a referral.', 'Prepare as if you have none.'],
    followups: ['Why do companies value referrals?', 'Have you heard of paid referral scams?', 'Does a referral help more at large or small companies?'],
  }),

  Q({
    id: 'hr-build-network-before-referral',
    q: 'How does a fresher build a professional network before they need a referral?',
    level: 'medium', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'cognizant', 'microsoft', 'adobe', 'atlassian', 'meesho', 'agency', 'growth-startup'],
    mins: 4,
    tags: ['referral', 'networking', 'freshers'],
    short: 'Start early and give before you ask. Share your projects, contribute to open source, attend meetups and college alumni events, ask short questions in communities, and keep a thoughtful LinkedIn profile. Over months, people know your work, and a referral becomes a natural next step.',
    open: 'Networking is not collecting contacts. It is letting a small number of people see your work and your attitude over time. Start while you are a student, when nobody expects anything from you.',
    pre: [{
      t: 'table', title: 'A simple monthly routine',
      head: ['Activity', 'Example'],
      rows: [
        ['Show your work', 'Post one project update or a short write-up each month'],
        ['Join the community', 'A local meetup, a college alumni group, an open-source project'],
        ['Reach out kindly', 'Two thoughtful messages to seniors, asking one specific question'],
        ['Give back', 'Answer a junior\'s question, review a friend\'s resume'],
      ],
    }],
    demo: [
      say('A good message to an alumnus', `"Hi Neha, I am a third-year student from our college. I read your post about moving from support to development.
I am doing the same with a small project in Python. Could I ask you one question: what skill helped you the most in your first year?"`),
    ],
    weak: ['Adds thousands of people and never talks to them.', 'Messages only when a job is open.', 'Sends long, vague messages.'],
    strong: ['Shows work regularly.', 'Builds a few real relationships.', 'Helps others too.'],
    mistake: 'Networking only when you need a job. People can tell, and the connection feels like a transaction. Start before you need anything.',
    keys: ['Start early; give before you ask.', 'Show your work publicly.', 'A few real contacts beat many weak ones.', 'Be consistent over months.'],
    followups: ['How do you network if you are introverted?', 'What would you post on LinkedIn as a fresher?', 'How do you keep in touch without being annoying?'],
  }),

  Q({
    id: 'hr-follow-up-referral-without-pushing',
    q: 'How do you follow up on a referral without being pushy?',
    level: 'easy', kind: 'scenario', round: 'screening',
    companies: ['infosys', 'wipro', 'capgemini', 'amazon', 'uber', 'zomato', 'early-startup', 'ai-startup'],
    mins: 3,
    tags: ['referral', 'follow-up', 'etiquette'],
    short: 'Wait a week or so, then send one short, friendly check-in that makes it easy for them to reply, and ask only if there is any update or anything you can provide. Do not message every day, and do not ask them to chase the recruiter. If there is no reply after two nudges, move on politely.',
    open: 'The referrer does not control the hiring pipeline. A short and polite follow-up respects their time and keeps you in mind, and silence after that is a signal to rest.',
    pre: [{
      t: 'diagram', kind: 'flow', title: 'A reasonable follow-up rhythm',
      steps: [
        { label: 'Referral submitted', sub: 'Thank them', tone: 'violet' },
        { label: 'Wait 7 to 10 days', sub: 'Keep preparing', tone: 'gray' },
        { label: 'One gentle check-in', sub: 'Ask for any update', tone: 'cyan' },
        { label: 'Optional second nudge', sub: 'After 2 weeks', tone: 'amber' },
        { label: 'Move on kindly', sub: 'Apply elsewhere', tone: 'green' },
      ],
    }],
    demo: [
      say('Check-in message', `"Hi Sameer, I hope you are well. Thanks again for referring me for the backend role last week.
If there is any update, I would be glad to know, and please tell me if I can send anything else. No pressure at all."`),
    ],
    weak: ['Messages every day.', 'Asks the referrer to call the recruiter on your behalf.', 'Complains when there is no news.'],
    strong: ['One polite, short message after a week.', 'Offers more information.', 'Accepts silence and continues applying.'],
    mistake: 'Treating the referrer as your personal recruiter. They only submitted your name. Repeated pushing makes them regret referring you.',
    keys: ['Wait about a week.', 'One short friendly message.', 'No daily chasing.', 'Keep applying elsewhere.'],
    followups: ['What if the recruiter has not contacted you after a month?', 'Should you contact the recruiter directly?', 'How do you thank them if you did not get the job?'],
  }),

  Q({
    id: 'hr-find-referrers-tier-3-college',
    q: 'How do you find referrers when you are from a tier-3 college with no alumni at big companies?',
    level: 'medium', kind: 'scenario', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'techmahindra', 'flipkart', 'swiggy', 'early-startup', 'growth-startup'],
    mins: 4,
    tags: ['referral', 'tier-3', 'networking'],
    short: 'Build proof of work first, then go where people see it: open source, hackathons, technical communities, LinkedIn posts about your projects and meetups. Reach out to people who share your background and have made a similar journey. A visible project gives a stranger a reason to help.',
    open: 'Your college name is not the only signal. A good project, a clear write-up and a helpful attitude give a referrer something to point at. Look for people from similar colleges: they remember being in your place.',
    pre: [{
      t: 'table', title: 'Where to find referrers without a college network',
      head: ['Place', 'How to use it'],
      rows: [
        ['Open-source projects', 'Fix a small issue; maintainers notice and remember'],
        ['Hackathons and coding contests', 'Teammates and mentors often become referrers'],
        ['LinkedIn and X posts', 'Share what you built; message people who engage'],
        ['Meetups and tech communities', 'Ask good questions and help others'],
        ['Seniors from similar colleges', 'Message them about their journey'],
      ],
    }],
    demo: [
      say('Message to someone from a similar background', `"Hi Rohan, I saw that you moved from a small college in Indore to your current role. I am in my final year
at a similar college and have built a booking app with Node.js (link). Could I ask for 10 minutes of advice,
or what you would improve on my profile?"`),
    ],
    weak: ['Waits for the college placement cell only.', 'Messages many strangers with "please refer me".', 'Feels it is impossible and stops trying.'],
    strong: ['Builds visible work.', 'Finds people with similar journeys.', 'Asks for advice first, with specifics.'],
    mistake: 'Believing that the college name decides everything. Many candidates are hired from smaller colleges by showing real skills. Direct applications and strong projects also work, so do not depend only on referrals.',
    keys: ['Visible work beats a college name.', 'Look for people with a similar background.', 'Ask for advice before a referral.', 'Keep applying directly too.'],
    followups: ['What project would you build to get noticed?', 'How do you contribute to open source as a beginner?', 'What if nobody replies to your messages?'],
  }),

  Q({
    id: 'hr-reply-to-recruiter-linkedin',
    q: 'A recruiter reached out to you on LinkedIn. How do you reply?',
    level: 'easy', kind: 'scenario', round: 'screening',
    companies: ['accenture', 'capgemini', 'cognizant', 'amazon', 'google', 'razorpay', 'growth-startup', 'agency'],
    mins: 3,
    tags: ['referral', 'recruiter', 'linkedin'],
    short: 'Reply within a day or two, politely, even if you are not interested. If you are interested, thank them, confirm that the role fits, ask for the role details and the pay range, and share your resume. Check that the recruiter and company are genuine, and never share personal documents or pay a fee.',
    open: 'A recruiter message is a free opportunity, so answer it well. Respond promptly, ask the questions you need, and stay safe. Many scams copy this format, so verify before you share anything sensitive.',
    pre: [{
      t: 'table', title: 'Checking a recruiter message',
      head: ['Check', 'Good sign', 'Warning sign'],
      rows: [
        ['Profile', 'Real history, company email domain', 'New profile, no connections'],
        ['Role details', 'Clear title, team and location', 'Vague, "easy work, high pay"'],
        ['Money', 'No fee at any stage', 'Asks for a registration or training fee'],
        ['Documents', 'Resume only at first', 'Asks for ID, bank details early'],
      ],
    }],
    demo: [
      say('Reply when you are interested', `"Hi Anita, thank you for reaching out. The backend role sounds interesting. Could you share the team,
the location and the pay range? My resume is attached. I am available for a call on Thursday or Friday afternoon."`),
      say('Reply when you are not interested', `"Hi Anita, thank you for thinking of me. This role is not the right fit right now, but I would love to
hear about backend openings in the future."`),
    ],
    weak: ['Ignores the message completely.', 'Sends Aadhaar and bank details at once.', 'Replies "send details" with no information about themselves.'],
    strong: ['Replies politely and promptly.', 'Asks about role, team and pay range.', 'Verifies before sharing sensitive documents.'],
    mistake: 'Paying a fee or sharing identity and bank documents with someone who has only messaged you. Real recruiters do not charge candidates.',
    keys: ['Reply within a day or two.', 'Ask for role, team, location and pay range.', 'Verify the recruiter and the company.', 'Never pay and never share sensitive documents early.'],
    followups: ['How do you politely decline an offer to talk?', 'What do you do if the pay range is lower than you expect?', 'How do you keep a recruiter contact for later?'],
  }),
];
