export default {
  id: 'html-css', title: 'HTML & CSS', icon: '🧱', color: '#fb923c', desc: 'Web ki neev: semantic HTML, Flexbox, Grid, responsive design.', level: 'Beginner',
  lectures: [
{
  id: 'how-browser-renders', title: 'How the Browser Turns HTML into Pixels', minutes: 16, part: 'Part 1 · Foundations',
  summary: 'DOM, CSSOM, render tree, layout, paint, composite — the pipeline behind every page you will ever build.',
  blocks: [
    { t: 'p', text: 'Before you write a single `<div>`, you should know what happens to it. Every performance bug, every "why is my layout jumping" bug, and a good chunk of interview questions come down to one thing: **the rendering pipeline**.' },
    { t: 'h', text: 'From URL to first pixel' },
    { t: 'p', text: 'You type a URL. The browser asks a server for a document. The server replies with plain text — HTML. The browser then has to turn that text into coloured rectangles on your screen. It does this in a fixed series of stages.' },
    { t: 'diagram', kind: 'flow', title: 'The critical rendering path', steps: [
      { label: 'HTML', sub: 'bytes → tokens', tone: 'violet' },
      { label: 'DOM', sub: 'tree of nodes', tone: 'cyan' },
      { label: 'CSSOM', sub: 'tree of styles', tone: 'pink' },
      { label: 'Render tree', sub: 'visible boxes only', tone: 'amber' },
      { label: 'Layout', sub: 'size + position', tone: 'green' },
      { label: 'Paint', sub: 'draw pixels', tone: 'violet' },
      { label: 'Composite', sub: 'stack layers (GPU)', tone: 'cyan' },
    ], edges: ['parse', 'merge with CSS', 'drop display:none', 'geometry', 'colours, text, borders', 'layers'], caption: 'DOM and CSSOM are built in parallel; the render tree needs both.' },
    { t: 'steps', items: [
      { title: 'Parse HTML → DOM', text: 'The parser reads bytes, converts them to tokens (`<p>`, text, `</p>`), then builds nodes and links them into the **Document Object Model** tree.' },
      { title: 'Parse CSS → CSSOM', text: 'Every stylesheet (and `<style>`, and the browser default stylesheet) is parsed into the **CSS Object Model**. Unlike HTML, the browser cannot use a half-parsed stylesheet, because a later rule may override an earlier one.' },
      { title: 'Build the render tree', text: 'Combine DOM + CSSOM. Only nodes that will actually be drawn are kept. `display: none` elements and `<head>` do not make it in. `visibility: hidden` ones do, because they still take space.' },
      { title: 'Layout (reflow)', text: 'Compute exact width, height and x/y of every box. Percentages and `auto` get resolved into real pixels here.' },
      { title: 'Paint', text: 'Turn each box into draw instructions: backgrounds, borders, text, shadows.' },
      { title: 'Composite', text: 'Paint results live on layers. The GPU stacks the layers in the right order. This is why `transform` and `opacity` animations are cheap.' },
    ] },
    { t: 'analogy', title: 'Real life me aise samjho', text: 'Ek building banana socho. HTML = architect ka **structure plan** (kitne kamre, kaun kiske andar). CSS = **interior design** ki file (rang, size, furniture). Layout = contractor naap-tol karta hai. Paint = painter deewar rangta hai. Composite = sab floors ko jod kar building khadi karna.' },
    { t: 'h', text: 'The DOM is not your HTML file' },
    { t: 'p', text: 'People say "HTML is the DOM". Not quite. The HTML file is **text**. The DOM is a **live in-memory object tree** the browser builds from it. The parser also *fixes* mistakes — forget a `</p>` or put a `<tr>` outside a table and the browser quietly repairs it. JavaScript changes the DOM, not the file.' },
    { t: 'code', lang: 'html', title: 'index.html', code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Chai Corner</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <h1>Welcome</h1>
    <p>Fresh <em>masala</em> chai.</p>
    <script src="app.js" defer></script>
  </body>
</html>`, notes: [
      { line: 1, text: 'Without a doctype the browser enters quirks mode and boxes behave like 1990s IE. Always include it.' },
      { line: 2, text: 'lang helps screen readers pick the right voice and helps translation tools.' },
      { line: 4, text: 'Must be early, otherwise text may be decoded wrongly (garbled characters).' },
      { line: 5, text: 'Without this, phones pretend to be ~980px wide and zoom out your page. Mandatory for responsive design.' },
      { line: 7, text: 'A CSS link in the head is render-blocking: the page waits for it, which is what you want (no flash of unstyled content).' },
      { line: 13, text: 'defer: download in parallel, run after the HTML is parsed, keep order.' },
    ] },
    { t: 'diagram', kind: 'tree', title: 'DOM built from that page', root: { label: 'document', children: [
      { label: 'html', children: [
        { label: 'head', children: [{ label: 'meta' }, { label: 'title' }, { label: 'link' }] },
        { label: 'body', children: [{ label: 'h1', sub: '"Welcome"' }, { label: 'p', children: [{ label: '"Fresh "' }, { label: 'em' }] }, { label: 'script' }] },
      ] },
    ] } },
    { t: 'quiz', q: 'Which element is in the DOM but NOT in the render tree?', options: ['An element with visibility: hidden', 'An element with display: none', 'An element with opacity: 0', 'An element with height: 0'], answer: 1, why: '`display: none` removes the box entirely. visibility:hidden and opacity:0 still occupy layout space and so are in the render tree.' },
    { t: 'h', text: 'Blocking: why script and CSS placement matter' },
    { t: 'p', text: 'CSS blocks **rendering** (browser will not paint without it). A classic synchronous `<script>` blocks **parsing** (the parser stops, downloads, runs the script, then resumes) because the script could call `document.write` or read styles. That is why old advice said "put scripts at the bottom".' },
    { t: 'table', title: 'Script loading cheat-sheet', head: ['Tag', 'Download', 'Execution', 'Order kept?', 'Use for'], rows: [
      ['`<script>`', 'blocks parser', 'immediately', 'yes', 'almost never (legacy)'],
      ['`<script defer>`', 'parallel', 'after HTML parsed, before DOMContentLoaded', '**yes**', 'your app code'],
      ['`<script async>`', 'parallel', 'as soon as downloaded', 'no', 'independent scripts (analytics)'],
      ['`<script type="module">`', 'parallel', 'deferred by default', 'yes', 'modern ES modules'],
    ] },
    { t: 'h', text: 'Reflow, repaint, composite — what is expensive?' },
    { t: 'p', text: 'When JavaScript or CSS changes something, the browser re-runs *part* of the pipeline. The earlier the stage it has to restart from, the more it costs.' },
    { t: 'table', title: 'What you change decides how much work the browser redoes', head: ['Change', 'Restarts from', 'Cost', 'Examples'], rows: [
      ['Geometry', 'Layout → Paint → Composite', '🔴 high', '`width`, `height`, `margin`, `top`, `font-size`, adding nodes'],
      ['Looks only', 'Paint → Composite', '🟡 medium', '`color`, `background`, `box-shadow`, `border-radius`'],
      ['Compositor only', 'Composite', '🟢 low', '`transform`, `opacity`'],
    ] },
    { t: 'code', lang: 'js', title: 'layout-thrashing.js', code: `const cards = document.querySelectorAll('.card');

// BAD: read, write, read, write... forces layout every iteration
cards.forEach((card) => {
  const w = card.offsetWidth;        // read  -> forces layout
  card.style.width = w + 10 + 'px';  // write -> invalidates layout
});

// GOOD: batch all reads, then all writes
const widths = [...cards].map((c) => c.offsetWidth);
cards.forEach((c, i) => { c.style.width = widths[i] + 10 + 'px'; });`, notes: [
      { line: 5, text: 'Reading offsetWidth makes the browser compute layout right now so the number is correct.' },
      { line: 6, text: 'Writing then dirties layout again. Loop = many forced layouts = "layout thrashing".' },
      { line: 10, text: 'Read everything first, write after. One layout instead of N.' },
    ] },
    { t: 'hand', text: 'Animate with transform/opacity, not left/top/width. Ye ek line interview me bhi kaam aati hai aur real jank bhi bachati hai.', tone: 'amber' },
    { t: 'callout', kind: 'tip', title: 'See it yourself', text: 'Chrome DevTools → **Performance** tab → record while scrolling. You will see coloured bars: Recalculate Style, Layout, Paint, Composite Layers. The **Rendering** drawer (⋮ → More tools) can flash paint areas live.' },
    { t: 'h', text: 'Other terms worth knowing' },
    { t: 'cards', items: [
      { icon: '⚡', title: 'FOUC', text: 'Flash of unstyled content — page paints before CSS arrives. Prevented by render-blocking CSS in the head.' },
      { icon: '🧮', title: 'Critical CSS', text: 'Inline just the CSS needed for above-the-fold content, load the rest later, for a faster first paint.' },
      { icon: '📏', title: 'CLS', text: 'Cumulative Layout Shift — a Core Web Vital. Images with no width/height cause content to jump when they load.' },
      { icon: '🖼️', title: 'LCP', text: 'Largest Contentful Paint — when the biggest hero image or text block shows. Target under 2.5 s.' },
    ] },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'What is the difference between DOM and CSSOM?', a: 'DOM is the tree representation of HTML structure and content; CSSOM is the tree of all style rules and computed styles. They are combined into the render tree.' },
      { q: 'What is the difference between reflow and repaint?', a: 'Reflow (layout) recalculates sizes and positions and is expensive since it can affect other elements. Repaint redraws pixels when only appearance changes (colour), without geometry change. Every reflow causes a repaint, not vice versa.' },
      { q: 'Why is transform preferred for animation?', a: 'It is handled by the compositor on the GPU in its own layer, skipping layout and paint, so it stays smooth even when the main thread is busy.' },
      { q: 'defer vs async?', a: 'Both download without blocking parsing. defer runs after parsing finishes, in document order. async runs as soon as the file arrives, in any order, so it can interrupt parsing.' },
    ] },
    { t: 'keypoints', items: [
      'HTML → DOM, CSS → CSSOM, together → render tree → layout → paint → composite.',
      'CSS blocks rendering; synchronous JS blocks parsing. Use `defer` for your scripts.',
      'display:none is out of the render tree; visibility:hidden and opacity:0 are in it.',
      'Geometry changes are costly; transform and opacity are cheap.',
      'Always include doctype, charset, lang and the viewport meta tag.',
    ] },
  ],
},
{
  id: 'semantic-html', title: 'Semantic HTML & Document Structure', minutes: 17, part: 'Part 1 · Foundations',
  summary: 'Pick the right element for the job: better accessibility, SEO and maintainable code without a single extra class.',
  blocks: [
    { t: 'p', text: 'HTML is not about how things look. It is about what things **mean**. A `<button>` and a `<div onclick>` can look identical, but only one is focusable, clickable with Enter/Space, and announced as "button" by a screen reader. Choosing the right tag is the cheapest quality upgrade you will ever make.' },
    { t: 'h', text: 'Div soup vs semantic markup' },
    { t: 'compare', left: { title: 'Div soup', tone: 'bad', lang: 'html', code: `<div class="header">
  <div class="nav">
    <div class="link">Home</div>
  </div>
</div>
<div class="main">
  <div class="title">Blog</div>
  <div class="post">...</div>
</div>
<div class="footer">© 2026</div>` }, right: { title: 'Semantic', tone: 'good', lang: 'html', code: `<header>
  <nav>
    <a href="/">Home</a>
  </nav>
</header>
<main>
  <h1>Blog</h1>
  <article>...</article>
</main>
<footer>© 2026</footer>` } },
    { t: 'p', text: 'The right side gives you free landmarks for screen-reader users ("jump to main"), better crawling for search engines, and code that explains itself without reading class names.' },
    { t: 'h', text: 'Page structure elements' },
    { t: 'diagram', kind: 'layers', title: 'A typical page skeleton (top to bottom)', layers: [
      { label: '<header>', sub: 'logo, site title, <nav> with main links', tone: 'violet' },
      { label: '<main>', sub: 'exactly ONE per page: the unique content', tone: 'cyan' },
      { label: '   <article> / <section>', sub: 'self-contained piece  /  themed group with a heading', tone: 'pink' },
      { label: '   <aside>', sub: 'related but tangential: sidebar, ads, pull-quote', tone: 'amber' },
      { label: '<footer>', sub: 'copyright, links, contact', tone: 'green' },
    ] },
    { t: 'table', title: 'Which one do I use?', head: ['Element', 'Meaning', 'Rule of thumb'], rows: [
      ['`<header>`', 'Intro of page or of a section', 'Can appear many times (e.g. inside each `<article>`)'],
      ['`<nav>`', 'Major navigation links', 'Not for every group of links; footer links usually do not need it'],
      ['`<main>`', 'Dominant content', 'One visible `<main>` per page'],
      ['`<article>`', 'Standalone, reusable content', 'Would it make sense in an RSS feed? Blog post, product card, comment'],
      ['`<section>`', 'Thematic group', 'Should have a heading. No heading? Probably a `<div>`'],
      ['`<aside>`', 'Tangentially related', 'Sidebar, glossary, related links'],
      ['`<div>` / `<span>`', 'No meaning', 'Last resort for styling hooks (block / inline)'],
    ] },
    { t: 'hand', text: 'Confusion hota hai article vs section me. Simple test: kya ye content akela copy-paste karke kahin aur chipka sakte ho aur samajh aaye? Haan = article.', tone: 'violet' },
    { t: 'h', text: 'Headings: an outline, not a font size' },
    { t: 'p', text: 'Use `<h1>`–`<h6>` to build a **hierarchy**. One `<h1>` per page is the best practice (the page topic). Never skip levels (`h2` → `h4`) just because you want smaller text; use CSS for size. Screen-reader users navigate by headings, so they are your table of contents.' },
    { t: 'code', lang: 'html', title: 'blog-post.html', code: `<article>
  <header>
    <h2>Why I switched to Grid</h2>
    <p>
      By <a href="/u/riya">Riya</a> ·
      <time datetime="2026-03-14">14 March 2026</time>
    </p>
  </header>

  <figure>
    <img src="grid.png" alt="Diagram of a 3-column grid with a spanning header"
         width="800" height="450" loading="lazy" />
    <figcaption>A 3-column grid with a header spanning all columns.</figcaption>
  </figure>

  <p>Grid makes <mark>two-dimensional layout</mark> simple.</p>
  <blockquote cite="https://example.com">
    <p>Use the right tool for the job.</p>
  </blockquote>
</article>`, notes: [
      { line: 1, text: 'article: this blob could live on its own page or in a feed.' },
      { line: 5, text: 'Real links use <a href>, never click handlers on spans.' },
      { line: 6, text: 'time + datetime gives machines a parseable date, humans see friendly text.' },
      { line: 11, text: 'alt describes the image’s purpose. Decorative images get alt="" (empty, not missing).' },
      { line: 12, text: 'width/height reserve space before load, which prevents layout shift (CLS).' },
      { line: 13, text: 'Native lazy loading for below-the-fold images; do not lazy-load your hero image.' },
      { line: 14, text: 'figcaption ties caption and image together semantically.' },
    ] },
    { t: 'h', text: 'Text-level and content elements you should know' },
    { t: 'cards', items: [
      { icon: '💪', title: '<strong> vs <b>', text: '`strong` = important (screen readers may stress it). `b` = just bold stylistically.' },
      { icon: '✍️', title: '<em> vs <i>', text: '`em` = stress emphasis. `i` = alternate voice, e.g. a technical term or foreign word.' },
      { icon: '📋', title: 'Lists', text: '`ul` unordered, `ol` ordered, `dl/dt/dd` for term–description pairs. Navigation menus are often a `ul` of links.' },
      { icon: '📊', title: 'Tables', text: 'For tabular data only, never layout. Use `thead`, `tbody`, `th scope="col"`, `caption`.' },
      { icon: '🔗', title: 'Links', text: '`target="_blank"` should come with `rel="noopener"` (implied by modern browsers, still good habit).' },
      { icon: '🧩', title: '<details>/<summary>', text: 'Built-in accordion with zero JavaScript and keyboard support.' },
    ] },
    { t: 'code', lang: 'html', title: 'responsive-image.html', code: `<picture>
  <source media="(min-width: 800px)" srcset="hero-wide.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="Students coding at a hackathon"
       width="1200" height="600" />
</picture>

<img
  src="card-480.jpg"
  srcset="card-480.jpg 480w, card-960.jpg 960w, card-1440.jpg 1440w"
  sizes="(min-width: 900px) 33vw, 100vw"
  alt="Laptop with code editor" />`, notes: [
      { line: 1, text: 'picture = art direction and format fallbacks. The browser picks the first matching source.' },
      { line: 4, text: 'The img is still required. It is the fallback and carries alt.' },
      { line: 9, text: 'srcset lists candidates with their real widths (w).' },
      { line: 10, text: 'sizes tells the browser how wide the image will be on screen so it picks the best file before CSS loads.' },
    ] },
    { t: 'quiz', q: 'You need a clickable control that opens a menu. Which is right?', options: ['<div onclick="open()">', '<span class="btn">', '<button type="button">', '<a> with no href'], answer: 2, why: 'Button gives you focus, keyboard activation (Enter/Space) and the right role for free. Use `<a href>` only for navigation.' },
    { t: 'h', text: 'Meta tags, SEO and sharing' },
    { t: 'code', lang: 'html', title: 'head essentials', code: `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>HTML & CSS Notes | JobReadyU</title>
  <meta name="description" content="Learn semantic HTML, Flexbox, Grid." />
  <link rel="canonical" href="https://example.com/html-css" />
  <meta property="og:title" content="HTML & CSS Notes" />
  <meta property="og:image" content="https://example.com/og.png" />
  <link rel="icon" href="/favicon.svg" />
</head>`, notes: [
      { line: 4, text: 'Shown as the tab title and the blue link in Google. Keep it under ~60 chars.' },
      { line: 5, text: 'Often used as the search snippet; ~150 chars.' },
      { line: 6, text: 'Tells search engines which URL is the master copy when duplicates exist.' },
      { line: 7, text: 'Open Graph tags control the preview card on WhatsApp, LinkedIn, Slack.' },
    ] },
    { t: 'callout', kind: 'mistake', title: 'Common beginner mistakes', text: 'Using headings for styling, `<br>` for spacing, tables for layout, missing `alt`, multiple `<main>`, clickable `<div>`s, and putting block elements (`<div>`) inside `<p>` (the browser auto-closes the paragraph, giving surprise results).' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'What is semantic HTML and why does it matter?', a: 'Using elements for their meaning rather than appearance. Benefits: accessibility (landmarks, roles for free), SEO, readability, and built-in browser behaviour (keyboard, focus).' },
      { q: 'Difference between block, inline and inline-block?', a: 'Block takes the full line and respects width/height/margins (div, p). Inline flows within text, ignores width/height and vertical margins (span, a). Inline-block flows inline but accepts width/height.' },
      { q: 'article vs section vs div?', a: 'article: independently distributable content. section: thematic grouping, normally with a heading. div: no meaning, only a styling/script hook.' },
      { q: 'What does the alt attribute do and when should it be empty?', a: 'It is the text alternative for screen readers, broken images and SEO. Decorative images use alt="" so assistive tech skips them. Omitting alt is wrong because the file name gets read.' },
      { q: 'What are the HTML5 doctype and quirks mode?', a: '`<!DOCTYPE html>` triggers standards mode. Missing it triggers quirks mode where legacy box/layout behaviour appears.' },
    ] },
    { t: 'keypoints', items: [
      'Choose elements by meaning: header, nav, main, article, section, aside, footer.',
      'One h1, no skipped heading levels; headings are an outline.',
      'button for actions, a[href] for navigation, never clickable divs.',
      'Every img needs alt (empty for decorative) plus width/height.',
      'Use picture/srcset/sizes for responsive images; lazy-load below the fold.',
    ] },
  ],
},
{
  id: 'forms-accessibility', title: 'Forms & Accessibility Basics', minutes: 18, part: 'Part 1 · Foundations',
  summary: 'Build forms that validate themselves, work with a keyboard and screen reader, and do not frustrate users.',
  blocks: [
    { t: 'p', text: 'Forms are how users give your app data: login, signup, checkout, search. Get them right and you get native validation, mobile keyboards, autofill and accessibility almost for free. Get them wrong and you lose users silently.' },
    { t: 'h', text: 'Anatomy of a good form' },
    { t: 'code', lang: 'html', title: 'signup.html', code: `<form action="/signup" method="post" novalidate>
  <fieldset>
    <legend>Create your account</legend>

    <div class="field">
      <label for="email">Email</label>
      <input id="email" name="email" type="email"
             autocomplete="email" required
             aria-describedby="email-hint" />
      <small id="email-hint">We never share your email.</small>
    </div>

    <div class="field">
      <label for="pw">Password</label>
      <input id="pw" name="password" type="password"
             autocomplete="new-password" minlength="8" required />
    </div>

    <label>
      <input type="checkbox" name="terms" required />
      I accept the terms
    </label>

    <label for="role">I am a</label>
    <select id="role" name="role">
      <option value="">Choose…</option>
      <option>Student</option>
      <option>Fresher</option>
    </select>

    <button type="submit">Sign up</button>
  </fieldset>
</form>`, notes: [
      { line: 1, text: 'method="post" for data that changes things; "get" puts values in the URL (search forms).' },
      { line: 2, text: 'fieldset + legend group related controls. Essential for radio groups.' },
      { line: 6, text: 'label for="id" links text to input: click the label to focus the field, and screen readers announce it.' },
      { line: 7, text: 'type="email" gives a mobile email keyboard and built-in format validation.' },
      { line: 8, text: 'autocomplete lets password managers and autofill work. Helps accessibility too.' },
      { line: 10, text: 'aria-describedby adds the hint to what is read out for this field.' },
      { line: 20, text: 'Wrapping the input inside a label also works with no id needed.' },
      { line: 32, text: 'type="submit" is the default inside a form. Use type="button" for buttons that must NOT submit.' },
    ] },
    { t: 'hand', text: 'Placeholder label nahi hota! Placeholder type karte hi gayab ho jata hai aur contrast bhi kam hota hai. Hamesha visible <label> do.', tone: 'pink' },
    { t: 'h', text: 'Input types and attributes' },
    { t: 'table', title: 'Input cheat-sheet', head: ['Type / attribute', 'What you get'], rows: [
      ['`type="email"`', 'Email keyboard, format check'],
      ['`type="tel"`', 'Number pad on phones, no validation'],
      ['`type="number"`', 'Spinner, `min`, `max`, `step` — poor for IDs/OTPs (use `inputmode="numeric"` with text)'],
      ['`type="date"`, `time`', 'Native pickers'],
      ['`type="search"`', 'Clear button, search semantics'],
      ['`type="file" accept="image/*"`', 'File chooser; add `multiple` for many'],
      ['`type="range"`, `color`', 'Slider, colour picker'],
      ['`required`, `pattern`, `minlength`, `maxlength`', 'Constraint validation, no JS'],
      ['`disabled` vs `readonly`', 'disabled: not focusable AND not submitted. readonly: focusable and submitted'],
      ['`name`', 'Without a name the value is NOT sent to the server'],
    ] },
    { t: 'h', text: 'Built-in validation' },
    { t: 'p', text: 'Browsers validate on submit and show a message. You can style the states using CSS pseudo-classes. A modern tip is `:user-invalid`, which only triggers *after* the user has interacted, so people are not shouted at on page load.' },
    { t: 'code', lang: 'css', title: 'form-states.css', code: `input:user-invalid {
  border-color: #dc2626;
  outline-color: #dc2626;
}
input:user-valid {
  border-color: #16a34a;
}
input:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
input:disabled { opacity: .6; cursor: not-allowed; }`, notes: [
      { line: 1, text: ':user-invalid fires after interaction. The older :invalid fires immediately on an empty required field.' },
      { line: 8, text: ':focus-visible shows the ring for keyboard users, not for mouse clicks.' },
    ] },
    { t: 'callout', kind: 'warn', title: 'Never trust the browser alone', text: 'HTML validation is for **UX**, not security. Anyone can bypass it with DevTools or curl. The server must validate again. You will see this again in the Node and API topics.' },
    { t: 'code', lang: 'js', title: 'custom-validation.js', code: `const form = document.querySelector('form');
const pw = form.elements.password;

form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();
    return;
  }
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  fetch('/signup', { method: 'POST', body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' } });
});

pw.addEventListener('input', () => {
  pw.setCustomValidity(/\\d/.test(pw.value) ? '' : 'Include a number');
});`, notes: [
      { line: 5, text: 'checkValidity runs the browser constraint checks without UI.' },
      { line: 7, text: 'reportValidity shows the native bubbles and focuses the first error.' },
      { line: 11, text: 'FormData collects all named fields in one go.' },
      { line: 17, text: 'setCustomValidity: any non-empty string marks the field invalid; empty string clears it. Forgetting to clear is a classic bug.' },
    ] },
    { t: 'h', text: 'Accessibility (a11y) in practice' },
    { t: 'p', text: 'About 1 in 6 people has a disability. Accessibility also covers a person with a broken wrist using only a keyboard, or someone using a phone in bright sunlight. In India many government and enterprise clients require **WCAG 2.1/2.2 AA**, so this is a hiring-relevant skill, not a nice-to-have.' },
    { t: 'diagram', kind: 'graph', title: 'How assistive tech sees your page', nodes: [
      { id: 'dom', label: 'DOM', x: 10, y: 50, tone: 'violet' },
      { id: 'ax', label: 'Accessibility tree', x: 45, y: 50, tone: 'cyan' },
      { id: 'sr', label: 'Screen reader', x: 85, y: 20, tone: 'green' },
      { id: 'vc', label: 'Voice control', x: 85, y: 50, tone: 'amber' },
      { id: 'sw', label: 'Switch / keyboard', x: 85, y: 80, tone: 'pink' },
    ], edges: [{ from: 'dom', to: 'ax', label: 'role, name, state', directed: true }, { from: 'ax', to: 'sr', directed: true }, { from: 'ax', to: 'vc', directed: true }, { from: 'ax', to: 'sw', directed: true }], caption: 'Browser derives a parallel tree from the DOM. Each node has role + name + state. Semantic HTML fills it correctly for free.' },
    { t: 'cards', items: [
      { icon: '⌨️', title: 'Keyboard', text: 'Everything must work with Tab, Shift+Tab, Enter, Space, Esc and arrows. Test by unplugging your mouse.' },
      { icon: '🎨', title: 'Contrast', text: 'Text 4.5:1 against background (3:1 for large text, 24px or 18.66px bold).' },
      { icon: '🏷️', title: 'Names', text: 'Every control needs an accessible name: label, aria-label, or visible text.' },
      { icon: '🎯', title: 'Target size', text: 'Touch targets at least 24×24 CSS px (WCAG 2.2 AA); aim for 44px.' },
      { icon: '🎬', title: 'Motion', text: 'Respect `prefers-reduced-motion` for animations.' },
      { icon: '📝', title: 'Alt text', text: 'Describe purpose, not "image of". Decorative = empty alt.' },
    ] },
    { t: 'h', text: 'ARIA: the last resort' },
    { t: 'p', text: 'ARIA attributes add meaning where HTML cannot express it, but they change only what assistive tech is told, not behaviour. The first rule of ARIA: **do not use ARIA if a native element exists**. `<button>` beats `<div role="button" tabindex="0">` plus the key handlers you will forget to write.' },
    { t: 'code', lang: 'html', title: 'aria-examples.html', code: `<button aria-label="Close dialog">×</button>

<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>

<div role="alert">Payment failed. Please retry.</div>

<input aria-invalid="true" aria-describedby="err" />
<p id="err">Enter a valid email address.</p>

<a class="skip" href="#main">Skip to content</a>
<main id="main" tabindex="-1">...</main>`, notes: [
      { line: 1, text: 'An icon-only button has no text, so aria-label gives it a name.' },
      { line: 3, text: 'aria-expanded tells assistive tech the open/closed state. Your JS must toggle it.' },
      { line: 6, text: 'role=alert is announced immediately (live region), good for errors.' },
      { line: 8, text: 'Link error text to the input so it is read when the field is focused.' },
      { line: 11, text: 'Skip link lets keyboard users bypass a long header navigation.' },
    ] },
    { t: 'quiz', q: 'Which gives a text input an accessible name in the best way?', options: ['placeholder="Email"', 'A nearby <span>Email</span>', '<label for="email">Email</label>', 'title="Email"'], answer: 2, why: 'A programmatically associated label is the most robust. Placeholder disappears and has weak support; a span has no link to the input.' },
    { t: 'callout', kind: 'tip', title: 'Test fast', text: 'Run Lighthouse (DevTools) or the axe extension for automatic checks (they catch ~30–40% of issues). Then Tab through your page and turn on a screen reader (NVDA on Windows is free, VoiceOver on Mac/iOS) for 5 minutes.' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'How do you make a form accessible?', a: 'Visible labels bound with for/id, fieldset+legend for groups, correct input types, autocomplete, clear error messages linked with aria-describedby, logical tab order, visible focus, sufficient contrast.' },
      { q: 'What is the difference between disabled and readonly?', a: 'Disabled inputs cannot be focused or edited and are not submitted. Readonly inputs can be focused and are submitted but not edited.' },
      { q: 'When should you use ARIA?', a: 'Only when native HTML cannot express the semantics, e.g. custom tabs, combobox, live regions. Prefer native elements; ARIA does not add keyboard behaviour.' },
      { q: 'What is a focus trap and when do you need one?', a: 'Keeping Tab focus inside a modal while it is open and restoring focus on close. The native `<dialog>` element opened with showModal() does this for you.' },
      { q: 'GET vs POST in forms?', a: 'GET appends data to the URL (bookmarkable, cacheable, visible), for searches. POST sends in the body, for changes and sensitive data.' },
    ] },
    { t: 'keypoints', items: [
      'Every input needs a name attribute and a real label; placeholders are hints only.',
      'Use proper input types, autocomplete and constraint attributes for free UX.',
      'Client validation is UX; server validation is security.',
      'Keyboard, contrast, names and focus are the core of accessibility.',
      'Native element first, ARIA second.',
    ] },
  ],
},
{
  id: 'box-model-selectors', title: 'Box Model, Selectors, Specificity & Cascade', minutes: 22, part: 'Part 2 · CSS Core',
  summary: 'Everything is a box. Learn how sizes add up, which selector wins, and why your style "does not work".',
  blocks: [
    { t: 'h', text: 'Everything is a box' },
    { t: 'p', text: 'Every element, even a circle or a line of text, is a rectangular box. Each box has four layers from inside out: **content**, **padding**, **border** and **margin**.' },
    { t: 'diagram', kind: 'layers', title: 'The CSS box model (outside → inside)', layers: [
      { label: 'margin', sub: 'space OUTSIDE the border, transparent, can collapse vertically', tone: 'amber' },
      { label: 'border', sub: 'the visible edge: width, style, colour', tone: 'pink' },
      { label: 'padding', sub: 'space between border and content; shows the background', tone: 'green' },
      { label: 'content', sub: 'text, images; sized by width and height', tone: 'violet' },
    ] },
    { t: 'p', text: 'The nasty surprise: by default `width` sets only the **content** box. Add padding and border and your element grows wider than you asked for.' },
    { t: 'table', title: 'box-sizing changes what width means', head: ['', 'content-box (default)', 'border-box'], rows: [
      ['`width: 200px; padding: 20px; border: 5px solid`', 'Total = 200 + 40 + 10 = **250px**', 'Total = **200px** (content shrinks to 150)'],
      ['Percent widths + padding', 'Overflow trouble', 'Predictable'],
      ['Used by', 'Browser default', 'Every modern reset'],
    ] },
    { t: 'code', lang: 'css', title: 'reset.css', code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

img, video, svg { max-width: 100%; height: auto; display: block; }
input, button, textarea, select { font: inherit; }`, notes: [
      { line: 1, text: 'Apply border-box to everything including pseudo-elements. This is the first thing in most codebases.' },
      { line: 8, text: 'The default 8px body margin is rarely wanted.' },
      { line: 13, text: 'Stops images overflowing their container; display:block removes the small gap under inline images.' },
      { line: 14, text: 'Form controls do not inherit fonts by default. This fixes it.' },
    ] },
    { t: 'h3', text: 'Margin collapsing and other margin facts' },
    { t: 'list', items: [
      '**Vertical margins of adjacent block siblings collapse**: 30px under one box + 20px above the next = a 30px gap (the larger), not 50.',
      'A parent and first/last child margins can collapse through when nothing (padding, border, `overflow`) separates them.',
      'Horizontal margins never collapse. Flex and grid items never collapse either.',
      '`margin: 0 auto` centres a block with a set width. Negative margins are allowed.',
      '`gap` (in flex/grid) is the modern way to space siblings, with no first/last-child hacks.',
    ] },
    { t: 'hand', text: 'Margin collapse ka sabse common bug: child ko margin-top diya aur parent bhi neeche khiskaa. Fix: parent pe padding/border do, ya `display: flow-root` laga do.', tone: 'amber' },
    { t: 'table', title: 'Display values and what they do to the box', head: ['display', 'Starts new line?', 'width / height work?', 'Vertical margin works?'], rows: [
      ['`block`', 'yes', 'yes', 'yes'],
      ['`inline`', 'no', '**no**', 'no (horizontal only)'],
      ['`inline-block`', 'no', 'yes', 'yes'],
      ['`none`', 'removed from layout', '-', '-'],
      ['`flex` / `grid`', 'yes (block-level container)', 'yes', 'yes'],
    ] },
    { t: 'h', text: 'Selectors' },
    { t: 'p', text: 'A selector describes *which elements* a rule applies to. You need to be fluent with these, since they appear in every codebase and every interview.' },
    { t: 'table', title: 'Selector cheat-sheet', head: ['Selector', 'Example', 'Matches'], rows: [
      ['Type', '`p`', 'all `<p>`'],
      ['Class', '`.card`', 'elements with `class="card"`'],
      ['ID', '`#hero`', 'the element with that id'],
      ['Universal', '`*`', 'everything'],
      ['Attribute', '`a[target="_blank"]`, `[href$=".pdf"]`', 'by attribute (`^=` starts, `$=` ends, `*=` contains)'],
      ['Descendant', '`nav a`', 'any `a` inside `nav` at any depth'],
      ['Child', '`ul > li`', 'direct children only'],
      ['Adjacent sibling', '`h2 + p`', 'the `p` immediately after `h2`'],
      ['General sibling', '`h2 ~ p`', 'all later `p` siblings'],
      ['Grouping', '`h1, h2, h3`', 'any of them'],
      ['Compound', '`button.primary:hover`', 'all conditions on the same element'],
    ] },
    { t: 'h3', text: 'Pseudo-classes and pseudo-elements' },
    { t: 'p', text: 'One colon = a **state** of an element (`:hover`, `:focus-visible`, `:first-child`, `:nth-child(2n+1)`, `:not(.x)`, `:disabled`, `:checked`). Two colons = a **virtual element** you can style (`::before`, `::after`, `::placeholder`, `::first-line`, `::selection`, `::marker`).' },
    { t: 'code', lang: 'css', title: 'selectors-in-action.css', code: `/* zebra rows */
tbody tr:nth-child(even) { background: #f6f7f9; }

/* all links except those inside nav */
a:not(nav a) { text-decoration: underline; }

/* external links get an arrow */
a[href^="http"]::after { content: " ↗"; }

/* required field star */
label:has(+ input:required)::after { content: " *"; color: crimson; }

/* last item no border */
.menu li:not(:last-child) { border-bottom: 1px solid #ddd; }`, notes: [
      { line: 2, text: 'nth-child(even) or (2n); odd is (2n+1).' },
      { line: 8, text: '::after needs content to render; it is a real generated box.' },
      { line: 11, text: ':has() is the "parent selector": a label that is directly followed by a required input.' },
    ] },
    { t: 'h', text: 'Specificity: who wins?' },
    { t: 'p', text: 'When two rules target the same property on the same element, the browser needs a tiebreaker. It does not care which rule is longer or which looks more important. It compares **specificity**, scored as a three-part number: (IDs, classes/attributes/pseudo-classes, types/pseudo-elements). Compare left to right, like comparing version numbers.' },
    { t: 'table', title: 'Specificity scoreboard (A, B, C)', head: ['Selector', 'IDs (A)', 'Classes etc. (B)', 'Types (C)', 'Score'], rows: [
      ['`p`', '0', '0', '1', '0,0,1'],
      ['`.card`', '0', '1', '0', '0,1,0'],
      ['`p.card`', '0', '1', '1', '0,1,1'],
      ['`nav ul li a:hover`', '0', '1', '4', '0,1,4'],
      ['`.menu .item.active`', '0', '3', '0', '0,3,0'],
      ['`#hero`', '1', '0', '0', '1,0,0'],
      ['`#hero .title`', '1', '1', '0', '1,1,0'],
      ['inline `style="..."`', 'beats every selector', '', '', '1,0,0,0'],
      ['`!important`', 'overrides normal declarations', '', '', 'wins (unless another !important is stronger)'],
    ] },
    { t: 'callout', kind: 'info', title: 'Zero-specificity helpers', text: '`:where(...)` always counts as 0. `:is()`, `:not()` and `:has()` take the specificity of their most specific argument. `*` and combinators add nothing. `:where` is perfect for resets and library defaults that must be easy to override.' },
    { t: 'quiz', q: 'CSS: `.box p { color: red; }` appears first, then `p.note { color: blue; }`. HTML: <div class="box"><p class="note">. What colour is the text?', options: ['red', 'blue', 'Browser throws an error', 'It depends on the HTML order'], answer: 1, why: 'Both selectors score (0,1,1), a tie. Ties go to the rule that appears **later** in the CSS, so blue wins. HTML order is irrelevant.' },
    { t: 'h', text: 'The cascade: more than specificity' },
    { t: 'p', text: 'Specificity is only one step. The real algorithm, called the **cascade**, decides winners in this order. First difference found decides; later steps are not even looked at.' },
    { t: 'steps', items: [
      { title: 'Origin & importance', text: 'Transition > `!important` user-agent > `!important` user > `!important` author > animations > normal author > normal user > browser default. Note how `!important` reverses the order.' },
      { title: 'Cascade layers', text: 'Within the same origin, `@layer` order decides (covered in the modern CSS lecture). For normal rules, later-declared layers beat earlier; unlayered beats layered.' },
      { title: 'Specificity', text: 'Higher (A,B,C) wins.' },
      { title: 'Order of appearance', text: 'Same everything? The last rule in the source wins.' },
    ] },
    { t: 'h3', text: 'Inheritance and the value pipeline' },
    { t: 'p', text: 'Some properties **inherit** from the parent (`color`, `font-*`, `line-height`, `text-align`, `cursor`, `visibility`) and others do not (`margin`, `padding`, `border`, `background`, `width`). Control it with `inherit`, `initial`, `unset`, `revert`. A value goes through: specified → computed (`em` to px, inherited values filled) → used (layout resolved) → actual.' },
    { t: 'code', lang: 'css', title: 'cascade-debugging.css', code: `.btn { background: teal; padding: 8px 16px; }

/* Why does this not work? */
.toolbar .btn { background: navy; }     /* (0,2,0) wins */
.btn.danger  { background: crimson; }   /* (0,2,0) tie -> later wins */

/* Fix without !important: add a matching class or layer */
.toolbar .btn.danger { background: crimson; }

.card * { margin: 0; }          /* low specificity but hits EVERYTHING inside */
.card > p { margin: 0 0 1rem; } /* (0,1,1) overrides it for p */

.note { color: inherit; }       /* explicitly take the parent's colour */
button { all: unset; }          /* wipe all properties (use sparingly) */`, notes: [
      { line: 4, text: 'Compound with a wrapper = two classes. This beats a single .btn rule.' },
      { line: 5, text: 'Tie: source order decides. Moving this rule before line 4 would flip the result.' },
      { line: 8, text: 'Raise specificity just enough to win. Do not reach for !important.' },
      { line: 10, text: 'The universal selector has 0 specificity, so more specific rules beat it.' },
    ] },
    { t: 'callout', kind: 'mistake', title: '!important spiral', text: 'Using `!important` to win one fight starts an arms race and makes later overrides need `!important` too. Legit uses: utility classes (`.hidden`), overriding third-party inline styles, user-preference overrides. Otherwise restructure the selectors or use `@layer`.' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'Explain the box model.', a: 'Content, padding, border, margin. Total width depends on box-sizing: content-box adds padding+border to width; border-box includes them.' },
      { q: 'How is specificity calculated?', a: 'Inline style > IDs > classes/attributes/pseudo-classes > types/pseudo-elements. Compared column-wise left to right. Ties resolved by order. !important flips priority.' },
      { q: 'What is margin collapse?', a: 'Adjoining vertical margins of block boxes merge into one with the size of the largest. It does not occur in flex/grid items, with padding/border between, or for floats and absolutely positioned elements.' },
      { q: 'Difference between `>`, space, `+` and `~`?', a: 'Child (direct only), descendant (any depth), adjacent sibling (next one), general sibling (all following siblings).' },
      { q: 'Pseudo-class vs pseudo-element?', a: 'Pseudo-class selects an element in a state (:hover). Pseudo-element selects/creates a part of an element (::before, ::first-letter).' },
      { q: 'inline vs inline-block vs block?', a: 'See display table: inline ignores width/height; inline-block honours them but flows inline; block fills the line.' },
    ] },
    { t: 'keypoints', items: [
      'border-box sizing everywhere; reset margins and set images to max-width 100%.',
      'Cascade order: origin/importance → layers → specificity → source order.',
      'Specificity is (IDs, classes, types) compared left to right; :where() is 0.',
      'Vertical margins collapse; gap in flex/grid avoids the problem.',
      'Keep selectors flat and low-specificity so overrides stay easy.',
    ] },
  ],
},
{
  id: 'positioning-stacking', title: 'Positioning, Z-index & Stacking Contexts', minutes: 15, part: 'Part 2 · CSS Core',
  summary: 'static, relative, absolute, fixed, sticky — and why z-index: 9999 sometimes does nothing.',
  blocks: [
    { t: 'p', text: 'Normal flow puts blocks top to bottom and inline content left to right. The `position` property lets you step outside that flow, for badges, dropdowns, sticky headers, modals. It is powerful and easy to abuse. Today most page layout belongs to Flexbox and Grid; positioning is for *overlays and pinning*.' },
    { t: 'table', title: 'The five position values', head: ['Value', 'In normal flow?', 'Offsets (top/left...) relative to', 'Typical use'], rows: [
      ['`static`', 'yes', 'ignored', 'default'],
      ['`relative`', 'yes (keeps its space)', 'its own original spot', 'nudge a bit; make a **reference** for absolute children'],
      ['`absolute`', '**no** (space collapses)', 'nearest positioned ancestor (non-static), else the page/viewport', 'badges, tooltips, dropdowns, overlays'],
      ['`fixed`', 'no', 'the viewport', 'chat bubble, top bar that never moves'],
      ['`sticky`', 'yes', 'its scroll container: switches from relative to fixed at a threshold', 'sticky table header, sidebar'],
    ] },
    { t: 'diagram', kind: 'graph', title: 'absolute looks UP the tree for a positioned ancestor', nodes: [
      { id: 'body', label: 'body (static)', x: 12, y: 15 },
      { id: 'wrap', label: '.wrapper (static)', x: 12, y: 50 },
      { id: 'card', label: '.card  position: relative', x: 45, y: 50, tone: 'green' },
      { id: 'badge', label: '.badge  position: absolute; top:0; right:0', x: 80, y: 82, tone: 'amber' },
    ], edges: [{ from: 'body', to: 'wrap' }, { from: 'wrap', to: 'card' }, { from: 'card', to: 'badge' }, { from: 'badge', to: 'card', label: 'measures from here', directed: true }], caption: 'Skip the relative on .card and the badge jumps to the corner of the page.' },
    { t: 'code', lang: 'css', title: 'badge-and-overlay.css', code: `.card { position: relative; }

.card .badge {
  position: absolute;
  top: -8px;
  right: -8px;
}

/* full-cover overlay (a classic trick) */
.card .overlay {
  position: absolute;
  inset: 0;               /* top/right/bottom/left: 0 */
  background: rgb(0 0 0 / .4);
}

/* perfect centring of an absolute box */
.modal {
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(90vw, 480px);
  height: fit-content;
}`, notes: [
      { line: 1, text: 'relative with no offsets = "make me the reference point" and change nothing visually.' },
      { line: 4, text: 'The element leaves flow. Siblings behave as if it is not there.' },
      { line: 12, text: 'inset is shorthand for the four offsets.' },
      { line: 20, text: 'inset: 0 + margin: auto + a size centres the box on both axes.' },
    ] },
    { t: 'hand', text: 'Absolute use karne se pehle socho: kya Flexbox/Grid se ho sakta hai? 90% layouts me haan. Absolute sirf overlay aur badge ke liye rakho.', tone: 'violet' },
    { t: 'h', text: 'Sticky: the one that "does not work"' },
    { t: 'code', lang: 'css', title: 'sticky-header.css', code: `.table-wrap { overflow: auto; max-height: 60vh; }

thead th {
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;
}`, notes: [
      { line: 4, text: 'A threshold (top/bottom/left/right) is REQUIRED, otherwise sticky does nothing.' },
      { line: 6, text: 'Needs a background, or content scrolls visibly underneath.' },
    ] },
    { t: 'callout', kind: 'mistake', title: 'Why sticky fails', text: 'No `top` value; an ancestor has `overflow: hidden/auto/scroll` (then that ancestor becomes the scroll container, not the page); or the parent is only as tall as the sticky item, so there is no room to stick within. Check these three first.' },
    { t: 'h', text: 'z-index and stacking contexts' },
    { t: 'p', text: '`z-index` works only on **positioned** elements (non-static) and on flex/grid items. Beginners set 9999 and wonder why nothing changes. The reason is the **stacking context**: a mini-world inside which z-index values are compared. A child can never escape its parent context, no matter how high its number.' },
    { t: 'diagram', kind: 'tree', title: 'Two stacking contexts', root: { label: 'root context', children: [
      { label: '.header  z:10', sub: 'creates a context', tone: 'violet', children: [{ label: '.dropdown  z:9999', sub: 'trapped: ranks inside header' }] },
      { label: '.content  z:20', sub: 'creates a context', tone: 'cyan', children: [{ label: '.tooltip  z:1' }] },
    ] }, caption: 'The dropdown with z:9999 still renders BEHIND .content (20) because the whole header context is only 10.' },
    { t: 'p', text: 'A new stacking context is created by: the root `<html>`; positioned element with a z-index other than `auto`; `opacity` below 1; `transform`, `filter`, `perspective`, `will-change`; `isolation: isolate`; flex/grid children with z-index; `position: fixed/sticky`.' },
    { t: 'code', lang: 'css', title: 'z-index-scale.css', code: `:root {
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-overlay: 300;
  --z-modal: 400;
  --z-toast: 500;
}

.modal { position: fixed; z-index: var(--z-modal); }

/* make a component self-contained so its inner z-index cannot leak out */
.widget { isolation: isolate; }`, notes: [
      { line: 1, text: 'Keep a named scale instead of random 9999 values. Everyone knows what beats what.' },
      { line: 12, text: 'isolation: isolate creates a context with no other side effects.' },
    ] },
    { t: 'quiz', q: 'A tooltip with z-index: 9999 still hides behind a sibling section. Most likely cause?', options: ['z-index max is 999', 'The tooltip is in a different, lower stacking context', 'z-index only accepts even numbers', 'Tooltip has display: block'], answer: 1, why: 'An ancestor created a stacking context (e.g. opacity, transform, z-index on a positioned parent), so 9999 is only compared inside it.' },
    { t: 'h3', text: 'Floats, overflow and the old tricks' },
    { t: 'list', items: [
      '`float` was invented to wrap text around images. It was abused for page layouts until Flexbox. Use it only for text wrapping (`float: left; shape-outside: circle()`), and clear with `display: flow-root` on the parent.',
      '`overflow: hidden | auto | scroll | clip`. Anything other than `visible` also makes a new block formatting context (contains floats, stops margin collapse).',
      '`display: none` removes; `visibility: hidden` hides but keeps space; the `hidden` attribute is `display: none`.',
      '`aspect-ratio: 16 / 9` replaces the old padding-hack for fixed-ratio boxes.',
    ] },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'Difference between relative and absolute?', a: 'Relative stays in flow and offsets from its own place; absolute is removed from flow and offsets from the nearest positioned ancestor.' },
      { q: 'fixed vs sticky?', a: 'Fixed is always relative to the viewport and out of flow. Sticky is in flow and acts relative until a scroll threshold is reached, then sticks within its container.' },
      { q: 'Why does z-index not work?', a: 'Element is static (needs position or flex/grid item), or it is inside a lower stacking context.' },
      { q: 'How do you centre a div?', a: 'Modern: `display: grid; place-items: center` on the parent, or flexbox with justify-content/align-items centre. Absolute: inset 0 + margin auto + fixed size. Horizontal only: margin-inline auto.' },
    ] },
    { t: 'keypoints', items: [
      'Use positioning for overlays/pinning, not page layout.',
      'absolute needs a positioned ancestor (usually relative) as its reference.',
      'sticky needs a threshold and a non-overflow ancestor chain.',
      'z-index compares only within one stacking context; use a z-index scale and isolation.',
    ] },
  ],
},
{
  id: 'flexbox', title: 'Flexbox In Depth', minutes: 24, part: 'Part 3 · Layout',
  summary: 'One-dimensional layout done right: axes, alignment, grow/shrink/basis, wrapping and real patterns.',
  blocks: [
    { t: 'p', text: 'Flexbox lays items out in **one dimension**: a row *or* a column. It replaced floats and hacks for navbars, card rows, centring, toolbars and form rows. The key to mastering it is one mental model: **two axes**.' },
    { t: 'h', text: 'The two axes' },
    { t: 'p', text: 'Turn on flex with `display: flex` on the **container**; its direct children become **flex items**. The **main axis** is the direction items flow (set by `flex-direction`). The **cross axis** is perpendicular. `justify-content` works on the main axis; `align-items` works on the cross axis.' },
    { t: 'diagram', kind: 'graph', title: 'flex-direction: row (default)', nodes: [
      { id: 's', label: 'main start', x: 6, y: 50, tone: 'gray' },
      { id: 'a', label: 'Item 1', x: 28, y: 50, tone: 'violet' },
      { id: 'b', label: 'Item 2', x: 50, y: 50, tone: 'violet' },
      { id: 'c', label: 'Item 3', x: 72, y: 50, tone: 'violet' },
      { id: 'e', label: 'main end', x: 94, y: 50, tone: 'gray' },
      { id: 'cs', label: 'cross start', x: 50, y: 10, tone: 'amber' },
      { id: 'ce', label: 'cross end', x: 50, y: 90, tone: 'amber' },
    ], edges: [{ from: 's', to: 'e', label: 'MAIN axis: justify-content', directed: true }, { from: 'cs', to: 'ce', label: 'CROSS: align-items', directed: true }] },
    { t: 'diagram', kind: 'graph', title: 'flex-direction: column (axes swap!)', nodes: [
      { id: 's', label: 'main start', x: 20, y: 8, tone: 'gray' },
      { id: 'a', label: 'Item 1', x: 20, y: 30, tone: 'pink' },
      { id: 'b', label: 'Item 2', x: 20, y: 55, tone: 'pink' },
      { id: 'c', label: 'Item 3', x: 20, y: 78, tone: 'pink' },
      { id: 'e', label: 'main end', x: 20, y: 95, tone: 'gray' },
      { id: 'cs', label: 'cross start', x: 55, y: 50, tone: 'amber' },
      { id: 'ce', label: 'cross end', x: 90, y: 50, tone: 'amber' },
    ], edges: [{ from: 's', to: 'e', directed: true }, { from: 'cs', to: 'ce', label: 'justify-content now vertical', directed: true }], caption: 'In column direction justify-content controls vertical, align-items controls horizontal. This confuses everyone once.' },
    { t: 'hand', text: 'Yaad rakho: justify = MAIN axis, align = CROSS axis. Direction badli to dono ka matlab badal jata hai. Ye galti sabse common hai.', tone: 'amber' },
    { t: 'h', text: 'Container properties' },
    { t: 'table', title: 'Properties on the flex container', head: ['Property', 'Values', 'What it does'], rows: [
      ['`flex-direction`', '`row` `row-reverse` `column` `column-reverse`', 'Sets the main axis'],
      ['`flex-wrap`', '`nowrap` (default) `wrap` `wrap-reverse`', 'Allow items onto new lines instead of shrinking'],
      ['`justify-content`', '`flex-start` `center` `flex-end` `space-between` `space-around` `space-evenly`', 'Distributes leftover space along the main axis'],
      ['`align-items`', '`stretch` (default) `flex-start` `center` `flex-end` `baseline`', 'Aligns items on the cross axis within each line'],
      ['`align-content`', 'same as justify-content values', 'Distributes **lines** on the cross axis. Only works with wrapping and extra height'],
      ['`gap`', '`16px`, `1rem 2rem`', 'Space between items (row-gap column-gap). Replaces margin hacks'],
    ] },
    { t: 'diagram', kind: 'cells', title: 'justify-content on a 400px row with three 80px items (160px free)', rows: [
      { label: 'flex-start', cells: ['■', '■', '■', '', '', ''], highlight: [0, 1, 2] },
      { label: 'center', cells: ['', '■', '■', '■', '', ''], highlight: [1, 2, 3] },
      { label: 'flex-end', cells: ['', '', '', '■', '■', '■'], highlight: [3, 4, 5] },
      { label: 'space-between', cells: ['■', '', '■', '', '', '■'], highlight: [0, 2, 5] },
      { label: 'space-around', cells: ['', '■', '', '■', '', '■'], highlight: [1, 3, 5] },
      { label: 'space-evenly', cells: ['', '■', '', '■', '', '■'], highlight: [1, 3, 5] },
    ], caption: 'Schematic: between = no outer gaps; around = half-size outer gaps; evenly = all gaps equal.' },
    { t: 'code', lang: 'css', title: 'navbar.css', code: `.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 0 1.5rem;
  height: 64px;
}

.navbar .links {
  display: flex;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.navbar .login { margin-left: auto; }`, notes: [
      { line: 2, text: 'Direct children (logo, links, login) are now flex items in a row.' },
      { line: 3, text: 'Vertical centring on the cross axis. The classic trick.' },
      { line: 4, text: 'Pushes first item to the left, last to the right.' },
      { line: 10, text: 'Nested flex: .links is both a flex item of .navbar and a flex container itself.' },
      { line: 18, text: 'An auto margin on a flex item eats all free space: pushes this item (and following) to the end.' },
    ] },
    { t: 'h', text: 'Item properties: grow, shrink, basis' },
    { t: 'p', text: 'This is where most people stumble. Flexbox resolves sizes in two steps: (1) start from each item\'s **flex-basis** (its ideal size, falling back to `width`); (2) compare total to the container. If there is **leftover** space, items with `flex-grow > 0` share it proportionally. If there is an **overflow**, items shrink proportionally to `flex-shrink × basis`.' },
    { t: 'table', title: 'The flex shorthand', head: ['Shorthand', 'Expands to', 'Meaning'], rows: [
      ['`flex: 0 1 auto` (default)', 'grow 0, shrink 1, basis auto', 'Natural size; can shrink, never grows'],
      ['`flex: 1`', '`1 1 0%`', 'Share space equally, ignore content size. Most used'],
      ['`flex: auto`', '`1 1 auto`', 'Start from content size, then grow'],
      ['`flex: none`', '`0 0 auto`', 'Rigid: neither grows nor shrinks (fixed sidebar)'],
      ['`flex: 2` next to `flex: 1`', '', 'Two-thirds / one-third of the free space'],
    ] },
    { t: 'code', lang: 'css', title: 'sidebar-layout.css', code: `.app { display: flex; min-height: 100vh; }

.sidebar {
  flex: 0 0 260px;
}

.content {
  flex: 1;
  min-width: 0;
}

.item-center { align-self: center; }
.first { order: -1; }`, notes: [
      { line: 4, text: 'Do not grow, do not shrink, exactly 260px.' },
      { line: 8, text: 'Take the remaining space.' },
      { line: 9, text: 'min-width: 0 fixes long words/code blocks/tables that overflow a flex item. Flex items default to min-width: auto = content size, so they refuse to shrink.' },
      { line: 12, text: 'align-self overrides align-items for one item.' },
      { line: 13, text: 'order changes visual order only. Tab order and screen readers still follow the DOM, so use sparingly.' },
    ] },
    { t: 'callout', kind: 'mistake', title: 'The min-width: 0 gotcha', text: 'Text with a very long unbroken string, a `<pre>`, or an image inside a `flex: 1` item will push the layout wider than the screen. The item will not shrink below its content by default. Add `min-width: 0` (or `overflow: hidden`) to the flex item.' },
    { t: 'quiz', q: 'Three items, each `flex: 1`. Item 2 has a very long button label. What happens to widths?', options: ['Always equal, 33% each', 'Equal flex-basis of 0, so equal unless min-content forces more', 'Item 2 gets no more room', 'Flex ignores content'], answer: 1, why: '`flex: 1` sets basis 0 and grows equally, but an item cannot shrink below its min-content size by default, so a very long label may stretch its column. `min-width: 0` lets them stay equal.' },
    { t: 'h', text: 'Wrapping and a responsive card row' },
    { t: 'code', lang: 'css', title: 'card-row.css', code: `.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 260px;
  max-width: 420px;
}

.cards::after { content: ""; flex: 1 1 260px; max-width: 420px; height: 0; }`, notes: [
      { line: 3, text: 'Without wrap, items squash into one row.' },
      { line: 8, text: 'Grow from a 260px basis. Wrap when fewer than 260px would remain. A media-query-free responsive grid.' },
      { line: 12, text: 'Optional trick: an invisible placeholder so the last row does not stretch weirdly. Grid (next lecture) solves this naturally.' },
    ] },
    { t: 'h', text: 'Patterns you will use every week' },
    { t: 'codetabs', tabs: [
      { label: 'Centre anything', lang: 'css', code: `.center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}` },
      { label: 'Sticky footer', lang: 'css', code: `body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
main { flex: 1; }` },
      { label: 'Media object', lang: 'css', code: `.media { display: flex; gap: 1rem; align-items: flex-start; }
.media img { flex: none; width: 56px; border-radius: 50%; }
.media .body { flex: 1; min-width: 0; }` },
      { label: 'Holy-grail row', lang: 'css', code: `.row { display: flex; gap: 1rem; }
.row > aside { flex: 0 0 220px; }
.row > main { flex: 1; min-width: 0; }
@media (max-width: 700px) { .row { flex-direction: column; } }` },
    ] },
    { t: 'table', title: 'When Flexbox, when Grid?', head: ['Use Flexbox for', 'Use Grid for'], rows: [
      ['Rows OR columns (1D)', 'Rows AND columns together (2D)'],
      ['Content decides the size ("content-out")', 'Layout decides the size ("layout-in")'],
      ['Navbars, toolbars, button groups, small components', 'Page layout, dashboards, galleries, anything aligned in both directions'],
      ['Item alignment inside a component', 'Placing items in named regions'],
    ] },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'Explain justify-content vs align-items vs align-content.', a: 'justify-content distributes items along the main axis. align-items aligns items on the cross axis within a line. align-content distributes multiple lines on the cross axis (needs wrap and spare height).' },
      { q: 'What does flex: 1 mean?', a: 'flex-grow 1, flex-shrink 1, flex-basis 0%. The item takes an equal share of free space.' },
      { q: 'flex-basis vs width?', a: 'flex-basis is the initial main-size in flex layout (along the main axis, so height in column). It beats width when not auto. Final size also depends on grow/shrink and min/max constraints.' },
      { q: 'How would you make a footer stick to the bottom?', a: 'Make body a column flex container with min-height 100vh and give main flex: 1 (or use grid with 1fr middle row).' },
      { q: 'Why does my flex item overflow?', a: 'Items default to min-width: auto so they will not shrink below content. Use min-width: 0 / overflow hidden, or allow wrap.' },
      { q: 'Does order affect accessibility?', a: 'Yes. It changes visual order only; keyboard focus and screen readers follow DOM order, which can confuse users.' },
    ] },
    { t: 'keypoints', items: [
      'Flexbox = one dimension. Two axes: main (direction) and cross.',
      'justify-content = main axis, align-items = cross axis, gap for spacing.',
      'flex: 1 means grow equally from zero basis; flex: none for rigid items.',
      'min-width: 0 fixes overflowing flex children; flex-wrap + flex-basis gives responsive rows.',
      'Auto margins push items apart; align-self overrides one item.',
    ] },
  ],
},
{
  id: 'css-grid', title: 'CSS Grid In Depth', minutes: 24, part: 'Part 3 · Layout',
  summary: 'Two-dimensional layout: tracks, fr, areas, auto-fit, minmax, subgrid and alignment.',
  blocks: [
    { t: 'p', text: 'Flexbox lines things up in one direction. **Grid** controls rows and columns at the same time, so you can design the whole page (or a dashboard, a gallery, a form) as a table of cells and drop items into it. It is supported in every modern browser.' },
    { t: 'h', text: 'Vocabulary' },
    { t: 'diagram', kind: 'cells', title: 'grid-template-columns: 1fr 2fr 1fr  ·  3 columns = 4 column lines', rows: [
      { label: 'line numbers', cells: ['1', '', '2', '', '3', '', '4'], highlight: [0, 2, 4, 6] },
      { label: 'row 1', cells: ['cell', '', 'cell', '', 'cell', '', ''], highlight: [0, 2, 4] },
      { label: 'row 2', cells: ['cell', '', 'cell', '', 'cell', '', ''], highlight: [0, 2, 4] },
    ], caption: 'Track = a row or column. Line = the numbered divider (starts at 1, -1 is the last). Cell = one intersection. Area = a rectangle of cells. Gap = space between tracks.' },
    { t: 'table', title: 'Grid dictionary', head: ['Term', 'Meaning'], rows: [
      ['Grid container', 'Element with `display: grid`'],
      ['Grid item', 'Direct child of the container'],
      ['Track', 'A single row or column'],
      ['Line', 'Numbered (or named) boundary between tracks'],
      ['Cell / Area', 'One unit / a rectangle spanning several'],
      ['Explicit grid', 'Tracks you defined with `grid-template-*`'],
      ['Implicit grid', 'Extra tracks the browser auto-creates for overflow items (sized by `grid-auto-rows/columns`)'],
    ] },
    { t: 'h', text: 'Defining tracks' },
    { t: 'code', lang: 'css', title: 'basic-grid.css', code: `.layout {
  display: grid;
  grid-template-columns: 240px 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 1rem 1.5rem;           /* row-gap column-gap */
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  grid-auto-rows: 180px;
  gap: 12px;
}`, notes: [
      { line: 3, text: 'Mix units freely: a fixed sidebar and two flexible columns.' },
      { line: 4, text: 'Row 1 and 3 fit content (auto); row 2 takes remaining height.' },
      { line: 10, text: 'repeat(4, 1fr) = four equal columns.' },
      { line: 15, text: 'Responsive without media queries: as many 220px+ columns as fit, stretch to fill.' },
      { line: 16, text: 'Any extra implicit rows will be 180px tall.' },
    ] },
    { t: 'callout', kind: 'info', title: 'What is fr?', text: '`fr` = a fraction of the **leftover** space after fixed sizes and gaps are removed. `1fr 2fr` = one third / two thirds of what is left. Caveat: `1fr` means `minmax(auto, 1fr)`, so long content can still push a track wider. Use `minmax(0, 1fr)` to force truly equal columns.' },
    { t: 'h3', text: 'auto-fill vs auto-fit' },
    { t: 'compare', left: { title: 'auto-fill', tone: 'neutral', items: ['Creates as many tracks as fit', 'Keeps EMPTY tracks', 'With few items you see blank columns on the right'], lang: 'css', code: 'grid-template-columns:\n  repeat(auto-fill, minmax(200px, 1fr));' }, right: { title: 'auto-fit', tone: 'good', items: ['Creates as many as fit', 'COLLAPSES empty tracks to 0', 'Few items stretch to fill the row'], lang: 'css', code: 'grid-template-columns:\n  repeat(auto-fit, minmax(200px, 1fr));' } },
    { t: 'h', text: 'Placing items' },
    { t: 'p', text: 'Items auto-flow into cells left to right, top to bottom. To place them yourself use line numbers or `span`.' },
    { t: 'code', lang: 'css', title: 'placement.css', code: `.feature      { grid-column: 1 / 3; }       /* from line 1 to line 3 */
.hero         { grid-column: 1 / -1; }      /* full width */
.tall         { grid-row: span 2; }          /* two rows */
.wide         { grid-column: span 2; }
.pin          { grid-area: 2 / 3 / 4 / 5; }  /* row-start / col-start / row-end / col-end */

.dense {
  grid-auto-flow: row dense;   /* back-fill holes left by spanning items */
}`, notes: [
      { line: 1, text: 'start / end lines, not a count.' },
      { line: 2, text: '-1 is the last line: works no matter how many columns exist.' },
      { line: 3, text: 'span N = take N tracks from wherever auto-placement puts it.' },
      { line: 8, text: 'dense changes visual order, which has accessibility implications.' },
    ] },
    { t: 'h', text: 'Named areas: layout you can read' },
    { t: 'code', lang: 'css', title: 'page-areas.css', code: `.page {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 220px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
}
header  { grid-area: header; }
aside   { grid-area: sidebar; }
main    { grid-area: main; }
footer  { grid-area: footer; }

@media (max-width: 700px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "main"
      "sidebar"
      "footer";
  }
}`, notes: [
      { line: 6, text: 'The ASCII picture IS the layout. Each row string lists one area name per column.' },
      { line: 7, text: 'Repeating a name makes that area span. Use "." for an empty cell.' },
      { line: 11, text: 'Items claim an area by name.' },
      { line: 16, text: 'Mobile re-order is just a new picture. No HTML change.' },
    ] },
    { t: 'diagram', kind: 'graph', title: 'What the page areas look like', nodes: [
      { id: 'h', label: 'header (spans 2 cols)', x: 50, y: 12, tone: 'violet' },
      { id: 's', label: 'sidebar 220px', x: 20, y: 50, tone: 'amber' },
      { id: 'm', label: 'main 1fr', x: 65, y: 50, tone: 'cyan' },
      { id: 'f', label: 'footer (spans 2 cols)', x: 50, y: 88, tone: 'green' },
    ], edges: [] },
    { t: 'hand', text: 'Page ka bada structure = Grid. Uske andar chhote components (navbar, card ke buttons) = Flexbox. Dono ko mix karna normal hai, competition nahi.', tone: 'green' },
    { t: 'h', text: 'Sizing functions' },
    { t: 'table', title: 'Track sizing toolbox', head: ['Function', 'Meaning', 'Example'], rows: [
      ['`minmax(min, max)`', 'Track at least min, at most max', '`minmax(200px, 1fr)`'],
      ['`repeat(n, size)`', 'Repeat a pattern', '`repeat(3, 1fr)`'],
      ['`auto`', 'Fits content, but stretches to fill', 'fixed + auto columns'],
      ['`min-content` / `max-content`', 'Narrowest / widest the content wants', 'label column'],
      ['`fit-content(300px)`', 'Content size capped at 300px', 'side panel'],
      ['`minmax(0, 1fr)`', 'Strictly equal, allows shrink below content', 'equal columns that never blow out'],
    ] },
    { t: 'h', text: 'Alignment: same words as Flexbox, two axes' },
    { t: 'p', text: 'In Grid, `justify-*` works on the **inline (row)** axis and `align-*` on the **block (column)** axis, always, regardless of direction. Two families: *content* (moves the whole grid within the container) and *items* (moves each item inside its cell).' },
    { t: 'table', title: 'Alignment properties', head: ['Property', 'Applies to', 'Effect'], rows: [
      ['`justify-items` / `align-items`', 'container', 'default alignment of all items inside their cells (`stretch` default)'],
      ['`justify-self` / `align-self`', 'one item', 'overrides for that item'],
      ['`place-items: center`', 'container', 'shorthand: align-items + justify-items. Instant centring'],
      ['`justify-content` / `align-content`', 'container', 'position the whole set of tracks when the grid is smaller than the container'],
    ] },
    { t: 'quiz', q: 'You want cards that fill the row and collapse unused columns when there are only 2 cards. Which?', options: ['repeat(auto-fill, minmax(240px, 1fr))', 'repeat(auto-fit, minmax(240px, 1fr))', 'repeat(3, 240px)', 'grid-auto-flow: dense'], answer: 1, why: 'auto-fit collapses empty tracks so the existing items stretch to use the whole row; auto-fill would leave blank columns.' },
    { t: 'h', text: 'Subgrid and real-world patterns' },
    { t: 'p', text: '**Subgrid** (supported in all major browsers since late 2023) lets a nested grid item reuse its parent\'s tracks. The classic use: a row of cards whose title, body and button line up across cards even when text lengths differ.' },
    { t: 'code', lang: 'css', title: 'aligned-cards.css', code: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

.card {
  display: grid;
  grid-row: span 3;                  /* occupies 3 parent rows */
  grid-template-rows: subgrid;       /* reuse them */
  gap: 0.5rem;
}`, notes: [
      { line: 3, text: 'Responsive columns, no media query.' },
      { line: 8, text: 'Each card spans three of the parent grid implicit rows.' },
      { line: 9, text: 'Instead of making its own rows, the card adopts the parent rows. Titles share one row height, so everything lines up.' },
    ] },
    { t: 'codetabs', tabs: [
      { label: 'Holy-grail 12-col', lang: 'css', code: `.grid12 { display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; }
.col-8 { grid-column: span 8; }
.col-4 { grid-column: span 4; }` },
      { label: 'Overlap / stack', lang: 'css', code: `.hero { display: grid; }
.hero > * { grid-area: 1 / 1; }    /* every child in the same cell */
.hero img { z-index: 0; }
.hero h1  { align-self: end; z-index: 1; }` },
      { label: 'Form rows', lang: 'css', code: `form {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.75rem 1rem;
  align-items: center;
}
form label { grid-column: 1; }
form input { grid-column: 2; }` },
    ] },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'Grid vs Flexbox?', a: 'Flexbox is 1D and content-driven; Grid is 2D and layout-driven. Use Grid for page structure and aligned galleries, Flexbox for components. They combine well.' },
      { q: 'What is the fr unit?', a: 'A fraction of remaining free space in the grid container after fixed tracks and gaps. 1fr minimum is auto, so use minmax(0,1fr) to prevent blow-out.' },
      { q: 'auto-fill vs auto-fit?', a: 'Both repeat as many tracks as fit. auto-fill keeps empty tracks; auto-fit collapses them so items stretch.' },
      { q: 'Explicit vs implicit grid?', a: 'Explicit = tracks defined via grid-template-*. Implicit = tracks the browser adds for items beyond them, sized by grid-auto-rows/columns.' },
      { q: 'How do you build a responsive grid without media queries?', a: 'grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)). The min(100%, ...) prevents overflow on tiny screens.' },
      { q: 'What is subgrid?', a: 'A nested grid that inherits its parent\'s row/column tracks so inner content aligns with the outer grid.' },
    ] },
    { t: 'keypoints', items: [
      'Define tracks with grid-template-columns/rows; space with gap.',
      'fr shares leftover space; minmax() and repeat(auto-fit, ...) make responsive grids with no media queries.',
      'Place by lines (1 / -1), span, or readable grid-template-areas.',
      'place-items: center centres in one line; subgrid aligns nested content.',
      'Grid for the page, Flexbox for components.',
    ] },
  ],
},
{
  id: 'responsive-design', title: 'Responsive Design: Units, Media & Container Queries', minutes: 20, part: 'Part 4 · Responsive & Modern',
  summary: 'Mobile-first thinking, relative units, clamp() fluid type, media queries and the new container queries.',
  blocks: [
    { t: 'p', text: 'In India, more than 70% of web traffic comes from phones, and your page also has to work on a 1920px monitor, a tablet and a foldable. **Responsive design** means one codebase that adapts. It stands on three legs: a **fluid layout** (flex/grid/percent), **flexible media** (`max-width: 100%`), and **conditional rules** (media/container queries).' },
    { t: 'callout', kind: 'remember', title: 'Do not forget', text: 'Without `<meta name="viewport" content="width=device-width, initial-scale=1">` mobile browsers render a ~980px virtual page and shrink it. All your media queries will look broken.' },
    { t: 'h', text: 'CSS units, finally explained' },
    { t: 'table', title: 'Units cheat-sheet', head: ['Unit', 'Relative to', 'Use for'], rows: [
      ['`px`', 'CSS pixel (fixed)', 'borders, shadows, tiny details'],
      ['`rem`', 'root `<html>` font-size (16px default)', '**font sizes, spacing** - respects user settings'],
      ['`em`', 'the element\'s own font-size (padding/margin) or parent (font-size)', 'components that scale with their text, e.g. button padding'],
      ['`%`', 'parent (property-dependent)', 'widths in flow'],
      ['`vw`, `vh`', '1% of viewport width / height', 'full-bleed sections'],
      ['`dvh`, `svh`, `lvh`', 'dynamic / small / large viewport height', '`100dvh` fixes the mobile address-bar problem of `100vh`'],
      ['`ch`', 'width of the "0" glyph', '`max-width: 65ch` for readable lines'],
      ['`lh`, `cqw`', 'line-height; 1% of container width', 'vertical rhythm; container-relative sizing'],
      ['`fr`', 'free space in grid', 'grid tracks'],
    ] },
    { t: 'hand', text: 'Font-size px me fix kar diya toh user ki browser settings ka font size ignore ho jata hai (accessibility fail). rem use karo.', tone: 'pink' },
    { t: 'h', text: 'Mobile-first' },
    { t: 'p', text: 'Write the small-screen styles as the **default**, then *add* complexity as the screen grows using `min-width` queries. Phones load fewer rules, the base code is simple, and you avoid undoing desktop styles.' },
    { t: 'diagram', kind: 'flow', title: 'Mobile-first stack of styles', direction: 'row', steps: [
      { label: 'Base', sub: 'all screens: 1 column', tone: 'violet' },
      { label: '≥ 640px', sub: 'tablet: 2 columns', tone: 'cyan' },
      { label: '≥ 1024px', sub: 'laptop: sidebar + 3 cols', tone: 'pink' },
      { label: '≥ 1440px', sub: 'wide: max-width container', tone: 'green' },
    ], edges: ['min-width', 'min-width', 'min-width'] },
    { t: 'code', lang: 'css', title: 'mobile-first.css', code: `.products {
  display: grid;
  gap: 1rem;
  padding: 1rem;
}

@media (min-width: 640px) {
  .products { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .products {
    grid-template-columns: repeat(3, 1fr);
    padding: 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}

@media (prefers-color-scheme: dark) {
  :root { --bg: #0b1020; --text: #e5e7eb; }
}

@media (hover: hover) and (pointer: fine) {
  .card:hover { transform: translateY(-2px); }
}

@media (width >= 640px) and (width < 1024px) { /* range syntax */ }`, notes: [
      { line: 1, text: 'Default = mobile: single column.' },
      { line: 7, text: 'Add to the base as the screen widens.' },
      { line: 18, text: 'Media features are not only width: user preferences matter for accessibility.' },
      { line: 22, text: 'Dark mode via a preference query.' },
      { line: 26, text: 'Apply hover effects only where hover actually exists, not on touch.' },
      { line: 30, text: 'Modern range syntax (supported everywhere now) is easier than min-/max- pairs.' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Choose breakpoints by content', text: 'Do not target specific devices ("iPhone 14"). Drag the browser narrower until the layout breaks, then add a breakpoint there. Typical values: 640, 768, 1024, 1280 px. Keep 3-4 of them.' },
    { t: 'h', text: 'Fluid typography and spacing with clamp()' },
    { t: 'p', text: '`clamp(min, preferred, max)` returns the preferred value but never below the min nor above the max. Combine `rem` with `vw` and the heading scales smoothly with no breakpoints at all.' },
    { t: 'code', lang: 'css', title: 'fluid.css', code: `h1 {
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3.5rem);
}

.section { padding-block: clamp(2rem, 6vw, 6rem); }

.container {
  width: min(100% - 2rem, 1100px);
  margin-inline: auto;
}

p { max-width: 65ch; }

img { max-width: 100%; height: auto; }`, notes: [
      { line: 2, text: 'Never smaller than 28px, never larger than 56px; in between it grows with the viewport. Mixing rem keeps user zoom working.' },
      { line: 5, text: 'padding-block is the logical property for top+bottom.' },
      { line: 8, text: 'A centred container with side gutters, in one line, no media queries.' },
      { line: 12, text: 'Readable measure: about 45-75 characters per line.' },
    ] },
    { t: 'table', title: 'min(), max(), clamp()', head: ['Function', 'Meaning', 'Example'], rows: [
      ['`min(a, b)`', 'the smaller (acts as a maximum)', '`width: min(90%, 600px)`'],
      ['`max(a, b)`', 'the larger (acts as a minimum)', '`padding: max(1rem, 3vw)`'],
      ['`clamp(lo, mid, hi)`', '`max(lo, min(mid, hi))`', '`font-size: clamp(1rem, 2.5vw, 2rem)`'],
    ] },
    { t: 'h', text: 'Container queries: components that respond to their parent' },
    { t: 'p', text: 'A media query only knows the **viewport**. A card in a narrow sidebar and the same card in a wide main area can both sit in a 1400px viewport, so a media query cannot tell them apart. **Container queries** (baseline in all major browsers since 2023) let a component respond to the size of the *container it is in*.' },
    { t: 'code', lang: 'css', title: 'container-query.css', code: `.card-wrap {
  container-type: inline-size;
  container-name: card;
}

.card { display: grid; gap: 0.75rem; }

@container card (min-width: 480px) {
  .card {
    grid-template-columns: 160px 1fr;
  }
  .card h3 { font-size: 1.25rem; }
}

.card h3 { font-size: clamp(1rem, 4cqi, 1.5rem); }`, notes: [
      { line: 2, text: 'Marks this element as a query container, measuring its inline (width) size. Required.' },
      { line: 3, text: 'Optional name so you can target a specific container.' },
      { line: 8, text: 'Applies when .card-wrap is at least 480px wide, wherever it lives.' },
      { line: 15, text: 'cqi/cqw units = 1% of the container size, great for fluid component text.' },
    ] },
    { t: 'callout', kind: 'info', title: 'The query targets an ANCESTOR', text: 'You cannot style the container itself from its own container query; you style its descendants. That is why the wrapper (`.card-wrap`) and the card are different elements. Also style queries (`@container style(--theme: dark)`) exist but have narrower support.' },
    { t: 'compare', left: { title: 'Media query', tone: 'neutral', items: ['Asks about the viewport / user preferences', 'Page-level layout changes', 'Component depends on where it is placed'] }, right: { title: 'Container query', tone: 'good', items: ['Asks about a parent component', 'Reusable components that adapt anywhere', 'Same card in sidebar, grid or modal'] } },
    { t: 'h', text: 'Making everything else responsive' },
    { t: 'list', items: [
      '**Images**: `max-width: 100%; height: auto`, `srcset/sizes`, and `object-fit: cover` to crop to a box without distortion.',
      '**Tables**: wrap in an `overflow-x: auto` container.',
      '**Touch**: tap targets 44px, no hover-only menus, `:focus-visible` rings.',
      '**Logical properties**: `margin-inline`, `padding-block`, `inset-inline-start` adapt to RTL languages automatically.',
      '**Test**: Chrome DevTools device toolbar, throttle the network, and test on a real cheap Android phone.',
    ] },
    { t: 'quiz', q: 'Which approach gives smooth font scaling with a safe floor and ceiling?', options: ['font-size: 3vw', 'font-size: clamp(1rem, 0.8rem + 1vw, 2rem)', 'font-size: calc(100% + 2px)', 'font-size: max(1vw, 8px)'], answer: 1, why: 'Plain vw ignores user zoom and has no limits; clamp provides min, fluid middle, and max, and mixing rem keeps zoom accessible.' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'What is mobile-first design?', a: 'Writing base styles for small screens, then enhancing with min-width media queries. Results in leaner CSS and good performance on phones.' },
      { q: 'rem vs em vs px?', a: 'px is absolute. rem scales from the root font size, ideal for typography and spacing. em scales from the current element/parent font size, good for components but compounds when nested.' },
      { q: 'What is the difference between 100vh and 100dvh?', a: 'On mobile, 100vh equals the largest viewport (address bar hidden), so content overflows when the bar is shown. dvh updates dynamically with the visible area.' },
      { q: 'Media vs container queries?', a: 'Media queries react to viewport/user prefs; container queries react to the size of a parent container, making components portable.' },
      { q: 'How do you make images responsive?', a: 'max-width 100% + height auto; srcset and sizes for resolution switching; picture for art direction/format; object-fit to crop; width and height attributes to avoid CLS.' },
      { q: 'What is the viewport meta tag?', a: 'It tells mobile browsers to use the device width as layout width and set initial zoom to 1. Without it, pages render at ~980px and shrink.' },
    ] },
    { t: 'keypoints', items: [
      'Always set the viewport meta; build mobile-first with min-width queries.',
      'Use rem for type/spacing, ch for line length, dvh for full-height mobile sections.',
      'clamp(), min() and max() give fluid sizing without breakpoints.',
      'Container queries make components adapt to their parent, not the screen.',
      'Respect prefers-reduced-motion, prefers-color-scheme and hover/pointer capabilities.',
    ] },
  ],
},
{
  id: 'modern-css-architecture', title: 'Variables, Motion, Modern CSS & Architecture', minutes: 28, part: 'Part 4 · Responsive & Modern',
  summary: 'Custom properties, transitions and animations, :has(), nesting, @layer, BEM and the interview round-up.',
  blocks: [
    { t: 'h', text: 'CSS custom properties (variables)' },
    { t: 'p', text: 'Custom properties start with `--`, are read with `var()`, and, unlike Sass variables, they are **live in the browser**: they inherit, cascade, can be changed by JavaScript and scoped to any element. This makes theming (dark mode) trivial.' },
    { t: 'code', lang: 'css', title: 'theme.css', code: `:root {
  --brand: #fb923c;
  --bg: #ffffff;
  --text: #0f172a;
  --radius: 12px;
  --space: 1rem;
}

[data-theme="dark"] {
  --bg: #0b1020;
  --text: #e5e7eb;
}

body { background: var(--bg); color: var(--text); }

.btn {
  background: var(--btn-bg, var(--brand));
  border-radius: var(--radius);
  padding: calc(var(--space) * 0.5) var(--space);
}

.btn.danger { --btn-bg: crimson; }`, notes: [
      { line: 1, text: ':root = <html>, the usual place for global tokens.' },
      { line: 9, text: 'Redefine the same variables on a different scope and everything using them updates. No class duplication.' },
      { line: 17, text: 'var(name, fallback): the second argument is used if the variable is not defined.' },
      { line: 18, text: 'Calculations work: calc(var(--space) * 0.5).' },
      { line: 21, text: 'A component hook: override locally, without touching the base rule.' },
    ] },
    { t: 'codetabs', tabs: [
      { label: 'Toggle theme (JS)', lang: 'js', code: `const root = document.documentElement;
document.querySelector('#theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// change a single variable at runtime
root.style.setProperty('--brand', '#22d3ee');
getComputedStyle(root).getPropertyValue('--brand');` },
      { label: 'light-dark()', lang: 'css', code: `:root { color-scheme: light dark; }
body {
  background: light-dark(#fff, #0b1020);
  color: light-dark(#0f172a, #e5e7eb);
}` },
    ] },
    { t: 'h', text: 'Transitions' },
    { t: 'p', text: 'A **transition** smooths a property change between two states (e.g. normal to hover). You declare *what* animates, *how long*, *which easing* and *delay*; the browser inbetweens the frames.' },
    { t: 'code', lang: 'css', title: 'transitions.css', code: `.btn {
  background: var(--brand);
  transform: translateY(0);
  transition:
    background-color 200ms ease,
    transform 200ms cubic-bezier(.2, .8, .2, 1);
}

.btn:hover,
.btn:focus-visible {
  background: #f97316;
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}`, notes: [
      { line: 4, text: 'Transition only what you need. `transition: all` is lazy and can animate expensive properties by accident.' },
      { line: 6, text: 'A custom cubic-bezier for a snappier feel. Defaults: ease, linear, ease-in, ease-out, ease-in-out.' },
      { line: 13, text: 'The end state is declared on :hover; the transition is declared on the base so it also plays when leaving.' },
      { line: 16, text: 'Respect users who get motion sickness.' },
    ] },
    { t: 'h', text: 'Keyframe animations' },
    { t: 'code', lang: 'css', title: 'animations.css', code: `@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes spin { to { transform: rotate(360deg); } }

.card {
  animation: fade-up 400ms ease-out both;
}

.spinner {
  width: 24px; height: 24px;
  border: 3px solid #ddd; border-top-color: var(--brand);
  border-radius: 50%;
  animation: spin 800ms linear infinite;
}

/* stagger */
.list li { animation: fade-up 400ms ease-out both; }
.list li:nth-child(2) { animation-delay: 80ms; }
.list li:nth-child(3) { animation-delay: 160ms; }`, notes: [
      { line: 1, text: 'Define named steps. Percentages (0%, 50%, 100%) allow more stops.' },
      { line: 9, text: 'fill-mode `both` keeps the "from" state during delay and the "to" state after finishing.' },
      { line: 17, text: 'infinite + linear for loaders.' },
      { line: 20, text: 'animation-delay for staggered entrances.' },
    ] },
    { t: 'table', title: 'transition vs animation', head: ['', 'transition', 'animation'], rows: [
      ['Trigger', 'A state change (hover, class toggle)', 'Runs automatically / on class add'],
      ['Steps', 'Only start to end', 'Any number of keyframes'],
      ['Loops', 'No', '`infinite`, `iteration-count`'],
      ['Control', 'Limited', '`animation-play-state`, direction, fill-mode'],
      ['Best for', 'Hover/focus effects, toggles', 'Loaders, entrances, attention effects'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Performance', text: 'Animate `transform` and `opacity` (compositor-only). Avoid animating `width`, `height`, `top`, `left`, `margin` since they trigger layout every frame. `will-change` is a last resort and leaves layers in memory. Newer features like `@starting-style` and `transition-behavior: allow-discrete` even allow animating `display` and the `<dialog>`/popover entry.' },
    { t: 'quiz', q: 'Which property is the cheapest to animate?', options: ['width', 'left', 'transform', 'margin-top'], answer: 2, why: 'Transform runs on the compositor with no layout or paint. The other three change geometry and trigger layout each frame.' },
    { t: 'h', text: 'Modern CSS you should know in 2026' },
    { t: 'cards', items: [
      { icon: '🔍', title: ':has()', text: 'Relational "parent" selector. `.card:has(img)` styles a card that contains an image.' },
      { icon: '🪆', title: 'Native nesting', text: 'Write child rules inside the parent, like Sass, with no preprocessor.' },
      { icon: '🎚️', title: '@layer', text: 'Explicit cascade layers; layer order beats specificity.' },
      { icon: '📐', title: 'Logical props', text: '`margin-inline`, `padding-block`, `inset` instead of left/right/top/bottom.' },
      { icon: '🎨', title: 'color-mix(), oklch()', text: 'Mix colours and use perceptually uniform colour spaces for palettes.' },
      { icon: '🧭', title: 'Anchor positioning', text: 'Position tooltips/popovers relative to another element in pure CSS (newer, check support).' },
      { icon: '📜', title: 'Scroll-driven animation', text: 'Animate by scroll progress using `animation-timeline` (newer, check support).' },
      { icon: '🔤', title: 'text-wrap: balance', text: 'Evenly balanced headings without manual line breaks.' },
    ] },
    { t: 'code', lang: 'css', title: 'modern.css', code: `/* 1. :has() - form group with an invalid field */
.field:has(input:user-invalid) label { color: crimson; }
.card:has(> img) { grid-template-columns: 120px 1fr; }

/* 2. native nesting */
.nav {
  display: flex;
  gap: 1rem;

  a {
    color: inherit;
    &:hover { text-decoration: underline; }
    &[aria-current="page"] { font-weight: 700; }
  }

  @media (max-width: 600px) { flex-direction: column; }
}

/* 3. cascade layers: order here = priority, later layers win */
@layer reset, base, components, utilities;

@layer reset { *, *::before, *::after { box-sizing: border-box; } }
@layer components { .btn { padding: .5rem 1rem; } }
@layer utilities { .hidden { display: none; } }

h1, h2, h3 { text-wrap: balance; }
:where(a) { color: var(--brand); }`, notes: [
      { line: 2, text: 'The parent can finally react to its children, for example highlighting the label of an invalid field.' },
      { line: 6, text: 'Nesting is now native in all evergreen browsers. & means "the parent selector".' },
      { line: 17, text: 'Declares the layer order once. Utilities will beat components regardless of specificity.' },
      { line: 25, text: ':where adds 0 specificity, so this default link colour is trivially overridable.' },
    ] },
    { t: 'diagram', kind: 'layers', title: '@layer priority (bottom wins for normal rules)', layers: [
      { label: 'unlayered styles', sub: 'beat ALL layers (normal rules)', tone: 'green' },
      { label: 'utilities', sub: 'last declared layer', tone: 'cyan' },
      { label: 'components', tone: 'violet' },
      { label: 'base', tone: 'pink' },
      { label: 'reset', sub: 'first declared = lowest priority', tone: 'gray' },
    ], caption: 'Inside a layer, normal specificity still applies. For !important the order reverses. Third-party CSS can be put in a low layer so your code always wins.' },
    { t: 'h', text: 'Architecture: keeping CSS maintainable' },
    { t: 'p', text: 'CSS is global. Small projects survive; big ones turn into a fragile pile where deleting a rule breaks something unrelated. Architecture is a set of **conventions** that keep selectors low-specificity, predictable and local.' },
    { t: 'h3', text: 'BEM: Block, Element, Modifier' },
    { t: 'code', lang: 'css', title: 'bem.css', code: `/* Block: standalone component */
.product-card { border: 1px solid #e5e7eb; }

/* Element: part of the block, double underscore */
.product-card__title { font-size: 1.1rem; }
.product-card__price { font-weight: 700; }

/* Modifier: variation, double hyphen */
.product-card--featured { border-color: var(--brand); }
.product-card__price--sale { color: crimson; }`, notes: [
      { line: 2, text: 'A block is meaningful on its own and reusable anywhere.' },
      { line: 5, text: 'Elements are named after the block, not the DOM depth: .product-card__title, never .product-card__body__title.' },
      { line: 9, text: 'Modifiers change look/state and are added next to the base class: class="product-card product-card--featured".' },
    ] },
    { t: 'table', title: 'Common strategies', head: ['Approach', 'Idea', 'Trade-off'], rows: [
      ['BEM', 'Naming convention, flat single-class selectors', 'Verbose names, but no tooling needed'],
      ['Utility-first (Tailwind)', 'Compose small single-purpose classes in HTML', 'Fast, consistent; HTML gets long, learn the vocabulary'],
      ['CSS Modules', 'Build tool scopes class names per file', 'Real locality; needs a bundler'],
      ['CSS-in-JS / styled', 'Styles written with the component in JS', 'Dynamic styles; runtime cost in some libraries'],
      ['SMACSS / ITCSS', 'Order files from generic to specific', 'Good mental model for big codebases'],
    ] },
    { t: 'list', items: [
      'Prefer **classes** over IDs and over element or deep descendant selectors (`.nav ul li a`).',
      'Keep specificity flat: one class per rule wherever possible.',
      'Design tokens as variables: colours, spacing scale, radii, z-index, font sizes.',
      'One component = one block of CSS. Avoid styling a component from outside it.',
      'Lay out with Flex/Grid and `gap`; avoid margin hacks and magic numbers.',
      'Delete dead CSS; use DevTools Coverage or a linter (Stylelint) and Prettier.',
    ] },
    { t: 'hand', text: 'Interview me "CSS kaise organise karte ho?" ka jawab: tokens (variables) + BEM/modules + flat specificity + layers. Ye 4 cheezein bol do, kaafi hai.', tone: 'green' },
    { t: 'callout', kind: 'mistake', title: 'Mistakes that show up in code review', text: 'Pixel font sizes; `div` buttons; `outline: none` without a replacement focus style; `!important` everywhere; fixed heights on text containers; images with no width/height; `z-index: 99999`; desktop-first overrides; sizing with `vw` for text; copy-pasting the same colour hex 40 times.' },
    { t: 'quiz', q: 'With `@layer base, components;` an unlayered `.btn { color: red }` conflicts with `@layer components { #app .btn { color: blue } }`. Who wins?', options: ['blue, higher specificity', 'red, unlayered beats layered', 'Whichever is later', 'Error'], answer: 1, why: 'For normal declarations unlayered styles always beat layered ones, regardless of specificity. Layer order is checked before specificity in the cascade.' },
    { t: 'qa', title: 'Rapid-fire interview round', items: [
      { q: 'CSS variables vs Sass variables?', a: 'Sass variables are compile-time and static. CSS custom properties are runtime: they cascade, inherit, can be scoped and changed with JS, and power theming.' },
      { q: 'Transition vs animation?', a: 'Transitions interpolate between two states on a trigger. Animations use @keyframes with multiple steps, loops and more control.' },
      { q: 'What does :has() enable?', a: 'Selecting an element based on its descendants or following siblings, e.g. `.card:has(img)`, `label:has(+ input:required)`; previously impossible without JS.' },
      { q: 'How do you center a div vertically and horizontally?', a: '`display: grid; place-items: center` on the parent (or flex with justify-content and align-items: center).' },
      { q: 'Explain BEM.', a: 'Block__Element--Modifier naming convention producing flat, low-specificity, reusable class names.' },
      { q: 'How would you debug a style that is not applying?', a: 'Inspect in DevTools Styles pane: check if the rule appears struck-through (overridden), compare specificity and order, check for typos/invalid values (shown with warning icon), the computed tab, inherited values, and that the element matches the selector at all.' },
      { q: 'What are CSS preprocessors and do you still need them?', a: 'Sass/Less add variables, nesting, mixins. Native variables, nesting, color-mix and layers now cover most needs, though Sass is still common in legacy codebases.' },
      { q: 'How do you improve CSS performance?', a: 'Minify and split critical CSS, remove unused rules, avoid animating layout properties, keep selectors simple, use font-display, lazy-load below-the-fold assets, and set image dimensions to avoid layout shift.' },
    ] },
    { t: 'keypoints', items: [
      'Custom properties are live, inheritable and perfect for themes and design tokens.',
      'Transition for two-state effects; keyframes for sequences; animate transform/opacity and honour reduced-motion.',
      ':has(), nesting, @layer, logical properties and text-wrap: balance are modern essentials.',
      'Architecture = tokens + a naming/scoping convention + flat specificity.',
      'Debug with DevTools: matched rules, strikethroughs, computed, and the box-model view.',
    ] },
  ],
},
  ],
};
