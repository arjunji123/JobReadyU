# Hinglish notes

Every English lecture can have a Hinglish twin. English stays the default and is never edited for this; readers get an
**English / Hinglish** switch at the top of a lecture, but only on lectures that have a twin. No twin means no switch.

Hinglish here means how people talk on WhatsApp: Hindi sentences written in **English letters** (never Devanagari),
technical words left in English.

## Files
`server/content/hinglish/<topic-id>/<lecture-id>.json`: one file per lecture, so many people (or agents) can work in parallel.

1. `node server/content/hinglish/tools.js skeleton <topic-id> <lecture-id>` prints every translatable string in the
   lecture, in the same shape as the English blocks. Code, answers, ids and diagram coordinates are left out on purpose.
2. Save the translated copy as the JSON file above: `{ "title", "summary", "part"?, "blocks": [...] }`.
   `blocks` must have exactly as many entries as the English lecture, in the same order. Use `null` for a block with nothing to translate.
3. `node server/content/hinglish/tools.js check <topic-id>` must report 0 problems.

Anything you leave out falls back to English, so a half-finished lecture is safe to ship.
Quiz options go in the English order; the site moves the right answer the same way it does for English.

## Voice
- Like a friendly senior explaining on WhatsApp: "Ek baar samajh lo", "Ye galti sab karte hain", "Seedhi baat ye hai ki...".
- Keep technical words in English: function, array, database, server, API, deploy, bug, loop, and so on. Do not invent Hindi for them.
- Short sentences. Same meaning and same facts as the English: do not drop or add ideas.
- Keep numbers, names, versions and company names exactly as in English.
- Do not touch inline marks: keep every `code` span exactly, and keep `**bold**`, `*italic*`, `==highlight==`, `__underline__` around the matching words.
- No Devanagari script. No new emojis. No slang that could offend.
- Headings stay short and clear, since they become the table of contents.

## New notes
When a new English lecture is added, add its Hinglish twin the same way. Until then the English lecture works as before.
