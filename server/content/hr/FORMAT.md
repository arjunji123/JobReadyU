# HR round and referral guide: format

Files live in `server/content/hr/parts/<name>.js` and export `export default { chapters: [...], templates: [...] }`.
Either list may be omitted. Check your file with `node server/content/hr/validate.js <name>` (no extension). It must report 0 errors.

## A chapter
```js
{
  id: 'tell-me-about-yourself',     // kebab-case, unique
  order: 3,                          // reading order across ALL files (the brief gives you a range)
  title: 'Tell me about yourself',   // 2-7 words
  summary: 'One line (60-160 chars) that says what the reader will be able to do after reading.',
  minutes: 8,                        // honest reading time, 4-14
  icon: 'user',                      // one of: user, briefcase, target, bulb, flag, mail, lock, clock, compass, check, star, code
  themes: ['intro'],                 // question themes this chapter relates to (see themes.js): intro, motivation, strengths, behavioural, amazon, pay, referral, workplace, ethics, askback
  blocks: [ ... ]                    // same blocks as lecture notes, see server/content/FORMAT.md
}
```
Blocks: `h` (section heading, use 3 to 6 per chapter), `h3`, `p`, `list`, `callout` (kinds: tip, warn, mistake, interview, info), `hand`, `analogy`, `code` (only for message or script text, use lang 'text'), `compare` (good vs bad), `table`, `diagram` (flow, seq, layers, tree, cells, graph), `steps`, `cards`, `qa`, `keypoints`. Inline markup: `code`, **bold**, *italic*, ==highlight==.
Do NOT use `quiz`. Do not repeat a block type three times in a row. Every chapter needs: a clear opening (what and why), at least one `diagram` OR `table`, at least one `compare` (what a weak answer sounds like versus a strong one) or `steps`, a `callout` with a common mistake, example wording the reader can adapt (a `code` block with lang `text` is the best way to show a script), and a closing `keypoints`.
Length: 600 to 1100 words of prose per chapter, not counting scripts.

## A template (a message the reader can copy)
```js
{
  id: 'referral-alumni',
  group: 'referral',                // referral | salary | interview | career
  title: 'Asking a college senior for a referral',
  when: 'One sentence: when to send this, and to whom.',
  subject: 'Optional email subject line, with [placeholders]',   // omit for chat or LinkedIn messages
  body: 'Hi [Name],\n\n...',       // plain text, real line breaks as \n, placeholders in [Square Brackets]
  tips: ['One to three short notes on how to adapt it or what not to change.'],
}
```
Messages must be short enough that a busy person reads them: LinkedIn and chat messages under 90 words, emails under 160 words. No filler praise, no "I hope this finds you well". Always make the ask specific and easy to say yes or no to.

## Content rules
- English only, simple and friendly, like a senior colleague. No Hindi or Hinglish, no emojis. Write for Indian freshers and early-career engineers (campus placements, off-campus, service companies, product companies, startups), but the advice must work anywhere.
- Be honest and practical. No invented statistics, no "studies show", no claims about what a named company does. Where a rule changes by company, say "most companies" or "it depends".
- Never advise lying (fake offers, fake current salary, fake experience). Show the honest way to get the same result.
- Money: explain ideas and how to compute, and say that tax rules and salary components change, so check the current rules or the offer letter. Use clearly marked example numbers (round, fictional).
