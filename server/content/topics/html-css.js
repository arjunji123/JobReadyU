export default {
  id: 'html-css', title: 'HTML & CSS', icon: 'html5', color: '#fb923c', desc: 'Semantic HTML, Flexbox, Grid and responsive design.', level: 'Beginner',
  lectures: [
{
  id: 'first-web-page', title: 'What Is HTML? Build Your First Page', minutes: 19, part: 'Part 1 · Start Here',
  summary: 'Start from zero: how a web page works, your first HTML file, and what tags, elements and attributes are.',
  blocks: [
    { t: 'p', text: 'You do not need any programming experience to start here. By the end of this lecture you will have written a real web page and opened it in your browser. All you need is a computer, a browser (Chrome, Edge, Firefox or Safari) and a text editor.' },
    { t: 'h', text: 'What happens when you open a website' },
    { t: 'p', text: 'A **browser** is the app you use to view websites. A **server** is another computer that stores website files and hands them out when asked. A **URL** is the address you type, such as `https://example.com`. You ask, the server answers with files, and the browser draws them.' },
    { t: 'diagram', kind: 'seq', title: 'Opening a web page', actors: ['Your browser', 'Server'], messages: [
      { from: 0, to: 1, text: 'Please send me this page' },
      { from: 1, to: 0, text: 'Here is the HTML file', dashed: true },
      { from: 0, to: 1, text: 'It mentions a CSS file. Send that' },
      { from: 1, to: 0, text: 'Here are the styles', dashed: true },
    ], caption: 'The browser reads the files and draws the page on your screen.' },
    { t: 'hand', text: 'Where do these files live? On the server, far away. Your browser downloads a **copy** and draws it. That is why you can edit a page in DevTools and nobody else sees it: you scribbled on your photocopy, not the original.' },
    { t: 'h3', text: 'Reading a URL' },
    { t: 'p', text: 'A URL has parts, and each one answers a question. Take `https://example.com/pages/about.html`.' },
    { t: 'diagram', kind: 'cells', title: 'One address, piece by piece', rows: [{ label: 'part', cells: ['https://', 'example.com', '/pages/', 'about.html'], highlight: [1] }, { label: 'answers', cells: ['how to talk', 'which server', 'which folder', 'which file'], highlight: [] }], caption: 'The name of the server is called the domain.' },
    { t: 'p', text: '`https` is the set of rules for the conversation, called a **protocol**. The `s` means secure: the data is scrambled on the way so people in between cannot read it. When you double-click your own file, the address starts with `file://` instead. No server is involved: the browser reads straight from your disk.' },
    { t: 'h', text: 'The three languages of the web' },
    { t: 'table', title: 'Who does what', head: ['Language', 'Job', 'Example'], rows: [
      ['**HTML**', 'Content and structure: what is on the page', 'a heading, a paragraph, a button'],
      ['**CSS**', 'Appearance: how it looks', 'blue text, two columns, rounded corners'],
      ['**JavaScript**', 'Behaviour: what happens when you act', 'open a menu when clicked'],
    ] },
    { t: 'p', text: 'This topic teaches HTML and CSS. JavaScript has its own topic, which comes next. HTML stands for **HyperText Markup Language**. It is not a programming language: you do not give it instructions or logic. You **mark up** text to say what each piece is.' },
    { t: 'analogy', title: 'In real life', text: 'Think of a house. HTML is the walls, rooms and doors. CSS is the paint, furniture and lighting. JavaScript is the electricity that makes switches do something.' },
    { t: 'h', text: 'Your first page' },
    { t: 'steps', items: [
      { title: 'Install an editor', text: '**VS Code** is free and the most common choice. A basic editor also works, but avoid word processors such as Microsoft Word: they add hidden formatting.' },
      { title: 'Make a folder', text: 'Create a folder called `my-site`. All files for this website live inside it.' },
      { title: 'Create the file', text: 'Inside the folder create `index.html`. The `.html` ending tells the computer it is a web page. `index.html` is the name servers show by default.' },
      { title: 'Type the code and save', text: 'Copy the code below by hand. Typing it teaches you more than pasting.' },
      { title: 'Open it', text: 'Double-click the file. It opens in your browser. After each change, save and press refresh.' },
    ] },
    { t: 'code', lang: 'html', title: 'index.html', code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, I am Asha</h1>
    <p>I am learning to build websites.</p>
  </body>
</html>`, notes: [
      { line: 1, text: 'The doctype. It tells the browser this is modern HTML. Always the first line.' },
      { line: 2, text: 'The root element that holds everything. lang="en" says the page is in English.' },
      { line: 3, text: 'head holds information ABOUT the page. It is not shown on the page itself.' },
      { line: 4, text: 'Character encoding. UTF-8 lets you write any language and symbol correctly.' },
      { line: 5, text: 'Makes the page fit phone screens properly. Include it in every page.' },
      { line: 6, text: 'The text shown on the browser tab.' },
      { line: 8, text: 'body holds everything the visitor actually sees.' },
      { line: 9, text: 'h1 is the main heading of the page.' },
      { line: 10, text: 'p is a paragraph of text.' },
    ] },
    { t: 'h3', text: 'What the browser does with your file' },
    { t: 'diagram', kind: 'flow', title: 'From text file to visible page', steps: [{ label: 'Read the file', sub: 'top to bottom', tone: 'gray' }, { label: 'Find the tags', sub: 'h1, p, ...', tone: 'violet' }, { label: 'Build a tree', sub: 'elements inside elements', tone: 'cyan' }, { label: 'Draw it', sub: 'pixels on screen', tone: 'green' }], caption: 'The tree the browser builds is called the DOM (Document Object Model). You will meet it often.' },
    { t: 'table', title: 'Walkthrough: what each line of your page produces', head: ['Line in the file', 'What the browser does', 'What you see'], rows: [['`<!DOCTYPE html>`', 'switches to modern rules', 'nothing'], ['`<title>My first page</title>`', 'names the tab', 'text on the tab, not on the page'], ['`<h1>Hello, I am Asha</h1>`', 'creates a main heading', 'large bold text'], ['`<p>I am learning to build websites.</p>`', 'creates a paragraph', 'normal text below, with a gap']] },
    { t: 'h', text: 'Tags, elements and attributes' },
    { t: 'p', text: 'These three words appear in every lesson from here on, so learn them now. A **tag** is a name inside angle brackets. Most come in pairs: an opening tag `<p>` and a closing tag `</p>` with a slash. An **element** is the whole thing: opening tag, content and closing tag. An **attribute** is extra information written inside the opening tag, usually as `name="value"`.' },
    { t: 'diagram', kind: 'cells', title: 'The parts of one element', rows: [
      { label: 'opening tag', cells: ['<a', 'href="about.html"', '>'], highlight: [0, 2] },
      { label: 'content', cells: ['About me'], highlight: [] },
      { label: 'closing tag', cells: ['</a>'], highlight: [0] },
    ], caption: 'a is the tag name, href is an attribute, "about.html" is its value.' },
    { t: 'hand', text: 'An **element** is a labelled box: the opening tag opens the lid and says what is inside, the closing tag shuts it. An **attribute** is extra information stuck on the lid, such as where a link goes. Attributes go in the opening tag only.' },
    { t: 'code', lang: 'html', title: 'anatomy.html', code: `<!-- This is a comment. The browser ignores it. -->
<p>Chai is <strong>hot</strong>.</p>

<a href="about.html" title="Who I am">About me</a>

<img src="chai.jpg" alt="A cup of chai">
<br>`, notes: [
      { line: 1, text: 'Comments are notes for humans. They still reach the visitor, so never put secrets in them.' },
      { line: 2, text: 'Elements can sit inside other elements. This is called nesting.' },
      { line: 4, text: 'One element can have several attributes, separated by spaces.' },
      { line: 6, text: 'Some elements have no content, so no closing tag. They are called void elements.' },
      { line: 7, text: 'br is another void element: it forces a line break.' },
    ] },
    { t: 'h3', text: 'Nesting makes a family tree' },
    { t: 'p', text: 'Close tags in the reverse order you opened them. `<p><strong>hi</strong></p>` is right, `<p><strong>hi</p></strong>` is wrong. An element inside another is its **child**. The outer one is the **parent**. Two children of the same parent are **siblings**. Anything deeper down is a **descendant**.' },
    { t: 'diagram', kind: 'tree', title: 'The family tree of your first page', root: { label: 'html', children: [
      { label: 'head', children: [{ label: 'meta' }, { label: 'title' }] },
      { label: 'body', children: [{ label: 'h1' }, { label: 'p' }] },
    ] }, caption: 'head and body are siblings. h1 is a child of body and a descendant of html.' },
    { t: 'callout', kind: 'info', title: 'Spaces and new lines collapse', text: 'The browser turns any run of spaces and line breaks in your text into a single space. To start a new paragraph, use another `<p>`. Indent your code so people can read it; the page will not change.' },
    { t: 'quiz', q: 'Your HTML has three words on three separate lines inside one `<p>`. What does the browser show?', options: ['Three lines, exactly as typed', 'All three on one line, separated by single spaces', 'An error message', 'Only the first word'], answer: 1, why: 'Line breaks and extra spaces in the source collapse into one space. Use separate elements, such as paragraphs or list items, when you want separate lines.' },
    { t: 'hand', text: 'The browser never shows an error for broken HTML. It guesses what you meant. So if something looks odd, check your closing tags first.' },
    { t: 'h3', text: 'When the page looks wrong' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Your change does not show', 'file not saved, or page not refreshed', 'save, then reload the browser'], ['The browser shows the code as plain text', 'file saved as `index.html.txt`', 'rename it; turn on file extensions in your file manager'], ['Strange characters in place of accents or symbols', 'missing `<meta charset="UTF-8">` or the file is not saved as UTF-8', 'add the meta line'], ['Everything after one point is bold', 'a missing `</strong>`', 'close the tag where the bold should stop'], ['Tiny text on a phone', 'missing viewport meta', 'add the viewport line in head'], ['The title appears as page text', '`<title>` placed in body', 'move it into head']] },
    { t: 'h3', text: 'Elements you will use on your very first pages' },
    { t: 'table', title: 'A starter vocabulary', head: ['Element', 'Means', 'Void?'], rows: [['`h1` to `h6`', 'headings, biggest to smallest', 'no'], ['`p`', 'paragraph', 'no'], ['`a`', 'link', 'no'], ['`img`', 'picture', 'yes'], ['`ul`, `ol`, `li`', 'lists and their items', 'no'], ['`strong`, `em`', 'important, emphasised', 'no'], ['`button`', 'something to press', 'no'], ['`br`, `hr`', 'line break, topic break', 'yes']] },
    { t: 'p', text: 'Some attributes have no value at all. Their presence alone means yes. These are **boolean attributes**: `<button disabled>` is switched off, and removing the word switches it back on. Writing `disabled="false"` still disables it, because the attribute is there.' },
    { t: 'code', lang: 'html', title: 'A slightly bigger page', code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Asha | Learning web development</title>
  </head>
  <body>
    <h1>Asha</h1>
    <p>I am learning to <strong>build websites</strong>.</p>

    <h2>This week</h2>
    <ul>
      <li>HTML elements</li>
      <li>CSS next</li>
    </ul>

    <p><a href="https://developer.mozilla.org">Where I read the docs</a></p>
    <button disabled>Contact me (coming soon)</button>
  </body>
</html>`, notes: [{ line: 6, text: 'A useful title: it appears on the tab, in bookmarks and in search results.' }, { line: 12, text: 'h2 starts a section under the h1.' }, { line: 13, text: 'A list: ul is the box, each li is one item.' }, { line: 19, text: 'A boolean attribute. No value needed.' }] },
    { t: 'h3', text: 'Your best friend: DevTools' },
    { t: 'p', text: 'Right-click anything on a page and choose **Inspect**. The **Elements** panel shows the HTML, and you can edit it live. Nothing is saved to the file, so experiment freely. (In Safari, first enable the developer features in Settings, under Advanced.)' },
    { t: 'quiz', q: 'In `<a href="home.html">Home</a>`, what is `href`?', options: ['A tag', 'An element', 'An attribute', 'A comment'], answer: 2, why: '`a` is the tag name, `href` is an attribute that gives the link its destination, and the whole line is one element.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build `index.html` for yourself with: a tab title, one `h1` with your name, two paragraphs, one word marked `strong`, and one comment. It is correct when the tab shows your title (not the file name), the comment is invisible on the page, and DevTools shows `head` and `body` as two siblings inside `html`. Then delete the closing `</strong>` and refresh to see how the browser guesses.' },
    { t: 'callout', kind: 'remember', title: 'Where to look things up', text: 'Nobody memorises every element. **MDN Web Docs** (developer.mozilla.org) is the reference that working developers use. Search for "MDN" plus the element or property name.' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'What is the difference between a tag and an element?', a: 'A tag is the markup in angle brackets, such as `<p>`. An element is the opening tag, its content and the closing tag together.' },
      { q: 'What goes in head and what goes in body?', a: 'head holds information about the page (title, encoding, viewport, links to CSS). body holds the visible content.' },
      { q: 'What is a void element?', a: 'An element that cannot have content and has no closing tag, such as img, br, input, meta and link.' },
    ] },
    { t: 'keypoints', items: [
      'HTML = structure, CSS = looks, JavaScript = behaviour.',
      'A page is a text file ending in `.html` that the browser reads and draws.',
      'Element = opening tag + content + closing tag. Attributes go in the opening tag.',
      'Every page needs doctype, html, head (charset, viewport, title) and body.',
    ] },
  ],
},
{
  id: 'text-links-images', title: 'Headings, Lists, Links and Images', minutes: 19, part: 'Part 1 · Start Here',
  summary: 'The elements you will use on every single page, plus how file paths work.',
  blocks: [
    { t: 'p', text: 'With a handful of elements you can build most of the content on the web. All the code in this lecture goes inside `<body>`.' },
    { t: 'h', text: 'Headings and text' },
    { t: 'code', lang: 'html', title: 'text.html', code: `<h1>My Cooking Blog</h1>
<h2>Today: lemon rice</h2>
<h3>Why I love it</h3>

<p>It is <strong>quick</strong> and <em>really</em> tasty.</p>
<p>Serves two.<br>Takes 20 minutes.</p>

<hr>
<p>Use &lt;p&gt; for paragraphs &amp; keep them short.</p>`, notes: [
      { line: 1, text: 'Headings run from h1 (most important) to h6. Use one h1 for the page topic.' },
      { line: 2, text: 'h2 is a section under the h1. h3 is a sub-section under an h2.' },
      { line: 5, text: 'strong marks importance (shown bold). em marks emphasis (shown italic).' },
      { line: 6, text: 'br breaks a line inside a paragraph. Do not use it to add space between blocks.' },
      { line: 8, text: 'hr draws a break between topics.' },
      { line: 9, text: 'To show < > or & as text, write &lt; &gt; &amp;. These codes are called entities.' },
    ] },
    { t: 'hand', text: 'Pick a heading for its level, never for its size. You will change sizes with CSS in a couple of lectures.' },
    { t: 'h3', text: 'Headings make an outline' },
    { t: 'p', text: 'Think of headings as the table of contents of your page. The numbers say what belongs under what, just like chapters and sections in a book.' },
    { t: 'diagram', kind: 'tree', title: 'The outline made by the headings', root: { label: 'h1 My Cooking Blog', children: [{ label: 'h2 Today: lemon rice', children: [{ label: 'h3 Why I love it' }, { label: 'h3 Ingredients' }] }, { label: 'h2 Last week: dosa', children: [{ label: 'h3 The batter' }] }] }, caption: 'Each h3 belongs to the h2 above it. Skipping from h1 to h4 leaves holes in this outline.' },
    { t: 'table', title: 'Text elements you will reach for', head: ['Element', 'Use for', 'Looks like'], rows: [['`p`', 'a paragraph', 'a block with space around it'], ['`strong`', 'something important', 'bold'], ['`em`', 'stress, as in speech', 'italic'], ['`code`', 'a piece of code or a file name', 'monospace font'], ['`pre`', 'text where spaces and line breaks matter', 'monospace, kept exactly'], ['`blockquote`', 'a quotation from somewhere else', 'indented block']] },
    { t: 'code', lang: 'html', title: 'entities.html', code: `<p>5 &lt; 8 and 8 &gt; 5</p>
<p>Fish &amp; chips</p>
<p>&copy; 2026 Asha</p>
<pre>
  Step 1
      Step 2
</pre>`, notes: [{ line: 1, text: 'Without entities, the browser could read < as the start of a tag.' }, { line: 4, text: 'pre keeps your spacing, the one exception to the collapsing rule.' }], output: `5 < 8 and 8 > 5
Fish & chips
(c) 2026 Asha   (shown with the copyright sign)
  Step 1
      Step 2` },
    { t: 'h', text: 'Lists' },
    { t: 'p', text: 'Use `<ul>` (unordered list) for bullets and `<ol>` (ordered list) when the order matters. Each entry is an `<li>` (list item). To nest a list, put it **inside** an `<li>`.' },
    { t: 'code', lang: 'html', title: 'lists.html', code: `<h2>Ingredients</h2>
<ul>
  <li>Rice</li>
  <li>Spices
    <ul>
      <li>Mustard seeds</li>
      <li>Turmeric</li>
    </ul>
  </li>
</ul>

<h2>Method</h2>
<ol>
  <li>Cook the rice.</li>
  <li>Fry the spices.</li>
  <li>Mix and add lemon juice.</li>
</ol>`, notes: [
      { line: 2, text: 'ul: bullet points. Only li elements may be its direct children.' },
      { line: 5, text: 'A nested list lives inside the li it belongs to.' },
      { line: 13, text: 'ol: the browser numbers the items for you.' },
    ] },
    { t: 'h3', text: 'Two more list tricks' },
    { t: 'code', lang: 'html', title: 'ordered and description lists', code: `<ol start="4" reversed>
  <li>Plate</li>
  <li>Garnish</li>
</ol>

<dl>
  <dt>Prep time</dt>
  <dd>10 minutes</dd>
  <dt>Serves</dt>
  <dd>2</dd>
</dl>`, notes: [{ line: 1, text: 'start sets the first number. reversed counts downwards: 4, then 3.' }, { line: 6, text: 'A description list holds name and value pairs.' }, { line: 7, text: 'dt is the term, dd is its description.' }] },
    { t: 'h', text: 'Links' },
    { t: 'p', text: 'The `<a>` (anchor) element makes a link. Its `href` attribute is the destination. Links are what make the web a web.' },
    { t: 'code', lang: 'html', title: 'links.html', code: `<a href="https://developer.mozilla.org">MDN docs</a>
<a href="about.html">About me</a>
<a href="#method">Jump to the method</a>
<a href="mailto:hello@example.com">Email me</a>

<a href="menu.pdf" download>Download the menu</a>
<a href="https://example.com" target="_blank">Opens in new tab</a>

<h2 id="method">Method</h2>`, notes: [
      { line: 1, text: 'Absolute URL: the full address, used for other websites.' },
      { line: 2, text: 'Relative URL: a file in your own project, found from the current file.' },
      { line: 3, text: '# followed by an id scrolls to that element on the same page.' },
      { line: 4, text: 'mailto: opens the visitor email app. tel: does the same for phone calls.' },
      { line: 6, text: 'download saves the file instead of opening it.' },
      { line: 7, text: 'target="_blank" opens a new tab. Use it sparingly.' },
      { line: 9, text: 'id is a unique name for one element on the page.' },
    ] },
    { t: 'h3', text: 'File paths' },
    { t: 'diagram', kind: 'tree', title: 'A small project folder', root: { label: 'my-site/', children: [
      { label: 'index.html' },
      { label: 'images/', children: [{ label: 'rice.jpg' }] },
      { label: 'pages/', children: [{ label: 'about.html' }] },
    ] } },
    { t: 'table', title: 'Writing paths', head: ['You are in', 'You want', 'Write'], rows: [
      ['`index.html`', 'the photo', '`images/rice.jpg`'],
      ['`index.html`', 'the about page', '`pages/about.html`'],
      ['`pages/about.html`', 'the photo', '`../images/rice.jpg`'],
      ['any page on a server', 'the photo', '`/images/rice.jpg`'],
    ] },
    { t: 'hand', text: 'A relative path is read from the folder of **the file you are writing in**, not from where you saved your project. So the same image can need `images/rice.jpg` in one page and `../images/rice.jpg` in another.' },
    { t: 'p', text: '`../` means "go up one folder". A path starting with `/` begins at the top of the website, which works once the site is on a server but not when you double-click the file.' },
    { t: 'h3', text: 'What happens when you click a link' },
    { t: 'diagram', kind: 'seq', title: 'Clicking a relative link', actors: ['You', 'Browser', 'Server'], messages: [{ from: 0, to: 1, text: 'click "About me"' }, { from: 1, to: 1, text: 'join href with the current address' }, { from: 1, to: 2, text: 'send me /pages/about.html' }, { from: 2, to: 1, text: 'here is the HTML', dashed: true }, { from: 1, to: 0, text: 'draw the new page', dashed: true }], caption: 'For a #link, there is no request at all. The browser only scrolls.' },
    { t: 'table', title: 'How a relative href is resolved from https://example.com/blog/post.html', head: ['href', 'Becomes'], rows: [['`photo.jpg`', '`https://example.com/blog/photo.jpg`'], ['`images/photo.jpg`', '`https://example.com/blog/images/photo.jpg`'], ['`../about.html`', '`https://example.com/about.html`'], ['`/about.html`', '`https://example.com/about.html`'], ['`#comments`', '`https://example.com/blog/post.html#comments`'], ['`https://other.org/x`', '`https://other.org/x` (already complete)']] },
    { t: 'callout', kind: 'tip', title: 'Link text that makes sense alone', text: 'Screen reader users often jump from link to link and hear only the link text. A page full of "click here" tells them nothing. Write `<a href="menu.pdf">Download the menu (PDF)</a>`, not `To download the menu <a href="menu.pdf">click here</a>`.' },
    { t: 'h', text: 'Images' },
    { t: 'code', lang: 'html', title: 'image.html', code: `<img src="images/rice.jpg"
     alt="A bowl of yellow lemon rice"
     width="600" height="400">`, notes: [
      { line: 1, text: 'src is the path or URL of the picture.' },
      { line: 2, text: 'alt is the text alternative: read aloud to blind users, shown if the image fails.' },
      { line: 3, text: 'The image size in pixels. The browser reserves the space, so text does not jump.' },
    ] },
    { t: 'hand', text: '`alt` is what you would say if you were reading the page to someone over the phone: "there is a bowl of lemon rice here". It appears when the image fails to load and is read aloud by screen readers. If a picture is pure decoration, write `alt=""` so it is skipped.' },
    { t: 'table', title: 'Common image formats', head: ['Format', 'Best for'], rows: [
      ['JPEG', 'photos'],
      ['PNG', 'screenshots, sharp edges, transparency'],
      ['SVG', 'logos and icons (stays sharp at any size)'],
      ['WebP, AVIF', 'modern, much smaller photos and graphics'],
    ] },
    { t: 'quiz', q: 'What should the `alt` of a purely decorative swirl image be?', options: ['Leave the `alt` attribute out', '`alt="image"`', 'An empty value: `alt=""`', 'The file name'], answer: 2, why: 'An empty alt tells screen readers to skip it. With no alt at all, some readers announce the file name, which is noise.' },
    { t: 'callout', kind: 'mistake', title: 'Broken image?', text: 'Check the spelling and the capital letters. `Rice.JPG` and `rice.jpg` are different files on most servers, even if your laptop treats them as the same. Use lowercase file names with hyphens and no spaces.' },
    { t: 'analogy', title: 'In real life', text: 'A relative path is "two doors down from here". An absolute URL is a full postal address that works from anywhere.' },
    { t: 'quiz', q: 'You are in `pages/about.html` and want `images/rice.jpg` from the folder tree above. Which path works?', options: ['images/rice.jpg', '../images/rice.jpg', 'pages/images/rice.jpg', './rice.jpg'], answer: 1, why: '`../` climbs from `pages/` up to `my-site/`, then you go into `images/`.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Broken picture icon', 'wrong path, spelling or capital letters', 'compare the path with the real folder tree'], ['Link opens a "file not found" page', 'path written from the wrong folder', 'start from the folder of the current file'], ['Link `google.com` opens a missing file', 'no `https://`, so it is read as a relative path', 'write `https://google.com`'], ['Image is huge', 'no width given, so it shows at its natural size', 'add `width`/`height`, and later CSS `max-width: 100%`'], ['Image looks stretched', 'width and height do not match its shape', 'use the real proportions'], ['`#method` link does nothing', 'no element has `id="method"`', 'add the id, spelled the same']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make a folder `my-site` with `index.html`, `pages/about.html` and `images/` holding any photo. Link the two pages to each other, show the photo on **both**, and add a "Jump to bottom" link that uses an id. It is correct when both links work after double-clicking the file, the photo shows on both pages (the second needs `../`), and renaming the photo makes your `alt` text appear.' },
    { t: 'h3', text: 'Putting it together' },
    { t: 'code', lang: 'html', title: 'A small recipe page body', code: `<h1>Lemon rice</h1>
<p><a href="#method">Skip to the method</a></p>

<img src="images/rice.jpg" alt="A bowl of lemon rice"
     width="600" height="400">

<h2>Ingredients</h2>
<ul>
  <li>2 cups cooked rice</li>
  <li>1 lemon</li>
</ul>

<h2 id="method">Method</h2>
<ol>
  <li>Fry the spices.</li>
  <li>Mix in the rice and lemon.</li>
</ol>

<p><a href="pages/about.html">About the cook</a></p>`, notes: [{ line: 2, text: 'An in-page link, useful on long pages.' }, { line: 4, text: 'alt describes the picture, width and height reserve its space.' }, { line: 13, text: 'The id that the link on line 2 points to.' }, { line: 19, text: 'A relative link into a sub-folder.' }] },
    { t: 'callout', kind: 'info', title: 'Opening a new tab safely', text: 'With `target="_blank"` current browsers no longer let the new page control the old one. You will still see `rel="noopener noreferrer"` in codebases: `noopener` was the protection older browsers needed, and `noreferrer` also hides which page the visitor came from.' },
    { t: 'h3', text: 'Keeping pictures light' },
    { t: 'p', text: 'Pictures are usually the heaviest thing on a page. A photo straight from a phone can be several megabytes, and a visitor on mobile data waits for all of it even if you display it small.' },
    { t: 'diagram', kind: 'flow', title: 'Preparing a photo for the web', steps: [{ label: 'Original', sub: '4000px wide, several MB', tone: 'red' }, { label: 'Resize', sub: 'about twice the display width', tone: 'amber' }, { label: 'Compress', sub: 'JPEG or WebP', tone: 'cyan' }, { label: 'Add to the page', sub: 'alt, width, height', tone: 'green' }], caption: 'Free tools such as Squoosh do the resizing and compressing in the browser.' },
    { t: 'code', lang: 'html', title: 'caption and lazy loading', code: `<figure>
  <img src="images/rice-1200.webp" alt="Lemon rice with peanuts"
       width="600" height="400" loading="lazy">
  <figcaption>Ready in 20 minutes.</figcaption>
</figure>`, notes: [{ line: 1, text: 'figure ties a picture to its caption.' }, { line: 3, text: 'loading="lazy" delays the download until the visitor scrolls near it. Leave it off the picture at the very top.' }, { line: 4, text: 'The caption is visible to everyone. It does not replace alt.' }] },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'Difference between ul and ol?', a: 'ul is for items with no meaningful order; ol is for sequences, and the browser numbers them.' },
      { q: 'Relative vs absolute URL?', a: 'An absolute URL includes the protocol and domain. A relative URL is resolved from the address of the current page.' },
      { q: 'Why is alt important?', a: 'Screen readers read it, it appears if the image fails to load, and search engines use it to understand the picture.' },
    ] },
    { t: 'keypoints', items: [
      'h1 to h6 show structure; p, strong and em handle text.',
      'ul and ol contain li items; nest a list inside an li.',
      '`<a href>` links to other sites, your own files, or an id on the page.',
      'Every img needs src and alt; add width and height.',
    ] },
  ],
},
{
  id: 'tables-and-grouping', title: 'Tables, div and span, Block and Inline', minutes: 17, part: 'Part 1 · Start Here',
  summary: 'Show data in rows and columns, group content, and learn why some elements start on a new line.',
  blocks: [
    { t: 'h', text: 'Tables: for data with rows and columns' },
    { t: 'p', text: 'Use a table for things you would put in a spreadsheet: marks, prices, timetables. A table is built row by row. `<tr>` is a table row, `<th>` is a header cell and `<td>` is a data cell.' },
    { t: 'code', lang: 'html', title: 'marks.html', code: `<table>
  <caption>Test marks</caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Maths</th>
      <th scope="col">Science</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Asha</th>
      <td>88</td>
      <td>92</td>
    </tr>
    <tr>
      <th scope="row">Ravi</th>
      <td colspan="2">Absent</td>
    </tr>
  </tbody>
</table>`, notes: [
      { line: 2, text: 'caption is the table title.' },
      { line: 3, text: 'thead groups the header rows, tbody groups the data rows.' },
      { line: 5, text: 'scope="col" says this header names a column. Screen readers use it.' },
      { line: 12, text: 'scope="row" says this header names its row.' },
      { line: 18, text: 'colspan="2" makes one cell cover two columns. rowspan does the same for rows.' },
    ] },
    { t: 'hand', text: 'Build a table the way you would dictate it: "new row: this cell, this cell, this cell. Next row". You never describe columns. A column is just whatever lines up when every row has its cells in the same order.' },
    { t: 'p', text: 'A table has no borders by default. You will add them with CSS in the next lectures.' },
    { t: 'callout', kind: 'mistake', title: 'Not for page layout', text: 'Years ago people built whole page layouts with tables. Do not. Layout is done with CSS (Flexbox and Grid, taught later).' },
    { t: 'h3', text: 'How the browser lays out your rows' },
    { t: 'diagram', kind: 'cells', title: 'The marks table as the browser sees it', rows: [{ label: 'header row', cells: ['Name', 'Maths', 'Science'], highlight: [0, 1, 2] }, { label: 'row 1', cells: ['Asha', '88', '92'], highlight: [0] }, { label: 'row 2', cells: ['Ravi', 'Absent', '(covered)'], highlight: [0, 1, 2] }], caption: 'colspan="2" makes "Absent" take the second and third column, so that row has only two cells in the code.' },
    { t: 'p', text: 'The browser counts the cells in every row and lines them up into columns. A cell with `colspan` or `rowspan` counts as more than one. So the rule when you write by hand is: **every row must add up to the same number of columns**.' },
    { t: 'code', lang: 'html', title: 'rowspan.html', code: `<table>
  <tr><th>Day</th><th>Time</th><th>Class</th></tr>
  <tr><th rowspan="2">Monday</th><td>9:00</td><td>HTML</td></tr>
  <tr><td>11:00</td><td>CSS</td></tr>
</table>`, notes: [{ line: 3, text: 'rowspan="2": the Monday cell reaches down into the next row.' }, { line: 4, text: 'This row lists only two cells. The first column is already taken by Monday.' }], output: `Day     Time    Class
Monday  9:00    HTML
        11:00   CSS` },
    { t: 'table', title: 'Table elements', head: ['Element', 'What it is', 'Needed?'], rows: [['`table`', 'the whole table', 'yes'], ['`caption`', 'its title, read first by screen readers', 'recommended'], ['`thead` / `tbody` / `tfoot`', 'header, body and totals groups', 'optional (the browser adds `tbody` itself)'], ['`tr`', 'one row', 'yes'], ['`th`', 'header cell, bold by default', 'for every row or column title'], ['`td`', 'data cell', 'yes']] },
    { t: 'h3', text: 'A first look at table borders' },
    { t: 'p', text: 'You will learn CSS next. This is the one snippet that makes a table readable, so you can check your cells while practising. Put it inside `<head>`.' },
    { t: 'code', lang: 'html', title: 'borders for practice', code: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid gray; padding: 6px 12px; }
</style>`, notes: [{ line: 2, text: 'Merges neighbouring borders into one line instead of two.' }, { line: 3, text: 'A border and some inner space on every cell.' }] },
    { t: 'h', text: 'div and span: boxes with no meaning' },
    { t: 'p', text: 'Sometimes you only want to group things so you can style them. `<div>` groups larger pieces. `<span>` wraps a few words inside a line. Neither changes how the content looks until you add CSS.' },
    { t: 'code', lang: 'html', title: 'grouping.html', code: `<div class="product-card">
  <h2>Steel bottle</h2>
  <p>Price: <span class="price">Rs 499</span></p>
</div>

<div class="product-card sale">
  <h2>Lunch box</h2>
  <p>Price: <span class="price">Rs 299</span></p>
</div>`, notes: [
      { line: 1, text: 'class is a label you invent. Many elements can share it.' },
      { line: 3, text: 'span marks only the price, without breaking the line.' },
      { line: 6, text: 'One element can have several classes, separated by spaces.' },
    ] },
    { t: 'table', title: 'class vs id', head: ['', '`class`', '`id`'], rows: [
      ['How many elements?', 'any number', 'exactly one per page'],
      ['Per element', 'several allowed', 'one'],
      ['Main use', 'styling groups', 'link targets, form labels'],
    ] },
    { t: 'quiz', q: 'You want to style three product cards the same way. What should you give them?', options: ['The same `id`', 'Three different tags', 'Nothing, CSS cannot group elements', 'The same `class`'], answer: 3, why: 'A class is meant to be shared. An id must be unique in the page, so repeating it is invalid HTML.' },
    { t: 'h3', text: 'Grouping in a real page' },
    { t: 'p', text: 'Here is why grouping matters. You will not style each element one by one. You wrap related things in a box, give the box a class, and style or move the whole box at once.' },
    { t: 'diagram', kind: 'tree', title: 'The structure of grouping.html', root: { label: 'body', children: [{ label: 'div.product-card', children: [{ label: 'h2 Steel bottle' }, { label: 'p', children: [{ label: 'span.price' }] }] }, { label: 'div.product-card.sale', children: [{ label: 'h2 Lunch box' }, { label: 'p', children: [{ label: 'span.price' }] }] }] }, caption: 'The notation div.product-card means a div with class="product-card". CSS uses the same dot.' },
    { t: 'h', text: 'Block and inline' },
    { t: 'p', text: 'Every element has a default way of sitting on the page. A **block** element starts on a new line and takes the full width available. An **inline** element sits within a line of text and is only as wide as its content.' },
    { t: 'diagram', kind: 'layers', title: 'Block elements stack; inline ones sit side by side', layers: [
      { label: '<h1> block', sub: 'takes the whole line', tone: 'violet' },
      { label: '<p> block', sub: 'text <a> <strong> <span> flow inside', tone: 'cyan' },
      { label: '<div> block', sub: 'starts on a new line again', tone: 'pink' },
    ] },
    { t: 'hand', text: 'Block or inline is only the **default** behaviour, and CSS can change it with `display`. It does not change what the element means. A link made to look like a big block is still a link.' },
    { t: 'table', title: 'Common examples', head: ['Block', 'Inline'], rows: [
      ['`div`, `p`, `h1`-`h6`', '`span`, `a`'],
      ['`ul`, `ol`, `li`', '`strong`, `em`'],
      ['`table`, `form`', '`img`, `input`, `button`'],
    ] },
    { t: 'analogy', title: 'In real life', text: 'Block elements are like paragraphs in a book: each starts on its own line. Inline elements are like words you underline with a pen: they stay where they are in the sentence.' },
    { t: 'hand', text: 'Reach for a more specific element first. div and span are what you use when nothing else describes the content.' },
    { t: 'quiz', q: 'You want to colour just one word inside a sentence. Which element wraps it?', options: ['div', 'span', 'table', 'p'], answer: 1, why: '`span` is inline, so the sentence stays on one line. A `div` would break it apart.' },
    { t: 'h3', text: 'Walkthrough: one change, step by step' },
    { t: 'steps', items: [{ title: 'Start with plain text', text: '`<p>Price: Rs 499</p>`. CSS can style the whole paragraph, but not the price alone.' }, { title: 'Wrap the part you care about', text: '`<p>Price: <span class="price">Rs 499</span></p>`. The page looks exactly the same.' }, { title: 'Add a rule', text: '`.price { color: green; }` (CSS comes next). Only the price turns green.' }, { title: 'Reuse it', text: 'Give every other price the same class. One rule now styles them all.' }] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Columns do not line up', 'one row has too few or too many cells', 'count cells, including colspan and rowspan'], ['Table has no lines', 'that is the default', 'add CSS borders later; nothing is broken'], ['A word jumps to its own line', 'you used `div` for part of a sentence', 'use `span`'], ['Text appears above the table', 'text placed inside `table` but outside a cell', 'move it into a `td` or a `caption`'], ['A link to `#price` always goes to the first one', 'the same id used twice', 'use a class, keep ids unique']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a timetable with a caption, a header row (Day, 9:00, 11:00) and three days. Make one class fill both time slots with `colspan="2"`. Then wrap the table and a heading in `<div class="timetable">`. It is correct when all columns line up, and in DevTools every row adds up to three columns.' },
    { t: 'h3', text: 'What may go inside what' },
    { t: 'table', title: 'Nesting rules that matter', head: ['This', 'May contain', 'Must not contain'], rows: [['`div`', 'almost anything', ''], ['`span`', 'text and inline elements', 'blocks such as `div` or `p`'], ['`p`', 'text and inline elements', '`div`, `ul`, `table`, another `p`'], ['`ul`, `ol`', '`li`', 'text or other elements directly'], ['`a`', 'text, even a whole card', 'another link or a button'], ['`tr`', '`th`, `td`', 'loose text']] },
    { t: 'code', lang: 'html', title: 'The browser repairs a broken rule', code: `<!-- you write -->
<p>Offer:<div>50% off</div></p>

<!-- the browser builds -->
<p>Offer:</p>
<div>50% off</div>
<p></p>`, notes: [{ line: 2, text: 'A div is not allowed inside a p.' }, { line: 5, text: 'The browser closed the paragraph early.' }, { line: 7, text: 'The leftover </p> became an empty paragraph. Your styles on p now behave strangely.' }] },
    { t: 'h3', text: 'Seeing block and inline change' },
    { t: 'code', lang: 'html', title: 'display.html', code: `<style>
  span, div { border: 1px solid gray; }
  .as-block  { display: block; }
  .as-inline { display: inline; }
</style>

<p>One <span>inline</span> and <span class="as-block">a block</span> span.</p>

<div class="as-inline">first</div>
<div class="as-inline">second</div>`, notes: [{ line: 2, text: 'Borders show you the real size of each box.' }, { line: 7, text: 'The second span jumps to its own line and stretches across.' }, { line: 9, text: 'These two divs now sit side by side, each as wide as its word.' }] },
    { t: 'table', title: 'The three display values to know now', head: ['`display`', 'New line?', 'Width and height can be set?', 'Typical use'], rows: [['`block`', 'yes', 'yes', 'sections, cards'], ['`inline`', 'no', 'no', 'words inside text'], ['`inline-block`', 'no', 'yes', 'buttons or badges in a row']] },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'div vs span?', a: 'Both have no meaning. div is block-level and groups sections; span is inline and wraps part of a line.' },
      { q: 'class vs id?', a: 'A class can be reused on many elements; an id must be unique in the page.' },
      { q: 'When should you use a table?', a: 'For tabular data with rows and columns, never for page layout.' },
    ] },
    { t: 'keypoints', items: [
      'table > tr > th/td, with caption, thead and tbody for clarity.',
      'div (block) and span (inline) group content for styling.',
      'class is reusable; id is unique.',
      'Block starts a new line; inline flows with text.',
    ] },
  ],
},
{
  id: 'css-first-steps', title: 'CSS First Steps: Rules and Selectors', minutes: 18, part: 'Part 1 · Start Here',
  summary: 'Attach CSS to a page, write your first rules and choose exactly which elements they style.',
  blocks: [
    { t: 'p', text: 'HTML says what things are. **CSS** (Cascading Style Sheets) says how they look. Without it every page is black text on white.' },
    { t: 'h', text: 'The shape of a rule' },
    { t: 'code', lang: 'css', title: 'styles.css', code: `/* This is a CSS comment */
h1 {
  color: darkgreen;
  font-size: 32px;
}`, notes: [
      { line: 2, text: 'The selector: which elements to style. Here, every h1.' },
      { line: 3, text: 'A declaration: property, colon, value, semicolon.' },
      { line: 4, text: 'font-size is the property, 32px is the value. px means pixels.' },
      { line: 5, text: 'The curly braces hold all declarations for this selector.' },
    ] },
    { t: 'hand', text: 'Read a rule as a sentence: "**find** every `h1`, then **set** its colour to dark green". The part before `{` chooses who. The lines inside say what changes. When styling fails, ask which half is wrong: did it find nothing, or set the wrong thing?' },
    { t: 'h3', text: 'What the browser does with a rule' },
    { t: 'diagram', kind: 'flow', title: 'How styles reach the screen', steps: [{ label: 'Read the CSS', sub: 'all rules', tone: 'violet' }, { label: 'For each element', sub: 'which selectors match?', tone: 'cyan' }, { label: 'Settle conflicts', sub: 'specificity, then order', tone: 'amber' }, { label: 'Draw', sub: 'final value for every property', tone: 'green' }], caption: 'This happens again whenever the page or its classes change.' },
    { t: 'h', text: 'Three ways to add CSS' },
    { t: 'codetabs', tabs: [
      { label: 'External (best)', lang: 'html', code: `<!-- index.html, inside <head> -->
<link rel="stylesheet" href="styles.css">` },
      { label: 'Internal', lang: 'html', code: `<!-- inside <head> -->
<style>
  p { color: navy; }
</style>` },
      { label: 'Inline', lang: 'html', code: `<p style="color: navy;">Only this paragraph</p>` },
    ] },
    { t: 'table', title: 'Which one?', head: ['Way', 'Applies to', 'Use when'], rows: [
      ['External file', 'every page that links it', 'almost always'],
      ['`<style>` block', 'one page', 'quick demos'],
      ['`style` attribute', 'one element', 'rarely; hard to override'],
    ] },
    { t: 'p', text: 'To follow along: create `styles.css` next to `index.html`, add the `<link>` line to the head, save both and refresh.' },
    { t: 'diagram', kind: 'seq', title: 'Loading an external stylesheet', actors: ['Browser', 'Server / disk'], messages: [{ from: 0, to: 1, text: 'get index.html' }, { from: 1, to: 0, text: 'HTML containing <link href="styles.css">', dashed: true }, { from: 0, to: 1, text: 'get styles.css' }, { from: 1, to: 0, text: 'the rules', dashed: true }], caption: 'If the second request fails, the page still shows, just without styles.' },
    { t: 'h', text: 'Basic selectors' },
    { t: 'code', lang: 'html', title: 'index.html (body)', code: `<h1 id="page-title">Menu</h1>
<ul class="menu">
  <li>Tea <span class="price">20</span></li>
  <li class="special">Coffee <span class="price">40</span></li>
</ul>
<p>Prices in rupees.</p>` },
    { t: 'code', lang: 'css', title: 'styles.css', code: `p { color: gray; }

.price { font-weight: bold; }

#page-title { text-align: center; }

h1, p { font-family: Arial, sans-serif; }

.menu li { padding: 4px; }

li.special { background-color: gold; }`, notes: [
      { line: 1, text: 'Element selector: every p.' },
      { line: 3, text: 'Class selector starts with a dot: every element with class="price".' },
      { line: 5, text: 'ID selector starts with #: the one element with that id.' },
      { line: 7, text: 'A comma groups selectors: the same style for both.' },
      { line: 9, text: 'A space means "inside": li elements somewhere inside .menu.' },
      { line: 11, text: 'No space means "both at once": an li that also has class special.' },
    ] },
    { t: 'hand', text: 'That tiny space changes everything. `.menu li` and `.menu.li` are completely different selectors.' },
    { t: 'h3', text: 'Styling on hover' },
    { t: 'p', text: 'A **pseudo-class** is a keyword after a colon that targets an element in a certain state. `a:hover` applies while the mouse is over a link. `input:focus` applies while you are typing in a field.' },
    { t: 'code', lang: 'css', title: 'hover.css', code: `a { color: teal; }

a:hover { color: darkorange; }`, notes: [
      { line: 3, text: 'Applies only while the pointer is over the link.' },
    ] },
    { t: 'h3', text: 'Walkthrough: which elements does each rule hit?' },
    { t: 'table', title: 'Applied to the index.html above', head: ['Selector', 'Matches', 'Visible result'], rows: [['`p`', 'the one paragraph', '"Prices in rupees." turns gray'], ['`.price`', 'both spans', '20 and 40 turn bold'], ['`#page-title`', 'the h1', '"Menu" is centred'], ['`h1, p`', 'the heading and the paragraph', 'both use Arial'], ['`.menu li`', 'both list items', 'each gets 4px of inner space'], ['`li.special`', 'only the Coffee item', 'gold background']] },
    { t: 'h3', text: 'Watching one conflict being settled' },
    { t: 'code', lang: 'css', title: 'conflict.css', code: `p { color: black; }
.note { color: blue; }
p { color: red; }
#warning { color: orange; }
.note { color: green; }`, notes: [{ line: 1, text: 'Element selector: the weakest.' }, { line: 3, text: 'Same strength as line 1 and later, so it beats line 1 only.' }, { line: 5, text: 'Same strength as line 2 and later, so it beats line 2.' }] },
    { t: 'table', title: 'The colour each paragraph ends up with', head: ['HTML', 'Rules that match (lines)', 'Winner'], rows: [['`<p>Hi</p>`', '1, 3', 'red (later of two equals)'], ['`<p class="note">Hi</p>`', '1, 2, 3, 5', 'green (class beats element, later class wins)'], ['`<p class="note" id="warning">Hi</p>`', '1 to 5', 'orange (id beats class)']] },
    { t: 'h3', text: 'What the browser does with mistakes' },
    { t: 'p', text: 'CSS never stops with an error message. A declaration the browser does not understand is skipped, and it carries on with the next one. That is forgiving, and it also means typos fail silently.' },
    { t: 'code', lang: 'css', title: 'silent failures', code: `.card {
  colour: red;
  font-size: 20 px;
  padding: 12px;
}`, notes: [{ line: 2, text: 'Misspelt: the property is color. Ignored.' }, { line: 3, text: 'No space is allowed between number and unit. Ignored.' }, { line: 4, text: 'This one still works.' }] },
    { t: 'h', text: 'When two rules disagree' },
    { t: 'p', text: 'The "cascading" in CSS is the system that picks a winner. For now remember two simple ideas: a **more specific** selector wins (id beats class, class beats element), and between equally specific rules the **later** one wins. The full rules come in the Box Model lecture.' },
    { t: 'hand', text: '**Specificity** is about how precisely you pointed. "All paragraphs" is vague, "everything with class note" is narrower, "the one element with this id" is exact. The more exact instruction wins, even if it was written earlier in the file.' },
    { t: 'diagram', kind: 'flow', title: 'Strength of selectors (weakest to strongest)', steps: [
      { label: 'element', sub: 'p', tone: 'gray' },
      { label: 'class', sub: '.price', tone: 'cyan' },
      { label: 'id', sub: '#page-title', tone: 'violet' },
      { label: 'inline', sub: 'style="..."', tone: 'pink' },
    ] },
    { t: 'h3', text: 'Inheritance' },
    { t: 'p', text: 'Some properties, mostly text ones such as `color` and `font-family`, pass from a parent down to its children. So setting them once on `body` styles the whole page. Box properties such as borders do not pass down.' },
    { t: 'quiz', q: 'You set `color: navy` on `body`. What colour is the text in a paragraph with no colour rule of its own?', options: ['Navy, because colour is inherited', 'Black, because rules never pass down', 'Whatever was used last', 'It has no colour'], answer: 0, why: 'Text properties such as color pass from parent to child, so the paragraph picks it up from body. A rule written for the paragraph itself would override it.' },
    { t: 'analogy', title: 'In real life', text: 'A school dress code says "everyone wears blue" (element rule). Your class has a green day (class rule). One student has a medical exception (id rule). The more specific instruction wins.' },
    { t: 'callout', kind: 'tip', title: 'Style not working?', text: 'Right-click the element and choose Inspect. The **Styles** panel lists every rule that matched. A crossed-out line was beaten by another rule. If your rule is missing, check the file name in `<link>` and the spelling of the selector.' },
    { t: 'quiz', q: 'Which selector targets every element with `class="note"`?', options: ['note', '#note', '.note', '*note'], answer: 2, why: 'A dot selects by class, `#` selects by id, and a bare word selects an element name.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['No styles at all', 'wrong `href` in `<link>`, or file not saved', 'check the Network tab in DevTools for a failed styles.css'], ['One rule and everything after it is ignored', 'a missing `}`', 'close the block'], ['One line is ignored', 'a missing `;` on the line before, or a misspelt property', 'DevTools marks the invalid line'], ['`.menu` rule does nothing', 'HTML says `class="Menu"`', 'class names are case-sensitive'], ['A rule loses although it is last', 'an earlier selector is more specific', 'compare selectors, not only order']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Style the menu page: a gray paragraph, bold prices, a centred title, and a gold background on one item that turns orange while the mouse is over it (`li.special:hover`). Then add `color: red` to `.price` and `color: blue` to `span` **below** it. It is correct if the prices stay red: class beats element even when the element rule comes later.' },
    { t: 'h3', text: 'Where your default styles come from' },
    { t: 'p', text: 'A page with no CSS of yours still has large headings and blue underlined links. Every browser ships its own small stylesheet. Your rules are layered on top of it.' },
    { t: 'diagram', kind: 'layers', title: 'Who styles an element, strongest first', layers: [{ label: 'Your rules', sub: 'external, style block, inline', tone: 'violet' }, { label: 'Inherited from the parent', sub: 'only for some properties', tone: 'cyan' }, { label: 'Browser default stylesheet', sub: 'h1 is big, links are blue', tone: 'gray' }], caption: 'An inherited value is weak: any rule that targets the element itself beats it, even the browser default. That is why links stay blue when you colour the body.' },
    { t: 'h3', text: 'Walkthrough: fixing a style with DevTools' },
    { t: 'steps', items: [{ title: 'Inspect', text: 'Right-click the price that looks wrong and choose Inspect.' }, { title: 'Read the Styles panel', text: 'Rules are listed strongest first. Each shows its file name and line number.' }, { title: 'Find the struck line', text: 'A crossed-out `font-weight` means another rule above replaced it.' }, { title: 'Experiment', text: 'Click a value and type a new one. Add a declaration by clicking inside the braces.' }, { title: 'Copy it back', text: 'DevTools changes vanish on reload, so paste what worked into `styles.css`.' }] },
    { t: 'callout', kind: 'tip', title: 'Name classes by meaning', text: '`.price` and `.warning` survive a redesign. `.red-big-text` becomes a lie the day the design turns it blue.' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'What are the three ways to add CSS?', a: 'External stylesheet via link, a style element, and the style attribute. External is preferred because it is reusable and cacheable.' },
      { q: 'What does "cascading" mean?', a: 'Several rules can apply to one element, and the browser resolves conflicts by importance, specificity and order.' },
      { q: 'Difference between `.a .b` and `.a.b`?', a: 'The first matches .b inside .a; the second matches one element that has both classes.' },
    ] },
    { t: 'keypoints', items: [
      'A rule is `selector { property: value; }`.',
      'Prefer an external stylesheet linked in the head.',
      'Element, `.class`, `#id`, grouping with commas, descendant with a space.',
      'More specific wins; on a tie the later rule wins.',
    ] },
  ],
},
{
  id: 'colors-units-text', title: 'Colours, Units, Text and Spacing', minutes: 21, part: 'Part 1 · Start Here',
  summary: 'The everyday properties that make a plain page look designed.',
  blocks: [
    { t: 'p', text: 'You can choose elements. Now learn the values you will give them. These few properties cover most day-to-day styling.' },
    { t: 'h', text: 'Colours' },
    { t: 'table', title: 'Ways to write the same orange', head: ['Format', 'Example', 'How to read it'], rows: [
      ['Name', '`orange`', 'about 140 built-in names'],
      ['Hex', '`#ffa500`', 'red, green, blue as two digits each, 00 to ff'],
      ['RGB', '`rgb(255 165 0)`', 'red, green, blue from 0 to 255'],
      ['HSL', '`hsl(39 100% 50%)`', 'hue (0-360), saturation, lightness'],
    ] },
    { t: 'code', lang: 'css', title: 'colors.css', code: `body {
  color: #1f2937;
  background-color: white;
}

.overlay { background-color: rgb(0 0 0 / 50%); }

.banner {
  background-image: linear-gradient(to right, orange, crimson);
  color: white;
}

.hero {
  background-image: url("images/hills.jpg");
  background-size: cover;
  background-position: center;
}`, notes: [
      { line: 2, text: 'color sets the TEXT colour.' },
      { line: 3, text: 'background-color paints behind the element.' },
      { line: 6, text: 'The value after the slash is opacity: 50% see-through black.' },
      { line: 9, text: 'A gradient is an image the browser draws for you.' },
      { line: 15, text: 'cover scales the picture to fill the box, cropping if needed.' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Readable colours', text: 'Light grey text on white looks elegant and is hard to read. Keep strong contrast. DevTools shows a contrast ratio when you click a colour swatch; aim for 4.5 or higher for normal text.' },
    { t: 'h3', text: 'Reading a hex colour' },
    { t: 'diagram', kind: 'cells', title: '#ffa500 split into its three parts', rows: [{ label: 'digits', cells: ['#', 'ff', 'a5', '00'], highlight: [1, 2, 3] }, { label: 'channel', cells: ['', 'red', 'green', 'blue'], highlight: [] }, { label: '0 to 255', cells: ['', '255', '165', '0'], highlight: [] }], caption: 'Hex counts in base 16: digits 0 to 9, then a to f. ff is the maximum, 255. Full red, medium green, no blue gives orange.' },
    { t: 'p', text: 'Shortcuts you will see: `#fff` is white (`#ffffff` with each digit doubled), `#000` is black, and equal red, green and blue always give a shade of gray. An extra pair at the end, as in `#ffa50080`, sets opacity.' },
    { t: 'h3', text: 'Making shades with HSL' },
    { t: 'p', text: 'HSL is the friendliest format for building a set of colours by hand. Keep the hue, which is the colour itself, and change only the lightness. You get matching shades for backgrounds, borders and text.' },
    { t: 'diagram', kind: 'cells', title: 'One blue, five jobs: hsl(220 80% L)', rows: [{ label: 'lightness', cells: ['96%', '85%', '55%', '40%', '20%'] }, { label: 'use', cells: ['background', 'border', 'button', 'hover', 'text'], highlight: [2] }] },
    { t: 'code', lang: 'css', title: 'a small palette', code: `.notice {
  background-color: hsl(220 80% 96%);
  border: 1px solid hsl(220 80% 85%);
  color: hsl(220 80% 20%);
}`, notes: [{ line: 2, text: 'Very light, so dark text stays readable.' }, { line: 4, text: 'The same hue, very dark: strong contrast with the background.' }] },
    { t: 'h', text: 'Units' },
    { t: 'table', title: 'The units you need first', head: ['Unit', 'Means', 'Use for'], rows: [
      ['`px`', 'one CSS pixel, a fixed size', 'borders, small details'],
      ['`%`', 'a share of the parent', 'widths'],
      ['`rem`', 'times the root font size (usually 16px)', 'text and spacing'],
      ['`em`', 'times the current font size', 'spacing that grows with text'],
      ['`vw` / `vh`', '1% of the window width / height', 'full-screen sections'],
    ] },
    { t: 'hand', text: '`rem` means "times the page\'s base text size", usually 16px. If a reader raises that setting to 20px for their eyes, everything written in rem grows with it. `px` is a stubborn ruler that ignores the request. `em` is similar to rem but measures from the current element\'s own text size.' },
    { t: 'diagram', kind: 'cells', title: 'rem with a 16px root size', rows: [
      { label: 'rem', cells: ['0.5', '1', '1.5', '2'] },
      { label: 'pixels', cells: ['8px', '16px', '24px', '32px'], highlight: [1] },
    ], caption: 'If a visitor sets a larger default font in the browser, rem sizes grow with it. px sizes do not.' },
    { t: 'h3', text: 'Walkthrough: em and rem side by side' },
    { t: 'code', lang: 'css', title: 'em-vs-rem.css', code: `html { font-size: 16px; }
.card { font-size: 20px; }
.card h2 { font-size: 1.5em; }
.card button {
  font-size: 1rem;
  padding: 0.5em 1em;
}`, notes: [{ line: 1, text: 'Shown only to make the sums clear. In real projects leave the root size alone.' }, { line: 3, text: 'em on font-size multiplies the parent text size.' }, { line: 6, text: 'em on padding multiplies the size of the element itself.' }] },
    { t: 'table', title: 'The pixel values the browser calculates', head: ['Declaration', 'Sum', 'Result'], rows: [['`h2` `1.5em`', '1.5 × 20 (card)', '30px'], ['`button` `1rem`', '1 × 16 (root)', '16px'], ['`button` padding `0.5em`', '0.5 × 16 (button)', '8px'], ['`button` padding `1em`', '1 × 16 (button)', '16px']] },
    { t: 'h', text: 'Text styling' },
    { t: 'code', lang: 'css', title: 'text.css', code: `body {
  font-family: system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.02em;
}

a { text-decoration: none; }

.label {
  text-transform: uppercase;
  font-style: italic;
}`, notes: [
      { line: 2, text: 'A font stack: the browser uses the first one available. End with a generic family.' },
      { line: 4, text: 'Space between lines, as a multiple of the font size. 1.4 to 1.7 reads well.' },
      { line: 9, text: '400 is normal, 700 is bold.' },
      { line: 14, text: 'Removes the underline. Keep links recognisable in some other way.' },
    ] },
    { t: 'h3', text: 'Using a web font' },
    { t: 'code', lang: 'css', title: 'web-font.css', code: `@font-face {
  font-family: "Brand Sans";
  src: url("fonts/brand.woff2") format("woff2");
  font-display: swap;
}

body { font-family: "Brand Sans", system-ui, sans-serif; }`, notes: [
      { line: 1, text: 'Teaches the browser a new font from a file you host.' },
      { line: 3, text: 'WOFF2 is the compact web font format.' },
      { line: 4, text: 'Show text in a fallback font at once, then swap when the font arrives.' },
      { line: 7, text: 'Use the name you declared, with fallbacks after it.' },
    ] },
    { t: 'h3', text: 'Text and background properties at a glance' },
    { t: 'table', title: 'The ones you will type every day', head: ['Property', 'Common values', 'Effect'], rows: [['`font-weight`', '`400`, `600`, `700`', 'how heavy the letters are'], ['`line-height`', '`1.5`', 'room between lines'], ['`text-align`', '`left`, `center`, `right`', 'where lines sit in the box'], ['`text-decoration`', '`none`, `underline`', 'lines on text'], ['`background-size`', '`cover`, `contain`', 'fill and crop, or fit entirely'], ['`background-repeat`', '`no-repeat`', 'stop a picture tiling'], ['`opacity`', '`0` to `1`', 'fades the whole element, text included']] },
    { t: 'h', text: 'Size, space and borders' },
    { t: 'p', text: 'Every element is a rectangle. **Padding** is space inside it, between content and edge. **Border** is the edge. **Margin** is space outside, pushing neighbours away. The Box Model lecture goes deeper.' },
    { t: 'diagram', kind: 'cells', title: 'A slice through one box, left to right', rows: [
      { cells: ['margin', 'border', 'padding', 'content', 'padding', 'border', 'margin'], highlight: [3] },
    ] },
    { t: 'hand', text: 'Quick test for padding or margin: give the box a background colour. The colour fills the **padding** but never the **margin**. Want more room around the text inside the colour? Padding. Want to push the neighbour away? Margin.' },
    { t: 'code', lang: 'css', title: 'card.css', code: `.card {
  width: 300px;
  padding: 16px;
  margin: 24px auto;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 10%);
}`, notes: [
      { line: 3, text: 'The same 16px on all four sides.' },
      { line: 4, text: 'Two values: top and bottom, then left and right. auto centres the box.' },
      { line: 5, text: 'Shorthand: width, style, colour.' },
      { line: 6, text: 'Rounds the corners. 50% turns a square into a circle.' },
      { line: 7, text: 'Shadow: x offset, y offset, blur, colour.' },
    ] },
    { t: 'table', title: 'Shorthand order for margin and padding', head: ['You write', 'Meaning'], rows: [
      ['`8px`', 'all sides'],
      ['`8px 16px`', 'top/bottom, left/right'],
      ['`8px 16px 4px`', 'top, left/right, bottom'],
      ['`8px 16px 4px 2px`', 'top, right, bottom, left (clockwise)'],
    ] },
    { t: 'quiz', q: 'What does `margin: 8px 16px` mean?', options: ['8px left and right, 16px top and bottom', '8px top and bottom, 16px left and right', '8px on top, 16px on the bottom, none on the sides', '24px on every side'], answer: 1, why: 'With two values the first is for top and bottom, the second for left and right.' },
    { t: 'hand', text: 'Pick a small spacing scale such as 4, 8, 16, 24, 32 and stick to it. Your pages will look tidier immediately.' },
    { t: 'analogy', title: 'In real life', text: 'A framed photo: the picture is the content, the white border card inside the frame is padding, the frame is the border, and the gap to the next frame on the wall is margin.' },
    { t: 'quiz', q: 'The root font size is 16px. How big is `1.5rem`?', options: ['15px', '24px', '17.5px', '32px'], answer: 1, why: '1.5 × 16 = 24 pixels.' },
    { t: 'h3', text: 'Units and values that go wrong' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['A declaration is ignored', 'missing unit: `width: 300`', 'write `300px` (only `0` and a few properties such as `line-height` take bare numbers)'], ['`margin: 0 auto` does not centre', 'the box has no width, or is inline', 'give it a width and make it a block'], ['Nested text gets bigger and bigger', '`em` font sizes multiply at each level', 'use `rem` for font size'], ['Text spills out of a box', 'a fixed `height`', 'use `min-height` or no height'], ['Web font never appears', 'wrong path in `url()`', 'paths in CSS start from the CSS file, not the HTML file'], ['`height: 50%` does nothing', 'the parent has no set height', 'use `vh` or let content decide']] },
    { t: 'diagram', kind: 'flow', title: 'Choosing a unit', direction: 'col', steps: [{ label: 'Is it text or spacing?', sub: 'yes: rem', tone: 'violet' }, { label: 'Should it follow the parent width?', sub: 'yes: %', tone: 'cyan' }, { label: 'Should it follow the window?', sub: 'yes: vw or vh', tone: 'amber' }, { label: 'A hairline or shadow?', sub: 'yes: px', tone: 'gray' }], caption: 'Ask the questions in order and stop at the first yes.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a profile card: 300px wide, centred, 16px padding, a 1px border, rounded corners, a `2rem` name and gray description with line height 1.6. Then open your browser settings and raise the default font size to 20px. It is correct if the text grows while the 1px border stays thin.' },
    { t: 'code', lang: 'css', title: 'Realistic: a readable article', code: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  color: #1f2937;
}

article {
  max-width: 65ch;
  margin: 2rem auto;
  padding: 0 1rem;
}

article h1 { font-size: 2rem; line-height: 1.2; }`, notes: [{ line: 1, text: 'Set text styles once on body; children inherit them.' }, { line: 9, text: 'ch is the width of the "0" character. About 65 per line is comfortable to read.' }, { line: 10, text: 'auto left and right centres the column.' }, { line: 14, text: 'Large text needs less line spacing than body text.' }] },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'px vs rem?', a: 'px is a fixed CSS pixel. rem is relative to the root font size, so it respects the user font-size setting.' },
      { q: 'Padding vs margin?', a: 'Padding is inside the border and shows the element background; margin is outside the border and is transparent.' },
      { q: 'Why end a font stack with a generic family?', a: 'So the browser has a sensible fallback if none of the named fonts is available.' },
    ] },
    { t: 'keypoints', items: [
      '`color` is text; `background-color` is behind it.',
      'Use rem for text and spacing, % for widths, px for fine details.',
      'Font stack, font-size, font-weight, line-height and text-align cover most text styling.',
      'Padding inside, border around, margin outside.',
    ] },
  ],
},
{
  id: 'semantic-html', title: 'Semantic HTML & Document Structure', minutes: 19, part: 'Part 2 · HTML In Depth',
  summary: 'Pick the right element for the job: better accessibility, SEO and maintainable code without a single extra class.',
  blocks: [
    { t: 'p', text: 'HTML is not about how things look. It is about what things **mean**. This is called **semantic** HTML (semantic = about meaning). Choosing the right tag is the cheapest quality upgrade you will ever make.' },
    { t: 'p', text: 'A `<button>` and a `<div onclick>` (a div with JavaScript attached to its click) can be made to look identical. Only the button is **focusable** (reachable with the Tab key), works with Enter and Space, and is announced as "button" by a **screen reader**, software that reads the page aloud to blind users.' },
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
<div class="footer">Copyright 2026</div>` }, right: { title: 'Semantic', tone: 'good', lang: 'html', code: `<header>
  <nav>
    <a href="/">Home</a>
  </nav>
</header>
<main>
  <h1>Blog</h1>
  <article>...</article>
</main>
<footer>Copyright 2026</footer>` } },
    { t: 'p', text: 'The right side gives you free landmarks for screen-reader users ("jump to main"), a clearer page for search engines to read, and code that explains itself without reading class names.' },
    { t: 'p', text: 'A **landmark** is a major region of the page that screen reader users can jump to directly. In the code above, `...` just means "more content goes here".' },
    { t: 'hand', text: 'To a screen reader, a page built only from `div`s is a building with no signs on any door. `<nav>`, `<main>` and the rest are the signs. Sighted users read the layout with their eyes, others read it from your tags.' },
    { t: 'analogy', title: 'In real life', text: 'A newspaper has a masthead, a section index, articles with headlines and a column of side notes. You find things without reading every word, because each region has a recognisable job. Semantic elements give software the same map.' },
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
      ['`<article>`', 'Standalone, reusable content', 'Would it make sense on its own elsewhere? Blog post, product card, comment'],
      ['`<section>`', 'Thematic group', 'Should have a heading. No heading? Probably a `<div>`'],
      ['`<aside>`', 'Tangentially related', 'Sidebar, glossary, related links'],
      ['`<div>` / `<span>`', 'No meaning', 'Last resort for styling hooks (block / inline)'],
    ] },
    { t: 'hand', text: "People mix up article and section all the time. Simple test: could you copy-paste this content somewhere else, on its own, and still have it make sense? If yes, it's an article." },
    { t: 'h', text: 'Headings: an outline, not a font size' },
    { t: 'p', text: 'Use `<h1>`–`<h6>` to build a **hierarchy**. One `<h1>` per page is the best practice (the page topic). Never skip levels (`h2` → `h4`) just because you want smaller text; use CSS for size. Screen-reader users navigate by headings, so they are your table of contents.' },
    { t: 'quiz', q: 'Your `h3` looks too big. What is the right fix?', options: ['Change it to an `h5`', 'Replace it with a bold `div`', 'Keep the `h3` and make it smaller with CSS', 'Delete the heading'], answer: 2, why: 'The heading level describes the outline of the page. Size is a CSS job, so change the look and keep the meaning.' },
    { t: 'code', lang: 'html', title: 'blog-post.html', code: `<article>
  <header>
    <h2>Why I switched to Grid</h2>
    <p>
      By <a href="/u/riya">Riya</a> ·
      <time datetime="2026-03-14">14 March 2026</time>
    </p>
  </header>

  <figure>
    <img src="grid.png" alt="Three-column grid with a spanning header"
         width="800" height="450" loading="lazy" />
    <figcaption>The header spans all three columns.</figcaption>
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
      { line: 12, text: 'width/height reserve space so text does not jump when the image arrives. loading="lazy" delays off-screen images; never use it on the big top (hero) image.' },
      { line: 13, text: 'figure and figcaption tie a picture and its caption together.' },
    ] },
    { t: 'h', text: 'Text-level and content elements you should know' },
    { t: 'cards', items: [
      { title: '<strong> vs <b>', text: '`strong` = important (screen readers may stress it). `b` = just bold stylistically.' },
      { title: '<em> vs <i>', text: '`em` = stress emphasis. `i` = alternate voice, e.g. a technical term or foreign word.' },
      { title: 'Lists', text: '`ul` unordered, `ol` ordered, `dl/dt/dd` for term–description pairs. Navigation menus are often a `ul` of links.' },
      { title: 'Tables', text: 'For tabular data only, never layout. Use `thead`, `tbody`, `th scope="col"`, `caption`.' },
      { title: 'Links', text: '`rel="noopener"` stops a new tab from controlling your page. Modern browsers already do this for `target="_blank"`.' },
      { title: '<details>/<summary>', text: 'Built-in accordion with zero JavaScript and keyboard support.' },
    ] },
    { t: 'h3', text: 'Other built-in elements worth knowing' },
    { t: 'code', lang: 'html', title: 'built-ins.html', code: `<details>
  <summary>Is delivery free?</summary>
  <p>Yes, on orders above Rs 499.</p>
</details>

<video src="intro.mp4" controls width="640" height="360"></video>
<audio src="song.mp3" controls></audio>

<iframe src="https://example.com/map" title="Office map"></iframe>

<svg width="40" height="40" role="img" aria-label="Online">
  <circle cx="20" cy="20" r="10" fill="green" />
</svg>`, notes: [
      { line: 1, text: 'A show/hide panel with keyboard support and no JavaScript.' },
      { line: 6, text: 'controls adds play, pause and volume buttons.' },
      { line: 9, text: 'iframe shows another page inside yours. Always give it a title.' },
      { line: 11, text: 'SVG draws shapes with markup. It stays sharp at any size.' },
    ] },
    { t: 'h3', text: 'Responsive images' },
    { t: 'p', text: 'A phone does not need the same huge file as a desktop. HTML lets you offer several files and let the browser choose. A **viewport** is the visible area of the browser window, and `vw` is 1% of its width.' },
    { t: 'code', lang: 'html', title: 'responsive-image.html', code: `<picture>
  <source media="(min-width: 800px)" srcset="wide.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="Students coding at a hackathon"
       width="1200" height="600" />
</picture>

<img
  src="card-480.jpg"
  srcset="card-480.jpg 480w, card-960.jpg 960w, card-1440.jpg 1440w"
  sizes="(min-width: 900px) 33vw, 100vw"
  alt="Laptop with code editor" />`, notes: [
      { line: 1, text: 'picture offers different crops (art direction) and formats. The browser takes the first source that matches.' },
      { line: 4, text: 'The img is still required. It is the fallback and carries alt.' },
      { line: 10, text: 'srcset lists candidates with their real widths (w).' },
      { line: 11, text: 'sizes tells the browser how wide the image will be on screen so it picks the best file before CSS loads.' },
    ] },
    { t: 'hand', text: 'You are not telling the browser which file to use for sure. You are handing it a menu. It looks at its own screen and the formats it understands, then picks. The `<img>` at the end is the fallback and the element that actually shows the picture.' },
    { t: 'quiz', q: 'You need a clickable control that opens a menu. Which is right?', options: ['<div onclick="open()">', '<span class="btn">', '<button type="button">', '<a> with no href'], answer: 2, why: 'Button gives you focus, keyboard activation (Enter/Space) and the right role for free. Use `<a href>` only for navigation.' },
    { t: 'h3', text: 'Walkthrough: what a screen reader user gets from your tags' },
    { t: 'steps', items: [{ title: 'Open the page', text: 'The reader announces the `title`, then the user asks for a list of landmarks: banner (`header`), navigation (`nav`), main, complementary (`aside`), contentinfo (`footer`).' }, { title: 'Jump to main', text: 'One key press skips the logo and menu. With only `div`s there is nothing to jump to.' }, { title: 'List the headings', text: 'The `h1` and `h2` text appears as a table of contents.' }, { title: 'Reach a control', text: 'A `button` is announced as "Add to cart, button". A clickable `div` is read as plain text.' }] },
    { t: 'diagram', kind: 'tree', title: 'Roles the browser derives automatically', root: { label: 'body', children: [{ label: 'header', sub: 'banner' }, { label: 'nav', sub: 'navigation' }, { label: 'main', sub: 'main', children: [{ label: 'article', sub: 'article' }, { label: 'aside', sub: 'complementary' }] }, { label: 'footer', sub: 'contentinfo' }] }, caption: 'header and footer count as page landmarks only when they are not inside an article, section, aside, nav or main.' },
    { t: 'h', text: 'Meta tags, SEO and sharing' },
    { t: 'p', text: '**SEO** (search engine optimisation) means helping search engines understand and list your page. Much of it happens in `<head>`.' },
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
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take any page made of `div`s (your product cards will do) and rebuild it with `header`, `nav`, `main`, `article` and `footer`. In Chrome DevTools open Elements, then the Accessibility pane, and turn on the full-page accessibility tree. It is correct when you see one `main`, a `navigation` region, headings in order with no skipped level, and no clickable `generic` elements.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you notice', 'Likely cause', 'Fix'], rows: [['Keyboard users cannot reach a control', 'a clickable `div` or `span`', 'use `button` or a link'], ['Screen reader offers no landmarks', 'everything is `div`', 'use `header`, `nav`, `main`, `footer`'], ['Heading list jumps from 1 to 4', 'levels chosen for size', 'fix the levels, style with CSS'], ['Shared link has no preview picture', 'missing Open Graph tags', 'add `og:title` and `og:image`']] },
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
      'Use picture/srcset/sizes for responsive images; lazy-load images below the fold (off screen at first).',
    ] },
  ],
},
{
  id: 'forms-accessibility', title: 'Forms & Accessibility Basics', minutes: 20, part: 'Part 2 · HTML In Depth',
  summary: 'Build forms that validate themselves, work with a keyboard and screen reader, and do not frustrate users.',
  blocks: [
    { t: 'p', text: 'Forms are how users give your app data: login, signup, checkout, search. Get them right and you get native validation, mobile keyboards, autofill and accessibility almost for free. Get them wrong and you lose users silently.' },
    { t: 'h', text: 'Your first form' },
    { t: 'p', text: 'A `<form>` wraps the fields. An `<input>` is a field, a `<label>` is its caption and a `<button>` sends it. When the form is submitted, the browser sends each field to the server as a `name=value` pair.' },
    { t: 'code', lang: 'html', title: 'search.html', code: `<form action="/search" method="get">
  <label for="q">Search recipes</label>
  <input id="q" name="q" type="text">
  <button type="submit">Search</button>
</form>`, notes: [
      { line: 1, text: 'action: where to send the data. method: how to send it.' },
      { line: 2, text: 'for="q" connects this label to the input with id="q".' },
      { line: 3, text: 'Typing "rice" and submitting opens /search?q=rice.' },
    ] },
    { t: 'hand', text: 'The `name` is the label on the envelope. When the form is sent, the browser posts pairs like `q=dosa`. A field with no `name` is simply **not sent**, with no error anywhere. `id` is for the page itself (such as linking a label), `name` is for whoever receives the data.' },
    { t: 'p', text: 'Receiving the data needs a server program, covered in the Node.js topic. Opened from your computer, this form will not find `/search`, and that is expected.' },
    { t: 'analogy', title: 'In real life', text: 'A paper application form at a counter. Each box has a printed caption (`label`), related boxes sit under one heading (`fieldset` and `legend`), and the clerk checks it again even though you filled it carefully (server validation).' },
    { t: 'h3', text: 'What actually gets sent' },
    { t: 'diagram', kind: 'seq', title: 'Submitting the search form', actors: ['User', 'Browser', 'Server'], messages: [{ from: 0, to: 1, text: 'types "lemon rice", presses Enter' }, { from: 1, to: 1, text: 'run built-in validation' }, { from: 1, to: 2, text: 'GET /search?q=lemon+rice' }, { from: 2, to: 1, text: 'results page', dashed: true }, { from: 1, to: 0, text: 'load and draw it', dashed: true }], caption: 'With method="post" the same pairs travel in the request body instead of the URL.' },
    { t: 'table', title: 'Which controls end up in the data', head: ['Control', 'Sent as', 'When nothing is chosen'], rows: [['text `input name="q"`', '`q=rice`', '`q=` (empty)'], ['checkbox `name="terms"` (no value)', '`terms=on`', 'not sent at all'], ['radio group `name="shift"`', '`shift=night`', 'not sent'], ['`select name="role"`', '`role=Student`', '`role=` (the empty option)'], ['any `disabled` field', 'never sent', 'never sent'], ['any field without `name`', 'never sent', 'never sent']] },
    { t: 'h', text: 'Anatomy of a good form' },
    { t: 'code', lang: 'html', title: 'signup.html', code: `<form action="/signup" method="post">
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
      { line: 1, text: 'method="post" sends data in the request body, for actions that change things. "get" puts it in the URL.' },
      { line: 2, text: 'fieldset + legend group related controls. Essential for radio groups.' },
      { line: 6, text: 'label for="id" links text to input: click the label to focus the field, and screen readers announce it.' },
      { line: 7, text: 'type="email" gives a mobile email keyboard and built-in format validation.' },
      { line: 8, text: 'autocomplete lets password managers and autofill work. Helps accessibility too.' },
      { line: 9, text: 'ARIA attributes (aria-...) give extra information to screen readers. This one reads the hint along with the field.' },
      { line: 20, text: 'Wrapping the input inside a label also works with no id needed.' },
      { line: 31, text: 'type="submit" is the default inside a form. Use type="button" for buttons that must NOT submit.' },
    ] },
    { t: 'hand', text: "A placeholder is not a label! It vanishes the moment someone starts typing, and its contrast is usually low. Always give the input a visible <label>." },
    { t: 'h3', text: 'Radio buttons and long text' },
    { t: 'code', lang: 'html', title: 'more-controls.html', code: `<fieldset>
  <legend>Preferred shift</legend>
  <label><input type="radio" name="shift" value="day" checked> Day</label>
  <label><input type="radio" name="shift" value="night"> Night</label>
</fieldset>

<label for="bio">About you</label>
<textarea id="bio" name="bio" rows="4"></textarea>`, notes: [
      { line: 3, text: 'Radios with the same name form a group: only one can be chosen. value is what gets sent.' },
      { line: 4, text: 'checked on the first one sets the default choice.' },
      { line: 8, text: 'textarea is for several lines of text.' },
    ] },
    { t: 'hand', text: 'Radio buttons know they belong together only because they share the same `name`. Give them different names and the user can tick all of them. The `value` is what gets sent for the one that is chosen.' },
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
    { t: 'p', text: '**Validation** means checking that the input is acceptable. Browsers do it on submit using attributes like `required` and `type="email"`, and show a message. You can style the states with pseudo-classes (the `:hover` family you met earlier). `:user-invalid` only applies *after* the user has interacted, so people are not shouted at on page load.' },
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
      { line: 8, text: ':focus-visible shows the ring when the browser thinks it helps: keyboard focus on anything, and text fields even when clicked. A mouse click on a button shows no ring.' },
    ] },
    { t: 'callout', kind: 'warn', title: 'Never trust the browser alone', text: 'HTML validation is for **UX**, not security. Anyone can bypass it with DevTools or a command-line tool that sends requests directly. The server must validate again. You will see this again in the Node and API topics.' },
    { t: 'quiz', q: 'The browser blocks an invalid email on your form. Must the server still check it?', options: ['No, the browser already did it', 'Only on mobile', 'Only if the form uses `get`', 'Yes, because requests can be sent without using your form'], answer: 3, why: 'Browser checks are a convenience for honest users. Anyone can send a request directly to the server, so the server must validate again.' },
    { t: 'p', text: 'For rules HTML cannot express, you need a little JavaScript. Treat this as a preview: you will understand every line after the JavaScript topic. It checks the password for a digit and sends the form without reloading the page.' },
    { t: 'code', lang: 'js', title: 'custom-validation.js', code: `const form = document.querySelector('form');
const pw = form.elements.password;

pw.addEventListener('input', () => {
  const ok = /\\d/.test(pw.value);
  pw.setCustomValidity(ok ? '' : 'Include a number');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  fetch('/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
});`, notes: [
      { line: 5, text: 'A pattern test: does the password contain a digit?' },
      { line: 6, text: 'Any non-empty message marks the field invalid; an empty string clears it. Forgetting to clear is a classic bug.' },
      { line: 9, text: 'submit fires only after all the browser checks have passed.' },
      { line: 10, text: 'Stop the normal page reload.' },
      { line: 11, text: 'FormData collects all named fields in one go.' },
      { line: 12, text: 'fetch sends the data to the server.' },
    ] },
    { t: 'h', text: 'Accessibility (a11y) in practice' },
    { t: 'p', text: 'About 1 in 6 people has a disability. Accessibility also covers a person with a broken wrist using only a keyboard, or someone using a phone in bright sunlight. The standard is **WCAG** (Web Content Accessibility Guidelines), and level **AA** is the usual target. Indian government website guidelines and many enterprise clients ask for it, so this is a hiring-relevant skill.' },
    { t: 'diagram', kind: 'graph', title: 'How assistive tech sees your page', nodes: [
      { id: 'dom', label: 'DOM', x: 10, y: 50, tone: 'violet' },
      { id: 'ax', label: 'Accessibility tree', x: 45, y: 50, tone: 'cyan' },
      { id: 'sr', label: 'Screen reader', x: 85, y: 20, tone: 'green' },
      { id: 'vc', label: 'Voice control', x: 85, y: 50, tone: 'amber' },
      { id: 'sw', label: 'Switch / keyboard', x: 85, y: 80, tone: 'pink' },
    ], edges: [{ from: 'dom', to: 'ax', label: 'role, name, state', directed: true }, { from: 'ax', to: 'sr', directed: true }, { from: 'ax', to: 'vc', directed: true }, { from: 'ax', to: 'sw', directed: true }], caption: 'Browser derives a parallel tree from the DOM. Each node has role + name + state. Semantic HTML fills it correctly for free.' },
    { t: 'cards', items: [
      { title: 'Keyboard', text: 'Everything must work with Tab, Shift+Tab, Enter, Space, Esc and arrows. Test by unplugging your mouse.' },
      { title: 'Contrast', text: 'Text 4.5:1 against background (3:1 for large text, 24px or 18.66px bold).' },
      { title: 'Names', text: 'Every control needs an accessible name: label, aria-label, or visible text.' },
      { title: 'Target size', text: 'Touch targets at least 24×24 CSS px (WCAG 2.2 AA); aim for 44px.' },
      { title: 'Motion', text: 'Some people get dizzy from movement. Honour their system setting `prefers-reduced-motion` (code in the animation lecture).' },
      { title: 'Alt text', text: 'Describe purpose, not "image of". Decorative = empty alt.' },
    ] },
    { t: 'h', text: 'ARIA: the last resort' },
    { t: 'p', text: 'ARIA attributes add meaning where HTML cannot express it, but they change only what assistive tech is told, not behaviour. The first rule of ARIA: **do not use ARIA if a native element exists**. `<button>` beats `<div role="button" tabindex="0">` plus the key handlers you will forget to write.' },
    { t: 'p', text: 'Three attributes you will see: `role` says what kind of thing an element is, `tabindex` controls whether it can receive keyboard focus (`0` puts it in the Tab order, `-1` allows focus only from code), and `hidden` hides an element completely.' },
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
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Clicking the label does nothing', '`for` does not match the input `id`', 'make them identical'], ['A field is missing on the server', 'no `name`, or it is `disabled`', 'add `name`, or use `readonly`'], ['Pressing a "Show password" button submits the form', 'buttons default to `submit`', 'add `type="button"`'], ['The form can never be submitted', '`setCustomValidity` message was not cleared', 'set it to an empty string when valid'], ['Page reloads and typed data vanishes', 'JavaScript did not call `preventDefault()`', 'call it first in the submit handler']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a feedback form: name (required), email (required), a rating as three radio buttons in a `fieldset`, a comment `textarea` and a Send button, using `method="get"` and `action=""`. It is correct when submitting an empty form is blocked by the browser, and after a valid submit the address bar shows `?name=...&email=...&rating=...`. Then do the whole thing with the keyboard only.' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'How do you make a form accessible?', a: 'Visible labels bound with for/id, fieldset+legend for groups, correct input types, autocomplete, clear error messages linked with aria-describedby, logical tab order, visible focus, sufficient contrast.' },
      { q: 'What is the difference between disabled and readonly?', a: 'Disabled inputs cannot be focused or edited and are not submitted. Readonly inputs can be focused and are submitted but not edited.' },
      { q: 'When should you use ARIA?', a: 'Only when native HTML cannot express the semantics, e.g. custom tabs, combobox, live regions. Prefer native elements; ARIA does not add keyboard behaviour.' },
      { q: 'What is a focus trap and when do you need one?', a: 'Keeping Tab focus inside a modal while it is open and restoring focus on close. The native `<dialog>` element opened with showModal() does this for you by making the rest of the page inactive.' },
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
  id: 'box-model-selectors', title: 'Box Model, Selectors, Specificity & Cascade', minutes: 24, part: 'Part 3 · CSS Core',
  summary: 'Everything is a box. Learn how sizes add up, which selector wins, and why your style "does not work".',
  blocks: [
    { t: 'p', text: 'You met padding, border, margin and basic selectors in Part 1. This lecture makes them precise, so you can predict sizes and know why one rule beats another.' },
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
    { t: 'hand', text: 'Think of ordering a parcel box "200 wide". With `content-box`, 200 is the size of the item, and the bubble wrap and cardboard get added around it. With `border-box`, 200 is the size of the whole parcel and the item gets whatever room is left. The second is what you almost always mean.' },
    { t: 'p', text: 'Browsers come with default styles of their own. A **reset** is a small block of CSS at the top of your stylesheet that removes the awkward ones.' },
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
      'A parent and first/last child margins can collapse through when nothing separates them (no padding, no border, no `overflow` setting, which controls content that does not fit).',
      'Horizontal margins never collapse. Items inside Flexbox and Grid layouts (Part 4) do not collapse either.',
      '`margin: 0 auto` centres a block with a set width. Negative margins are allowed.',
      '`gap` (a Flexbox and Grid property) is the modern way to space siblings, with no first/last-child hacks.',
    ] },
    { t: 'hand', text: "The most common margin-collapse bug: you give the child a margin-top and the parent moves down with it. Fix: add padding or a border to the parent, or use `display: flow-root` (a block that keeps its children\'s margins and floats inside)." },
    { t: 'table', title: 'Display values and what they do to the box', head: ['display', 'Starts new line?', 'width / height work?', 'Vertical margin works?'], rows: [
      ['`block`', 'yes', 'yes', 'yes'],
      ['`inline`', 'no', '**no**', 'no (horizontal only)'],
      ['`inline-block`', 'no', 'yes', 'yes'],
      ['`none`', 'removed from layout', '-', '-'],
      ['`flex` / `grid`', 'yes (block-level container)', 'yes', 'yes'],
    ] },
    { t: 'quiz', q: 'You set `width: 200px` on a `<span>` and nothing changes. Why?', options: ['An inline element ignores width and height', 'Spans cannot be styled', 'The value must be in rem', 'Width works only on images'], answer: 0, why: 'Inline boxes are sized by their text. Use `display: inline-block` or `block` if you need to set a width.' },
    { t: 'h3', text: 'Walkthrough: how wide is this box on screen?' },
    { t: 'code', lang: 'css', title: 'size.css', code: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid;
  margin: 10px;
}`, notes: [{ line: 2, text: 'Content width under content-box.' }, { line: 5, text: 'Margin is never part of the box size, but it takes up room around it.' }] },
    { t: 'diagram', kind: 'cells', title: 'Horizontal pixels, left to right (content-box)', rows: [{ label: 'part', cells: ['margin', 'border', 'padding', 'content', 'padding', 'border', 'margin'], highlight: [3] }, { label: 'px', cells: ['10', '5', '20', '200', '20', '5', '10'] }], caption: 'The visible box is 250px. The space it occupies in the line is 270px. With box-sizing: border-box the visible box is 200px and the content 150px.' },
    { t: 'analogy', title: 'In real life', text: 'Specificity is how an address is matched. "Everyone on this street" is weak, "the family in the blue house" is stronger, "the person with this ID card" is strongest. A louder, longer instruction does not win; a more precise one does.' },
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
    { t: 'p', text: 'Two newer helpers appear below. `:not(x)` means "except x", and `:has(x)` means "only if it contains or is followed by x".' },
    { t: 'code', lang: 'css', title: 'selectors-in-action.css', code: `/* zebra rows */
