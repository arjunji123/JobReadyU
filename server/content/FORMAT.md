# JobReadyU — Notes content format

One file per topic: `server/content/topics/<topic-id>.js` → `export default { id, title, icon, color, desc, level, lectures: [...] }`
(`id` must match an id in `catalog.js` → `plannedTopics`. Keep `title/icon/color/desc` identical to catalog.)

A lecture:
```js
{
  id: 'closures',               // kebab-case, unique inside the topic
  title: 'Closures',            // shown in sidebar; NO "Lecture 1:" prefix (UI numbers them)
  minutes: 14,                  // honest reading time
  part: 'Part 2 · Functions',   // optional; consecutive lectures with same `part` get grouped in sidebar
  summary: 'One-line hook shown on cards.',
  blocks: [ ... ]
}
```

## Inline markup (works in every `text`, `items`, table cell, etc.)
`` `code` ``  **bold**  *italic*  ==highlight==  __scribble underline__

## Blocks (`t` = type)
| t | fields | use for |
|---|---|---|
| `h` | `text` | Section heading (UI builds a table of contents from these) |
| `h3` | `text` | Sub-heading |
| `p` | `text` | Paragraph |
| `list` | `items:[text]`, `ordered?:bool` | Bullets / numbered |
| `callout` | `kind:'tip'\|'warn'\|'info'\|'interview'\|'mistake'\|'remember'`, `title?`, `text` | Boxed highlights |
| `hand` | `text` | Handwritten margin note (human feel — e.g. "Careful: this is the bug I see most often in reviews.") |
| `analogy` | `title?`, `text` | "In real life" analogy card |
| `code` | `lang`, `title?`, `code`, `notes?:[{line:1-based, text}]`, `output?` | Code. `notes` draw arrows from that line to a side explanation. Annotate the important lines (3–8 per block). |
| `codetabs` | `tabs:[{label, lang, code, notes?}]` | Same idea in different forms (Bad/Good, Callback/Promise/async, JS/Python) |
| `compare` | `left:{title,tone?:'bad'\|'good'\|'neutral',items?:[text],lang?,code?}`, `right:{...}` | Side-by-side A vs B |
| `table` | `title?`, `head:[...]`, `rows:[[...]]` | Comparisons / cheat-sheets. Make them *useful*, not decorative. |
| `diagram` | see below | Visual explanations |
| `steps` | `items:[{title,text}]` | Numbered process / walkthrough |
| `cards` | `items:[{icon?,title,text}]` | Small feature grid |
| `qa` | `title?`, `items:[{q,a}]` | Interview questions, click to reveal the answer |
| `quiz` | `q`, `options:[..], answer:index, why` | Interactive MCQ (use 1–3 per lecture, scattered) |
| `keypoints` | `title?`, `items:[text]` | Recap box. End EVERY lecture with one. |

### Diagram kinds (`t:'diagram', kind:..., title?, caption?`)
- `flow`: `steps:[{label, sub?, tone?}]`, `edges?:[label between step i and i+1]`, `direction?:'row'|'col'` — pipelines, request lifecycles
- `seq`: `actors:[names]`, `messages:[{from:i,to:i,text,dashed?:bool}]` — client/server/db conversations, auth flows
- `layers`: `layers:[{label, sub?, tone?}]` (top→bottom) — OSI, architecture stacks, call stack
- `tree`: `root:{label, sub?, children:[...]}` — trees, component hierarchy, file structure, recursion trees
- `cells`: `rows:[{label?, cells:[v...], highlight?:[idx], pointers?:[{index,label}]}]` — arrays, memory, hash buckets, two-pointers, sliding window
- `graph`: `nodes:[{id,label,x,y,tone?}]` (x,y are 0–100 percentages), `edges:[{from,to,label?,directed?:bool}]` — graphs, architectures, state machines
`tone` options: `violet|cyan|pink|amber|green|red|gray`.

## Writing rules (IMPORTANT — this is what makes it good)
1. **In depth, nothing missing.** Cover the topic the way a strong teacher would: what, why, how it works internally, syntax, edge cases, common mistakes, best practices, real-world usage, interview angle.
2. **Human voice, English only.** Simple, friendly, professional English: short sentences, you-address, like a good senior colleague. NO Hindi/Hinglish words anywhere, NO emojis. Warmth comes from phrasing ("Here's the trap most people fall into", "Trust me, you'll thank yourself later"), not from slang. `hand` notes are short margin notes in a human voice. No robotic "In this lecture we will learn". Run `node server/content/lint-language.js <topic-id>` — it must report 0 issues. (Hinglish is never written inside these files. It lives in `hinglish/`: see `hinglish/FORMAT.md`.)
3. **Not newspaper-like.** Never more than ~2 consecutive `p` blocks. Break with a diagram, code, table, callout, hand note, or quiz. Variety per lecture: at least 1 diagram or table, 2+ annotated code blocks (for programming topics), 1 `hand`, 1 `analogy` (where fitting), 1–2 `quiz`, an interview `qa`, and a closing `keypoints`.
4. **Diagrams/tables must be real & unique** — draw the actual mechanism (event loop phases, request lifecycle, B-tree, JWT flow) rather than generic boxes. Tables = cheat-sheets people would screenshot.
5. **Code must be correct and runnable**, modern syntax, realistic names (not foo/bar). Use `notes` to explain *why*, not just *what*. Show `output` when helpful.
6. Lecture length: 12–25 minutes of reading (~1800–3500 words equivalent incl. code). 6–9 lectures per topic, ordered beginner → advanced, each lecture self-contained but building on earlier ones.
7. Facts must be accurate and current (2025–26 best practices). If unsure about a detail, verify with a web search.
8. Escape properly: use template literals for multi-line code; escape backticks/`${` inside them.

Validate with: `node server/content/validate.js <topic-id>` (from repo root).
