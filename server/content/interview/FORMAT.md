# Company interview questions: format

One file per area in `server/content/interview/questions/<area>.js`, exporting an array:
`export default [ { ...question }, { ...question } ];`

```js
{
  id: 'js-closure-counter',        // kebab-case, unique across ALL files. Prefix with the area: js-, react-, dsa-, sql-, sd-, hr-...
  topic: 'javascript',             // an id from server/content/catalog.js (plannedTopics) or 'behavioural'
  lecture: 'closures',             // OPTIONAL. A lecture id inside that topic that teaches this. Find ids: node server/content/interview/lectures.js javascript
  q: 'What is a closure? Where would you use one?',   // the question as an interviewer would ask it. Under 200 characters.
  level: 'easy',                   // easy | medium | hard   (relative to a fresher / 0-3 years candidate)
  kind: 'concept',                 // concept | coding | output | debug | design | sql | scenario | behavioural
  round: 'technical',              // online-test | screening | technical | machine-coding | system-design | managerial
  companies: ['google', 'amazon', 'tcs'],   // 2 to 8 ids from companies.js. See "Tagging companies".
  mins: 4,                         // honest minutes a good candidate needs to answer it out loud (1-30)
  short: 'The answer you would say out loud in 30 seconds. Two to four plain sentences.',
  answer: [ ...blocks ],           // the deep answer. Blocks are the same as the lecture notes. See below.
  followups: ['What is the cost of holding a closure?', '...'],   // 2 to 4 questions the interviewer is likely to ask next
  complexity: { time: 'O(n)', space: 'O(1)' },   // coding questions only
  tags: ['closures', 'scope'],      // OPTIONAL, 1-4 keywords used by search
}
```

## The answer blocks
Same block types as `server/content/FORMAT.md` (`p`, `list`, `callout`, `hand`, `code`, `codetabs`, `compare`, `table`, `diagram`, `steps`, `cards`, `keypoints`) with the same inline markup (`code`, **bold**, *italic*, ==highlight==).
Do NOT use `h` (big heading), `qa` or `quiz` inside answers. Use `h3` for small headings.

A good answer is shaped like this:
1. Open with the direct answer in one or two sentences (the reader already saw `short`, so go one level deeper here: the why and the how it works).
2. Show it: an annotated `code` block, a `codetabs` (JS / Python / Java for algorithm problems), or a real `diagram`.
3. Cover the trap or the edge case with a `callout` (`mistake`, `warn` or `interview`).
4. Finish with what a strong candidate adds: trade-offs, complexity, when not to use it. A `keypoints` block is allowed but not required.

Length: 120 to 450 words including code. Easy concept: short and sharp. Hard design or coding: longer, with a diagram or step walkthrough.
Variety matters: at least a third of the questions in a file should contain a diagram, a table or a compare block. Every coding question has runnable code, with `notes` on the 3 to 6 lines that matter.

## Kinds
- `concept`: explain an idea. `output`: predict the output of a snippet (show the snippet in `code`, the result in `output`, and explain why).
- `coding`: solve a problem. Use `codetabs` with JavaScript, Python and Java (in that order) for DSA problems, and the language of the topic otherwise. Add `complexity`.
- `debug`: find the bug in a snippet. `design`: design a class model, API or system. `sql`: write or explain a query (show the schema in a `table`, the query in `code`).
- `scenario`: "what would you do if..." in production or on a team. `behavioural`: tell me about a time... Use `steps` for the STAR shape and a worked example answer.

## Rounds
`online-test` (aptitude or coding test, usually easier, time-boxed), `screening` (first phone or video round, basics), `technical` (core rounds), `machine-coding` (build a small working system in 60-90 minutes), `system-design` (high-level design, scale), `managerial` (hiring manager, HR, behavioural).

## Tagging companies
The ids are in `companies.js`. Tag a company only where this kind of question is genuinely common in that company's rounds, based on what candidates publicly report and on the company's known style. Never invent a claim like "asked in Google 2024". Rules of thumb:
- DSA problems: bigtech and unicorn mostly. Easy and medium ones also fit service companies' coding tests (tcs, infosys, wipro, cognizant, accenture, capgemini, hcltech, techmahindra) and growth startups.
- OOP, DBMS, SQL, OS, networking, language basics (Java, Python, C++, JavaScript): service companies strongly, plus adobe, microsoft and screening rounds elsewhere.
- Machine coding and low-level design: flipkart, swiggy, razorpay, phonepe, cred, meesho, uber, atlassian, microsoft, adobe, growth-startup.
- System design: bigtech, unicorn, growth-startup, ai-startup (experienced roles).
- Behavioural: amazon (Leadership Principles), meta, google, atlassian (values), everywhere in managerial rounds.
- Practical, build-it-yourself and debugging: stripe, early-startup, growth-startup, agency, ai-startup.
- AI engineering: ai-startup, growth-startup, microsoft, google, meta, amazon, atlassian.
Every file must cover the tiers that fit its topic (a Java file should have plenty of service-company questions; a DSA file should have a spread across all four tiers).

## Language and tone
English only, simple, friendly and professional, like a good senior colleague. No Hindi or Hinglish words, no emojis. Facts must be correct and current. Code must run: test every JavaScript snippet with `node` and every Python snippet with `python3` before you keep it.

## Validate
`node server/content/interview/validate.js <file-name>` must report 0 errors. Fix warnings where they are real problems.