tbody tr:nth-child(even) { background: #f6f7f9; }

/* all links except those inside nav */
a:not(nav a) { text-decoration: underline; }

/* external links get an arrow */
a[href^="http"]::after { content: " (external)"; }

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
    { t: 'table', title: 'Specificity scoreboard', head: ['Selector', 'Score (A,B,C)', 'Counted'], rows: [
      ['`p`', '0,0,1', 'one type'],
      ['`.card`', '0,1,0', 'one class'],
      ['`p.card`', '0,1,1', 'class + type'],
      ['`nav ul li a:hover`', '0,1,4', 'one pseudo-class, four types'],
      ['`.menu .item.active`', '0,3,0', 'three classes'],
      ['`#hero`', '1,0,0', 'one id'],
      ['`#hero .title`', '1,1,0', 'id + class'],
      ['`style="..."` attribute', 'above all selectors', 'inline style'],
      ['`!important`', 'separate, higher tier', 'beats normal declarations'],
    ] },
    { t: 'hand', text: 'Read the score as three separate counters, not one number: ids, then classes, then tags. Compare the first counter. Only if it ties do you look at the next. So one id beats twenty classes, just as one gold medal ranks above twenty silvers.' },
    { t: 'p', text: '`!important` is a flag written after a value, as in `color: red !important;`.' },
    { t: 'callout', kind: 'info', title: 'Zero-specificity helpers', text: '`:where(...)` always counts as 0. `:is()`, `:not()` and `:has()` take the specificity of their most specific argument. `*` and combinators add nothing. `:where` is perfect for resets and library defaults that must be easy to override.' },
    { t: 'quiz', q: 'CSS: `.box p { color: red; }` appears first, then `p.note { color: blue; }`. HTML: <div class="box"><p class="note">. What colour is the text?', options: ['red', 'blue', 'Browser throws an error', 'It depends on the HTML order'], answer: 1, why: 'Both selectors score (0,1,1), a tie. Ties go to the rule that appears **later** in the CSS, so blue wins. HTML order is irrelevant.' },
    { t: 'h', text: 'The cascade: more than specificity' },
    { t: 'p', text: 'Specificity is only one step. The full algorithm, called the **cascade**, compares in the order below. The first difference decides. **Origin** means who wrote the rule: the browser (user-agent), the visitor (user) or you (author). (A newer `@scope` tie-breaker sits between specificity and order.)' },
    { t: 'steps', items: [
      { title: 'Origin & importance', text: 'Transition > `!important` user-agent > `!important` user > `!important` author > animations > normal author > normal user > browser default. Note how `!important` reverses the order.' },
      { title: 'Inline style', text: 'A `style` attribute beats stylesheet rules of the same importance.' },
      { title: 'Cascade layers', text: 'Then `@layer` order decides. Layers are named groups of rules, covered in the Variables and Modern CSS lecture. For normal rules, later layers beat earlier ones, and unlayered beats layered.' },
      { title: 'Specificity', text: 'Higher (A,B,C) wins.' },
      { title: 'Order of appearance', text: 'Same everything? The last rule in the source wins.' },
    ] },
    { t: 'h3', text: 'Inheritance and the value pipeline' },
    { t: 'p', text: 'Some properties **inherit** from the parent (`color`, `font-*`, `line-height`, `text-align`, `cursor`, `visibility`) and others do not (`margin`, `padding`, `border`, `background`, `width`). You can control this with keywords: `inherit` (take the parent value), `initial` (the CSS default), `unset` (inherit if the property normally inherits, else initial) and `revert` (back to the browser style).' },
    { t: 'code', lang: 'css', title: 'cascade-debugging.css', code: `.btn        { background: teal; padding: 8px 16px; }
.btn.danger { background: crimson; }   /* (0,2,0) */

/* Bug: a danger button inside the toolbar turns navy */
.toolbar .btn { background: navy; }    /* (0,2,0), later, so it wins */

/* Fix without !important */
.toolbar .btn.danger { background: crimson; }   /* (0,3,0) */

.card * { margin: 0; }          /* (0,1,0): everything inside */
.card > p { margin: 0 0 1rem; } /* (0,1,1) wins for these p */

.note { color: inherit; }       /* take the parent's colour */`, notes: [
      { line: 2, text: 'Two classes on the same element.' },
      { line: 5, text: 'Also two classes. A tie, so source order decides.' },
      { line: 8, text: 'Raise specificity just enough to win. Do not reach for !important.' },
      { line: 10, text: 'The * adds nothing to the score; only .card counts.' },
    ] },
    { t: 'callout', kind: 'mistake', title: '!important spiral', text: 'Using `!important` to win one fight starts an arms race and makes later overrides need `!important` too. Legit uses: utility classes (`.hidden`), overriding third-party inline styles, user-preference overrides. Otherwise restructure the selectors or use `@layer`.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['A `width: 100%` box causes sideways scrolling', 'padding and border added on top', '`box-sizing: border-box`'], ['Gap between two blocks is smaller than the margins add up to', 'margin collapsing', 'expected; use one margin, or flex with `gap`'], ['Parent moves down when you push the child', 'margin passed through the parent', 'padding on the parent or `display: flow-root`'], ['Your rule is struck through in DevTools', 'a more specific or later rule', 'match its specificity or use layers'], ['Small gap under an image', 'images are inline and sit on the text baseline', '`display: block`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make two boxes with `width: 300px; padding: 24px; border: 4px solid`, one with `box-sizing: border-box`. Inspect both. It is correct when DevTools reports total widths of 356px and 300px. Then colour a link with `.nav a` and try to override it with `a.active`; predict the winner before refreshing (both score 0,1,1, so the later rule wins).' },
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
  id: 'positioning-stacking', title: 'Positioning, Z-index & Stacking Contexts', minutes: 17, part: 'Part 3 · CSS Core',
  summary: 'static, relative, absolute, fixed, sticky — and why z-index: 9999 sometimes does nothing.',
  blocks: [
    { t: 'p', text: '**Normal flow** is the default arrangement: blocks stack top to bottom and inline content runs left to right. The `position` property lets you step outside that flow, for badges, dropdowns, sticky headers, modals. It is powerful and easy to abuse. Today most page layout belongs to Flexbox and Grid; positioning is for *overlays and pinning*.' },
    { t: 'table', title: 'The five position values', head: ['Value', 'In normal flow?', 'Offsets (top/left...) relative to', 'Typical use'], rows: [
      ['`static`', 'yes', 'ignored', 'default'],
      ['`relative`', 'yes (keeps its space)', 'its own original spot', 'nudge a bit; make a **reference** for absolute children'],
      ['`absolute`', '**no** (space collapses)', 'nearest positioned ancestor (non-static), else the page/viewport', 'badges, tooltips, dropdowns, overlays'],
      ['`fixed`', 'no', 'the viewport', 'chat bubble, top bar that never moves'],
      ['`sticky`', 'yes', 'its scroll container: switches from relative to fixed at a threshold', 'sticky table header, sidebar'],
    ] },
    { t: 'p', text: 'A **positioned** element is one whose `position` is anything other than `static`. An absolute box walks **up** the family tree and measures from the first positioned ancestor it finds.' },
    { t: 'diagram', kind: 'tree', title: 'Where does .badge measure from?', root: { label: 'body', sub: 'static: skipped', children: [
      { label: '.wrapper', sub: 'static: skipped', children: [
        { label: '.card', sub: 'relative: USED', tone: 'green', children: [{ label: '.badge', sub: 'absolute', tone: 'amber' }] },
      ] },
    ] }, caption: 'Remove relative from .card and the badge jumps to the corner of the page.' },
    { t: 'hand', text: '`absolute` asks "who is my nearest ancestor that has a `position`?" and measures from that box. If nobody up the tree has one, your badge flies to a corner of the page. `position: relative` on the card is you saying "measure from me", without moving the card at all.' },
    { t: 'p', text: 'In the code, `min(90vw, 480px)` picks whichever value is smaller, and `fit-content` means "as tall as the content needs".' },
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
    { t: 'hand', text: "Before you reach for absolute, ask yourself: can Flexbox or Grid do this? In about 90% of layouts, yes. Keep absolute for overlays and badges." },
    { t: 'analogy', title: 'In real life', text: 'Normal flow is people standing in a queue. `relative` is leaning to one side while keeping your place. `absolute` is stepping out of the queue to stand at a spot measured from a particular wall. `fixed` is a sticker on the window glass. `sticky` walks with the queue until it reaches the doorway, then holds on to the frame.' },
    { t: 'diagram', kind: 'cells', title: 'Three boxes A, B, C when B changes position', rows: [{ label: 'static', cells: ['A', 'B', 'C'], highlight: [1] }, { label: 'relative, top: 20px', cells: ['A', '(B space kept)', 'C'], highlight: [1] }, { label: 'absolute', cells: ['A', 'C moves up', ''], highlight: [1] }], caption: 'Read each row top to bottom on screen. Only absolute and fixed give up the space.' },
    { t: 'h', text: 'Transform: move without disturbing neighbours' },
    { t: 'p', text: 'The `transform` property changes how a box is **drawn** without changing the space it takes in the layout. It pairs naturally with positioning, and later you will animate it.' },
    { t: 'table', title: 'Common transforms', head: ['Value', 'Effect'], rows: [
      ['`translate(10px, -5px)`', 'move 10px right and 5px up'],
      ['`translateY(-50%)`', 'move up by half of its own height'],
      ['`scale(1.1)`', 'draw 10% larger'],
      ['`rotate(45deg)`', 'turn 45 degrees clockwise'],
    ] },
    { t: 'callout', kind: 'warn', title: 'A side effect to remember', text: 'An element with a `transform` becomes the reference box for its `absolute` AND `fixed` descendants. A "fixed" popup inside it will no longer stick to the window.' },
    { t: 'quiz', q: 'You move a box with `transform: translateX(100px)`. What happens to the elements around it?', options: ['They shift 100px too', 'Nothing, they behave as if it never moved', 'They fill the gap it left', 'They are hidden'], answer: 1, why: 'Transform changes only where the box is drawn. The layout still reserves its original space.' },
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
    { t: 'hand', text: 'A stacking context is a folder of transparent sheets. `z-index` only reorders sheets **inside the same folder**. If folder A lies under folder B, a sheet numbered 9999 in A is still under everything in B. So fix the folder\'s order, not the sheet\'s number.' },
    { t: 'p', text: 'A new stacking context is created by: the root `<html>`; positioned element with a z-index other than `auto`; `opacity` below 1; `transform`, `filter`, `perspective`, `will-change`; `isolation: isolate`; flex/grid children with z-index; `position: fixed/sticky`.' },
    { t: 'p', text: '`--z-modal` below is a **CSS variable**: you define a name starting with `--` once and reuse it with `var()`. `:root` means the `<html>` element. The Variables and Modern CSS lecture covers variables fully.' },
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
    { t: 'h3', text: 'Let the browser handle dialogs and popovers' },
    { t: 'p', text: 'Hand-built popups are where most z-index fights happen. Two built-in features draw in a special **top layer** above everything else, so stacking contexts and `overflow` cannot trap them.' },
    { t: 'code', lang: 'html', title: 'popover and dialog', code: `<button popovertarget="help">Help</button>
<div id="help" popover>
  Delivery takes two days.
</div>

<dialog id="confirm">
  <p>Delete this item?</p>
  <form method="dialog">
    <button>Cancel</button>
  </form>
</dialog>
<button onclick="document.querySelector('#confirm').showModal()">Delete</button>`, notes: [{ line: 1, text: 'The button toggles the popover. No JavaScript.' }, { line: 2, text: 'Closes when you click outside or press Escape.' }, { line: 8, text: 'A form with method="dialog" closes the dialog.' }, { line: 12, text: 'showModal blocks the rest of the page. This one line of JavaScript is all it needs.' }] },
    { t: 'h3', text: 'Floats, overflow and the old tricks' },
    { t: 'list', items: [
      '`float` pushes an element to one side so that text wraps around it. It was abused for page layouts until Flexbox. Use it only for text wrapping (`float: left; shape-outside: circle()`), and clear with `display: flow-root` on the parent.',
      '`overflow: hidden | auto | scroll | clip`. `hidden`, `auto` and `scroll` (but not `clip`) also create a **block formatting context**: a self-contained area that wraps its floats and stops child margins collapsing through it.',
      '`display: none` removes; `visibility: hidden` hides but keeps space; the `hidden` attribute is `display: none`.',
      '`aspect-ratio: 16 / 9` replaces the old padding-hack for fixed-ratio boxes.',
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Badge sits in the page corner', 'no positioned ancestor', '`position: relative` on the card'], ['Absolute box covers the content below', 'it left the flow', 'reserve room with padding, or use grid/flex'], ['`z-index` has no effect', 'element is `static`', 'add `position: relative`'], ['Fixed popup scrolls with the page', 'an ancestor has `transform` or `filter`', 'move the popup out of it, or use `dialog`'], ['Dropdown is cut off', 'an ancestor has `overflow: hidden`', 'change the overflow, or place the dropdown elsewhere']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a product card with a "Sale" badge on its top-right corner, a table with a sticky header inside a box of `max-height: 200px`, and two overlapping boxes. Add `opacity: 0.99` to one parent and give its child `z-index: 9999`. It is correct when the badge stays on the card as you resize, the header stays visible while rows scroll, and you can explain why 9999 still loses.' },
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
  id: 'flexbox', title: 'Flexbox In Depth', minutes: 26, part: 'Part 4 · Layout',
  summary: 'One-dimensional layout done right: axes, alignment, grow/shrink/basis, wrapping and real patterns.',
  blocks: [
    { t: 'p', text: 'Flexbox lays items out in **one dimension**: a row *or* a column. It replaced floats and hacks for navbars, card rows, centring, toolbars and form rows. The key to mastering it is one mental model: **two axes**.' },
    { t: 'h', text: 'The two axes' },
    { t: 'p', text: 'Turn on flex with `display: flex` on the **container**; its direct children become **flex items**. The **main axis** is the direction items flow (set by `flex-direction`). The **cross axis** is perpendicular. `justify-content` works on the main axis; `align-items` works on the cross axis.' },
    { t: 'diagram', kind: 'graph', title: 'flex-direction: row (default)', nodes: [
      { id: 's', label: 'main start', x: 10, y: 14, tone: 'gray' },
      { id: 'a', label: 'Item 1', x: 36, y: 58, tone: 'violet' },
      { id: 'b', label: 'Item 2', x: 58, y: 58, tone: 'violet' },
      { id: 'c', label: 'Item 3', x: 80, y: 58, tone: 'violet' },
      { id: 'e', label: 'main end', x: 90, y: 14, tone: 'gray' },
      { id: 'cs', label: 'cross start', x: 10, y: 44, tone: 'amber' },
      { id: 'ce', label: 'cross end', x: 10, y: 92, tone: 'amber' },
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
    { t: 'hand', text: "Remember: justify = MAIN axis, align = CROSS axis. When the direction changes, the meaning of both flips. This is the most common mistake." },
    { t: 'analogy', title: 'In real life', text: 'A flex container is a shelf. `justify-content` decides how the books are spread along the shelf, `align-items` whether they stand on the bottom, hang from the top or sit in the middle, and `flex-grow` which books are elastic enough to fill the empty space.' },
    { t: 'h', text: 'Container properties' },
    { t: 'table', title: 'Properties on the flex container', head: ['Property', 'Values', 'What it does'], rows: [
      ['`flex-direction`', '`row` `row-reverse` `column` `column-reverse`', 'Sets the main axis'],
      ['`flex-wrap`', '`nowrap` (default) `wrap` `wrap-reverse`', 'Allow items onto new lines instead of shrinking'],
      ['`justify-content`', '`flex-start` `center` `flex-end` `space-between` `space-around` `space-evenly`', 'Distributes leftover space along the main axis'],
      ['`align-items`', '`stretch` (default) `flex-start` `center` `flex-end` `baseline`', 'Aligns items on the cross axis within each line'],
      ['`align-content`', 'same as justify-content values', 'Distributes **lines** on the cross axis. Only works with wrapping and extra height'],
      ['`gap`', '`16px`, `1rem 2rem`', 'Space between items (row-gap column-gap). Replaces margin hacks'],
    ] },
    { t: 'table', title: 'justify-content: 400px row, three 80px items, no gap', head: ['Value', 'Item left edges (px)', 'Where the 160px goes'], rows: [
      ['`flex-start`', '0, 80, 160', 'all after the items'],
      ['`center`', '80, 160, 240', '80 on each side'],
      ['`flex-end`', '160, 240, 320', 'all before the items'],
      ['`space-between`', '0, 160, 320', '80 between, 0 at the ends'],
      ['`space-around`', '27, 160, 293', '53 between, 27 at the ends'],
      ['`space-evenly`', '40, 160, 280', '40 everywhere'],
    ] },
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
    { t: 'quiz', q: 'In a default flex row, you want items centred from top to bottom. Which property do you set on the container?', options: ['`justify-content: center`', '`text-align: center`', '`align-items: center`', '`flex-direction: center`'], answer: 2, why: 'In a row the cross axis runs top to bottom, and align-items works on the cross axis. justify-content would centre them left to right.' },
    { t: 'h', text: 'Item properties: grow, shrink, basis' },
    { t: 'p', text: 'This is where most people stumble. Flexbox resolves sizes in two steps: (1) start from each item\'s **flex-basis** (its ideal size, falling back to `width`); (2) compare total to the container. If there is **leftover** space, items with `flex-grow > 0` share it proportionally. If there is an **overflow**, items shrink proportionally to `flex-shrink × basis`.' },
    { t: 'hand', text: 'Picture sharing a bill. First everyone puts down their own starting amount (`flex-basis`). If money is left over, `flex-grow` says how big a share of the extra each one takes. If you are short, `flex-shrink` says who gives some back. `grow: 2` means two shares of the **leftover**, not twice the final width.' },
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
    { t: 'callout', kind: 'mistake', title: 'The min-width: 0 gotcha', text: 'Text with a very long unbroken string, a `<pre>` (preformatted text, which never wraps), or an image inside a `flex: 1` item will push the layout wider than the screen. The item will not shrink below its content by default. Add `min-width: 0` (or `overflow: hidden`) to the flex item.' },
    { t: 'quiz', q: 'Three items, each `flex: 1`. Item 2 has a very long button label. What happens to widths?', options: ['Always equal, 33% each', 'Equal flex-basis of 0, so equal unless min-content forces more', 'Item 2 gets no more room', 'Flex ignores content'], answer: 1, why: '`flex: 1` sets basis 0 and grows equally, but an item cannot shrink below its min-content size (the narrowest it can be without breaking a word) by default, so a very long label may stretch its column. `min-width: 0` lets them stay equal.' },
    { t: 'h3', text: 'Walkthrough: the grow and shrink sums' },
    { t: 'code', lang: 'css', title: 'sums.css', code: `.row  { display: flex; width: 600px; }
.a    { flex: 1 1 100px; }
.b    { flex: 2 1 200px; }`, notes: [{ line: 1, text: 'No gap, to keep the sums simple.' }, { line: 2, text: 'Starts at 100px, takes 1 share of any extra.' }, { line: 3, text: 'Starts at 200px, takes 2 shares.' }] },
    { t: 'table', title: 'Growing: container is 600px', head: ['Item', 'Basis', 'Share of the free 300px', 'Final'], rows: [['`.a`', '100', '1/3 = 100', '200px'], ['`.b`', '200', '2/3 = 200', '400px']] },
    { t: 'table', title: 'Shrinking: container is 240px, 60px short', head: ['Item', 'shrink × basis', 'Gives back', 'Final'], rows: [['`.a`', '1 × 100 = 100', '100/300 of 60 = 20', '80px'], ['`.b`', '1 × 200 = 200', '200/300 of 60 = 40', '160px']] },
    { t: 'diagram', kind: 'flow', title: 'How flexbox decides a size', steps: [{ label: 'Take flex-basis', sub: 'or width', tone: 'gray' }, { label: 'Add up items and gaps', sub: 'compare with container', tone: 'violet' }, { label: 'Free space: grow', sub: 'short: shrink', tone: 'cyan' }, { label: 'Clamp', sub: 'min-width and max-width', tone: 'amber' }], caption: 'If an item hits a limit, it is frozen there and the rest share again.' },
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

.cards::after {
  content: ""; flex: 1 1 260px; max-width: 420px; height: 0;
}`, notes: [
      { line: 3, text: 'Without wrap, items squash into one row.' },
      { line: 8, text: 'Grow from a 260px basis. Wrap when fewer than 260px would remain. A media-query-free responsive grid.' },
      { line: 12, text: 'Optional trick: an invisible placeholder so the last row does not stretch weirdly. Grid (next lecture) solves this naturally.' },
    ] },
    { t: 'hand', text: '`flex: 1 1 260px` reads as: "I would like 260px, I may grow, I may shrink". The browser fits as many 260px cards as it can on a line, moves the rest down, then stretches each line to fill. Responsive without a single media query.' },
    { t: 'h', text: 'Patterns you will use every week' },
    { t: 'p', text: 'One tab below uses `@media (max-width: 700px) { ... }`. It is a **media query**: the rules inside apply only when the window is 700px wide or less. The Responsive Design lecture covers it in full.' },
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
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a navbar: logo on the left, three links, and a Login button pushed to the far right with `margin-left: auto`. Under it put six cards with `flex: 1 1 220px` and `gap: 1rem`. It is correct when the cards move onto new rows as you narrow the window and nothing causes sideways scrolling. Switch the navbar to `flex-direction: column` and explain what `align-items` now controls.' },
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
  id: 'css-grid', title: 'CSS Grid In Depth', minutes: 26, part: 'Part 4 · Layout',
  summary: 'Two-dimensional layout: tracks, fr, areas, auto-fit, minmax, subgrid and alignment.',
  blocks: [
    { t: 'p', text: 'Flexbox lines things up in one direction. **Grid** controls rows and columns at the same time, so you can design the whole page (or a dashboard, a gallery, a form) as a table of cells and drop items into it. It is supported in every modern browser.' },
    { t: 'h', text: 'Vocabulary' },
    { t: 'diagram', kind: 'cells', title: 'grid-template-columns: 1fr 2fr 1fr  ·  3 columns = 4 column lines', rows: [
      { label: 'line numbers', cells: ['1', '', '2', '', '3', '', '4'], highlight: [0, 2, 4, 6] },
      { label: 'row 1', cells: ['cell', '', 'cell', '', 'cell', '', ''], highlight: [0, 2, 4] },
      { label: 'row 2', cells: ['cell', '', 'cell', '', 'cell', '', ''], highlight: [0, 2, 4] },
    ], caption: 'Track = a row or column. Line = the numbered divider (starts at 1, -1 is the last). Cell = one intersection. Area = a rectangle of cells. Gap = space between tracks.' },
    { t: 'hand', text: 'Grid placement counts the **lines**, not the columns, like fence posts and gaps. Three columns have four posts: 1, 2, 3, 4. So `grid-column: 1 / 3` means "from post 1 to post 3", which covers two columns, not three.' },
    { t: 'table', title: 'Grid dictionary', head: ['Term', 'Meaning'], rows: [
      ['Grid container', 'Element with `display: grid`'],
      ['Grid item', 'Direct child of the container'],
      ['Track', 'A single row or column'],
      ['Line', 'Numbered (or named) boundary between tracks'],
      ['Cell / Area', 'One unit / a rectangle spanning several'],
      ['Explicit grid', 'Tracks you defined with `grid-template-*`'],
      ['Implicit grid', 'Extra tracks the browser auto-creates for overflow items (sized by `grid-auto-rows/columns`)'],
    ] },
    { t: 'analogy', title: 'In real life', text: 'Grid is a floor plan drawn before the furniture arrives. You rule the lines first, then say which piece goes between which lines. With flexbox the furniture arrives first and arranges itself.' },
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
    { t: 'hand', text: 'Imagine a shelf with room for four boxes but you only own two. **auto-fill** keeps the two empty spaces reserved. **auto-fit** folds the empty spaces away, so your two boxes stretch across the shelf. With a full row, they look identical.' },
    { t: 'h', text: 'Placing items' },
    { t: 'p', text: 'Items auto-flow into cells left to right, top to bottom. To place them yourself use line numbers or `span`.' },
    { t: 'code', lang: 'css', title: 'placement.css', code: `.feature      { grid-column: 1 / 3; }       /* from line 1 to line 3 */
.hero         { grid-column: 1 / -1; }      /* full width */
.tall         { grid-row: span 2; }          /* two rows */
.wide         { grid-column: span 2; }
.pin          { grid-area: 2 / 3 / 4 / 5; }  /* rows 2-4, cols 3-5 */

.dense {
  grid-auto-flow: row dense;   /* back-fill holes left by spanning items */
}`, notes: [
      { line: 1, text: 'start / end lines, not a count.' },
      { line: 2, text: '-1 is the last line: works no matter how many columns exist.' },
      { line: 3, text: 'span N = take N tracks from wherever auto-placement puts it.' },
      { line: 5, text: 'grid-area order: row-start / column-start / row-end / column-end.' },
      { line: 8, text: 'dense changes visual order, which has accessibility implications.' },
    ] },
    { t: 'quiz', q: 'A grid has 3 columns. What does `grid-column: 1 / -1` do?', options: ['Places it in the first column only', 'Moves it outside the grid on the left', 'Reverses the column order', 'Stretches the item across all columns'], answer: 3, why: 'Negative line numbers count from the end, so -1 is the last line of the explicit grid.' },
    { t: 'h3', text: 'Walkthrough: how the browser sizes fr columns' },
    { t: 'p', text: 'Take a 1000px container with `grid-template-columns: 200px 1fr 3fr` and `gap: 20px`.' },
    { t: 'steps', items: [{ title: 'Subtract the fixed tracks', text: '1000 - 200 = 800px.' }, { title: 'Subtract the gaps', text: 'Three columns have two gaps: 800 - 40 = 760px.' }, { title: 'Count the fractions', text: '1fr + 3fr = 4 shares. One share is 190px.' }, { title: 'Result', text: 'Columns are 200px, 190px and 570px.' }] },
    { t: 'diagram', kind: 'flow', title: 'Auto-placement of items', direction: 'col', steps: [{ label: 'Take the next item', sub: 'in HTML order', tone: 'gray' }, { label: 'Explicitly placed?', sub: 'put it on its lines', tone: 'violet' }, { label: 'Otherwise', sub: 'next free cell, left to right', tone: 'cyan' }, { label: 'No cell left?', sub: 'create an implicit row', tone: 'amber' }], caption: 'Simplified: explicitly placed items are in fact positioned first, and the others fill around them.' },
    { t: 'h', text: 'Named areas: layout you can read' },
    { t: 'p', text: 'You can draw the layout with names. The `@media` block at the end swaps in a one-column drawing on narrow screens.' },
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
    { t: 'hand', text: "Big page structure = Grid. Small components inside it (a navbar, the buttons on a card) = Flexbox. Mixing the two is normal. They aren't competing." },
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
      { line: 9, text: 'Each card spans three of the parent grid implicit rows.' },
      { line: 10, text: 'Instead of making its own rows, the card adopts the parent rows. Titles share one row height, so everything lines up.' },
    ] },
    { t: 'codetabs', tabs: [
      { label: '12-column system', lang: 'css', code: `.grid12 {
  display: grid; gap: 16px;
  grid-template-columns: repeat(12, 1fr);
}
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
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Nothing becomes a grid cell', '`display: grid` is on the wrong element', 'put it on the direct parent'], ['Whole `grid-template-areas` is ignored', 'rows have different cell counts, or an area is not a rectangle', 'fix the picture'], ['One column is much wider', 'long content under `1fr`', '`minmax(0, 1fr)`'], ['Extra items form squashed rows', 'implicit rows are `auto`', 'set `grid-auto-rows`'], ['Page overflows on small phones', '`minmax(300px, 1fr)` is wider than the screen', '`minmax(min(100%, 300px), 1fr)`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a dashboard with named areas: header across the top, sidebar, main and footer, then four stat boxes inside main using `repeat(auto-fit, minmax(160px, 1fr))`. It is correct when the stats drop from four columns to two to one as the window narrows, and below 700px the sidebar moves under main without any change to the HTML. Turn on the grid overlay in DevTools (the `grid` badge next to the element) to see your lines.' },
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
  id: 'responsive-design', title: 'Responsive Design: Units, Media & Container Queries', minutes: 22, part: 'Part 5 · Responsive and Beyond',
  summary: 'Mobile-first thinking, relative units, clamp() fluid type, media queries and the new container queries.',
  blocks: [
    { t: 'p', text: 'In India, most web traffic comes from phones, and your page also has to work on a 1920px monitor, a tablet and a foldable. **Responsive design** means one codebase that adapts. It stands on three legs: a **fluid layout** (flex, grid, percentages), **flexible media** (images that never exceed their box, `max-width: 100%`), and **conditional rules** called media and container queries.' },
    { t: 'callout', kind: 'remember', title: 'Do not forget', text: 'Without `<meta name="viewport" content="width=device-width, initial-scale=1">` mobile browsers render a ~980px virtual page and shrink it. All your media queries will look broken.' },
    { t: 'analogy', title: 'In real life', text: 'Water takes the shape of its glass. A fluid layout does the same with the screen, and breakpoints are the few moments where you decide to use a different glass altogether.' },
    { t: 'h', text: 'CSS units, the full list' },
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
    { t: 'hand', text: "If you fix font-size in px, the user's browser font-size setting gets ignored (an accessibility failure). Use rem instead." },
    { t: 'h', text: 'Mobile-first' },
    { t: 'p', text: 'Write the small-screen styles as the **default**, then *add* complexity as the screen grows using `min-width` queries. Phones load fewer rules, the base code is simple, and you avoid undoing desktop styles.' },
    { t: 'diagram', kind: 'flow', title: 'Mobile-first stack of styles', direction: 'row', steps: [
      { label: 'Base', sub: 'all screens: 1 column', tone: 'violet' },
      { label: '≥ 640px', sub: 'tablet: 2 columns', tone: 'cyan' },
      { label: '≥ 1024px', sub: 'laptop: sidebar + 3 cols', tone: 'pink' },
      { label: '≥ 1440px', sub: 'wide: max-width container', tone: 'green' },
    ], edges: ['min-width', 'min-width', 'min-width'] },
    { t: 'p', text: 'A **media query** is an `@media (condition) { rules }` block: the rules apply only while the condition is true. A **breakpoint** is the width where the layout changes.' },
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
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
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
      { line: 25, text: 'Dark mode: redefines two CSS variables (--bg, --text) when the system theme is dark.' },
      { line: 29, text: 'Apply hover effects only where hover actually exists, not on touch.' },
      { line: 33, text: 'Modern range syntax (supported everywhere now) is easier than min-/max- pairs.' },
    ] },
    { t: 'quiz', q: 'In mobile-first CSS, what does `@media (min-width: 640px) { ... }` do?', options: ['Adds rules for screens 640px wide and larger', 'Adds rules only for screens narrower than 640px', 'Sets the page width to 640px', 'Hides the page on small screens'], answer: 0, why: 'min-width means "at least this wide". The default styles serve small screens, and each query adds to them as space grows.' },
    { t: 'callout', kind: 'tip', title: 'Choose breakpoints by content', text: 'Do not target specific devices ("iPhone 14"). Drag the browser narrower until the layout breaks, then add a breakpoint there. Typical values: 640, 768, 1024, 1280 px. Keep 3-4 of them.' },
    { t: 'h', text: 'Fluid typography and spacing with clamp()' },
    { t: 'p', text: '`clamp(min, preferred, max)` returns the preferred value but never below the min nor above the max. Combine `rem` with `vw` and the heading scales smoothly with no breakpoints at all.' },
    { t: 'hand', text: 'Read `clamp(1.75rem, 1.2rem + 2.5vw, 3.5rem)` as "follow the screen width, but never smaller than the first value and never bigger than the last". It is a volume knob with two stoppers. The `rem` in the middle keeps zoom and font settings working.' },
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
    { t: 'h3', text: 'Images that fit a fixed shape' },
    { t: 'code', lang: 'css', title: 'cover without stretching', code: `.thumb {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center;
}`, notes: [{ line: 3, text: 'The box keeps this shape at every width.' }, { line: 4, text: 'The picture fills the box and is cropped, never squashed.' }, { line: 5, text: 'Which part stays visible when cropping.' }] },
    { t: 'diagram', kind: 'tree', title: 'One card component, two places, one window', root: { label: '1400px window', children: [{ label: 'sidebar 300px ', sub: ' card-wrap is narrow', children: [{ label: 'card ', sub: ' stacked layout' }] }, { label: 'main 1000px ', sub: ' card-wrap is wide', children: [{ label: 'card ', sub: ' image beside text' }] }] }, caption: 'A media query would give both cards the same layout. A container query lets each follow its own wrapper.' },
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
}

.card h3 { font-size: clamp(1rem, 4cqi, 1.5rem); }`, notes: [
      { line: 2, text: 'Marks this element as a query container, measuring its inline (width) size. Required.' },
      { line: 3, text: 'Optional name so you can target a specific container.' },
      { line: 8, text: 'Applies when .card-wrap is at least 480px wide, wherever it lives.' },
      { line: 14, text: '1cqi = 1% of the container inline size (its width here), great for fluid component text.' },
    ] },
    { t: 'hand', text: 'A media query asks "how wide is the **window**?". A container query asks "how wide is **the spot I have been put in**?". The same card can then be tall in a narrow sidebar and wide in the main area, on the very same screen.' },
    { t: 'callout', kind: 'info', title: 'The query targets an ANCESTOR', text: 'You cannot style the container itself from its own container query; you style its descendants. That is why the wrapper (`.card-wrap`) and the card are different elements. **Style queries** (`@container style(--theme: dark)`) ask about a variable value instead of size. They reached all major browsers in 2026, so older devices may not have them.' },
    { t: 'compare', left: { title: 'Media query', tone: 'neutral', items: ['Asks about the viewport / user preferences', 'Page-level layout changes', 'Component depends on where it is placed'] }, right: { title: 'Container query', tone: 'good', items: ['Asks about a parent component', 'Reusable components that adapt anywhere', 'Same card in sidebar, grid or modal'] } },
    { t: 'h3', text: 'Walkthrough: clamp() at three screen widths' },
    { t: 'table', title: '`clamp(1.75rem, 1.2rem + 2.5vw, 3.5rem)` with a 16px root', head: ['Window', 'Preferred value', 'Result'], rows: [['320px', '19.2 + 8 = 27.2px', '28px (the minimum)'], ['800px', '19.2 + 20 = 39.2px', '39.2px'], ['1600px', '19.2 + 40 = 59.2px', '56px (the maximum)']] },
    { t: 'h', text: 'Making everything else responsive' },
    { t: 'list', items: [
      '**Images**: `max-width: 100%; height: auto`, `srcset/sizes`, and `object-fit: cover` to crop to a box without distortion.',
      '**Tables**: wrap in an `overflow-x: auto` container.',
      '**Touch**: tap targets 44px, no hover-only menus, `:focus-visible` rings.',
      '**Logical properties**: `margin-inline`, `padding-block`, `inset-inline-start` adapt to right-to-left languages automatically.',
      '**Test**: Chrome DevTools device toolbar, throttle the network, and test on a real cheap Android phone.',
    ] },
    { t: 'quiz', q: 'Which approach gives smooth font scaling with a safe floor and ceiling?', options: ['font-size: 3vw', 'font-size: clamp(1rem, 0.8rem + 1vw, 2rem)', 'font-size: calc(100% + 2px)', 'font-size: max(1vw, 8px)'], answer: 1, why: 'Plain vw ignores user zoom and has no limits; clamp provides min, fluid middle, and max, and mixing rem keeps zoom accessible.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Phone shows a tiny desktop page', 'no viewport meta', 'add it'], ['Page scrolls sideways', 'a fixed width, long word, wide table or image', '`max-width: 100%`, `overflow-x: auto`, `overflow-wrap: anywhere`'], ['A media query never applies', 'a later, unconditional rule overrides it', 'put queries after the base rules'], ['Container query does nothing', 'no `container-type` on an ancestor', 'add `container-type: inline-size` to the wrapper'], ['Bottom button hidden behind the phone toolbar', '`100vh`', 'use `100dvh`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make a product list that has one column on a phone, two from 640px and three from 1024px, with a heading sized by `clamp()`. Test with the DevTools device toolbar at 360px, 768px and 1280px. It is correct when there is no sideways scrollbar at any width and, with the browser font size raised to 20px, text grows and nothing overlaps.' },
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
  id: 'how-browser-renders', title: 'How the Browser Turns HTML into Pixels', minutes: 17, part: 'Part 5 · Responsive and Beyond',
  summary: 'DOM, CSSOM, render tree, layout, paint, composite — the pipeline behind every page you will ever build.',
  blocks: [
    { t: 'p', text: 'You have written HTML and CSS and watched the browser draw them. Now look inside that step. Many performance bugs, "why is my layout jumping" bugs and interview questions come down to one thing: **the rendering pipeline**.' },
    { t: 'callout', kind: 'info', title: 'About the JavaScript here', text: 'A `<script>` tag loads **JavaScript**, the language that makes pages react. You will learn it in the JavaScript topic. Here you only need to know that it can read and change the page while it runs, so you can skim the code and come back later.' },
    { t: 'h', text: 'From URL to first pixel' },
    { t: 'p', text: 'You type a URL. The browser asks a server for a document. The server replies with plain text — HTML. The browser then has to turn that text into coloured rectangles on your screen. It does this in a fixed series of stages.' },
    { t: 'diagram', kind: 'graph', title: 'The critical rendering path', nodes: [
      { id: 'html', label: 'HTML', x: 25, y: 6, tone: 'violet' },
      { id: 'css', label: 'CSS', x: 75, y: 6, tone: 'pink' },
      { id: 'dom', label: 'DOM', x: 25, y: 24, tone: 'violet' },
      { id: 'cssom', label: 'CSSOM', x: 75, y: 24, tone: 'pink' },
      { id: 'rt', label: 'Render tree', x: 50, y: 44, tone: 'amber' },
      { id: 'lay', label: 'Layout', x: 50, y: 62, tone: 'green' },
      { id: 'paint', label: 'Paint', x: 50, y: 79, tone: 'cyan' },
      { id: 'comp', label: 'Composite', x: 50, y: 95, tone: 'violet' },
    ], edges: [
      { from: 'html', to: 'dom', label: 'parse', directed: true }, { from: 'css', to: 'cssom', label: 'parse', directed: true },
      { from: 'dom', to: 'rt', directed: true }, { from: 'cssom', to: 'rt', directed: true },
      { from: 'rt', to: 'lay', directed: true }, { from: 'lay', to: 'paint', directed: true }, { from: 'paint', to: 'comp', directed: true },
    ], caption: 'HTML and CSS are processed side by side. The render tree needs both.' },
    { t: 'steps', items: [
      { title: 'Parse HTML → DOM', text: 'The parser reads bytes, converts them to tokens (`<p>`, text, `</p>`), then builds nodes and links them into the **Document Object Model** tree.' },
      { title: 'Parse CSS → CSSOM', text: 'Every stylesheet (and `<style>`, and the browser default stylesheet) is parsed into the **CSS Object Model**. Unlike HTML, the browser cannot use a half-parsed stylesheet, because a later rule may override an earlier one.' },
      { title: 'Build the render tree', text: 'Combine DOM + CSSOM. Only nodes that will actually be drawn are kept. `display: none` elements and `<head>` do not make it in. `visibility: hidden` ones do, because they still take space.' },
      { title: 'Layout (reflow)', text: 'Compute exact width, height and x/y (horizontal and vertical position) of every box. Percentages and `auto` get resolved into real pixels here.' },
      { title: 'Paint', text: 'Turn each box into draw instructions: backgrounds, borders, text, shadows.' },
      { title: 'Composite', text: 'Some parts of the page are painted onto separate **layers**, like transparent sheets. The GPU (the graphics chip) stacks them in the right order. Moving or fading a whole sheet needs no repainting, which is why animating `transform` (move, scale, rotate) and `opacity` (see-through level) is cheap.' },
    ] },
    { t: 'analogy', title: "In real life", text: "Think of constructing a building. HTML = the architect's **structure plan** (how many rooms, which room sits inside which). CSS = the **interior design** file (colors, sizes, furniture). Layout = the contractor measuring everything out. Paint = the painter coloring the walls. Composite = stacking all the floors together so the building stands." },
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
      { line: 12, text: 'defer: download in parallel, run after the HTML is parsed, keep order.' },
    ] },
    { t: 'diagram', kind: 'tree', title: 'DOM built from that page', root: { label: 'document', children: [
      { label: 'html', children: [
        { label: 'head', children: [{ label: 'meta' }, { label: 'title' }, { label: 'link' }] },
        { label: 'body', children: [{ label: 'h1', sub: '"Welcome"' }, { label: 'p', children: [{ label: '"Fresh "' }, { label: 'em', sub: '"masala"' }, { label: '" chai."' }] }, { label: 'script' }] },
      ] },
    ] } },
    { t: 'hand', text: 'Your HTML file is the script, the DOM is the play being performed. JavaScript changes the performance, not the script. That is why "View source" can show something different from the Elements panel in DevTools.' },
    { t: 'quiz', q: 'Which element is in the DOM but NOT in the render tree?', options: ['An element with visibility: hidden', 'An element with display: none', 'An element with opacity: 0', 'An element with height: 0'], answer: 1, why: '`display: none` removes the box entirely. visibility:hidden and opacity:0 still occupy layout space and so are in the render tree.' },
    { t: 'h', text: 'Blocking: why script and CSS placement matter' },
    { t: 'p', text: 'CSS blocks **rendering** (browser will not paint without it). A classic synchronous `<script>` blocks **parsing** (the parser stops, downloads, runs the script, then resumes) because the script could call `document.write` or read styles. That is why old advice said "put scripts at the bottom".' },
    { t: 'table', title: 'Script loading cheat-sheet', head: ['Tag', 'Runs when', 'Order kept?', 'Use for'], rows: [
      ['`<script>`', 'immediately; the parser waits', 'yes', 'rarely needed'],
      ['`<script defer>`', 'after HTML is parsed', '**yes**', 'your app code'],
      ['`<script async>`', 'as soon as it downloads', 'no', 'independent scripts (analytics)'],
      ['`<script type="module">`', 'deferred by default', 'yes', 'modern JavaScript files'],
    ] },
    { t: 'hand', text: 'Picture the parser reading your page aloud. A plain `<script>` says "stop, fetch me, run me, then continue". `defer` says "keep reading, run me when you finish, in order". `async` says "run me the moment I arrive, whatever you are doing".' },
    { t: 'p', text: 'With `defer`, `async` and `module`, the file downloads in the background while HTML parsing continues. The `DOMContentLoaded` event, which signals "the HTML is fully read", fires after deferred scripts have run.' },
    { t: 'h', text: 'Reflow, repaint, composite — what is expensive?' },
    { t: 'p', text: 'When JavaScript or CSS changes something, the browser re-runs *part* of the pipeline. The earlier the stage it has to restart from, the more it costs.' },
    { t: 'table', title: 'What you change decides how much work the browser redoes', head: ['Change', 'Restarts from', 'Cost', 'Examples'], rows: [
      ['Geometry', 'Layout → Paint → Composite', 'High', '`width`, `height`, `margin`, `top`, `font-size`, adding nodes'],
      ['Looks only', 'Paint → Composite', 'Medium', '`color`, `background`, `box-shadow`, `border-radius`'],
      ['Compositor only', 'Composite', 'Low', '`transform`, `opacity`'],
    ] },
    { t: 'p', text: 'In the JavaScript below, `querySelectorAll` finds all elements matching a CSS selector, `offsetWidth` **reads** the width of a box, and `style.width = ...` **writes** a new one.' },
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
    { t: 'quiz', q: 'Why is mixing reads such as `offsetWidth` with style writes inside a loop slow?', options: ['Reading a width deletes the element', 'Each read after a write forces the browser to recalculate layout immediately', 'Loops cannot change styles', 'The browser reloads the page each time'], answer: 1, why: 'The browser prefers to batch changes. Asking for a size after changing one forces it to redo layout right then, again and again.' },
    { t: 'hand', text: "Animate with transform/opacity, not left/top/width. This one line helps in interviews, and it saves you from real jank too." },
    { t: 'callout', kind: 'tip', title: 'See it yourself', text: 'Chrome DevTools → **Performance** tab → record while scrolling. You will see coloured blocks for style recalculation, layout and paint. The **Rendering** drawer (⋮ → More tools) can flash paint areas live.' },
    { t: 'h3', text: 'Walkthrough: loading the Chai Corner page' },
    { t: 'diagram', kind: 'seq', title: 'What happens in what order', actors: ['Parser', 'Network', 'Screen'], messages: [{ from: 0, to: 1, text: 'meets <link>: fetch styles.css' }, { from: 0, to: 0, text: 'keeps building the DOM' }, { from: 0, to: 1, text: 'meets <script defer>: fetch app.js' }, { from: 1, to: 0, text: 'styles.css arrives: CSSOM built', dashed: true }, { from: 0, to: 2, text: 'DOM + CSSOM: first paint possible' }, { from: 1, to: 0, text: 'app.js arrives', dashed: true }, { from: 0, to: 0, text: 'parsing done, run app.js, DOMContentLoaded' }], caption: 'A deferred script and the first paint can happen in either order, depending on what arrives first.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Blank white page for seconds', 'large or slow CSS and scripts in head', 'trim CSS, add `defer`'], ['`querySelector` returns `null`', 'script ran before the element was parsed', '`defer` or `type="module"`'], ['Content jumps as images load', 'no `width` and `height`', 'set both attributes'], ['Animation stutters', 'animating `left` or `width`', 'use `transform`'], ['Text is invisible, then appears', 'web font still loading', '`font-display: swap`']] },
    { t: 'h', text: 'Other terms worth knowing' },
    { t: 'cards', items: [
      { title: 'FOUC', text: 'Flash of unstyled content — page paints before CSS arrives. Prevented by render-blocking CSS in the head.' },
      { title: 'Critical CSS', text: 'Inline just the CSS needed for above-the-fold content, load the rest later, for a faster first paint.' },
      { title: 'CLS', text: 'Cumulative Layout Shift: how much content jumps around. It is one of the **Core Web Vitals**, Google\'s user-experience measurements. Aim for 0.1 or less.' },
      { title: 'LCP', text: 'Largest Contentful Paint — when the biggest hero image or text block shows. Target 2.5 s or less.' },
      { title: 'INP', text: 'Interaction to Next Paint: how quickly the page responds visibly to clicks and key presses. Target 200 ms or less.' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Open any page you built, then DevTools, Network tab, and set throttling to a slow profile and reload. Note which file arrives first and when the page first paints. Then move your `script` into `head` without `defer` and have it read an element. It is correct if you see `null` in the console without `defer` and the element with it.' },
    { t: 'qa', title: 'Interview Q&A', items: [
      { q: 'What is the difference between DOM and CSSOM?', a: 'DOM is the tree representation of HTML structure and content; CSSOM is the tree of all style rules and computed styles. They are combined into the render tree.' },
      { q: 'What is the difference between reflow and repaint?', a: 'Reflow (layout) recalculates sizes and positions and is expensive since it can affect other elements. Repaint redraws pixels when only appearance changes (colour), without geometry change. Every reflow causes a repaint, not vice versa.' },
      { q: 'Why is transform preferred for animation?', a: 'It is handled by the compositor on the GPU in its own layer, skipping layout and paint, so it stays smooth even when the main thread (which runs your JavaScript and layout) is busy.' },
      { q: 'defer vs async?', a: 'Both download without blocking parsing. defer runs after parsing finishes, in document order. async runs as soon as the file arrives, in any order, so it can interrupt parsing.' },
    ] },
    { t: 'keypoints', items: [
      'HTML → DOM, CSS → CSSOM, together → render tree → layout → paint → composite.',
      'CSS blocks rendering; synchronous JS blocks parsing. Use `defer` for your scripts.',
      'display:none is out of the render tree; visibility:hidden and opacity:0 are in it.',
      'Geometry changes are costly; transform and opacity are cheap.',
      'Core Web Vitals: LCP (loading), INP (responsiveness), CLS (visual stability).',
    ] },
  ],
},
{
  id: 'modern-css-architecture', title: 'Variables, Motion, Modern CSS & Architecture', minutes: 29, part: 'Part 5 · Responsive and Beyond',
  summary: 'Custom properties, transitions and animations, :has(), nesting, @layer, BEM and the interview round-up.',
  blocks: [
    { t: 'p', text: 'This lecture covers the tools that keep real projects themeable, lively and maintainable. A few snippets use JavaScript; skim those until you have done that topic.' },
    { t: 'h', text: 'CSS custom properties (variables)' },
    { t: 'p', text: 'Custom properties start with `--`, are read with `var()`, and, unlike variables in Sass (a tool that turns its own syntax into CSS before the page ships), they are **live in the browser**: they inherit, cascade, can be changed by JavaScript and scoped to any element. This makes theming (dark mode) trivial.' },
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
      { line: 19, text: 'calc() does maths with mixed values and variables.' },
      { line: 22, text: 'A component hook: override locally, without touching the base rule.' },
    ] },
    { t: 'hand', text: 'A custom property is not copied into your CSS once and forgotten. It is a value that **inherits down the tree** while the page runs. Change `--bg` on one parent and everything inside that reads it updates. That single idea is why dark mode takes a few lines.' },
    { t: 'p', text: 'The first tab switches theme with JavaScript and remembers it in `localStorage`, a small store in the browser. The second uses `light-dark()`, which picks a colour from the visitor system setting.' },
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
    { t: 'analogy', title: 'In real life', text: 'A design token is the paint code a company writes down once. Every sign refers to the code, not to a tin of paint, so rebranding means changing one line.' },
    { t: 'h3', text: 'Walkthrough: which colour does the button get?' },
    { t: 'diagram', kind: 'flow', title: 'Resolving var(--btn-bg, var(--brand)) on .btn.danger', steps: [{ label: '.btn rule', sub: 'background: var(...)', tone: 'gray' }, { label: 'Is --btn-bg set here?', sub: '.btn.danger sets crimson', tone: 'violet' }, { label: 'Use it', sub: 'fallback ignored', tone: 'cyan' }, { label: 'Paint', sub: 'crimson', tone: 'green' }], caption: 'On a plain .btn, --btn-bg is not set anywhere above, so the fallback --brand is used.' },
    { t: 'h', text: 'Transitions' },
    { t: 'p', text: 'A **transition** smooths a property change between two states (e.g. normal to hover). You declare *what* animates, *how long*, *which easing* and *delay*; the browser draws the in-between frames. **Easing** is how the speed changes along the way (for example, slow at the start and end).' },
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
      { line: 10, text: 'The end state is declared on :hover; the transition is declared on the base so it also plays when leaving.' },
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
      { line: 16, text: 'infinite + linear for loaders.' },
      { line: 21, text: 'animation-delay for staggered entrances.' },
    ] },
    { t: 'table', title: 'transition vs animation', head: ['', 'transition', 'animation'], rows: [
      ['Trigger', 'A state change (hover, class toggle)', 'Runs automatically / on class add'],
      ['Steps', 'Only start to end', 'Any number of keyframes'],
      ['Loops', 'No', '`infinite`, `iteration-count`'],
      ['Control', 'Limited', '`animation-play-state`, direction, fill-mode'],
      ['Best for', 'Hover/focus effects, toggles', 'Loaders, entrances, attention effects'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Performance', text: 'Animate `transform` and `opacity` (compositor-only). Avoid animating `width`, `height`, `top`, `left`, `margin` since they trigger layout every frame. `will-change` (a hint to prepare a layer early) is a last resort because layers use memory. `@starting-style` with `transition-behavior: allow-discrete` lets elements animate as they appear from `display: none`, such as dialogs and popovers.' },
    { t: 'quiz', q: 'Which property is the cheapest to animate?', options: ['width', 'left', 'transform', 'margin-top'], answer: 2, why: 'Transform runs on the compositor with no layout or paint. The other three change geometry and trigger layout each frame.' },
    { t: 'h', text: 'Modern CSS you should know in 2026' },
    { t: 'cards', items: [
      { title: ':has()', text: 'Relational "parent" selector. `.card:has(img)` styles a card that contains an image.' },
      { title: 'Native nesting', text: 'Write child rules inside the parent, like Sass, with no preprocessor.' },
      { title: '@layer', text: 'Explicit cascade layers; layer order beats specificity.' },
      { title: 'Logical props', text: '`margin-inline` (start and end sides) and `padding-block` (top and bottom) follow the writing direction instead of fixed left and right.' },
      { title: 'color-mix(), oklch()', text: 'Mix colours and use perceptually uniform colour spaces for palettes.' },
      { title: 'Anchor positioning', text: 'Position tooltips and popovers next to another element in pure CSS. In all major browsers since 2026.' },
      { title: 'Scroll-driven animation', text: 'Animate by scroll progress using `animation-timeline`. In all major browsers only since late 2026, so keep a fallback.' },
      { title: 'text-wrap: balance', text: 'Evenly balanced headings without manual line breaks.' },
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
      { line: 20, text: 'Declares the layer order once. Utilities will beat components regardless of specificity.' },
      { line: 27, text: ':where adds 0 specificity, so this default link colour is trivially overridable.' },
    ] },
    { t: 'diagram', kind: 'layers', title: '@layer priority (bottom wins for normal rules)', layers: [
      { label: 'unlayered styles', sub: 'beat ALL layers (normal rules)', tone: 'green' },
      { label: 'utilities', sub: 'last declared layer', tone: 'cyan' },
      { label: 'components', tone: 'violet' },
      { label: 'base', tone: 'pink' },
      { label: 'reset', sub: 'first declared = lowest priority', tone: 'gray' },
    ], caption: 'Inside a layer, normal specificity still applies. For !important the order reverses. Third-party CSS can be put in a low layer so your code always wins.' },
    { t: 'hand', text: 'Layers are a queue of authority that you decide up front. A rule in a later layer beats a rule in an earlier one, however specific the earlier selector is. Specificity only settles fights **within** a layer. And normal styles outside any layer beat them all.' },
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
    { t: 'hand', text: "If an interviewer asks \"How do you organize CSS?\", say: tokens (variables) + BEM/modules + flat specificity + layers. Naming those four things is enough." },
    { t: 'callout', kind: 'mistake', title: 'Mistakes that show up in code review', text: 'Pixel font sizes; `div` buttons; `outline: none` without a replacement focus style; `!important` everywhere; fixed heights on text containers; images with no width/height; `z-index: 99999`; desktop-first overrides; sizing with `vw` for text; copy-pasting the same colour hex 40 times.' },
    { t: 'quiz', q: 'With `@layer base, components;` an unlayered `.btn { color: red }` conflicts with `@layer components { #app .btn { color: blue } }`. Who wins?', options: ['blue, higher specificity', 'red, unlayered beats layered', 'Whichever is later', 'Error'], answer: 1, why: 'For normal declarations unlayered styles always beat layered ones, regardless of specificity. Layer order is checked before specificity in the cascade.' },
    { t: 'h', text: 'Publish your page' },
    { t: 'p', text: 'A site made of HTML, CSS and JavaScript files is a **static site**, and hosting one is often free. GitHub Pages, Netlify, Vercel and Cloudflare Pages can all publish your folder and give you a URL. Keep the home page named `index.html`. The Git and GitHub topic shows how to upload your code.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`var(--x)` has no effect', 'variable defined on a sibling or child, not an ancestor', 'define it on the element or above'], ['Transition never plays', 'changing `display`, or `height: auto`', 'animate `opacity` and `transform`'], ['Card disappears after its animation', 'no fill mode and a hidden base style', 'use `both` or `forwards`'], ['Unlayered old CSS beats your layers', 'unlayered wins', 'put the old CSS into the first layer']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Give your card page a dark theme with variables and a button that toggles `data-theme`, then add a 200ms hover lift with `transform`. It is correct when every colour changes from one attribute, no hex colour appears outside `:root` and the dark block, and with "reduce motion" emulated in the DevTools Rendering panel the button no longer moves smoothly.' },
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
{
  id: 'tailwind-css', title: 'Tailwind CSS: Utility-First Styling', minutes: 18, part: 'Part 5 · Responsive and Beyond',
  summary: 'The utility class approach many React teams use, built on the CSS you already know.',
  blocks: [
    { t: 'p', text: "**Tailwind CSS** gives you thousands of tiny classes, each doing one thing: `p-4` adds padding, `flex` sets `display: flex`. You style by combining them in your markup. It appears in many frontend job posts. It does not replace CSS knowledge: every class is a CSS declaration you have already learnt." },
    { t: 'compare', left: { title: 'Plain CSS', tone: 'neutral', lang: 'css', code: `.card {
  padding: 1rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
}
.card-title {
  font-size: 1.125rem;
  font-weight: 600;
}` }, right: { title: 'Tailwind', tone: 'neutral', lang: 'html', code: `<article class="p-4 rounded-xl shadow-sm">
  <h2 class="text-lg font-semibold">
    Order 1042
  </h2>
</article>` } },
    { t: 'diagram', kind: 'flow', title: 'How Tailwind produces CSS', direction: 'row', steps: [
      { label: 'Your files', sub: 'HTML, JSX', tone: 'cyan' },
      { label: 'Scan', sub: 'find class names as plain text', tone: 'violet' },
      { label: 'Generate', sub: 'only the classes found', tone: 'amber' },
      { label: 'One small CSS file', sub: 'shipped to the browser', tone: 'green' },
    ] },

    { t: 'p', text: 'You need two tools first. **npm** downloads packages (it comes with Node.js), and **Vite** is a tool that runs a development server and bundles your files. The JavaScript and React topics cover both, so on a first pass it is enough to know that Tailwind runs during the build, not in the browser.' },
    { t: 'h3', text: 'From a CSS rule to classes, one declaration at a time' },
    { t: 'table', title: 'Walkthrough: translating a button', head: ['The CSS you would write', 'The utility', 'Why that number'], rows: [['`padding: 0.5rem 1rem`', '`py-2 px-4`', '1 step = 0.25rem'], ['`border-radius: 0.375rem`', '`rounded-md`', 'named size'], ['`background: #4f46e5` (indigo)', '`bg-indigo-600`', 'colour name and shade'], ['`color: white`', '`text-white`', ''], ['`font-weight: 600`', '`font-semibold`', ''], ['`:hover { background: #6366f1 }`', '`hover:bg-indigo-500`', 'prefix = when it applies']] },
    { t: 'code', lang: 'css', title: 'What gets generated (simplified)', code: `.p-4 { padding: calc(var(--spacing) * 4); }
.flex { display: flex; }
.hover\\:bg-indigo-500 {
  &:hover {
    @media (hover: hover) { background-color: var(--color-indigo-500); }
  }
}`, notes: [{ line: 1, text: '--spacing is 0.25rem by default, so this is 1rem.' }, { line: 3, text: 'The class name really contains a colon. CSS escapes it with a backslash.' }, { line: 5, text: 'Version 4 applies hover styles only on devices that can hover.' }] },
    { t: 'h', text: 'Setup with Vite (version 4)' },
    { t: 'code', lang: 'js', title: 'Install, configure, import', code: `// terminal:  npm install tailwindcss @tailwindcss/vite

// vite.config.js
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
});

// src/index.css  (one line of CSS)
//   @import "tailwindcss";`, notes: [
      { line: 8, text: 'Keep your other plugins, such as react(), in the same array' },
      { line: 12, text: 'Version 4 needs no tailwind.config.js to start. Older projects have one, plus three @tailwind lines' },
    ] },
    { t: 'table', title: 'Reading class names', head: ['Class', 'CSS meaning', 'Pattern'], rows: [
      ['`p-4` `px-2` `mt-6`', 'padding, horizontal padding, top margin', 'Spacing steps of 0.25rem: 4 is 1rem'],
      ['`w-full` `max-w-md` `h-screen`', 'width, maximum width, viewport height', 'Size'],
      ['`flex items-center justify-between gap-3`', 'Flexbox alignment', 'Same names as CSS'],
      ['`grid grid-cols-3`', 'three equal columns', 'Grid'],
      ['`text-sm font-bold text-slate-700`', 'size, weight, colour', 'Colour shades run 50 to 950'],
      ['`bg-white border rounded-lg shadow-md`', 'background, border, corners, shadow', 'Surface'],
      ['`w-[347px]`', 'width: 347px', 'Square brackets for a one-off value'],
    ] },

    { t: 'h3', text: 'Reading a long class list' },
    { t: 'p', text: 'Do not read it left to right as one blur. Sort the classes into groups in your head.' },
    { t: 'table', title: '`flex items-center gap-3 rounded-lg border bg-white p-4 text-sm md:p-6`', head: ['Group', 'Classes', 'Meaning'], rows: [['Layout', '`flex items-center gap-3`', 'a row, centred vertically, 0.75rem apart'], ['Box', '`rounded-lg border p-4`', 'rounded, bordered, 1rem padding'], ['Colour and text', '`bg-white text-sm`', 'white background, small text'], ['Responsive', '`md:p-6`', '1.5rem padding from 48rem up']] },
    { t: 'h', text: 'Variants: responsive, hover, dark' },
    { t: 'p', text: "A prefix applies a class only in some situation. Tailwind is **mobile first**: a class with no prefix applies everywhere, and `md:` applies from the medium breakpoint **and up**." },
    { t: 'code', lang: 'html', title: 'A responsive product grid', code: `<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <li class="rounded-xl border p-4
             bg-white dark:bg-slate-800">
    <h3 class="font-semibold">Wireless mouse</h3>
    <button class="mt-3 rounded-md bg-indigo-600 px-3 py-2 text-white
                   hover:bg-indigo-500
                   focus-visible:outline-2 focus-visible:outline-offset-2
                   disabled:opacity-50">
      Add to cart
    </button>
  </li>
</ul>`, notes: [
      { line: 1, text: 'One column on phones, two from 40rem, four from 64rem' },
      { line: 3, text: 'dark: follows the system setting by default' },
      { line: 7, text: 'Keep a visible focus ring for keyboard users' },
    ] },
    { t: 'callout', kind: 'info', title: 'Container queries are built in', text: "Put `@container` on a parent, then use `@md:flex-row` on a child. The child now responds to the width of its box, not of the window." },
    { t: 'quiz', q: 'An element has the classes `hidden md:block`. When is it visible?', options: ['Only on small screens', 'From the medium breakpoint upwards', 'Only at exactly the medium width', 'Never, the two classes cancel out'], answer: 1, why: 'hidden applies everywhere. md:block overrides it from the medium breakpoint and up, because Tailwind is mobile first.' },

    { t: 'h3', text: 'How the prefixes stack up' },
    { t: 'diagram', kind: 'cells', title: 'class="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" at four widths', rows: [{ label: 'window', cells: ['400px', '700px', '900px', '1100px'] }, { label: 'columns', cells: ['1', '2', '2', '4'], highlight: [3] }], caption: 'Default breakpoints: sm 40rem (640px), md 48rem (768px), lg 64rem (1024px), xl 80rem (1280px).' },
    { t: 'h3', text: 'More variants you will meet in job code' },
    { t: 'table', title: 'Prefixes', head: ['Prefix', 'Applies when'], rows: [['`hover:` `focus-visible:` `active:`', 'the element is in that state'], ['`disabled:` `checked:` `invalid:`', 'a form control is in that state'], ['`first:` `last:` `odd:` `even:`', 'position among siblings'], ['`group-hover:`', 'a parent marked `group` is hovered'], ['`peer-checked:`', 'an earlier sibling marked `peer` is checked'], ['`sm:` `md:` `lg:`', 'the window is at least that wide'], ['`dark:`', 'dark mode'], ['`motion-reduce:`', 'the visitor asked for less motion']] },
    { t: 'code', lang: 'html', title: 'Style a child when the parent is hovered', code: `<a href="/orders/1042" class="group block rounded-lg border p-4
                           hover:border-indigo-500">
  <h3 class="font-semibold group-hover:text-indigo-600">Order 1042</h3>
  <p class="text-sm text-slate-600">Out for delivery</p>
</a>`, notes: [{ line: 1, text: 'group marks the parent. block makes the link a full box.' }, { line: 3, text: 'The title changes colour when anywhere on the card is hovered.' }] },
    { t: 'h', text: 'Your own design tokens' },
    { t: 'p', text: "A **design token** is a named design value such as your brand colour. In version 4 you declare tokens in CSS with `@theme`, and matching classes appear automatically." },
    { t: 'code', lang: 'css', title: 'src/index.css', code: `@import "tailwindcss";

@theme {
  --color-brand: #6d28d9;
  --font-display: "Sora", sans-serif;
  --breakpoint-3xl: 120rem;
}

/* now available: bg-brand, text-brand, font-display, 3xl:grid-cols-6 */`, notes: [
      { line: 4, text: 'The --color- prefix creates bg-, text- and border- classes for this colour' },
      { line: 6, text: 'A new breakpoint becomes a new prefix' },
    ] },

    { t: 'h', text: 'In React: reuse with components' },
    { t: 'p', text: "Long class lists repeated everywhere are a smell. In React the fix is a **component**, not a new CSS class." },
    { t: 'code', lang: 'jsx', title: 'Button.jsx', code: `const styles = {
  primary: 'bg-brand text-white hover:opacity-90',
  ghost: 'border border-slate-300 text-slate-700 hover:bg-slate-100',
};

export function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={'rounded-md px-3 py-2 text-sm font-medium '
        + styles[variant] + ' ' + className}
      {...props}
    />
  );
}`, notes: [
      { line: 1, text: 'Full class names written out, so the scanner can find them' },
      { line: 6, text: 'Callers can add layout classes such as mt-4' },
    ] },
    { t: 'callout', kind: 'mistake', title: 'Building class names from pieces', text: "`'bg-' + color + '-500'` produces nothing in the final CSS, because Tailwind reads your files as text and never runs them. Map each option to a complete class name." },
    { t: 'hand', text: "Two classes that set the same property, like p-2 and p-6, are not resolved by their order in your string. Libraries such as tailwind-merge exist exactly for this." },
    { t: 'analogy', title: 'Ready-cut building blocks', text: "Plain CSS is cutting wood to measure for every shelf. Tailwind is a box of blocks in fixed sizes. You build faster, and everything lines up because there are only so many sizes to choose from." },
    { t: 'table', title: 'Honest trade-offs', head: ['Strength', 'Cost'], rows: [
      ['No inventing class names', 'Markup gets long'],
      ['Consistent spacing and colours', 'A vocabulary to learn'],
      ['CSS stays small as the app grows', 'Needs a build step'],
      ['Delete a component and its styles go too', 'Repeated styles need components'],
    ] },
    { t: 'hand', text: "In interviews, show that you know what a class does underneath. 'items-center is align-items: center on the cross axis' beats reciting class names." },
    { t: 'quiz', q: 'Why does `"text-" + tone + "-600"` often produce an unstyled element in a Tailwind project?', options: ['Tailwind bans string concatenation at runtime', 'React removes unknown classes', 'The 600 shade does not exist', 'The class scanner never sees the complete class name in your source'], answer: 3, why: 'CSS is generated from class names found as plain text at build time. Write complete names and choose between them.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['No classes work at all', 'CSS file lacks `@import "tailwindcss";` or is never imported', 'add it and import the CSS in your entry file'], ['One class has no effect', 'typo, or a class built from pieces', 'check the spelling in the docs; write the full name'], ['`sm:` styles do not show on a phone', '`sm:` means "640px and up"', 'put phone styles with no prefix'], ['Two conflicting classes, wrong one wins', 'order in the generated CSS decides, not order in the string', 'pass only one of them'], ['Borders look darker or lighter than a v3 tutorial', 'v4 default border colour is `currentColor`', 'add a colour class such as `border-slate-200`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Rebuild the profile card from the colours lecture with utilities only: fixed maximum width, centred, padded, bordered, rounded, large name, gray description, and a button that changes shade on hover. Stack avatar and text on narrow screens and put them side by side from `sm:` up. It is correct when resizing the window flips the layout and Tab shows a visible focus ring on the button. For a quick test without a project, Tailwind offers an online playground.' },
    { t: 'callout', kind: 'info', title: 'Version 3 versus version 4', text: 'Many existing projects use version 3. You can tell by `tailwind.config.js` and the lines `@tailwind base; @tailwind components; @tailwind utilities;`. Version 4 moves configuration into CSS with `@theme`. Use the documentation that matches the version in `package.json`.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'What does utility-first mean?', a: 'You compose a design from small single-purpose classes in the markup instead of writing a custom class for each element.' },
      { q: 'How is Tailwind different from inline styles?', a: 'Utilities come from a fixed design scale and support hover, focus, media and dark variants, which inline styles cannot express.' },
      { q: 'How do you avoid repeating long class lists?', a: 'Extract a component with variants. Use a custom class or @apply sparingly, for cases such as styling markup you do not control.' },
    ] },
    { t: 'keypoints', items: [
      'Each utility is one or a few CSS declarations',
      'Mobile first: unprefixed is the base, prefixes apply from a breakpoint up',
      'Version 4: import "tailwindcss" and define tokens with @theme',
      'Write complete class names; never assemble them from fragments',
      'Reuse through components, and keep focus styles visible',
    ] },
  ],
},
  ],
};
