export default {
  id: 'react', title: 'React', icon: 'react', color: '#22d3ee', desc: 'Components, hooks, state, performance and patterns.', level: 'Beginner to Advanced',
  lectures: [
{
  id: 'react-first-steps', title: 'Your First React App', minutes: 26, part: 'Part 1 · Foundations',
  summary: 'Why React exists, setup with Vite, then components, JSX, props, events, state, lists and conditions, one small step at a time.',
  blocks: [
    { t: 'h', text: 'Why React?' },
    { t: 'p', text: "You already know how to change a page with JavaScript: find an element, change its text, add a class, add a child. Those elements the browser keeps in memory are called the **DOM**. For one button that is easy. For a real app with a cart, a search box and notifications, you must remember every place on screen that depends on every piece of data. Miss one and the page shows stale information." },
    { t: 'p', text: "**React** is a JavaScript library for building user interfaces that removes that job. You keep your data in one place and describe **what the screen should look like for that data**. When the data changes, React works out which parts of the DOM to change." },
    { t: 'compare', left: { title: 'You update the page', tone: 'bad', lang: 'js', code: "let likes = 0;\nconst btn = document.querySelector('#like');\n\nbtn.addEventListener('click', () => {\n  likes++;\n  btn.textContent = 'Likes: ' + likes;\n});" }, right: { title: 'React updates the page', tone: 'good', lang: 'jsx', code: "function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      Likes: {likes}\n    </button>\n  );\n}" } },
    { t: 'p', text: "Do not worry about the right-hand syntax yet. By the end of this lecture you will understand every character of it. For now notice one thing: no line says \"change the button text\". The text simply follows the value of `likes`. The first style is called **imperative** (you list the steps), React's style is called **declarative** (you describe the result)." },
    { t: 'analogy', title: 'In real life', text: "Imperative is giving a driver turn-by-turn directions. Declarative is giving the address and letting the driver find the route. With React you give the address (the screen you want) and React finds the route (the DOM changes)." },
    { t: 'table', title: 'JavaScript you will use constantly', head: ['Syntax', 'Looks like', 'Used in React for'], rows: [['Arrow function', '`(x) => x * 2`', 'Event handlers, list rendering'], ['Destructuring', '`const { name } = user`', 'Reading props and state'], ['Spread', '`[...items, item]`', 'Making updated copies of data'], ['`map` / `filter`', '`items.map(fn)`', 'Showing lists, removing items'], ['Ternary and `&&`', '`ok ? a : b`', 'Showing things conditionally'], ['Modules', '`import` / `export`', 'One component per file']] },
    { t: 'hand', text: "If any row in that table feels unfamiliar, spend an hour in the JavaScript topic first. Most \"React is hard\" complaints are really JavaScript gaps." },

    { t: 'h', text: 'Set up a project with Vite' },
    { t: 'p', text: "Browsers cannot run React code as you write it, so you need a tool that converts it and serves it while you work. **Vite** (say it like \"veet\") does both. You also need **Node.js**, the program that runs JavaScript outside the browser; it comes with **npm**, which downloads packages. Install the current LTS (long-term support) version from nodejs.org." },
    { t: 'code', lang: 'bash', title: 'terminal', code: `node -v
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev`, notes: [{ line: 1, text: "Check Node is installed. Vite needs 20.19+ or 22.12+." }, { line: 2, text: "react = plain JavaScript. react-ts adds TypeScript, which you can learn later." }, { line: 4, text: "Downloads React and the tools into node_modules" }, { line: 5, text: "Starts a local server, usually http://localhost:5173. The page updates as you save." }] },
    { t: 'diagram', kind: 'tree', title: 'The files that matter', root: { label: 'my-app/', children: [{ label: 'index.html', sub: 'has <div id="root">', tone: 'amber' }, { label: 'package.json', sub: 'packages and scripts' }, { label: 'vite.config.js', sub: 'tool settings' }, { label: 'src/', sub: 'your code lives here', tone: 'green', children: [{ label: 'main.jsx', sub: 'starts React', tone: 'violet' }, { label: 'App.jsx', sub: 'top component', tone: 'cyan' }, { label: 'index.css', sub: 'global styles' }] }] } },
    { t: 'code', lang: 'jsx', title: 'src/main.jsx', code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);`, notes: [{ line: 2, text: "react-dom is the part of React that talks to the browser" }, { line: 6, text: "Take the empty div in index.html and let React manage everything inside it" }, { line: 7, text: "StrictMode adds extra checks while developing, such as running some of your code twice to expose mistakes. It does nothing in the production build." }] },
    { t: 'diagram', kind: 'flow', title: 'From file to screen', direction: 'row', steps: [{ label: 'index.html', sub: 'empty #root div', tone: 'amber' }, { label: 'main.jsx', sub: 'createRoot', tone: 'violet' }, { label: '<App />', sub: 'your UI', tone: 'cyan' }, { label: 'DOM', sub: 'what users see', tone: 'green' }], edges: ['loads', 'renders', 'React builds'] },

    { t: 'h', text: 'Your first component' },
    { t: 'p', text: "A **component** is a JavaScript function that returns a piece of UI. Delete the contents of `App.jsx` and write this:" },
    { t: 'code', lang: 'jsx', title: 'src/App.jsx', code: `function Welcome() {
  const name = 'Asha';

  return (
    <div className="card">
      <h1>Hello, {name}</h1>
      <p>You have {2 + 3} new lessons.</p>
    </div>
  );
}

export default function App() {
  return <Welcome />;
}`, notes: [{ line: 1, text: "Component names must start with a capital letter" }, { line: 5, text: "className, not class" }, { line: 6, text: "Curly braces drop a JavaScript value into the markup" }, { line: 12, text: "export default makes App available to main.jsx" }, { line: 13, text: "Use a component like an HTML tag" }] },
    { t: 'p', text: "The HTML-looking code is **JSX**. It is JavaScript syntax for describing UI, and Vite turns it into ordinary function calls. It has a few rules that differ from HTML:" },
    { t: 'table', title: 'The four JSX rules for day one', head: ['Rule', 'Wrong', 'Right'], rows: [['Return one outer element', '`<h1/><p/>`', '`<><h1/><p/></>`'], ['Close every tag', '`<br>`', '`<br />`'], ['Use `className`', '`class="a"`', '`className="a"`'], ['JavaScript goes in `{ }`', '`<p>name</p>`', '`<p>{name}</p>`']] },
    { t: 'p', text: "The empty tags `<>...</>` are a **Fragment**: a wrapper that groups elements without adding anything to the page." },

    { t: 'h', text: 'Props: passing data into a component' },
    { t: 'p', text: "A component that always says \"Hello, Asha\" is not very useful. **Props** (short for properties) are the inputs a parent gives to a child. They look like HTML attributes and arrive in the child as one object." },
    { t: 'code', lang: 'jsx', title: 'One component, many results', code: `function Welcome({ name, lessons = 0 }) {
  return (
    <p>
      Hello, {name}. New lessons: {lessons}
    </p>
  );
}

export default function App() {
  return (
    <>
      <Welcome name="Asha" lessons={3} />
      <Welcome name="Ravi" />
    </>
  );
}`, notes: [{ line: 1, text: "Destructure the props object. lessons = 0 is the default." }, { line: 12, text: "Text goes in quotes. Numbers, booleans, arrays and objects go in braces." }, { line: 13, text: "No lessons given, so the default 0 is used" }], output: "Hello, Asha. New lessons: 3\nHello, Ravi. New lessons: 0" },
    { t: 'diagram', kind: 'flow', title: 'Props flow one way', direction: 'row', steps: [{ label: 'App', sub: 'parent', tone: 'violet' }, { label: '{ name, lessons }', sub: 'props object', tone: 'amber' }, { label: 'Welcome', sub: 'child reads it', tone: 'green' }], edges: ['passes', 'receives'] },
    { t: 'hand', text: 'Props are like arguments to a function, because that is exactly what they are. The parent writes a note and hands it down. The child reads it. If the child needs something changed, it cannot edit the note. It has to ask the parent, usually by calling a function the parent passed in.' },
    { t: 'callout', kind: 'remember', title: 'Props are read-only', text: "A child may read its props but never change them. If something needs to change, you need **state**, which comes right after events." },
    { t: 'p', text: "When files grow, put each component in its own file: write `export default function Welcome` in `Welcome.jsx`, then `import Welcome from './Welcome.jsx'` where you use it." },

    { t: 'h', text: 'Events: reacting to the user' },
    { t: 'code', lang: 'jsx', title: 'Handling a click and typing', code: `function Toolbar() {
  function handleClick() {
    alert('Saved!');
  }

  return (
    <>
      <button onClick={handleClick}>Save</button>
      <button onClick={() => alert('Bye')}>Close</button>
      <input onChange={(e) => console.log(e.target.value)} />
    </>
  );
}`, notes: [{ line: 8, text: "Pass the function itself. No parentheses." }, { line: 9, text: "Need to pass arguments? Wrap the call in an arrow function." }, { line: 10, text: "e is the event object, the same idea as in plain JavaScript" }] },
    { t: 'compare', left: { title: 'Runs while drawing the screen', tone: 'bad', lang: 'jsx', code: "<button onClick={save()}>" }, right: { title: 'Runs on click', tone: 'good', lang: 'jsx', code: "<button onClick={save}>" } },

    { t: 'h', text: 'State: data that changes' },
    { t: 'p', text: "Your component function is what React runs to find out what to show. Running it is called **rendering**. A normal variable cannot remember anything between renders, and changing it does not tell React to render again:" },
    { t: 'code', lang: 'jsx', title: 'This does not work', code: `function Counter() {
  let count = 0;

  function handleClick() {
    count = count + 1;
  }

  return <button onClick={handleClick}>{count}</button>;
}`, notes: [{ line: 2, text: "Reset to 0 every time the function runs" }, { line: 5, text: "The variable changes, but React has no idea, so the screen stays at 0" }] },
    { t: 'code', lang: 'jsx', title: 'State fixes both problems', code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}`, notes: [{ line: 4, text: "Gives back [current value, function to change it]. 0 is the starting value." }, { line: 7, text: "Saves the new value AND asks React to render again" }, { line: 10, text: "The next render reads the new count" }] },
    { t: 'diagram', kind: 'flow', title: 'The loop behind every React app', direction: 'row', steps: [{ label: 'Click', tone: 'violet' }, { label: 'setCount(1)', sub: 'save value', tone: 'amber' }, { label: 'Render', sub: 'function runs', tone: 'pink' }, { label: 'Screen', sub: 'shows 1', tone: 'green' }], edges: ['handler', 'schedules', 'updates DOM'] },
    { t: 'hand', text: 'Calling the setter does two things a normal variable cannot: it **stores** the value somewhere that survives, and it **rings a bell** telling React to run your component again. The next run reads the new value and describes the new screen.' },
    { t: 'p', text: "`useState` is a **Hook**: a function whose name starts with `use` that plugs your component into a React feature. Two rules for now: call hooks at the top of your component (never inside an `if` or a loop), and call them only from components or other hooks." },
    { t: 'callout', kind: 'info', title: 'UI = f(state)', text: "People summarise React in this one line: the UI is a function of the state. Same data in, same screen out. You change the data, React redraws." },
    { t: 'quiz', q: "Why does changing a normal variable not update the screen?", options: ['Variables cannot change inside components', 'React does not know about it, so it does not render again', 'You must refresh the browser', 'Only const variables update the screen'], answer: 1, why: "Only a state setter (or a new input from above) tells React to render again. A local variable is also recreated on every render." },

    { t: 'h', text: 'Showing lists' },
    { t: 'p', text: "To show an array, turn each item into JSX with `map`. Give every item a `key`: a value that is unique among its neighbours and stays the same for that item. React uses it to tell the items apart when the list changes." },
    { t: 'code', lang: 'jsx', title: 'A list from data', code: `const courses = [
  { id: 'html', title: 'HTML and CSS' },
  { id: 'js', title: 'JavaScript' },
  { id: 'react', title: 'React' },
];

function CourseList() {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}`, notes: [{ line: 10, text: "map returns a new array of elements, and React shows them all" }, { line: 11, text: "key goes on the outermost element inside map. Use an id from your data." }] },

    { t: 'h', text: 'Showing things conditionally' },
    { t: 'code', lang: 'jsx', title: 'Three ways to choose', code: `function Inbox({ loading, unread }) {
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <h2>{unread > 0 ? 'You have mail' : 'All caught up'}</h2>
      {unread > 0 && <p>{unread} unread</p>}
    </>
  );
}`, notes: [{ line: 2, text: "Plain if before the return: for completely different screens" }, { line: 8, text: "Ternary inside JSX: either this or that" }, { line: 9, text: "&& : show it or show nothing" }] },
    { t: 'callout', kind: 'mistake', title: 'The {0} trap', text: "`{items.length && <List />}` puts a literal **0** on screen when the array is empty, because React draws numbers. Write `{items.length > 0 && <List />}`. (`false`, `null`, `undefined` and `true` draw nothing.)" },
    { t: 'quiz', q: "What does {count && <Badge />} show when count is 0?", options: ['Nothing', 'The text 0', 'An error', 'The Badge component'], answer: 1, why: "&& returns the first falsy value, which is the number 0, and React shows numbers. Use count > 0 && ..." },

    { t: 'h', text: 'Put it together: a to-do list' },
    { t: 'p', text: "One new idea first. To read what the user types, store it in state and give it back to the input: `value={text}` plus `onChange`. This is called a **controlled input**. Also, a form reloads the page when submitted, so you call `e.preventDefault()` to stop that." },
    { t: 'code', lang: 'jsx', title: 'src/App.jsx', code: `import { useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === '') return;
    setTodos([...todos, { id: crypto.randomUUID(), text }]);
    setText('');
  }

  function remove(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>Add</button>
      </form>

      {todos.length === 0 && <p>Nothing to do yet.</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => remove(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}`, notes: [{ line: 10, text: "A NEW array with one more item. Never push into state." }, { line: 11, text: "Clears the input, because the input shows whatever text holds" }, { line: 15, text: "filter returns a new array without that item" }, { line: 21, text: "Controlled input: state in, changes out" }, { line: 25, text: "Conditional rendering for the empty list" }, { line: 29, text: "A stable, unique key per item" }] },
    { t: 'callout', kind: 'tip', title: 'Install React DevTools', text: "Add the **React Developer Tools** browser extension. Its Components tab shows your component tree with the live props and state of each one. It is the fastest way to see what is going on." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Give each to-do a `done` flag and a checkbox, then add a "Clear done" button and a "2 of 5 done" line. Correct result: the count is calculated during render (no new state), clearing removes only ticked items, and the console shows no `key` warning.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'What is React?', a: "A JavaScript library for building user interfaces from components. You describe the UI for the current data and React updates the DOM." },
      { q: 'What is a component?', a: "A function with a capitalised name that returns JSX. You can reuse it and combine it with others." },
      { q: 'Props vs state?', a: "Props are inputs passed from a parent and are read-only for the child. State is a component's own memory; updating it makes React render again." },
      { q: 'What is the key in a list for?', a: "It gives each item a stable identity so React can match old and new items correctly." },
    ] },
    { t: 'keypoints', items: ["You change data; React updates the DOM (declarative UI)", "npm create vite@latest my-app -- --template react, then npm install and npm run dev", "A component is a capitalised function that returns JSX", "Props pass data down and are read-only", "Pass functions to events: onClick={save}, not onClick={save()}", "useState gives a value and a setter; the setter makes React render again", "map + a stable key for lists; if, ternary and && for conditions", "Make new arrays and objects instead of changing the old ones"] },
  ],
},
{
  id: 'thinking-in-react', title: 'Thinking in React: JSX, Components & Props', minutes: 26, part: 'Part 1 · Foundations',
  summary: 'What JSX really becomes, pure components, composition, lifting state up, styling, and how to design a screen.',
  blocks: [
    { t: 'h', text: 'What is React, and what is it not?' },
    { t: 'p', text: "You can now build a small app. Before going bigger, get clear on what React covers and what it leaves to you. A **library** is code you call for one job. A **framework** is a bigger package that decides the structure of your whole app." },
    { t: 'table', title: 'React in its right place', head: ['Question', 'Answer'], rows: [['What is it?', 'A **library** for building UIs out of components'], ['What it gives you', 'Components, state, hooks, rendering, events, JSX support'], ['What it leaves to you', 'Routing (which screen for which URL), data caching, styling, build tooling'], ['Who looks after it', 'The React Foundation under the Linux Foundation (Meta created React and is a founding member)'], ['Where it runs', 'Browser (`react-dom`), a server (to produce HTML in advance), mobile (React Native)'], ['Frameworks built on it', 'Next.js, React Router (framework mode), Expo for React Native']] },
    { t: 'hand', text: "Interview tip: after you say \"React is a library, Angular is a framework\", expect *why*. Answer: React handles the view; you choose the router, data fetching and form tools yourself." },
    { t: 'callout', kind: 'info', title: 'What about Create React App?', text: "Old tutorials use `create-react-app`. It was officially deprecated in February 2025. Use Vite for a client-side app, or a framework such as Next.js when you need server rendering and routing out of the box." },

    { t: 'analogy', title: 'Building blocks', text: 'A component is a toy brick with its own shape and job. Props are the colour and text you choose when you pick one up. A screen is bricks snapped into bigger bricks, and the same brick can be used many times.' },
    { t: 'h', text: 'JSX: not HTML, not a string' },
    { t: 'p', text: "JSX looks like HTML inside JavaScript, but it is shorthand for function calls. The build tool rewrites it. Since React 17 the tool adds the import itself, so you do not need `import React` in every file." },
    { t: 'code', lang: 'jsx', title: 'What JSX compiles to (simplified)', code: `// You write:
const el = <h1 className="title">Hello, {name}</h1>;

// The build tool produces:
const el2 = jsxs('h1', {
  className: 'title',
  children: ['Hello, ', name],
});

// The call returns a plain object, called an "element":
// { type: 'h1', props: { className: 'title', children: [...] } }`, notes: [{ line: 2, text: "An expression: you can store it, return it or pass it around" }, { line: 5, text: "Just a function call (jsx for one child, jsxs for several)" }, { line: 11, text: "A lightweight description of UI. The tree of these is often called the virtual DOM." }] },
    { t: 'h3', text: 'JSX rules in full' },
    { t: 'table', title: 'JSX vs HTML cheat-sheet', head: ['Topic', 'HTML', 'JSX'], rows: [['CSS class', '`class="a"`', '`className="a"`'], ['Label target', '`for="email"`', '`htmlFor="email"`'], ['Inline style', '`style="color:red"`', '`style={{ color: "red" }}`'], ['Events', '`onclick="fn()"`', '`onClick={fn}`'], ['Empty tags', '`<br>`', '`<br />`'], ['Comments', '`<!-- -->`', '`{/* comment */}`'], ['Logic inside', 'none', '`{expression}` only, no `if` or `for` statements']] },
    { t: 'p', text: "`style={{ ... }}` is not special syntax: the outer braces mean \"JavaScript here\" and the inner ones are an ordinary object with camelCase keys such as `fontSize`." },
    { t: 'callout', kind: 'info', title: 'JSX escapes text for you', text: "**XSS** (cross-site scripting) is an attack where someone's input runs as code in other users' browsers. Text placed with `{ }` is shown as text, never run as HTML. `dangerouslySetInnerHTML` switches that protection off, and the name is the warning: clean the HTML first (for example with DOMPurify)." },

    { t: 'h', text: 'Keep components pure' },
    { t: 'p', text: "A component should be **pure**: the same props and state give the same JSX, and rendering changes nothing outside the function. Changing something outside (a global variable, the network, the DOM, a timer) is called a **side effect**. Side effects belong in event handlers, or in effects, which have their own lecture." },
    { t: 'codetabs', tabs: [
      { label: 'Impure', lang: 'jsx', code: `let guestNumber = 0;

function Cup() {
  guestNumber = guestNumber + 1;
  return <h2>Cup for guest #{guestNumber}</h2>;
}`, notes: [{ line: 4, text: "Changes an outside variable while rendering, so the result depends on how often React renders" }] },
      { label: 'Pure', lang: 'jsx', code: `function Cup({ guest }) {
  return <h2>Cup for guest #{guest}</h2>;
}`, notes: [{ line: 1, text: "Everything it needs arrives as input" }] },
    ] },
    { t: 'quiz', q: 'Why is a component that adds 1 to an outside variable during render a problem?', options: ['JavaScript does not allow outside variables', 'React may run a render more than once, so the result becomes unpredictable', 'It makes the JSX invalid', 'Components can only read props'], answer: 1, why: 'Rendering should only calculate what to show. React is free to call it again (StrictMode does so on purpose), and each call would change the outside value.' },
    { t: 'diagram', kind: 'tree', title: 'A screen is a tree of components', root: { label: '<App />', sub: 'holds the cart', children: [{ label: '<Header />', children: [{ label: '<SearchBar />' }, { label: '<CartIcon />', sub: 'shows count' }] }, { label: '<ProductList />', children: [{ label: '<ProductCard />', sub: 'x N' }] }] }, caption: "Data flows down through props. Changes are requested upward by calling functions the parent passed down." },
    { t: 'code', lang: 'jsx', title: 'ProductCard.jsx', code: `function ProductCard({ title, price, inStock = true, onAdd }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>₹{price.toLocaleString('en-IN')}</p>
      <button disabled={!inStock} onClick={() => onAdd(title)}>
        {inStock ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  );
}

// usage
<ProductCard title="Keyboard" price={2499} onAdd={handleAdd} />`, notes: [{ line: 1, text: "onAdd is a function passed as a prop, often called a callback" }, { line: 5, text: "Keep raw numbers in your data and format only when showing" }, { line: 6, text: "The child reports what happened; the parent decides what to do" }, { line: 14, text: "A component call is an element like any other" }] },
    { t: 'p', text: "Handy shortcut: `<ProductCard {...product} />` passes every field of the `product` object as a separate prop." },
    { t: 'hand', text: "Please do not try `props.price = 0`. React never finds out that you changed anything, so the screen and your data drift apart." },

    { t: 'h', text: 'Composition: build big from small' },
    { t: 'p', text: "React shares UI by **composition**, not by class inheritance: components receive other UI as `children` or as props. This is the most useful pattern for layouts and wrappers." },
    { t: 'codetabs', tabs: [
      { label: 'children', lang: 'jsx', code: `function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

<Card title="Profile">
  <Avatar src={user.photo} />
  <p>{user.bio}</p>
</Card>`, notes: [{ line: 5, text: "Whatever sits between the tags arrives as props.children" }] },
      { label: 'slots via props', lang: 'jsx', code: `function Page({ sidebar, content }) {
  return (
    <div className="layout">
      <aside>{sidebar}</aside>
      <main>{content}</main>
    </div>
  );
}

<Page sidebar={<Filters />} content={<Results />} />`, notes: [{ line: 4, text: "JSX is a value, so any prop can carry it" }] },
      { label: 'render prop', lang: 'jsx', code: `function List({ items, renderItem }) {
  return <ul>{items.map(renderItem)}</ul>;
}

<List
  items={users}
  renderItem={(u) => <li key={u.id}>{u.name}</li>}
/>`, notes: [{ line: 2, text: "A render prop is a function prop that returns UI: the parent decides how an item looks, List does the looping" }] },
    ] },

    { t: 'h', text: 'Lifting state up' },
    { t: 'p', text: "When two sibling components need the same data, do not try to keep two copies in sync. Move the state to their closest shared parent, pass the value down, and pass down a function to change it." },
    { t: 'code', lang: 'jsx', title: 'Search box and list share one query', code: `import { useState } from 'react';

function SearchBar({ query, onQueryChange }) {
  return (
    <input
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
    />
  );
}

function ProductList({ products, query }) {
  const visible = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <ul>
      {visible.map((p) => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
}

export default function Shop({ products }) {
  const [query, setQuery] = useState('');
  return (
    <>
      <SearchBar query={query} onQueryChange={setQuery} />
      <ProductList products={products} query={query} />
    </>
  );
}`, notes: [{ line: 7, text: "The child does not own the text; it asks the parent to change it" }, { line: 13, text: "The filtered list is calculated during render, not stored in state" }, { line: 24, text: "One source of truth, in the closest shared parent" }, { line: 27, text: "A state setter can be passed down like any function" }] },
    { t: 'diagram', kind: 'flow', title: 'What happens on one keystroke', direction: 'row', steps: [{ label: 'SearchBar', sub: 'user types', tone: 'violet' }, { label: 'onQueryChange', sub: 'callback prop', tone: 'amber' }, { label: 'Shop', sub: 'setQuery', tone: 'pink' }, { label: 'ProductList', sub: 'new query', tone: 'green' }], edges: ['event goes up', 'state updates', 'data goes down'] },
    { t: 'hand', text: 'State goes **down** as props, and news comes back **up** as function calls. The child never changes the parent\'s data. It phones the parent: "the user typed this". The parent updates its state and everyone below gets the fresh value. One owner, so nothing can disagree.' },

    { t: 'h', text: 'Designing a screen in five steps' },
    { t: 'steps', items: [
      { title: 'Split the design into components', text: "Draw boxes around each part of the mock-up. One box, one job." },
      { title: 'Build it with fixed data', text: "Render everything from hard-coded props. No state yet." },
      { title: 'Find the smallest state', text: "Keep only what changes and cannot be calculated from something else. A search query is state; the filtered list is not." },
      { title: 'Decide who owns each piece', text: "The closest common parent of every component that reads it." },
      { title: 'Send changes back up', text: "Pass setter functions (or your own callbacks) down to the inputs and buttons." },
    ] },
    { t: 'h', text: 'Styling components' },
    { t: 'table', title: 'Common ways to style', head: ['Approach', 'How', 'Good for'], rows: [['Plain CSS file', '`import "./Card.css"`', 'Small apps. Class names are global.'], ['CSS Modules', '`import s from "./Card.module.css"`, then `className={s.card}`', 'Class names scoped to one component. Built into Vite.'], ['Tailwind CSS', 'Utility classes in `className`', 'Fast, consistent design systems'], ['Inline `style`', '`style={{ width: percent + "%" }}`', 'Values calculated at run time only']] },
    { t: 'code', lang: 'jsx', title: 'Switching classes from data', code: `import styles from './Tag.module.css';

export function Tag({ label, active }) {
  const className = active
    ? styles.tag + ' ' + styles.active
    : styles.tag;

  return <span className={className}>{label}</span>;
}`, notes: [{ line: 1, text: "Vite turns each class in this file into a unique name" }, { line: 5, text: "A className is just a string, so build it with normal JavaScript" }] },
    { t: 'quiz', q: "Which of these is a valid component name?", options: ['productCard', 'product-card', 'ProductCard', 'product_card'], answer: 2, why: "JSX treats lowercase tags as built-in HTML elements. Components must start with a capital letter." },
    { t: 'callout', kind: 'mistake', title: 'Defining components inside components', text: "Declaring `function Row() {}` inside another component's body creates a **new component type on every render**. React throws away the old one and builds a fresh one, losing its state and input focus. Always define components at the top level of a file." },
    { t: 'table', title: 'Errors beginners hit with JSX', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['A stray `0` appears on screen', '`{items.length && <List />}` renders the number when it is 0', '`{items.length > 0 && <List />}`'],
      ['`Objects are not valid as a React child`', 'You wrote `{user}` where `user` is an object', 'Show a field: `{user.name}`'],
      ['`Each child in a list should have a unique "key"`', '`map` without a key', '`key={item.id}` on the outer element'],
      ['`Adjacent JSX elements must be wrapped`', 'A component returns two siblings', 'Wrap them in `<>...</>`'],
      ['The handler runs while rendering', '`onClick={remove(id)}` calls it at once', '`onClick={() => remove(id)}`'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Extend the `Shop` example with an "in stock only" checkbox. Decide first which component owns it. Correct result: the boolean lives in `Shop`, the checkbox gets `checked` and a change callback, the filtered list is still calculated during render, and typing plus ticking the box narrow the list together.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'What is JSX and does the browser understand it?', a: "A syntax extension that looks like HTML. Browsers do not understand it. A build tool turns it into jsx() calls that return plain element objects." },
      { q: 'Why can a component return only one root element?', a: "A function returns one value, and one JSX tag is one function call. Wrap siblings in a Fragment if you do not want an extra DOM node." },
      { q: 'What makes a component pure?', a: "Same inputs give the same JSX, and rendering has no side effects. React relies on this to render safely, skip work and render more than once." },
      { q: 'What does lifting state up mean?', a: "Moving shared state to the closest common parent and passing the value and a change function down as props." },
    ] },
    { t: 'keypoints', items: ["React is a view library; routing, data caching and styling come from your choices", "JSX becomes function calls that return plain objects; text is escaped", "Keep rendering pure: no side effects while rendering", "Compose with children, slots and render props instead of inheritance", "Data flows down, change requests travel up through callbacks", "Lift shared state to the closest common parent and store only what cannot be calculated", "Never define a component inside another component"] },
  ],
},
{
  id: 'state-and-rendering', title: 'State & How React Actually Renders', minutes: 25, part: 'Part 2 · State & Rendering',
  summary: 'useState, snapshots, batching, then the render → reconcile → commit pipeline, fiber and keys.',
  blocks: [
    { t: 'h', text: 'State: memory that survives re-renders' },
    { t: 'p', text: "You met `useState` in the first lecture. Now look closely at how it behaves, because most React bugs start here. A component function runs from top to bottom on every render, and its local variables are thrown away afterwards. **State** is memory that React keeps for the component between those runs." },
    { t: 'code', lang: 'jsx', title: 'Counter.jsx', code: "import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>+1</button>\n    </div>\n  );\n}", notes: [{ line: 4, text: "Array destructuring: [value, setter]. The 0 is used only on the FIRST render." }, { line: 9, text: "Calling the setter does not change count right now. It schedules a re-render." }] },
    { t: 'analogy', title: 'In real life', text: "State is like a photo, not a live video. Each render gives you a *snapshot* of that moment. Calling the setter means \"take a new photo\"; it does not edit the value in the old photo." },
    { t: 'h3', text: 'The snapshot rule (the #1 beginner confusion)' },
    { t: 'code', lang: 'jsx', title: 'Why does this only add 1?', code: "function Triple() {\n  const [n, setN] = useState(0);\n\n  function handleClick() {\n    setN(n + 1);\n    setN(n + 1);\n    setN(n + 1);\n    console.log(n); // still 0\n  }\n\n  return <button onClick={handleClick}>{n}</button>;\n}", notes: [{ line: 5, text: "n is 0 in this render's snapshot, so this means setN(0 + 1)" }, { line: 7, text: "Same again: three requests for the value 1" }, { line: 8, text: "Logs the OLD value. n is a const for this render." }], output: "Click once: screen shows 1, not 3" },
    { t: 'p', text: "Fix: when the next value depends on the previous one, pass an **updater function**. React queues them and applies each to the latest result." },
    { t: 'code', lang: 'jsx', title: 'Updater functions', code: "function handleClick() {\n  setN((prev) => prev + 1);\n  setN((prev) => prev + 1);\n  setN((prev) => prev + 1);\n}\n// click once -> 3", notes: [{ line: 2, text: "prev is the freshest queued value, not the snapshot" }] },
    { t: 'callout', kind: 'tip', title: 'Rule of thumb', text: "If the new state is computed from the old one (`count + 1`, toggles, appending to arrays), use the updater form `setX(prev => ...)`. If you are setting a fixed value (`setOpen(false)`), pass it directly." },

    { t: 'h', text: 'Never mutate state' },
    { t: 'p', text: "To **mutate** means to change an existing object or array instead of making a new one. React decides whether to re-render by comparing the new state to the old with `Object.is` (for objects and arrays, that means \"is it the very same one in memory?\"). If you mutate an object or array in place, the reference stays the same, React sees \"nothing changed\" and skips the update. Always create a **new** object or array." },
    { t: 'hand', text: 'React checks "is this the **same box** as before?", not "is the content different?". If you push into the old array, the box is the same, so React sees no news. Make a new box with the new content and the change is obvious.' },
    { t: 'table', title: 'Immutable update cheat-sheet', head: ['Task', 'Do not (mutates)', 'Do (new copy)'], rows: [['Add to array', '`arr.push(x)`', '`[...arr, x]`'], ['Remove from array', '`arr.splice(i, 1)`', '`arr.filter(t => t.id !== id)`'], ['Update one item', '`arr[i].done = true`', '`arr.map(t => t.id === id ? { ...t, done: true } : t)`'], ['Sort', '`arr.sort()`', '`[...arr].sort()` or `arr.toSorted()`'], ['Update object field', '`user.age = 30`', '`{ ...user, age: 30 }`'], ['Nested update', '`s.a.b.c = 1`', '`{ ...s, a: { ...s.a, b: { ...s.a.b, c: 1 } } }` (or the Immer library, which lets you write the change normally and copies for you)']] },
    { t: 'code', lang: 'jsx', title: 'TodoList.jsx (immutable updates)', code: "function TodoList() {\n  const [todos, setTodos] = useState([\n    { id: 1, text: 'Learn JSX', done: true },\n    { id: 2, text: 'Learn state', done: false },\n  ]);\n\n  const toggle = (id) =>\n    setTodos((prev) =>\n      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))\n    );\n\n  const remove = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));\n\n  return (\n    <ul>\n      {todos.map((t) => (\n        <li key={t.id} onClick={() => toggle(t.id)}>\n          {t.done ? '[x]' : '[ ]'} {t.text}\n          <button onClick={(e) => { e.stopPropagation(); remove(t.id); }}>x</button>\n        </li>\n      ))}\n    </ul>\n  );\n}", notes: [{ line: 9, text: "Untouched items keep the same reference. Only the changed one is a new object." }, { line: 12, text: "filter returns a new array without the item" }, { line: 17, text: "Use a stable id as key, never the array index when list can reorder" }, { line: 19, text: "stopPropagation so clicking x does not also toggle the row" }] },
    { t: 'quiz', q: "state is { items: [1,2] }. Which update makes React re-render?", options: ['state.items.push(3); setState(state)', 'setState({ ...state, items: [...state.items, 3] })', 'state.items = [1,2,3]', 'state.items[0] = 9'], answer: 1, why: "Only option 2 creates a new top-level object. Option 1 passes the same reference, so Object.is says unchanged." },
    { t: 'callout', kind: 'mistake', title: 'Too many re-renders', text: "`onClick={setCount(count + 1)}` calls the setter **while rendering**. That causes another render, which calls it again, until React stops with a \"Too many re-renders\" error. Write `onClick={() => setCount(count + 1)}`." },
    { t: 'hand', text: "Don't turn derived data into state! If `fullName` is first + last, compute it during render. Keep in state only what cannot be calculated from something else." },

    { t: 'h', text: 'What happens when you call setState' },
    { t: 'p', text: "Here is the part most tutorials skip. A React update has **three phases**: trigger, render and commit. During render React also compares the new result with the old one, which is called **reconciliation**. Understanding this explains almost every performance question and most weird bugs." },
    { t: 'diagram', kind: 'flow', title: 'The React render pipeline', direction: 'row', steps: [{ label: 'Trigger', sub: 'setState, new root render, parent re-render', tone: 'amber' }, { label: 'Render', sub: 'call your component functions, build new element tree (pure)', tone: 'violet' }, { label: 'Reconcile', sub: 'part of render: compare new and old trees', tone: 'cyan' }, { label: 'Commit', sub: 'apply minimal DOM changes, run layout effects, then effects', tone: 'green' }], edges: ['schedule', 'new elements', 'list of changes'], caption: "React may pause, restart or throw away render work to keep the page responsive (this is called concurrent rendering). Commit happens in one go and is never interrupted." },
    { t: 'steps', items: [
      { title: 'Trigger', text: "Something asks for an update: initial `root.render()`, a state setter, or a parent that re-rendered. Setters don't render immediately, they put the update in a queue." },
      { title: 'Render', text: "React calls your component functions to get the new JSX. *Render here means calling your function, not touching the screen.* This phase must be pure: no mutating things, no fetching, no timers." },
      { title: 'Reconcile (diff)', text: "React compares the new element tree with its record of the previous one, called the **fiber** tree. Same type at the same position means update and keep state; different type means unmount and remount." },
      { title: 'Commit', text: "React applies only the necessary DOM operations in one go. After that it runs your **effects**: code that connects the component to the outside world (their own lecture comes next)." },
    ] },
    { t: 'callout', kind: 'info', title: 'Virtual DOM and Fiber, in plain words', text: "The \"virtual DOM\" is just the tree of element objects your components return: cheap JS objects, not magic. **Fiber** is React's internal data structure (one fiber per component instance or DOM node) that stores state, props, effects and links to parent, child and sibling. Fiber made rendering **interruptible**, which is what enables concurrent features such as transitions (updates you mark as less urgent, covered in the performance lecture). The DOM is not slow; unnecessary DOM work is. React's job is to keep that work small." },
    { t: 'h3', text: 'Batching' },
    { t: 'p', text: "Since React 18, all updates are **automatically batched**: several setState calls in one event handler, a timeout, a promise or a native event produce one re-render. In React 17 only React event handlers were batched." },
    { t: 'code', lang: 'jsx', title: 'Batching in action', code: "function Form() {\n  const [name, setName] = useState('');\n  const [saved, setSaved] = useState(false);\n  console.log('render'); // runs once per batch\n\n  async function save() {\n    await api.save(name);\n    setSaved(true);   // queued\n    setName('');      // queued, SAME render\n  }\n  // ...\n}", notes: [{ line: 4, text: "A handy way to watch re-renders while learning" }, { line: 8, text: "Even after an await, React 18+ batches these into one render" }] },
    { t: 'h3', text: 'When does a component re-render?' },
    { t: 'list', items: ["Its **own state** changed (and the value is not `Object.is`-equal to the old).", "Its **parent re-rendered**. Yes, even if the props are identical. By default children re-render with the parent.", "A **context** it reads changed value (context is a way to share data without passing props; it has its own lecture).", "It is NOT triggered by props changing per se. Props change because the parent re-rendered."] },
    { t: 'callout', kind: 'warn', title: 'Re-render does not mean DOM update', text: "A re-render only calls your function and diffs. If the output is the same, React touches nothing in the DOM. Re-renders are usually cheap. Optimise only when you measure a problem (see the performance lecture)." },
    { t: 'quiz', q: "Parent re-renders but passes the same props to <Child />. What happens by default?", options: ['Child is skipped', 'Child re-renders', 'Child remounts and loses state', 'React throws a warning'], answer: 1, why: "Children re-render with their parent by default. Wrapping the child in React.memo (performance lecture) can skip it. State is preserved because the child stays mounted." },

    { t: 'h', text: 'Reconciliation rules and keys' },
    { t: 'p', text: "Finding the smallest set of changes between any two trees is very expensive (roughly n x n x n steps for n nodes). React uses two shortcuts that need only one pass: elements of **different types** produce different trees, and **keys** hint which children stay the same across renders." },
    { t: 'table', title: 'Same position + same type = state is kept', head: ['Before', 'After', 'What happens to count = 5'], rows: [['`<div><Counter /></div>`', '`<div><Counter /></div>`', 'Kept: same types in the same places'], ['`<div><Counter /></div>`', '`<section><Counter /></section>`', 'Lost: the outer type changed, so the whole subtree is rebuilt'], ['`<div><Counter /></div>`', '`<div><Timer /></div>`', 'Lost: a different component sits in that spot'], ['`<Counter key="a" />`', '`<Counter key="b" />`', 'Lost: a new key means a new identity']] },
    { t: 'h3', text: 'Why keys matter' },
    { t: 'p', text: "Without keys React matches list children by position. Insert an item at the top and every following item looks \"changed\", so React reuses the wrong fibers: inputs keep the wrong text, animations jump. A **stable, unique key** tells React which item is which." },
    { t: 'diagram', kind: 'cells', title: 'Index as key vs id as key (insert "Zed" at top)', rows: [{ label: 'before', cells: ['Asha', 'Ravi', 'Meena'] }, { label: 'index keys', cells: ['0: Zed', '1: Asha', '2: Ravi', '3: Meena'], highlight: [0, 1, 2, 3] }, { label: 'id keys', cells: ['id9: Zed', 'id1: Asha', 'id2: Ravi', 'id3: Meena'], highlight: [0] }], caption: "With index keys, rows 0 to 2 are reused for the wrong people (typed text stays behind) and a fourth is created at the end. With id keys only Zed is new." },
    { t: 'compare', left: { title: 'Bad keys', tone: 'bad', items: ['`key={index}` in lists that reorder, insert or delete', '`key={Math.random()}`: new key every render forces remount every time', 'Duplicate keys among siblings'] }, right: { title: 'Good keys', tone: 'good', items: ['Database id, slug, or any stable unique value', 'Generate an id once when the item is created (`crypto.randomUUID()`)', 'Index is OK only for static, never-reordered lists'] } },
    { t: 'callout', kind: 'tip', title: 'Key as a reset button', text: "Changing a component's `key` makes React treat it as a brand new instance. `<ProfileForm key={userId} />` resets all its internal state when the user changes." },
    { t: 'code', lang: 'jsx', title: 'State is tied to position in the tree', code: "function App() {\n  const [isAlice, setIsAlice] = useState(true);\n  return (\n    <>\n      {isAlice ? <Chat to=\"Alice\" /> : <Chat to=\"Bob\" />}\n      <button onClick={() => setIsAlice(!isAlice)}>Switch</button>\n    </>\n  );\n}\n// Same type, same spot -> Chat is reused: the draft text typed for Alice\n// is still in the input after switching to Bob.\n// Fix: <Chat key=\"alice\" .../> and <Chat key=\"bob\" .../>", notes: [{ line: 5, text: "Both branches are <Chat> at the same position: React keeps the instance" }, { line: 12, text: "Distinct keys tell React these are different instances" }] },
    { t: 'hand', text: "Interview favourite: \"Why do we need keys?\" Short answer: stable identity for list items so React can match old and new elements and keep the right state." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In a counter, call `setCount(count + 1)` three times in one click, then change it to `setCount((c) => c + 1)`. Predict first. Correct result: the first version goes up by 1 per click, the second by 3, because each updater receives the latest pending value.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'Explain the virtual DOM.', a: "A tree of lightweight JS objects (React elements) describing the UI. On update React builds a new tree, diffs it against the previous one, and applies only the differences to the real DOM. The gain is not that it beats hand-tuned DOM code, but that you get declarative code with reasonably minimal DOM work." },
      { q: 'What is reconciliation?', a: "The diffing process: same type at same position updates in place; different type unmounts and remounts; keys identify children across renders." },
      { q: 'Why is setState asynchronous?', a: "The setter does not return a promise and cannot be awaited. It queues the update, the render happens after your handler finishes, so each render has a consistent snapshot and React avoids needless work. That is why reading state right after calling the setter gives the old value." },
      { q: 'What is React Fiber?', a: "The reimplementation of React's core (React 16+) as a linked tree of units of work. It lets React pause, resume, prioritise and abort rendering, enabling concurrent rendering, Suspense and transitions." },
      { q: 'Difference between render and commit phase?', a: "Render calls components and computes what changed; it must be pure and can be interrupted or repeated. Commit mutates the DOM and runs effects; it is synchronous." },
    ] },
    { t: 'keypoints', items: ["State is per-render snapshot memory; the setter schedules a re-render", "Use updater functions when the new value depends on the old one", "Never mutate state: create new objects and arrays", "Pipeline: trigger → render (pure, includes reconciliation) → commit (DOM), then effects", "React 18 batches all updates automatically", "A component re-renders on own state change, parent re-render or context change", "Same type + same position keeps state; keys give list items stable identity and can reset state", "Don't store derived data in state; compute it during render"] },
  ],
},
{
  id: 'use-effect', title: 'useEffect: Syncing with the Outside World', minutes: 24, part: 'Part 3 · Effects & Refs',
  summary: 'Dependency arrays, cleanup, the classic bugs, and the crucial skill of knowing when NOT to use an effect.',
  blocks: [
    { t: 'h', text: 'What an effect is really for' },
    { t: 'p', text: "Rendering must be pure (no side effects). But real apps need to talk to things React doesn't control: the network, `document.title`, a WebSocket, a `setInterval`, a map library, `localStorage`. **Effects** are the escape hatch: code that runs *after* React has committed to the screen, to **synchronise your component with an external system**." },
    { t: 'callout', kind: 'remember', title: 'The right mental model', text: "Don't think \"run on mount / run on update\". Think: \"**keep this external thing in sync with these values**\". The dependency array lists the values; the cleanup undoes the previous sync." },
    { t: 'p', text: "The shape is `useEffect(setup, dependencies)`: your setup function, an optional **cleanup** function that it returns, and a list of values to watch. In the example, `createConnection` is a made-up helper standing for any chat library, and `MessageList` is a component that shows the messages." },
    { t: 'code', lang: 'jsx', title: 'ChatRoom.jsx', code: "import { useEffect, useState } from 'react';\n\nfunction ChatRoom({ roomId }) {\n  const [messages, setMessages] = useState([]);\n\n  useEffect(() => {\n    const conn = createConnection(roomId);\n    conn.on('message', (m) => setMessages((prev) => [...prev, m]));\n    conn.connect();\n\n    return () => conn.disconnect();\n  }, [roomId]);\n\n  return <MessageList items={messages} />;\n}", notes: [{ line: 6, text: "Runs AFTER the render is painted/committed" }, { line: 8, text: "Functional update so the effect does not need messages in deps" }, { line: 11, text: "Cleanup: runs before the next effect and on unmount" }, { line: 12, text: "Dependency array: re-sync whenever roomId changes" }] },
    { t: 'diagram', kind: 'seq', title: 'Effect lifecycle when roomId changes "a" → "b"', actors: ['React', 'Component', 'External system'], messages: [{ from: 0, to: 1, text: 'render with roomId = "a"' }, { from: 0, to: 2, text: 'commit, then run effect: connect("a")' }, { from: 0, to: 1, text: 'state/props change: render with roomId = "b"' }, { from: 0, to: 2, text: 'run cleanup of previous effect: disconnect("a")', dashed: true }, { from: 0, to: 2, text: 'run new effect: connect("b")' }, { from: 0, to: 2, text: 'on unmount: cleanup, disconnect("b")', dashed: true }], caption: "Cleanup always uses the values from the render it belongs to (closure over that render's snapshot)." },

    { t: 'h', text: 'The dependency array, precisely' },
    { t: 'table', title: 'Three forms of useEffect', head: ['Form', 'When it runs', 'Typical use'], rows: [['`useEffect(fn)`', 'After **every** render', 'Rare. Usually a smell.'], ['`useEffect(fn, [])`', 'Once after mount (cleanup on unmount)', 'One-time setup: subscribe, init a library'], ['`useEffect(fn, [a, b])`', 'After mount, and after any render where `a` or `b` changed (`Object.is`)', 'Sync with specific values']] },
    { t: 'p', text: "The rule is simple: **every reactive value your effect reads (props, state, variables or functions declared in the component) must be in the array.** You don't get to choose. If including something causes a loop, the fix is to restructure the code, not to remove it from the array. Use a **linter** (a tool that flags mistakes as you type) with the `exhaustive-deps` rule from `eslint-plugin-react-hooks`; it is your best friend." },
    { t: 'hand', text: "Silencing that rule with an `eslint-disable` comment means sweeping the bug under the carpet. Seniors spot it immediately in code review." },
    { t: 'h3', text: 'Stale closure: the classic bug' },
    { t: 'code', lang: 'jsx', title: 'A timer that never ticks past 1', code: "function Ticker() {\n  const [count, setCount] = useState(0);\n\n  useEffect(() => {\n    const id = setInterval(() => {\n      setCount(count + 1);       // BUG\n    }, 1000);\n    return () => clearInterval(id);\n  }, []);                        // count missing from deps\n\n  return <p>{count}</p>;\n}", notes: [{ line: 6, text: "This closure captured count = 0 from the first render forever" }, { line: 9, text: "Empty deps = effect never re-created = closure never refreshed" }], output: "Shows 0, then 1, then 1, 1, 1 ..." },
    { t: 'hand', text: 'The timer callback was created during the first render, so it holds that render\'s `count`, which is 0, forever. It is reading an old photograph. The updater form does not read the photo at all: it asks React for the latest value.' },
    { t: 'code', lang: 'jsx', title: 'Fix: updater function, no dependency needed', code: "useEffect(() => {\n  const id = setInterval(() => {\n    setCount((c) => c + 1);\n  }, 1000);\n  return () => clearInterval(id);\n}, []);", notes: [{ line: 3, text: "Reads the latest value from React's queue instead of from the closure" }] },

    { t: 'h', text: 'Cleanup is not optional' },
    { t: 'p', text: "Anything you start in an effect, you stop in its cleanup: `removeEventListener`, `clearInterval`, `unsubscribe`, `abort()`. Without it you get memory leaks, duplicate listeners, and updates on stale data. To **mount** is to add a component to the screen, to **unmount** is to remove it. In development, StrictMode runs one extra setup and cleanup round on mount, precisely to catch missing cleanup." },
    { t: 'p', text: "The next example is a function named `useWindowWidth`. A function that starts with `use` and calls hooks is a **custom hook**; you will write more of them in a later lecture." },
    { t: 'code', lang: 'jsx', title: 'Window listener done right', code: "function useWindowWidth() {\n  const [width, setWidth] = useState(window.innerWidth);\n\n  useEffect(() => {\n    const onResize = () => setWidth(window.innerWidth);\n    window.addEventListener('resize', onResize);\n    return () => window.removeEventListener('resize', onResize);\n  }, []);\n\n  return width;\n}", notes: [{ line: 5, text: "Same function reference in add and remove, otherwise removal silently fails" }, { line: 7, text: "Mirror image of the setup line" }] },
    { t: 'callout', kind: 'info', title: 'Effects run twice in dev. Is that a bug?', text: "No. In development StrictMode runs setup → cleanup → setup to prove your effect is resilient. If it breaks (double POST, duplicate subscription), your cleanup is missing. It never happens in production. Don't \"fix\" it with a ref flag; fix the cleanup." },
    { t: 'quiz', q: "An effect has deps [userId]. userId goes 1 → 2. In what order do things run?", options: ['New effect, then old cleanup', 'Old cleanup, then new effect', 'Only the new effect', 'Only cleanup'], answer: 1, why: "React cleans up the previous effect (with userId = 1 closure) first, then runs the new effect with userId = 2." },

    { t: 'h', text: 'Fetching in an effect: race conditions' },
    { t: 'p', text: "Fetching data in an effect is the most common (and most bug-prone) use. If `query` changes quickly, responses can arrive **out of order**: the answer for \"rea\" lands after \"react\" and overwrites it. Use a cancel flag or `AbortController` in cleanup." },
    { t: 'codetabs', tabs: [
      { label: 'Buggy', lang: 'jsx', code: "useEffect(() => {\n  fetch('/api/search?q=' + query)\n    .then((r) => r.json())\n    .then(setResults);\n}, [query]);", notes: [{ line: 4, text: "Slow response for an OLD query can overwrite the new one" }] },
      { label: 'AbortController', lang: 'jsx', code: "useEffect(() => {\n  const ctrl = new AbortController();\n\n  fetch('/api/search?q=' + query, { signal: ctrl.signal })\n    .then((r) => r.json())\n    .then(setResults)\n    .catch((e) => {\n      if (e.name !== 'AbortError') setError(e);\n    });\n\n  return () => ctrl.abort();\n}, [query]);", notes: [{ line: 4, text: "Pass the signal to fetch" }, { line: 8, text: "Aborting rejects with AbortError. That is expected, ignore it." }, { line: 11, text: "Cleanup cancels the in-flight request for the previous query" }] },
      { label: 'ignore flag', lang: 'jsx', code: "useEffect(() => {\n  let ignore = false;\n\n  async function load() {\n    const res = await fetch('/api/search?q=' + query);\n    const data = await res.json();\n    if (!ignore) setResults(data);\n  }\n  load();\n\n  return () => { ignore = true; };\n}, [query]);", notes: [{ line: 7, text: "Stale response is simply dropped" }, { line: 11, text: "Works for any async source, not just fetch" }] },
    ] },
    { t: 'callout', kind: 'tip', title: 'Reality check', text: "Hand-rolled fetching in effects also lacks caching, retries, deduping and loading states. For real apps use TanStack Query or your framework's data layer (see the Data Fetching lecture). The effect version shows you what those tools solve." },

    { t: 'h', text: 'You Might Not Need an Effect' },
    { t: 'p', text: "Most effect bugs come from using one where none is needed. Effects are for talking to the outside. If you are just transforming your own data, do it in render or in an event handler." },
    { t: 'table', title: 'Effect smells and their fixes', head: ['You wrote', 'Why it is wrong', 'Do this instead'], rows: [['`useEffect(() => setFull(first + " " + last), [first, last])`', 'Extra render, derived state', '`const full = first + " " + last` during render'], ['Effect filters a list into another state', 'Same: derived state + an extra render pass', 'Compute in render; cache with `useMemo` (next lecture) only if measured slow'], ['Effect that reacts to `submitted` state and then POSTs', 'Logic belongs to the user action', 'Call the API inside the `onSubmit` handler'], ['Effect resets state when a prop changes', 'Flash of stale UI, extra render', 'Give the component a `key={prop}`'], ['Effect calls `onChange(value)` of parent after setState', 'Chain of renders', 'Call parent callback in the same event handler'], ['Effect for one-time app init (analytics, token read)', 'Runs twice in dev strict mode', 'Module-level code, or guard once-only logic outside components'], ['Subscribing to an external store manually', 'Risk of "tearing": parts of one screen showing different values', '`useSyncExternalStore`']] },
    { t: 'compare', left: { title: 'Effect chain (anti-pattern)', tone: 'bad', lang: 'jsx', code: "const [items, setItems] = useState([]);\nconst [count, setCount] = useState(0);\n\nuseEffect(() => {\n  setCount(items.length);\n}, [items]);" }, right: { title: 'Derive during render', tone: 'good', lang: 'jsx', code: "const [items, setItems] = useState([]);\n\nconst count = items.length;\n// always in sync, zero extra renders" } },
    { t: 'h3', text: 'Rule: events vs effects' },
    { t: 'p', text: "Ask: **why does this code run?** If it runs *because the user did something specific* (click, submit, type), put it in the event handler. If it runs *because the component is on screen and needs to stay in sync* (a connection for roomId, a title for the current page), use an effect." },
    { t: 'hand', text: "Remember this rule: *the user did something = event handler. The component is on screen and must stay in sync = effect.*" },
    { t: 'analogy', title: 'Subscribing and unsubscribing', text: 'An effect is like subscribing to a newspaper for your current address. When you move (a dependency changes), you cancel the old delivery first (cleanup) and then start a new one (the effect runs again).' },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'Effect with [roomId]', steps: [
      { label: 'Mount with roomId = "a"', sub: 'render, paint, then connect to a', tone: 'cyan' },
      { label: 'Unrelated state changes', sub: 'render, roomId same: effect skipped', tone: 'gray' },
      { label: 'roomId becomes "b"', sub: 'disconnect a, then connect b', tone: 'amber' },
      { label: 'Unmount', sub: 'disconnect b', tone: 'red' },
    ] },
    { t: 'h', text: 'Other effect hooks and tools' },
    { t: 'table', head: ['Hook', 'Timing', 'Use'], rows: [['`useEffect`', 'After paint (async to the browser)', 'Default choice: fetch, subscriptions, logging'], ['`useLayoutEffect`', 'After DOM update, **before** paint', 'Measure DOM (tooltip position) and re-render without flicker. Blocks painting, use sparingly.'], ['`useInsertionEffect`', 'Before DOM mutations', 'CSS-in-JS library authors only'], ['`useSyncExternalStore`', 'During render/commit', 'Subscribe to external stores safely (Redux, Zustand use it)'], ['`useEffectEvent` (React 19.2)', 'n/a (a function wrapper)', 'Read latest props/state inside an effect without making them dependencies. Only call it from inside effects.']] },
    { t: 'code', lang: 'jsx', title: 'useEffectEvent (React 19.2): non-reactive logic inside an effect', code: "import { useEffect, useEffectEvent } from 'react';\n\nfunction ChatRoom({ roomId, theme }) {\n  const onConnected = useEffectEvent(() => {\n    showToast('Connected', theme);\n  });\n\n  useEffect(() => {\n    const conn = createConnection(roomId);\n    conn.on('connected', () => onConnected());\n    conn.connect();\n    return () => conn.disconnect();\n  }, [roomId]);\n}", notes: [{ line: 4, text: "Always sees the latest theme, but is not reactive" }, { line: 13, text: "Changing theme will NOT reconnect the chat. Only roomId should." }] },
    { t: 'h3', text: 'useSyncExternalStore: reading data that lives outside React' },
    { t: 'code', lang: 'jsx', title: 'Is the browser online?', code: `import { useSyncExternalStore } from 'react';

function subscribe(callback) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

export function useOnline() {
  return useSyncExternalStore(subscribe, () => navigator.onLine);
}`, notes: [{ line: 3, text: "Tell React how to listen for changes, and how to stop" }, { line: 13, text: "Second argument reads the current value. React re-renders when it changes." }] },
    { t: 'quiz', q: "Which is the best place to POST a form to the server?", options: ['useEffect watching a submitted flag', 'The onSubmit event handler', 'During render', 'useLayoutEffect'], answer: 1, why: "It happens because the user submitted. Event handlers are the right home for user-triggered side effects." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a component that fetches a user for `userId` and switch ids quickly with "Slow 3G" set in the Network tab. Correct result: with an `AbortController` cleanup, the screen never shows a user that does not match the current id, and the older requests appear as cancelled.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'What does an empty dependency array mean?', a: "The effect runs once after the first commit (twice in dev StrictMode) and cleans up on unmount. It never re-syncs, so it must not read any reactive values." },
      { q: 'useEffect vs useLayoutEffect?', a: "useEffect runs after the browser paints; useLayoutEffect runs synchronously after DOM mutations but before paint. Use layout effect only to measure/adjust layout to avoid flicker." },
      { q: 'How do you avoid a race condition when fetching in an effect?', a: "Cancel in cleanup: AbortController, or an ignore flag, so stale responses never call setState. Better: use TanStack Query." },
      { q: 'Why does my effect run twice?', a: "StrictMode in development re-mounts the component to check that effects clean up properly. Fix missing cleanup; it doesn't happen in production." },
      { q: 'What is a stale closure?', a: "A callback that captured values from an older render and keeps using them. Fix by adding the value to dependencies or using functional state updates / refs." },
    ] },
    { t: 'keypoints', items: ["Effects synchronise a component with an external system; they run after commit", "Dependencies are not optional: list every reactive value you read", "Always return a cleanup that mirrors the setup", "StrictMode double-run in dev is a feature to catch missing cleanup", "Guard async work against races with AbortController or an ignore flag", "Derived data belongs in render, user-triggered work in event handlers, resets in key", "useLayoutEffect = before paint; useSyncExternalStore for external stores; useEffectEvent for non-reactive reads"] },
  ],
},
{
  id: 'refs-and-performance', title: 'Refs, Memoization & Real Performance', minutes: 24, part: 'Part 3 · Effects & Refs',
  summary: 'useRef, useMemo, useCallback, React.memo, transitions and the React Compiler: what helps and what is cargo cult.',
  blocks: [
    { t: 'h', text: 'useRef: a box that does not trigger renders' },
    { t: 'p', text: "`useRef(initial)` returns an object `{ current: initial }` that stays the **same object across renders**. Changing `ref.current` does **not** cause a re-render. Two jobs: (1) hold a **DOM node**, (2) hold a **mutable value that isn't part of the UI** (timer id, previous value, \"is mounted\" flag)." },
    { t: 'table', title: 'useState vs useRef', head: ['', 'useState', 'useRef'], rows: [['Change triggers re-render?', 'Yes', '**No**'], ['Read during render?', 'Yes, fine', 'Avoid. It is not tracked, so UI can go stale'], ['Mutable directly?', 'No, use setter', 'Yes, `ref.current = x`'], ['Best for', 'Anything shown on screen', 'DOM nodes, timer ids, instance values, latest-value boxes']] },
    { t: 'hand', text: 'A ref is a pocket notebook the component keeps. You can scribble in it at any time and React will not notice or redraw. So use it for things the screen does not show, such as a timer id or a link to a DOM element. If the user should see the change, it is state.' },
    { t: 'code', lang: 'jsx', title: 'SearchBox.jsx: DOM ref + timer ref', code: "import { useRef, useState, useEffect } from 'react';\n\nfunction SearchBox({ onSearch }) {\n  const inputRef = useRef(null);\n  const timerRef = useRef(null);\n  const [text, setText] = useState('');\n\n  useEffect(() => {\n    inputRef.current.focus();\n  }, []);\n\n  function handleChange(e) {\n    setText(e.target.value);\n    clearTimeout(timerRef.current);\n    timerRef.current = setTimeout(() => onSearch(e.target.value), 400);\n  }\n\n  return <input ref={inputRef} value={text} onChange={handleChange} />;\n}", notes: [{ line: 4, text: "null until React attaches the DOM node after commit" }, { line: 9, text: "Refs are filled in at commit, so use them in effects/handlers, not during render" }, { line: 14, text: "Timer id stored in a ref: changing it must not re-render" }, { line: 18, text: "Attach: React sets inputRef.current to the <input> element" }] },
    { t: 'h3', text: 'Passing a ref to a child' },
    { t: 'p', text: "In **React 19**, `ref` is just a normal prop for function components, so `forwardRef` is no longer needed. It still works, and the React team plans to deprecate it. In React 18 you had to wrap with `forwardRef`." },
    { t: 'codetabs', tabs: [
      { label: 'React 19', lang: 'jsx', code: "function FancyInput({ ref, label, ...rest }) {\n  return (\n    <label>\n      {label}\n      <input ref={ref} {...rest} />\n    </label>\n  );\n}\n\n// parent\nconst r = useRef(null);\n<FancyInput ref={r} label=\"Email\" />\n// r.current.focus()", notes: [{ line: 1, text: "ref arrives in props like any other prop" }] },
      { label: 'React 18', lang: 'jsx', code: "const FancyInput = forwardRef(function FancyInput({ label, ...rest }, ref) {\n  return (\n    <label>\n      {label}\n      <input ref={ref} {...rest} />\n    </label>\n  );\n});", notes: [{ line: 1, text: "ref was a special second argument via forwardRef" }] },
    ] },
    { t: 'p', text: "If the parent should get only a few actions instead of the raw DOM node, the child can choose them with `useImperativeHandle(ref, () => ({ focus() { ... } }))`. It is rarely needed." },
    { t: 'callout', kind: 'warn', title: 'Do not poke the DOM that React owns', text: "Use refs for focus, scroll, measuring and media playback. Don't use them to set text or classes by hand; React will overwrite you on the next render. Don't read or write `ref.current` during rendering." },
    { t: 'quiz', q: "You store a click counter in useRef and show it in JSX. What happens when you click?", options: ['UI updates immediately', 'Value changes but UI does not re-render', 'React throws', 'Value resets to 0'], answer: 1, why: "Mutating ref.current never schedules a render. The UI would show a stale number until something else re-renders." },

    { t: 'analogy', title: 'A sticky note and a notice board', text: 'State is the notice board: change it and everyone is called to read it again. A ref is a sticky note in your pocket: you can rewrite it all day and nobody is interrupted. Use the board for what people must see.' },
    { t: 'h', text: 'First, what makes React slow?' },
    { t: 'p', text: "Two words first. To **memoize** is to remember a result and reuse it while the inputs stay the same. A **bundle** is the JavaScript file (or files) your build produces and the browser downloads." },
    { t: 'p', text: "Re-rendering is cheap when components are small. Real slowness comes from a handful of causes. Know them before you reach for `useMemo` everywhere." },
    { t: 'cards', items: [
      { title: 'Expensive render work', text: "Filtering or sorting 10,000 rows on every keystroke, heavy calculations." },
      { title: 'Huge re-render subtrees', text: "State kept too high, so typing in one input re-renders the whole page." },
      { title: 'Long lists', text: "Thousands of DOM nodes. Fix with virtualisation (draw only the rows on screen), not memo." },
      { title: 'Big bundles', text: "Shipping 2 MB of JS. Fix with code-splitting and lazy loading." },
    ] },
    { t: 'hand', text: "**Measure** first. Open the React DevTools Profiler, record, and see what is actually slow. Adding `useMemo` without measuring is just guessing. Tell the interviewer: \"I profile first.\"" },
    { t: 'h3', text: 'The cheapest fixes come first' },
    { t: 'steps', items: [
      { title: 'Move state down', text: "If only `SearchBar` needs the text, keep the state inside it. The rest of the page never re-renders." },
      { title: 'Lift content up (children trick)', text: "A stateful wrapper that receives `children` doesn't re-render them when its own state changes, because the children elements were created by the parent." },
      { title: 'Memoize only what profiling shows', text: "`memo`, `useMemo`, `useCallback` (explained below) come after structure fixes." },
      { title: 'Virtualise, split, defer', text: "Virtualise long lists, load code only when needed, and mark heavy updates as less urgent. All three are shown below." },
    ] },
    { t: 'code', lang: 'jsx', title: 'Move state down: free performance', code: "// Before: typing re-renders <SlowChart /> on every key\nfunction Dashboard() {\n  const [name, setName] = useState('');\n  return (\n    <>\n      <input value={name} onChange={(e) => setName(e.target.value)} />\n      <SlowChart />\n    </>\n  );\n}\n\n// After: the state lives where it is used\nfunction NameInput() {\n  const [name, setName] = useState('');\n  return <input value={name} onChange={(e) => setName(e.target.value)} />;\n}\nfunction Dashboard() {\n  return (\n    <>\n      <NameInput />\n      <SlowChart />   {/* never re-renders on typing */}\n    </>\n  );\n}", notes: [{ line: 3, text: "State at the top = everything below is re-rendered" }, { line: 13, text: "Extract the stateful piece into its own component" }, { line: 20, text: "Dashboard has no state now, so it never re-renders" }] },

    { t: 'h', text: 'React.memo, useMemo, useCallback' },
    { t: 'table', title: 'The memoization trio', head: ['Tool', 'Caches', 'Skips when', 'Typical use'], rows: [['`React.memo(Comp)`', 'A component\'s rendered output', 'Every prop is the same as last time (`Object.is`, no deep comparison)', 'Pure child that re-renders often with the same props'], ['`useMemo(fn, deps)`', 'A computed **value**', 'deps unchanged', 'Expensive calculation, or keeping an object/array reference stable'], ['`useCallback(fn, deps)`', 'A **function** reference', 'deps unchanged', 'Stable callback passed to a memoized child or used as an effect dependency']] },
    { t: 'p', text: "`useCallback(fn, deps)` is literally `useMemo(() => fn, deps)`. Neither makes your code faster by itself. They only pay off in combination: a memoized child **plus** stable props." },
    { t: 'code', lang: 'jsx', title: 'memo + useCallback working together', code: "const Row = memo(function Row({ item, onDelete }) {\n  console.log('render row', item.id);\n  return (\n    <li>\n      {item.name}\n      <button onClick={() => onDelete(item.id)}>x</button>\n    </li>\n  );\n});\n\nfunction List({ items }) {\n  const [query, setQuery] = useState('');\n  const [rows, setRows] = useState(items);\n\n  const handleDelete = useCallback((id) => {\n    setRows((prev) => prev.filter((r) => r.id !== id));\n  }, []);\n\n  const visible = useMemo(\n    () => rows.filter((r) => r.name.toLowerCase().includes(query.toLowerCase())),\n    [rows, query]\n  );\n\n  return (\n    <>\n      <input value={query} onChange={(e) => setQuery(e.target.value)} />\n      <ul>\n        {visible.map((r) => (\n          <Row key={r.id} item={r} onDelete={handleDelete} />\n        ))}\n      </ul>\n    </>\n  );\n}", notes: [{ line: 1, text: "memo: skip re-render if item and onDelete are unchanged" }, { line: 15, text: "Stable reference across renders. Without useCallback, memo on Row is useless." }, { line: 16, text: "Updater form means no dependency on rows, so deps stay []" }, { line: 19, text: "Recomputed only when rows or query change, not on unrelated state" }] },
    { t: 'hand', text: '`memo` skips a child only if every prop is the same as last time. A function written inline is a **brand new** function on each render, even if the code is identical, so the check always fails. `useCallback` hands back the same one. They work as a pair.' },
    { t: 'callout', kind: 'mistake', title: 'The most common memoization bug', text: "Wrapping a child in `memo` but passing it a fresh `{}`, `[]` or inline `() => {}` every render. Those are new references each time, so shallow comparison fails and `memo` does nothing. Stabilise them with `useMemo` / `useCallback`, or don't bother with memo at all." },
    { t: 'compare', left: { title: 'Cargo-cult memoization', tone: 'bad', items: ['`useMemo` around `a + b`: the memo bookkeeping costs more than the sum', '`useCallback` on handlers passed to plain DOM elements (`<button>` can\'t skip anything)', 'Memoizing everything "just in case" makes code noisy and hides real problems'] }, right: { title: 'Worth it', tone: 'good', items: ['Measured slow calculation (filter/sort of thousands of items)', 'Memoized child in a hot list + stable props', 'Stabilising a dependency of an effect or a context value object'] } },
    { t: 'h3', text: 'The React Compiler changes the game' },
    { t: 'p', text: "The **React Compiler** (version 1.0 released in October 2025) is a build-time tool that reads your components and adds memoization for you where it is safe. With it on, you rarely write `useMemo`, `useCallback` or `memo` by hand; they remain available when you need exact control. It is opt-in, and it expects you to follow the Rules of React." },
    { t: 'code', lang: 'js', title: 'vite.config.js with the compiler', code: `// New project:
// npm create vite@latest my-app -- --template react-compiler
//
// Existing project:
// npm install -D babel-plugin-react-compiler @rolldown/plugin-babel
//                @babel/core
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});`, notes: [{ line: 2, text: "The Vite template with the compiler already set up" }, { line: 12, text: "This form is for @vitejs/plugin-react 6 and later" }] },
    { t: 'callout', kind: 'tip', title: 'Rules of React the compiler relies on', text: "Components and hooks must be pure and idempotent; props and state are immutable; hooks are called only at the top level and only from components or other hooks; side effects belong in events and effects." },

    { t: 'h', text: 'Keeping the UI responsive: transitions' },
    { t: 'p', text: "Some updates are urgent (typing, clicking) and some can wait (re-rendering a 5,000-row result list). React lets you mark the second kind as a **transition**: it renders in the background and can be interrupted by urgent work." },
    { t: 'codetabs', tabs: [
      { label: 'useTransition', lang: 'jsx', code: "function Search({ allItems }) {\n  const [text, setText] = useState('');\n  const [filter, setFilter] = useState('');\n  const [isPending, startTransition] = useTransition();\n\n  function onChange(e) {\n    setText(e.target.value);              // urgent: input stays snappy\n    startTransition(() => {\n      setFilter(e.target.value);          // can be interrupted\n    });\n  }\n\n  return (\n    <>\n      <input value={text} onChange={onChange} />\n      {isPending && <Spinner />}\n      <HeavyList items={allItems} filter={filter} />\n    </>\n  );\n}", notes: [{ line: 7, text: "Normal priority update" }, { line: 8, text: "Everything inside is low priority. React may pause or discard this render if a new keystroke arrives." }, { line: 15, text: "isPending gives you free loading feedback" }] },
      { label: 'useDeferredValue', lang: 'jsx', code: "function Search({ allItems }) {\n  const [text, setText] = useState('');\n  const deferred = useDeferredValue(text);\n\n  return (\n    <>\n      <input value={text} onChange={(e) => setText(e.target.value)} />\n      <HeavyList items={allItems} filter={deferred} />\n    </>\n  );\n}\n// HeavyList should be wrapped in memo so it can skip the urgent render", notes: [{ line: 3, text: "deferred lags behind text during heavy renders, then catches up" }, { line: 12, text: "Needs memo, otherwise the heavy child re-renders on the urgent pass too" }] },
    ] },
    { t: 'h3', text: 'Virtualising long lists' },
    { t: 'diagram', kind: 'cells', title: '10,000 rows, but only a window is in the DOM', rows: [{ label: 'data', cells: ['0', '...', '498', '499', '500', '501', '502', '...', '9999'], highlight: [3, 4, 5] }], caption: "Only the highlighted rows (plus a small buffer) become DOM nodes. As you scroll, the window moves. Libraries: TanStack Virtual, react-window." },
    { t: 'h3', text: 'Code splitting' },
    { t: 'p', text: "**Code splitting** means cutting the bundle into smaller files (chunks) that load only when needed. `lazy` loads a component's file the first time you render it. While it loads, the nearest `<Suspense>` above shows its `fallback`. The lazy file must use `export default`." },
    { t: 'code', lang: 'jsx', title: 'lazy + Suspense', code: "import { lazy, Suspense } from 'react';\n\nconst Reports = lazy(() => import('./Reports'));\n\nfunction App() {\n  return (\n    <Suspense fallback={<p>Loading reports...</p>}>\n      {showReports && <Reports />}\n    </Suspense>\n  );\n}", notes: [{ line: 3, text: "Reports lives in its own JS chunk, downloaded on first use" }, { line: 7, text: "Fallback shows while the chunk loads" }] },
    { t: 'diagram', kind: 'flow', title: 'Performance decision path', direction: 'row', steps: [{ label: 'Feels slow?', sub: 'user reports or measured', tone: 'red' }, { label: 'Profile', sub: 'React DevTools Profiler', tone: 'amber' }, { label: 'Restructure', sub: 'move state down, split components', tone: 'violet' }, { label: 'Memoize / defer / virtualise', sub: 'only the hot spot', tone: 'cyan' }, { label: 'Re-measure', tone: 'green' }], edges: ['record', 'find hot component', 'if still slow', 'verify win'] },
    { t: 'quiz', q: "You wrap <Row> in React.memo but pass onDelete={() => remove(id)} inline. Does memo help?", options: ['Yes, always', 'No, the inline function is new each render so props differ', 'Only in production', 'Only if Row has state'], answer: 1, why: "A new function reference each render fails the shallow prop comparison. Use useCallback or let the React Compiler handle it." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make a list of 5,000 rows with a search box. Record typing with the React DevTools Profiler, then wrap the filtered query in `useDeferredValue` and the list in `memo`. Correct result: letters appear immediately, and the list updates just after. (If the React Compiler is on, you need less manual memoising.)' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'useMemo vs useCallback?', a: "useMemo caches the result of a function call (a value); useCallback caches the function itself. useCallback(fn, d) equals useMemo(() => fn, d)." },
      { q: 'When does React.memo not help?', a: "When props change every render (new object/array/function references), or the component is cheap anyway, or its state/context changes (memo only guards against parent-driven re-renders)." },
      { q: 'Difference between useRef and useState?', a: "Both persist across renders. Updating state triggers a re-render; mutating ref.current doesn't. Use state for UI data, refs for DOM nodes and non-visual values." },
      { q: 'How would you optimise a slow list of 10,000 items?', a: "Profile first. Then virtualise (render only visible rows), memoize rows with stable props, paginate or filter on the server, and use useDeferredValue/useTransition for typing." },
      { q: 'What is the React Compiler?', a: "A build-time optimiser that auto-memoizes components and hooks based on static analysis of the Rules of React, reducing the need for manual useMemo/useCallback/memo." },
    ] },
    { t: 'keypoints', items: ["useRef holds DOM nodes and mutable values; changing it never re-renders", "In React 19 ref is a normal prop; forwardRef is legacy", "Measure first: structure fixes (move state down) beat memoization", "memo needs stable props; useCallback/useMemo exist to give it stable references", "Don't memoize trivial work; do memoize measured hot spots", "useTransition and useDeferredValue keep input responsive during heavy renders", "lazy + Suspense split bundles; virtualise long lists", "React Compiler 1.0 automates memoization if you follow the Rules of React"] },
  ],
},
{
  id: 'reducer-context-state', title: 'useReducer, Context & Choosing State Management', minutes: 24, part: 'Part 4 · State Architecture',
  summary: 'Reducers for complex transitions, Context without the perf traps, and when Zustand, Redux or TanStack Query is the right tool.',
  blocks: [
    { t: 'h', text: 'Where should state live?' },
    { t: 'p', text: "Before picking a library, classify the state. (**Server state** means data that really lives on a server and that your app only holds a copy of.) Most \"state management\" pain is because everything got thrown in one bucket." },
    { t: 'table', title: 'Kinds of state and their natural home', head: ['Kind', 'Example', 'Best tool'], rows: [['**Local UI state**', 'Is dropdown open? Input text', '`useState` in that component'], ['**Complex local state**', 'Multi-step form, cart with many actions', '`useReducer`'], ['**Shared UI state**', 'Theme, sidebar, current user', 'Lift up, or Context, or Zustand'], ['**Server state**', 'List of products from API', '**TanStack Query** or a similar library (Data Fetching lecture)'], ['**URL state**', 'Filters, page number, selected tab', 'The query string, such as `?page=2` (Data Fetching lecture)'], ['**Form state**', 'Values, errors, touched', 'Local state or a form library (Custom Hooks and Forms lecture)']] },
    { t: 'hand', text: "The biggest mistake: copying server data into Redux/useState and syncing it by hand. Server state is a different thing, so let a library handle its caching and refetching." },

    { t: 'h', text: 'useReducer: state transitions as named events' },
    { t: 'p', text: "When one piece of state has many ways to change, or the next state depends on several fields, scattering `setX` calls across handlers gets messy. A **reducer** is one function that holds all that logic: `(state, action) => newState`. An **action** is a plain object saying what happened, and **dispatch** is the function that sends it to the reducer." },
    { t: 'diagram', kind: 'flow', title: 'The reducer loop', direction: 'row', steps: [{ label: 'UI event', sub: 'click "Add"', tone: 'violet' }, { label: 'dispatch(action)', sub: "{ type: 'added', id: 7 }", tone: 'amber' }, { label: 'reducer(state, action)', sub: 'pure function, returns NEW state', tone: 'pink' }, { label: 'React re-renders', sub: 'with the new state', tone: 'green' }], edges: ['describe', 'compute', 'schedule'] },
    { t: 'code', lang: 'jsx', title: 'cartReducer.js + Cart.jsx', code: "import { useReducer } from 'react';\n\nfunction cartReducer(state, action) {\n  switch (action.type) {\n    case 'added': {\n      const found = state.find((i) => i.id === action.product.id);\n      if (found) {\n        return state.map((i) =>\n          i.id === found.id ? { ...i, qty: i.qty + 1 } : i\n        );\n      }\n      return [...state, { ...action.product, qty: 1 }];\n    }\n    case 'removed':\n      return state.filter((i) => i.id !== action.id);\n    case 'cleared':\n      return [];\n    default:\n      throw new Error('Unknown action: ' + action.type);\n  }\n}\n\nfunction Cart() {\n  const [items, dispatch] = useReducer(cartReducer, []);\n  const total = items.reduce((s, i) => s + i.price * i.qty, 0);\n\n  return (\n    <>\n      <button onClick={() => dispatch({ type: 'added', product: { id: 1, name: 'Mouse', price: 799 } })}>\n        Add mouse\n      </button>\n      <p>Total: ₹{total}</p>\n      <button onClick={() => dispatch({ type: 'cleared' })}>Clear</button>\n    </>\n  );\n}", notes: [{ line: 3, text: "Pure: no fetch, no Date.now(), no mutation. Easy to unit test." }, { line: 5, text: "Name actions as events ('added'), not setters ('setItems')" }, { line: 18, text: "Unknown action = bug, fail loudly" }, { line: 24, text: "Same signature as useState, but you get dispatch instead of a setter" }, { line: 25, text: "total is derived, not stored" }, { line: 29, text: "Handler only says WHAT happened" }] },
    { t: 'hand', text: 'Think of a bank counter. You do not walk into the vault and change the balance. You hand in a slip saying **what happened** ("added item", with details). The reducer is the one clerk who knows how each kind of slip changes the balance. All the rules sit in one place.' },
    { t: 'table', title: 'useState vs useReducer', head: ['', 'useState', 'useReducer'], rows: [['Best when', 'Independent, simple values', 'Several related fields, many transitions'], ['Logic lives in', 'Event handlers', 'One reducer function (testable in isolation)'], ['Debugging', 'Harder to trace', 'Log every action; replay'], ['Boilerplate', 'Minimal', 'More code up front']] },
    { t: 'quiz', q: "Why must a reducer be pure?", options: ['Because JavaScript requires it', 'React may call it twice (StrictMode) and expects the same output for the same input', 'To make it shorter', 'So it can use async/await'], answer: 1, why: "React may re-run reducers (dev double-invoke, concurrent rendering). Side effects or mutation would produce inconsistent results." },

    { t: 'h3', text: 'Trace the reducer by hand' },
    { t: 'p', text: 'Because a reducer is a plain function, you can run it with no React at all. This loop does what React does on each `dispatch`: call the reducer with the current state, then keep what it returns.' },
    { t: 'code', lang: 'js', title: 'trace.js (cartReducer from above, copied into the file)', code: `const mouse = { id: 1, name: 'Mouse', price: 799 };
const actions = [
  { type: 'added', product: mouse },
  { type: 'added', product: mouse },
  { type: 'removed', id: 1 },
];

let state = [];
for (const action of actions) {
  const next = cartReducer(state, action);
  console.log(action.type, '->', next.map((i) => i.qty), next !== state);
  state = next;
}`, output: `added -> [ 1 ] true
added -> [ 2 ] true
removed -> [] true`, notes: [
      { line: 11, text: 'The last value shows a NEW array each time. React compares references to decide whether to render' },
    ] },
    { t: 'table', title: 'Reducer mistakes', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['Dispatch runs but the screen does not change', '`state.push(...)` then `return state`: same array', 'Return a new array or object'],
      ['State becomes `undefined`', 'A `case` without `return`', 'Return in every branch'],
      ['Items added twice in development', 'The reducer mutates, and Strict Mode calls it twice to expose that', 'Keep it pure'],
      ['Reading `items` right after `dispatch` shows the old value', 'The new state arrives on the next render', 'Calculate from the action, or react in the next render'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Where side effects go', text: 'Need to save to the server when something is added? Call the API in the **event handler**, then `dispatch` the result. The reducer only turns old state plus action into new state.' },
    { t: 'h', text: 'Context: skipping the prop-drilling' },
    { t: 'p', text: "Passing `user` through six components that don't use it is called **prop drilling**. **Context** lets any descendant read a value from the nearest provider above it. It is a delivery mechanism for values that are needed all over the tree: theme, locale, current user, auth." },
    { t: 'diagram', kind: 'tree', title: 'Context skips intermediate components', root: { label: '<ThemeContext.Provider value="dark">', tone: 'violet', children: [{ label: '<Layout />', sub: 'knows nothing about theme', children: [{ label: '<Sidebar />', children: [{ label: '<ThemeToggle />', sub: 'useContext(ThemeContext)', tone: 'green' }] }] }, { label: '<Page />', children: [{ label: '<Card />', sub: 'useContext(ThemeContext)', tone: 'green' }] }] } },
    { t: 'code', lang: 'jsx', title: 'AuthContext.jsx: the production pattern', code: "import { createContext, useContext, useMemo, useState } from 'react';\n\nconst AuthContext = createContext(null);\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n\n  const value = useMemo(\n    () => ({\n      user,\n      login: (u) => setUser(u),\n      logout: () => setUser(null),\n    }),\n    [user]\n  );\n\n  return <AuthContext value={value}>{children}</AuthContext>;\n}\n\nexport function useAuth() {\n  const ctx = useContext(AuthContext);\n  if (ctx === null) throw new Error('useAuth must be used inside <AuthProvider>');\n  return ctx;\n}\n\n// anywhere below\nfunction Navbar() {\n  const { user, logout } = useAuth();\n  return user ? <button onClick={logout}>Logout {user.name}</button> : <a href=\"/login\">Login</a>;\n}", notes: [{ line: 3, text: "null default so we can detect a missing provider" }, { line: 8, text: "Memoize the value: a new object each render would re-render every consumer" }, { line: 17, text: "React 19: render the context itself as the provider. <Context.Provider> still works." }, { line: 21, text: "Wrap useContext in a custom hook: nicer API and a helpful error" }] },
    { t: 'callout', kind: 'warn', title: 'Context re-renders ALL consumers when value changes', text: "There is no selector. If your context holds `{ user, cart, theme, notifications }` in one object, a new notification re-renders every component that reads *any* of them. Fixes: split into several small contexts, memoize the value, keep fast-changing state out of Context, or use a store with **selectors** (a function that picks just the slice a component needs, so it re-renders only when that slice changes)." },
    { t: 'code', lang: 'jsx', title: 'State + dispatch contexts (reducer + context combo)', code: "const CartStateContext = createContext(null);\nconst CartDispatchContext = createContext(null);\n\nexport function CartProvider({ children }) {\n  const [items, dispatch] = useReducer(cartReducer, []);\n  return (\n    <CartDispatchContext value={dispatch}>\n      <CartStateContext value={items}>{children}</CartStateContext>\n    </CartDispatchContext>\n  );\n}", notes: [{ line: 2, text: "dispatch is stable forever, so components that only dispatch never re-render when items change" }, { line: 8, text: "Two providers = two subscriptions with different update frequency" }] },
    { t: 'hand', text: "Context is not a state management tool, it is a *transport*. The state still lives in useState/useReducer; Context just carries it down the tree." },

    { t: 'analogy', title: 'A building announcement system', text: 'Props are handing a note from desk to desk. Context is a speaker system: anyone in the building who is listening hears it directly. The catch is that every announcement reaches every listener, even if only one of them cares.' },
    { t: 'h', text: 'When Context is not enough' },
    { t: 'p', text: "A **store** is an object outside your components that holds shared state and lets them subscribe to it. These are the usual choices. Install one only when you need it (for example `npm install zustand`)." },
    { t: 'table', title: 'State-management options', head: ['Tool', 'Best for', 'Trade-off'], rows: [['`useState` + lifting', 'Most apps, most of the time', 'Prop drilling if tree is deep'], ['Context + `useReducer`', 'Low-frequency global values: theme, auth, locale', 'All consumers re-render; no selectors'], ['**Zustand**', 'Shared client state with tiny API, selectors, no providers', 'Another dependency; discipline needed on store shape'], ['**Redux Toolkit**', 'Large teams, complex client state, strict patterns, great DevTools', 'More setup code and more concepts to learn'], ['**Jotai** (small units of state called atoms)', 'Fine-grained derived state', 'Different mental model'], ['**TanStack Query / SWR**', '**Server state**: caching, refetching, mutations', 'Not for pure client state'], ['URL / router state', 'Filters, pagination, tabs', 'Only serialisable values']] },
    { t: 'code', lang: 'jsx', title: 'Zustand in 12 lines', code: "import { create } from 'zustand';\n\nconst useCartStore = create((set) => ({\n  items: [],\n  add: (p) => set((s) => ({ items: [...s.items, p] })),\n  clear: () => set({ items: [] }),\n}));\n\nfunction CartBadge() {\n  const count = useCartStore((s) => s.items.length);\n  return <span>{count}</span>;\n}", notes: [{ line: 3, text: "No Provider needed. The store lives outside React." }, { line: 10, text: "Selector: CartBadge re-renders only when the length changes, which is what Context cannot do" }] },
    { t: 'callout', kind: 'interview', title: 'How to answer "Redux or Context?"', text: "Say: \"First I separate server state (TanStack Query) from client state. For client state I start with local state and lifting. Context for low-churn globals like theme and auth. If many components share fast-changing state, I reach for Zustand or Redux Toolkit because of selectors and tooling.\" That shows judgement, not tribal loyalty." },
    { t: 'compare', left: { title: 'Everything in global store', tone: 'bad', items: ['API responses copied into Redux', 'Hand-written isLoading/isError flags', 'Manual cache invalidation', 'Form field values in global state'] }, right: { title: 'Right tool per kind', tone: 'good', items: ['Server data via TanStack Query', 'Form state local to the form', 'Filters in the URL', 'Only truly global client state in a store'] } },
    { t: 'quiz', q: "A Context provider passes value={{ user, setUser }} inline. What is the issue?", options: ['Nothing', 'New object every render, so all consumers re-render whenever the provider renders', 'Context cannot hold objects', 'setUser becomes undefined'], answer: 1, why: "Object identity changes each render. Consumers compare by reference, so they all re-render. Memoize the value or split the context." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a `ThemeProvider` with `theme` and `toggle`, read it in a button deep in the tree, and put `console.log` in that button and in a middle component. Correct result: toggling logs the button (a consumer) but not a middle component wrapped in `memo`. Then render the button outside the provider and check that your custom hook throws the helpful message.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'What is prop drilling and how do you avoid it?', a: "Passing props through components that don't use them just to reach a deep child. Avoid via composition (children/slots), Context, or a state library." },
      { q: 'When do you choose useReducer over useState?', a: "When state is an object with related fields, next state depends on previous in complex ways, or there are many named transitions. Also for testable, centralised logic." },
      { q: 'Does Context replace Redux?', a: "Not fully. Context passes values; it has no selectors, middleware or devtools, and re-renders all consumers on change. Fine for low-frequency globals; use Redux/Zustand for complex or high-frequency shared state." },
      { q: 'Why should server state not live in Redux?', a: "Server data needs caching, deduping, background refetch, invalidation and retries. TanStack Query provides all this; copying into Redux means rebuilding it by hand." },
    ] },
    { t: 'keypoints', items: ["Classify state first: local, shared, server, URL, form", "useReducer centralises complex transitions in a pure function; dispatch describes events", "Context transports values; every consumer re-renders when value changes", "Memoize provider values, split contexts, wrap useContext in a custom hook", "React 19: <Context value> works as provider", "Zustand / Redux Toolkit for shared client state with selectors", "Server state belongs to TanStack Query or SWR, filters belong to the URL"] },
  ],
},
{
  id: 'redux-toolkit-zustand', title: 'Shared State with Redux Toolkit and Zustand', minutes: 20, part: 'Part 4 · State Architecture',
  summary: 'Build one cart store two ways, load data in it, and know which tool to name in an interview.',
  blocks: [
    { t: 'p', text: "You already know `useState`, `useReducer` and Context. This lecture is for the next step: state that many far-apart components read and change often. Many job posts name **Redux Toolkit** (RTK), and many newer projects use **Zustand**. Both keep a **store**: an object that lives outside your components." },
    { t: 'diagram', kind: 'flow', title: 'The Redux loop: data goes one way', direction: 'row', steps: [
      { label: 'Component', sub: 'user clicks Add', tone: 'cyan' },
      { label: 'dispatch(action)', sub: 'cart/added', tone: 'violet' },
      { label: 'Reducer', sub: 'computes next state', tone: 'amber' },
      { label: 'Store', sub: 'keeps the state', tone: 'green' },
      { label: 'useSelector', sub: 're-renders if its value changed', tone: 'pink' },
    ], caption: 'A component never edits the store directly. It describes what happened and the reducer decides the result.' },
    { t: 'analogy', title: 'A shop with one billing counter', text: "Anyone in the shop can **look** at the price board (select). To change anything, you hand a slip to the billing counter (dispatch an action). Because every change goes through one counter, you have a full list of what happened and in what order. That list is what Redux DevTools shows you." },

    { t: 'h', text: 'Redux Toolkit: slice, store, hooks' },
    { t: 'p', text: "Install with `npm install @reduxjs/toolkit react-redux`. A **slice** is one feature's state plus the reducers that change it. `createSlice` writes the action types and action creators for you." },
    { t: 'code', lang: 'js', title: 'src/features/cartSlice.js', code: `import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    added(state, action) {
      const found = state.items.find((i) => i.id === action.payload.id);
      if (found) found.qty += 1;
      else state.items.push({ ...action.payload, qty: 1 });
    },
    removed(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { added, removed } = cartSlice.actions;
export default cartSlice.reducer;

export const selectItems = (state) => state.cart.items;
export const selectTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);`, notes: [
      { line: 4, text: 'The slice name prefixes action types: cart/added, cart/removed' },
      { line: 9, text: 'Looks like mutation, but RTK uses Immer: you edit a draft and Immer builds a new object' },
      { line: 13, text: 'Assigning a new array is fine too. Do one or the other, not both with a return' },
      { line: 18, text: 'added(product) creates { type: "cart/added", payload: product }' },
      { line: 23, text: 'Selectors keep the state shape in one place. Derived values are computed, not stored' },
    ] },
    { t: 'code', lang: 'jsx', title: 'store.js, main.jsx and a component', code: `// store.js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cartSlice';

export const store = configureStore({ reducer: { cart: cartReducer } });

// main.jsx
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);

// Cart.jsx
import { useDispatch, useSelector } from 'react-redux';
import { added, selectTotal } from './features/cartSlice';

export function Cart() {
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();

  return (
    <>
      <button onClick={() => dispatch(added({ id: 'm1', price: 799 }))}>
        Add mouse
      </button>
      <p>Total: {total}</p>
    </>
  );
}`, notes: [
      { line: 5, text: 'Each key under reducer becomes a branch of the state. DevTools and thunk support are set up for you' },
      { line: 14, text: 'The Provider hands the store to the tree. It is built on Context, but only the store reference travels through it' },
      { line: 24, text: 'Re-renders only when the selected result changes (compared with ===)' },
      { line: 29, text: 'You dispatch what happened, never set the total yourself' },
    ] },
    { t: 'callout', kind: 'mistake', title: 'A selector that returns a new object every time', text: "`useSelector((s) => s.cart.items.map((i) => i.name))` creates a new array on every check, so the component re-renders after **every** action. Select the stored value and derive during render, or memoise with `createSelector`." },
    { t: 'quiz', q: "Inside a `createSlice` reducer you write `state.items.push(product)`. Why is this safe?", options: ['Immer records the change on a draft and produces a new state object', 'Redux Toolkit allows direct mutation of the real state', 'React re-renders on every push by itself', 'The array is copied by the Provider'], answer: 0, why: 'Immer gives the reducer a draft. Your edits are turned into an immutable update. Outside a slice reducer, mutating state is still a bug.' },

    { t: 'h3', text: 'Follow one click through the loop' },
    { t: 'steps', items: [
      { title: 'Click "Add mouse"', text: '`added({ id: "m1", price: 799 })` builds `{ type: "cart/added", payload: {...} }`.' },
      { title: 'dispatch', text: 'The store passes the current state and the action to every slice reducer. Only the cart slice knows `cart/added`.' },
      { title: 'New state', text: 'Immer turns your draft edits into a new object: `{ cart: { items: [{ id: "m1", price: 799, qty: 1 }] } }`.' },
      { title: 'Selectors run', text: '`selectTotal` returns 799 instead of 0. The value changed, so `Cart` renders again. Components whose selected value is the same do not.' },
    ] },
    { t: 'table', title: 'The same click, three times', head: ['Click', 'Item found?', 'Reducer does', '`selectTotal`'], rows: [
      ['1', 'No', 'push with `qty: 1`', '799'],
      ['2', 'Yes', '`qty += 1`', '1598'],
      ['3', 'Yes', '`qty += 1`', '2397'],
    ] },
    { t: 'h', text: 'Loading data: createAsyncThunk' },
    { t: 'p', text: "Reducers must be pure, so a network call cannot live in them. A **thunk** is a function that does the async work and dispatches actions as it goes. `createAsyncThunk` dispatches three for you: **pending**, **fulfilled** and **rejected**." },
    { t: 'code', lang: 'js', title: 'productsSlice.js', code: `import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const loadProducts = createAsyncThunk('products/load', async () => {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = 'done';
        state.list = action.payload;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;
// in a component: useEffect(() => { dispatch(loadProducts()); }, [dispatch]);`, notes: [
      { line: 5, text: 'Throwing here becomes the rejected action' },
      { line: 13, text: 'extraReducers reacts to actions created outside this slice' },
      { line: 20, text: 'Whatever the thunk returned arrives as action.payload' },
      { line: 25, text: 'action.error is a plain copy of the thrown error' },
    ] },
    { t: 'diagram', kind: 'graph', title: 'The status field over time', nodes: [
      { id: 'i', label: 'idle', x: 8, y: 50, tone: 'gray' },
      { id: 'l', label: 'loading', x: 45, y: 50, tone: 'amber' },
      { id: 'd', label: 'done', x: 85, y: 20, tone: 'green' },
      { id: 'f', label: 'failed', x: 85, y: 80, tone: 'red' },
    ], edges: [
      { from: 'i', to: 'l', label: 'pending', directed: true },
      { from: 'l', to: 'd', label: 'fulfilled', directed: true },
      { from: 'l', to: 'f', label: 'rejected', directed: true },
      { from: 'f', to: 'l', label: 'retry', directed: true },
    ] },
    { t: 'h', text: 'RTK Query: the built-in data layer' },
    { t: 'p', text: "Writing loading flags by hand for every endpoint gets old quickly. **RTK Query** ships inside Redux Toolkit and does for Redux apps what TanStack Query does elsewhere: caching, removing duplicate requests and refetching after a change." },
    { t: 'code', lang: 'js', title: 'api.js with RTK Query', code: `import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Product'],
  endpoints: (build) => ({
    getProducts: build.query({
      query: () => 'products',
      providesTags: ['Product'],
    }),
    addProduct: build.mutation({
      query: (body) => ({ url: 'products', method: 'POST', body }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const { useGetProductsQuery, useAddProductMutation } = api;

// store.js also needs:
//   reducer:    { cart: cartReducer, [api.reducerPath]: api.reducer }
//   middleware: (getDefault) => getDefault().concat(api.middleware)`, notes: [
      { line: 10, text: 'This query result is labelled Product' },
      { line: 14, text: 'After a successful add, every query labelled Product is fetched again' },
      { line: 19, text: 'Hooks are generated from the endpoint names' },
      { line: 23, text: 'The middleware manages caching and cleanup. Forgetting it is a classic setup error' },
    ] },

    { t: 'h', text: 'Zustand: the same cart, far less setup' },
    { t: 'p', text: "Zustand has no Provider and no actions to dispatch. You create a hook, and the store lives inside it. Install with `npm install zustand`." },
    { t: 'code', lang: 'js', title: 'useCart.js', code: `import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useShallow } from 'zustand/react/shallow';

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      add: (product) =>
        set((s) => ({ items: [...s.items, { ...product, qty: 1 }] })),
      remove: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
    }),
    { name: 'cart' }
  )
);

// in components
const add = useCart((s) => s.add);
const ids = useCart(useShallow((s) => s.items.map((i) => i.id)));`, notes: [
      { line: 6, text: 'persist saves the store to localStorage and restores it on reload' },
      { line: 10, text: 'No Immer by default: return new arrays and objects yourself' },
      { line: 15, text: 'The storage key. Never persist secrets or tokens here' },
      { line: 20, text: 'Select only what you need, so unrelated changes do not re-render you' },
      { line: 21, text: 'useShallow compares array contents, so a freshly built array does not cause extra renders' },
    ] },
    { t: 'table', title: 'Which one, and why', head: ['Question', 'Redux Toolkit', 'Zustand', 'Context'], rows: [
      ['Setup', 'Store, slices, Provider', 'One hook', 'Provider per context'],
      ['Re-render control', 'Selectors', 'Selectors', 'None: all consumers re-render'],
      ['Debugging', 'Excellent action history in DevTools', 'DevTools via middleware', 'React DevTools only'],
      ['Server data', 'RTK Query included', 'Pair with TanStack Query', 'Not suited'],
      ['Best fit', 'Large teams, many interacting features, existing Redux code', 'Small to medium apps, low ceremony', 'Theme, locale, current user'],
    ] },
    { t: 'hand', text: "In an existing company codebase you will probably meet Redux, sometimes the old style with switch statements and action constants. Same loop, more typing. Do not rewrite it on your first week." },
    { t: 'callout', kind: 'tip', title: 'Keep the store small', text: "Open/closed menus and input text stay in `useState`. Filters and page numbers stay in the URL. Only put in the store what several distant parts of the app truly share." },
    { t: 'quiz', q: 'In RTK Query, a product list should refetch after a new product is saved. What do you configure?', options: ['A setInterval inside the component', 'A second Redux store', 'providesTags on the query and invalidatesTags on the mutation', 'A manual page reload after the mutation'], answer: 2, why: 'Tags connect them. The mutation marks the Product tag stale, and queries that provide that tag are fetched again.' },
    { t: 'hand', text: "Project idea that interviews well: a cart with RTK or Zustand for client state and a query library for products. Then explain why the two live apart." },
    { t: 'table', title: 'Store problems', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`could not find react-redux context value`', 'Component rendered outside `<Provider>`', 'Wrap the app (and your test renders)'],
      ['`state.cart is undefined`', 'The slice reducer was not added to `configureStore`', 'Add `cart: cartReducer`'],
      ['`A non-serializable value was detected`', 'A Date, class instance or function put into the state', 'Store strings, numbers and plain objects'],
      ['Zustand component renders endlessly or errors', 'The selector returns a new object or array every time', 'Select single values, or wrap with `useShallow`'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add a `quantityChanged` reducer that takes `{ id, qty }` and removes the line when `qty` is 0. Test it without React: `cartReducer(startState, quantityChanged({ id: "m1", qty: 0 }))`. Correct result: the returned `items` is empty and `startState` still has the mouse, which proves Immer did not change the original.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Name the three core ideas of Redux.', a: 'One store holds shared state, state changes only by dispatching actions, and reducers are pure functions that compute the next state from the current state and the action.' },
      { q: 'What does Redux Toolkit add over plain Redux?', a: 'configureStore with sensible defaults, createSlice to generate actions and reducers, Immer for simple updates, createAsyncThunk for async work and RTK Query for server data. It is the officially recommended way to write Redux.' },
      { q: 'What is middleware in Redux?', a: 'A function that sits between dispatch and the reducer. It can log, run async logic (thunks) or handle caching (RTK Query).' },
      { q: 'Redux or Context?', a: 'Context only passes a value down the tree and re-renders every consumer when it changes. Redux is a store with selectors, middleware and DevTools. Use Context for rarely changing values and a store for shared state that changes often.' },
    ] },
    { t: 'keypoints', items: [
      'A store holds shared state outside components; selectors decide who re-renders',
      'RTK: createSlice, configureStore, Provider, useSelector, useDispatch',
      'Immer lets slice reducers "mutate" a draft; nowhere else',
      'createAsyncThunk gives pending, fulfilled and rejected; RTK Query handles server data with tags',
      'Zustand: one hook, no Provider, select narrowly',
      'Do not put local UI state or URL state in a global store',
    ] },
  ],
},
{
  id: 'custom-hooks-forms', title: 'Custom Hooks & Forms', minutes: 22, part: 'Part 4 · State Architecture',
  summary: 'Rules of hooks, extracting reusable logic, controlled vs uncontrolled inputs, validation and form libraries.',
  blocks: [
    { t: 'h', text: 'The Rules of Hooks' },
    { t: 'p', text: "You have been following these two rules since lecture one. Here is the reason: React does not know your variable names. It matches each hook to its stored data by **call order** on every render, so that order must never change." },
    { t: 'compare', left: { title: 'Breaks the rules', tone: 'bad', lang: 'jsx', code: "function Profile({ id }) {\n  if (!id) return null;        // early return BEFORE a hook\n  const [data, setData] = useState(null);\n\n  if (data) {\n    useEffect(() => {}, []);   // conditional hook\n  }\n  for (...) { useState(0) }    // hook in a loop\n}" }, right: { title: 'Follows the rules', tone: 'good', lang: 'jsx', code: "function Profile({ id }) {\n  const [data, setData] = useState(null);\n\n  useEffect(() => {\n    if (!data) return;         // condition INSIDE the hook\n    // ...\n  }, [data]);\n\n  if (!id) return null;        // early return AFTER all hooks\n  return <div>{data?.name}</div>;\n}" } },
    { t: 'list', items: ["Call hooks only at the **top level** of a component or another hook: no loops, conditions, nested functions, `try/catch` branches.", "Call hooks only from **React function components** or **custom hooks**, never from plain JS functions or classes.", "Let a linter enforce both. New Vite React projects ship with one (Oxlint) that checks the rules of hooks; `eslint-plugin-react-hooks` does it for ESLint."] },
    { t: 'diagram', kind: 'cells', title: 'React finds state by position, not by name', rows: [{ label: 'render 1', cells: ['1: name', '2: age', '3: effect'] }, { label: 'name hook skipped', cells: ['1: age?', '2: effect?'], highlight: [0, 1] }], caption: "If an if-statement skips the first hook, every later hook reads the wrong slot." },
    { t: 'hand', text: 'React keeps your state in a numbered row of lockers and has no labels on them. The first `useState` call gets locker 1, the second gets locker 2. Skip one call inside an `if` and every later hook opens the wrong locker.' },

    { t: 'h', text: 'Custom hooks: reusing logic, not UI' },
    { t: 'p', text: "A custom hook is just a function whose name starts with `use` and that calls other hooks. It shares **logic**, not state: each component that calls it gets its **own independent copy** of the state inside." },
    { t: 'analogy', title: 'In real life', text: "A custom hook is a recipe card. If two people cook from the same recipe, each ends up with their own dish; they don't share one plate." },
    { t: 'code', lang: 'jsx', title: 'useLocalStorage.js', code: "import { useState, useEffect } from 'react';\n\nexport function useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() => {\n    try {\n      const raw = localStorage.getItem(key);\n      return raw !== null ? JSON.parse(raw) : initial;\n    } catch {\n      return initial;\n    }\n  });\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue];\n}\n\n// usage: identical API to useState\nconst [theme, setTheme] = useLocalStorage('theme', 'light');", notes: [{ line: 4, text: "Lazy initial state: function runs once, not every render" }, { line: 13, text: "Persisting is a sync with an external system, so an effect is right" }, { line: 17, text: "Mirror useState's return shape so it feels native" }] },
    { t: 'code', lang: 'jsx', title: 'useDebounce.js and how to use it', code: "export function useDebounce(value, delay = 400) {\n  const [debounced, setDebounced] = useState(value);\n\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(id);\n  }, [value, delay]);\n\n  return debounced;\n}\n\n// usage\nconst [text, setText] = useState('');\nconst query = useDebounce(text, 500);\nuseEffect(() => { search(query); }, [query]);", notes: [{ line: 5, text: "Schedule the update..." }, { line: 6, text: "...and cancel it if value changes again before the delay ends" }, { line: 15, text: "search() fires only after the user pauses typing" }] },
    { t: 'table', title: 'Hooks worth writing yourself', head: ['Hook', 'Returns', 'Replaces'], rows: [['`useToggle(initial)`', '`[on, toggle]`', 'Repeated `setOpen(o => !o)`'], ['`useDebounce(value, ms)`', 'debounced value', 'Search-as-you-type hammering the API'], ['`useLocalStorage(key, init)`', '`[value, setValue]`', 'Manual JSON + storage code'], ['`useMediaQuery(query)`', 'boolean', 'resize listeners everywhere'], ['`useOnClickOutside(ref, fn)`', 'void', 'Dropdown / modal dismiss logic'], ['`usePrevious(value)`', 'last render\'s value', 'ref juggling']] },
    { t: 'hand', text: "Whenever you catch yourself copy-pasting the same useState + useEffect combo into 2 components, stop. That is your signal to write a custom hook." },
    { t: 'callout', kind: 'tip', title: 'Name and design tips', text: "Always start with `use` (linters depend on it). Return an array for 2 values users will rename (`[value, setValue]`), an object for more. Don't create hooks like `useMount` that only hide `useEffect`; make them say what they do." },
    { t: 'quiz', q: "Two components both call useCounter(). What happens to the count?", options: ['They share one count', 'Each has its own independent count', 'React throws an error', 'The count is global'], answer: 1, why: "Hooks share logic, not state. Every call creates fresh state in that component instance." },

    { t: 'h', text: 'Forms: controlled vs uncontrolled' },
    { t: 'diagram', kind: 'flow', title: 'Controlled input data flow', direction: 'row', steps: [{ label: 'User types', sub: '"a"', tone: 'violet' }, { label: 'onChange', sub: 'e.target.value', tone: 'amber' }, { label: 'setState', sub: 'React state = "a"', tone: 'pink' }, { label: 'Re-render', sub: 'value={state}', tone: 'green' }], edges: ['event', 'update', 'input shows state'], caption: "React state is the single source of truth; the DOM input just displays it." },
    { t: 'hand', text: 'In a **controlled** input, state is the boss and the box only displays it: type, state updates, box shows the new value. In an **uncontrolled** one, the box keeps its own text and you ask for it when you need it. Choose controlled when the screen must react as the user types.' },
    { t: 'codetabs', tabs: [
      { label: 'Controlled', lang: 'jsx', code: "function Signup() {\n  const [form, setForm] = useState({ email: '', password: '' });\n\n  function handleChange(e) {\n    const { name, value } = e.target;\n    setForm((f) => ({ ...f, [name]: value }));\n  }\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    api.signup(form);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"email\" type=\"email\" value={form.email} onChange={handleChange} />\n      <input name=\"password\" type=\"password\" value={form.password} onChange={handleChange} />\n      <button>Sign up</button>\n    </form>\n  );\n}", notes: [{ line: 6, text: "One handler for all fields via the name attribute and computed key" }, { line: 10, text: "Stop the browser's full-page reload" }, { line: 16, text: "value + onChange together: React owns the input" }] },
      { label: 'Uncontrolled (FormData)', lang: 'jsx', code: "function Signup() {\n  function handleSubmit(e) {\n    e.preventDefault();\n    const data = Object.fromEntries(new FormData(e.currentTarget));\n    api.signup(data);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"email\" type=\"email\" defaultValue=\"\" required />\n      <input name=\"password\" type=\"password\" required minLength={8} />\n      <button>Sign up</button>\n    </form>\n  );\n}", notes: [{ line: 4, text: "Read all values at submit time; DOM holds the state" }, { line: 10, text: "defaultValue sets the initial value; browser then owns it" }, { line: 11, text: "Native validation attributes come for free" }] },
    ] },
    { t: 'table', title: 'Controlled vs uncontrolled', head: ['', 'Controlled', 'Uncontrolled'], rows: [['Source of truth', 'React state', 'The DOM'], ['Read value', 'Any time (state)', 'On submit via `FormData` or a ref'], ['Instant validation / formatting / disabling submit', 'Easy', 'Awkward'], ['Re-renders per keystroke', 'Yes', 'No'], ['Best for', 'Live validation, dependent fields, masks', 'Simple forms, file inputs, large forms with performance needs']] },
    { t: 'callout', kind: 'mistake', title: 'value without onChange', text: "`<input value={text} />` with no `onChange` makes a read-only input and React warns you. Want an initial value only? Use `defaultValue`. Also never switch an input between controlled and uncontrolled (`value={undefined}` then a string): initialise state with `''`, not `undefined`." },
    { t: 'h3', text: 'Other form controls' },
    { t: 'table', title: 'Controlled version of each control', head: ['Control', 'Bind with', 'Read in onChange'], rows: [['Text, email, password', '`value`', '`e.target.value`'], ['`<textarea>`', '`value` (not children)', '`e.target.value`'], ['`<select>`', '`value` on the select', '`e.target.value`'], ['Checkbox', '`checked`', '`e.target.checked`'], ['Radio group', '`checked={plan === "pro"}`', '`e.target.value`'], ['File input', 'cannot be controlled', '`e.target.files`']] },
    { t: 'code', lang: 'jsx', title: 'Labels need ids: useId', code: `import { useId, useState } from 'react';

export function PlanPicker() {
  const id = useId();
  const [plan, setPlan] = useState('free');
  const [agreed, setAgreed] = useState(false);

  return (
    <>
      <label htmlFor={id + '-plan'}>Plan</label>
      <select
        id={id + '-plan'}
        value={plan}
        onChange={(e) => setPlan(e.target.value)}
      >
        <option value="free">Free</option>
        <option value="pro">Pro</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        I agree to the terms
      </label>
    </>
  );
}`, notes: [{ line: 4, text: "A unique id per component instance, so two pickers never clash. Not for list keys." }, { line: 13, text: "Select the option from the parent element, not with a selected attribute" }, { line: 23, text: "Checkboxes use checked, not value" }] },
    { t: 'h3', text: 'Validation' },
    { t: 'code', lang: 'jsx', title: 'Validation on blur + submit', code: "function validate(v) {\n  const errors = {};\n  if (!/^\\S+@\\S+\\.\\S+$/.test(v.email)) errors.email = 'Enter a valid email';\n  if (v.password.length < 8) errors.password = 'Min 8 characters';\n  return errors;\n}\n\nfunction Signup() {\n  const [form, setForm] = useState({ email: '', password: '' });\n  const [touched, setTouched] = useState({});\n  const errors = validate(form);\n\n  const show = (f) => touched[f] && errors[f];\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    setTouched({ email: true, password: true });\n    if (Object.keys(errors).length === 0) api.signup(form);\n  }\n\n  return (\n    <form onSubmit={handleSubmit} noValidate>\n      <input\n        value={form.email}\n        onChange={(e) => setForm({ ...form, email: e.target.value })}\n        onBlur={() => setTouched({ ...touched, email: true })}\n        aria-invalid={Boolean(show('email'))}\n      />\n      {show('email') && <p role=\"alert\">{errors.email}</p>}\n      <input\n        type=\"password\"\n        value={form.password}\n        onChange={(e) => setForm({ ...form, password: e.target.value })}\n        onBlur={() => setTouched({ ...touched, password: true })}\n      />\n      {show('password') && <p role=\"alert\">{errors.password}</p>}\n      <button>Sign up</button>\n    </form>\n  );\n}", notes: [{ line: 11, text: "errors is DERIVED from form during render, not stored in state" }, { line: 13, text: "Show an error only after the user has touched the field" }, { line: 26, text: "onBlur marks touched so we don't shout at users mid-typing" }, { line: 27, text: "aria-invalid + role=alert make errors accessible to screen readers" }] },
    { t: 'quiz', q: 'Why validate on blur or submit rather than showing errors from the first keystroke?', options: ['React cannot read an input while typing', 'It removes the need for server validation', 'The user is not interrupted with errors before they finish typing', 'Keystrokes do not update state'], answer: 2, why: 'Telling someone their email is invalid after one letter is noise. Check when they leave the field or submit, and keep the server check as well.' },
    { t: 'h3', text: 'Form libraries' },
    { t: 'p', text: "Hand-rolled forms get long fast. **React Hook Form** uses uncontrolled inputs under the hood (few re-renders) and pairs with **Zod**, where you describe the valid shape of your data once (a **schema**). Install with `npm install react-hook-form zod @hookform/resolvers`. React 19 also adds form Actions, covered in the React 19 lecture." },
    { t: 'code', lang: 'jsx', title: 'React Hook Form + Zod', code: "import { useForm } from 'react-hook-form';\nimport { zodResolver } from '@hookform/resolvers/zod';\nimport { z } from 'zod';\n\nconst schema = z.object({\n  email: z.email('Enter a valid email'),\n  password: z.string().min(8, 'Min 8 characters'),\n});\n\nfunction Signup() {\n  const { register, handleSubmit, formState: { errors, isSubmitting } } =\n    useForm({ resolver: zodResolver(schema) });\n\n  return (\n    <form onSubmit={handleSubmit(async (data) => { await api.signup(data); })}>\n      <input {...register('email')} />\n      {errors.email && <p>{errors.email.message}</p>}\n      <input type=\"password\" {...register('password')} />\n      {errors.password && <p>{errors.password.message}</p>}\n      <button disabled={isSubmitting}>Sign up</button>\n    </form>\n  );\n}", notes: [{ line: 5, text: "One schema holds all the rules. TypeScript users also get the types from it." }, { line: 12, text: "zodResolver plugs the schema into the form" }, { line: 16, text: "register wires name, ref and onChange. No useState per field." }] },
    { t: 'callout', kind: 'warn', title: 'Client validation is UX, not security', text: "Users can bypass your React code with curl. Always validate again on the server." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Without looking back, write `useLocalStorage(key, initial)` and use it for a signup form\'s draft. Correct result: reloading keeps the typed name, two different keys do not affect each other, and a broken value placed in DevTools falls back to `initial` instead of crashing. Do not store the password.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'Why can\'t hooks be called conditionally?', a: "React identifies each hook by its call order within a render. A conditional hook shifts the order between renders, so React would attach state to the wrong hook." },
      { q: 'Controlled vs uncontrolled components?', a: "Controlled: input value comes from React state via value+onChange. Uncontrolled: the DOM keeps the value and you read it via a ref or FormData; use defaultValue for initial." },
      { q: 'Do custom hooks share state between components?', a: "No. They share logic; each call has independent state. To share state use Context or a store." },
      { q: 'How do you handle forms with many fields?', a: "Use a form library (React Hook Form) with schema validation (Zod). It limits re-renders by using uncontrolled inputs and gives errors, touched and submit state." },
    ] },
    { t: 'keypoints', items: ["Hooks rely on call order: top level only, never conditional", "Custom hooks (use...) share logic, not state", "Extract a hook when you copy the same state+effect combo twice", "Controlled = React owns value (value+onChange); uncontrolled = DOM owns it (FormData/ref)", "Derive errors during render; show them after blur/submit", "Never value without onChange; never flip controlled/uncontrolled", "React Hook Form + Zod is the common production stack; always re-validate on the server"] },
  ],
},
{
  id: 'data-and-routing', title: 'Data Fetching & Routing', minutes: 25, part: 'Part 5 · Real Apps',
  summary: 'Loading and error states, TanStack Query, error boundaries, and React Router v6/v7 basics.',
  blocks: [
    { t: 'h', text: 'Every fetch has four states' },
    { t: 'p', text: "A beginner's component handles the happy path. A real one handles **loading**, **error**, **empty** and **success**. Skipping any of them is how users see blank screens or `Cannot read properties of undefined`." },
    { t: 'code', lang: 'jsx', title: 'useFetch with all the states', code: `import { useEffect, useState } from 'react';

function useFetch(url) {
  const [result, setResult] = useState({ url: null });

  useEffect(() => {
    const ctrl = new AbortController();

    fetch(url, { signal: ctrl.signal })
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => setResult({ url, data }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setResult({ url, error });
      });

    return () => ctrl.abort();
  }, [url]);

  if (result.url !== url) return { status: 'loading' };
  if (result.error) return { status: 'error', error: result.error };
  return { status: 'success', data: result.data };
}

function Users() {
  const { status, data, error } = useFetch('/api/users');

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') {
    return <p role="alert">Failed: {error.message}</p>;
  }
  if (data.length === 0) return <p>No users yet.</p>;
  return <ul>{data.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}`, notes: [{ line: 4, text: "Remember WHICH url the stored result belongs to" }, { line: 11, text: "fetch does NOT reject on 404 or 500. Check res.ok yourself." }, { line: 16, text: "Aborted requests are not real errors" }, { line: 20, text: "Cancel the old request when url changes or the component unmounts" }, { line: 23, text: "Loading is derived: no result for this url yet. No setState at the top of the effect." }, { line: 32, text: "Early returns handle each state and keep the happy path clean" }] },
    { t: 'callout', kind: 'mistake', title: 'fetch does not throw on HTTP errors', text: "A 404 or 500 response is a *successful* network call as far as `fetch` is concerned. It only rejects on network failure. Always check `res.ok` (the axios library, by contrast, rejects any status outside 200 to 299)." },
    { t: 'analogy', title: 'A library desk', text: 'Fetching by hand is walking to the shelf every time someone asks for the same book. A query library is a desk that keeps recent books, hands them over at once and quietly checks for a newer edition.' },
    { t: 'h3', text: 'Waterfalls and the cost of doing it by hand' },
    { t: 'p', text: "A **waterfall** is when requests run one after another because each component starts fetching only after its parent has finished. Hand-rolled fetching also has no cache (navigate away and back = refetch and spinner again), no dedupe (two components ask for the same URL = two requests), no retry, no background refresh, no pagination helpers. That's why **TanStack Query** (formerly React Query) is now the default for server state in client-rendered apps." },

    { t: 'h', text: 'TanStack Query: server state, solved' },
    { t: 'p', text: "You give each piece of server data a **query key** and a function that fetches it. The library handles caching, status flags, retries, removing duplicate requests and refetching on window focus. A **mutation** is a request that changes data, and **invalidation** marks cached data as out of date so it is fetched again. Install it with `npm install @tanstack/react-query`." },
    { t: 'hand', text: 'The **query key** is the label on a drawer in a shared cache. Two components asking for `[\'todos\']` get the same drawer and one request. Put everything the request depends on into the key, such as the page number, or you will be shown the wrong drawer.' },
    { t: 'diagram', kind: 'seq', title: 'What happens when a component calls useQuery', actors: ['Component', 'QueryClient cache', 'Server'], messages: [{ from: 0, to: 1, text: "useQuery(['users']) mount" }, { from: 1, to: 0, text: 'cached data (stale?) shown instantly', dashed: true }, { from: 1, to: 2, text: 'background refetch if stale' }, { from: 2, to: 1, text: 'fresh JSON', dashed: true }, { from: 1, to: 0, text: 'update, re-render with new data', dashed: true }], caption: "Stale means possibly out of date. Show cached data immediately, refresh it quietly (stale-while-revalidate)." },
    { t: 'code', lang: 'jsx', title: 'Setup + a query + a mutation', code: "import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';\n\nconst queryClient = new QueryClient();\n\nfunction Root() {\n  return (\n    <QueryClientProvider client={queryClient}>\n      <Todos />\n    </QueryClientProvider>\n  );\n}\n\nfunction Todos() {\n  const qc = useQueryClient();\n\n  const { data, isPending, isError, error } = useQuery({\n    queryKey: ['todos'],\n    queryFn: async () => {\n      const res = await fetch('/api/todos');\n      if (!res.ok) throw new Error('Failed to load');\n      return res.json();\n    },\n    staleTime: 60_000,\n  });\n\n  const addTodo = useMutation({\n    mutationFn: (text) =>\n      fetch('/api/todos', {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({ text }),\n      }).then((res) => {\n        if (!res.ok) throw new Error('Save failed');\n      }),\n    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),\n  });\n\n  if (isPending) return <p>Loading...</p>;\n  if (isError) return <p>{error.message}</p>;\n\n  return (\n    <>\n      <button onClick={() => addTodo.mutate('Revise hooks')}>Add</button>\n      <ul>{data.map((t) => <li key={t.id}>{t.text}</li>)}</ul>\n    </>\n  );\n}", notes: [{ line: 3, text: "One client per app holds the cache" }, { line: 17, text: "Key = cache identity. Include every variable the query depends on: ['todos', userId, page]." }, { line: 23, text: "Data is considered fresh for 60 s: no refetch on re-mount within that time" }, { line: 27, text: "mutations are for writes: POST, PUT, DELETE" }, { line: 35, text: "After a write, mark todos stale so they refetch automatically" }, { line: 38, text: "In v5, isPending = no data yet. (isLoading = pending AND fetching.)" }] },
    { t: 'table', title: 'Hand-rolled effect vs TanStack Query', head: ['Concern', 'useEffect + useState', 'TanStack Query'], rows: [['Loading / error flags', 'Write yourself', 'Built in'], ['Caching and dedupe', 'None', 'Automatic, keyed'], ['Race conditions', 'Manual abort', 'Handled'], ['Retries', 'Manual', '3 retries with backoff by default'], ['Refetch on focus / reconnect', 'Manual', 'Default on'], ['Pagination / infinite scroll', 'Lots of code', '`useInfiniteQuery`'], ['Optimistic updates (show the result before the server confirms)', 'Painful', '`onMutate` + rollback']] },
    { t: 'hand', text: "In an interview, say: \"Server state is a separate category: it isn't ours, it belongs to the server and can go stale at any time. That is why we use a caching library.\"" },
    { t: 'quiz', q: "In TanStack Query, what does invalidateQueries({ queryKey: ['todos'] }) do?", options: ['Deletes the todos on the server', 'Marks matching cached queries stale and refetches the active ones', 'Clears all cache', 'Cancels mutations'], answer: 1, why: "It flags matching queries as stale; any currently mounted ones refetch right away." },

    { t: 'h', text: 'Error boundaries and Suspense' },
    { t: 'p', text: "An error thrown during rendering, if nothing catches it, removes your whole app from the screen. An **error boundary** is a component that catches errors from the components below it and shows a fallback instead. React has no hook for this, so a boundary must be a **class component**." },
    { t: 'code', lang: 'jsx', title: 'ErrorBoundary.jsx', code: `import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return <p role="alert">Something broke.</p>;
    }
    return this.props.children;
  }
}`, notes: [{ line: 3, text: "A class component extends React's Component" }, { line: 4, text: "State is a field read through this.state, not useState" }, { line: 6, text: "React calls this when a child throws; the return value becomes new state" }, { line: 10, text: "A good place to send the error to a logging service" }, { line: 14, text: "render() plays the role of a function component's body" }] },
    { t: 'p', text: "Most teams use the `react-error-boundary` package so they never write that class themselves." },
    { t: 'table', title: 'Class components in older code: the translation', head: ['Class', 'Function component', 'Meaning'], rows: [['`this.props`', 'the props argument', 'Inputs'], ['`this.state`, `this.setState`', '`useState`', 'Memory (`setState` merges objects, `useState` replaces)'], ['`componentDidMount`', '`useEffect(fn, [])`', 'After first appearing'], ['`componentDidUpdate`', '`useEffect(fn, [dep])`', 'After a value changes'], ['`componentWillUnmount`', 'effect cleanup', 'Before removal'], ['`PureComponent`', '`memo`', 'Skip if props are unchanged']] },
    { t: 'p', text: "You do not need to write new classes, but you should be able to read them: many company codebases still have some." },
    { t: 'code', lang: 'jsx', title: 'Boundary + Suspense layered', code: "import { ErrorBoundary } from 'react-error-boundary';\nimport { Suspense } from 'react';\n\nfunction Fallback({ error, resetErrorBoundary }) {\n  return (\n    <div role=\"alert\">\n      <p>Something broke: {error.message}</p>\n      <button onClick={resetErrorBoundary}>Try again</button>\n    </div>\n  );\n}\n\n<ErrorBoundary FallbackComponent={Fallback}>\n  <Suspense fallback={<Spinner />}>\n    <Dashboard />\n  </Suspense>\n</ErrorBoundary>", notes: [{ line: 13, text: "Catches render errors in everything below (not event handlers or timers)" }, { line: 14, text: "Shows a fallback while a child 'suspends', meaning it is still waiting for code or data" }] },
    { t: 'callout', kind: 'info', title: 'What boundaries do NOT catch', text: "Errors in event handlers (use try/catch), in async code like `setTimeout` or promises (catch and set state), and in server-side rendering. A rejected promise reaches a boundary only if React itself is handling it: through `use()`, an Action (both in the React 19 lecture) or a Suspense-enabled library." },

    { t: 'h', text: 'Routing with React Router' },
    { t: 'p', text: "React has no built-in router. A **single-page app** (SPA) loads one HTML page and swaps components when the URL changes, using the browser's History API, so there is no full reload. **React Router** is the most widely used library for this. Version 8 came out in June 2026. Install it with `npm install react-router` (version 8 needs a recent Node 22 or newer, and React 19.2.7 or newer)." },
    { t: 'table', title: 'Three ways to use React Router', head: ['Mode', 'You write', 'Choose it for'], rows: [['Declarative', '`<BrowserRouter>` and `<Routes>`', 'Simple apps that only need URL matching'], ['Data', '`createBrowserRouter([...])`', 'Apps that load and save data per route'], ['Framework', 'Its Vite plugin and route files', 'Full-stack apps (the successor to Remix)']] },
    { t: 'code', lang: 'jsx', title: 'The simplest setup (declarative mode)', code: `import { BrowserRouter, Routes, Route, Link } from 'react-router';

export default function App() {
  return (
    <BrowserRouter>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>

      <Routes>
        <Route path="/" element={<h1>Home page</h1>} />
        <Route path="/about" element={<h1>About page</h1>} />
        <Route path="*" element={<h1>Not found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}`, notes: [{ line: 5, text: "Watches the URL for everything inside it" }, { line: 7, text: "Link changes the URL without reloading the page" }, { line: 11, text: "Show this element when the path matches" }] },
    { t: 'p', text: "The rest of this section uses **data mode**. First, how nested routes work: a parent route draws the shared layout, and an `<Outlet />` inside it marks where the child route appears." },
    { t: 'callout', kind: 'info', title: 'Seeing react-router-dom in a tutorial?', text: "Versions 6 and 7 were usually imported from `react-router-dom`. Version 8 removed that package: import from `react-router`, and take `RouterProvider` from `react-router/dom`." },
    { t: 'diagram', kind: 'tree', title: 'Nested routes mirror nested UI', root: { label: 'URL tree', sub: 'path → component', children: [{ label: '/  → <RootLayout />', sub: 'navbar + <Outlet />', tone: 'violet', children: [{ label: 'index → <Home />' }, { label: 'products → <Products />', children: [{ label: ':id → <ProductDetail />', sub: 'useParams().id', tone: 'green' }] }, { label: 'login → <Login />' }, { label: '* → <NotFound />', tone: 'red' }] }] } },
    { t: 'code', lang: 'jsx', title: 'router.jsx (data router)', code: "import {\n  createBrowserRouter, Outlet, NavLink,\n  useParams, useNavigate, Navigate,\n} from 'react-router';\nimport { RouterProvider } from 'react-router/dom';\n\nfunction RootLayout() {\n  return (\n    <>\n      <nav>\n        <NavLink to=\"/\" end>Home</NavLink>\n        <NavLink to=\"/products\">Products</NavLink>\n      </nav>\n      <main><Outlet /></main>\n    </>\n  );\n}\n\nfunction ProductDetail() {\n  const { id } = useParams();\n  const navigate = useNavigate();\n  return (\n    <>\n      <h2>Product #{id}</h2>\n      <button onClick={() => navigate(-1)}>Back</button>\n    </>\n  );\n}\n\nfunction RequireAuth({ children }) {\n  const { user } = useAuth();\n  return user ? children : <Navigate to=\"/login\" replace />;\n}\n\nconst router = createBrowserRouter([\n  {\n    path: '/',\n    element: <RootLayout />,\n    children: [\n      { index: true, element: <Home /> },\n      { path: 'products', element: <Products /> },\n      { path: 'products/:id', element: <ProductDetail /> },\n      { path: 'account', element: <RequireAuth><Account /></RequireAuth> },\n      { path: 'login', element: <Login /> },\n      { path: '*', element: <NotFound /> },\n    ],\n  },\n]);\n\nexport default function App() {\n  return <RouterProvider router={router} />;\n}", notes: [{ line: 1, text: "Everything comes from react-router, except RouterProvider on line 5" }, { line: 11, text: "NavLink adds an active class to the current link. `end` stops '/' matching everything." }, { line: 14, text: "Outlet = where the matching child route renders" }, { line: 20, text: "Dynamic segment :id becomes a param (always a string)" }, { line: 32, text: "Redirect guard. `replace` keeps the login page out of history." }, { line: 40, text: "index route renders at the parent's exact path" }, { line: 45, text: "Catch-all 404" }] },
    { t: 'table', title: 'React Router hooks and components', head: ['API', 'What it does'], rows: [['`<Link to>`', 'Client-side navigation without a page reload (never use a plain `<a>` for internal links)'], ['`<NavLink>`', 'Link that knows if it is active'], ['`useParams()`', 'Dynamic segments: `/products/:id`'], ['`useSearchParams()`', 'Read/write the query string: `?page=2&sort=price`'], ['`useNavigate()`', 'Navigate from code (after login, after submit)'], ['`useLocation()`', 'Current pathname, search, state'], ['`<Outlet />`', 'Render the matched child route inside a layout'], ['`loader` / `action`', 'Data mode: load data before showing a route, handle form submissions on the route']] },
    { t: 'hand', text: "Don't keep filters, page number and sort order in `useState`; keep them in `useSearchParams`. Then the same screen opens after a refresh or when someone shares the link." },
    { t: 'code', lang: 'jsx', title: 'Search params: state that lives in the URL', code: `import { useSearchParams } from 'react-router';

function ProductFilters() {
  const [params, setParams] = useSearchParams();
  const sort = params.get('sort') ?? 'newest';

  return (
    <select
      value={sort}
      onChange={(e) => setParams({ sort: e.target.value })}
    >
      <option value="newest">Newest</option>
      <option value="price">Price</option>
    </select>
  );
}`, notes: [{ line: 5, text: "Values are always strings, or null when missing" }, { line: 10, text: "Updates the URL to ?sort=price and re-renders. This replaces any other params." }] },
    { t: 'p', text: "A **loader** is a function attached to a route. The router runs it first and hands the result to the page. Its partner, **action**, receives form submissions for that route." },
    { t: 'code', lang: 'jsx', title: 'Loader: fetch before the route renders', code: "{\n  path: 'products/:id',\n  loader: async ({ params }) => {\n    const res = await fetch('/api/products/' + params.id);\n    if (!res.ok) throw new Response('Not found', { status: 404 });\n    return res.json();\n  },\n  element: <ProductDetail />,\n  errorElement: <ProductError />,\n}\n\nfunction ProductDetail() {\n  const product = useLoaderData();\n  return <h2>{product.name}</h2>;\n}", notes: [{ line: 3, text: "Runs on navigation, in parallel with other loaders. No render-then-fetch waterfall." }, { line: 5, text: "Throwing renders errorElement" }, { line: 14, text: "Data is ready by the time the component renders" }] },
    { t: 'quiz', q: "Why use <Link> instead of <a href> for internal navigation?", options: ['Links are faster to type', '<a> does a full page reload and loses app state; <Link> uses the History API', '<a> is deprecated', 'Link adds SEO'], answer: 1, why: "A plain anchor makes the browser request a new document. Link intercepts the click and updates the URL and UI client-side." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add `/products` and `/products/:id` routes with a `?q=` search kept in the URL. Correct result: the Back button restores the earlier search, a copied link opens the same view, and a wrong id shows a "not found" message, not a blank screen.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'How do you prevent a race condition when fetching in useEffect?', a: "Abort in cleanup (AbortController) or use an ignore flag; or use TanStack Query which dedupes and handles it." },
      { q: 'Why TanStack Query over useEffect + fetch?', a: "It manages server state: caching, dedupe, background refetch, retries, loading/error state, invalidation and optimistic updates." },
      { q: 'What is the difference between staleTime and gcTime?', a: "staleTime: how long data counts as fresh (no refetch on mount). gcTime (formerly cacheTime): how long unused cache stays in memory before garbage collection (default 5 minutes)." },
      { q: 'How does client-side routing work?', a: "The router listens to the URL via the History API (pushState and popstate), matches it against route config, and renders the matching components without a full reload." },
      { q: 'What does an error boundary catch?', a: "Errors thrown while rendering, in lifecycle methods and constructors of descendant components. Not event handlers, async code or SSR errors." },
    ] },
    { t: 'keypoints', items: ["Model fetch status as loading / error / empty / success", "fetch only rejects on network failure: check res.ok", "TanStack Query owns server state: keys, cache, stale-while-revalidate, mutations + invalidation", "Error boundaries catch render errors; Suspense handles waiting", "React Router: createBrowserRouter, nested routes + Outlet, Link/NavLink, useParams, useSearchParams, loaders", "Keep shareable state (filters, page) in the URL", "Guard routes with a wrapper that redirects with <Navigate replace>"] },
  ],
},
{
  id: 'connect-react-to-api', title: 'Connecting React to Your Own API', minutes: 23, part: 'Part 5 · Real Apps',
  summary: 'The glue of a full stack app: dev proxy, one API client, login that survives refresh, and deployment.',
  blocks: [
    { t: 'p', text: "You can build a React screen and you can build an API. Joining them is where most first projects get stuck: CORS errors, a login that vanishes on refresh, and a deployed app that gets 404 on every request. Here is the whole path, once, done properly." },
    { t: 'diagram', kind: 'graph', title: 'Same code, two setups', nodes: [
      { id: 'b', label: 'Browser', x: 8, y: 50, tone: 'cyan' },
      { id: 'v', label: 'Vite dev server :5173', x: 45, y: 20, tone: 'violet' },
      { id: 'e', label: 'Express API :3000', x: 85, y: 20, tone: 'green' },
      { id: 'p', label: 'Express (build + API)', x: 55, y: 80, tone: 'amber' },
    ], edges: [
      { from: 'b', to: 'v', label: 'development', directed: true },
      { from: 'v', to: 'e', label: 'proxies /api', directed: true },
      { from: 'b', to: 'p', label: 'production', directed: true },
    ], caption: 'In both setups the browser sees one origin, so requests to /api need no CORS rules and cookies just work.' },

    { t: 'p', text: 'In plain words: React runs in the visitor’s browser. Your API runs on a server. The only link between them is HTTP requests carrying JSON. React never touches the database, and the server never touches your components.' },
    { t: 'diagram', kind: 'flow', direction: 'row', title: 'One screen of data, end to end', steps: [
      { label: 'Component', sub: 'asks for todos', tone: 'cyan' },
      { label: 'fetch /api/todos', sub: 'with the cookie', tone: 'violet' },
      { label: 'Express route', sub: 'checks who you are', tone: 'amber' },
      { label: 'Database', sub: 'your rows only', tone: 'green' },
      { label: 'JSON back', sub: 'state updates, screen redraws', tone: 'pink' },
    ] },
    { t: 'h', text: 'Step 1: the development proxy' },
    { t: 'p', text: "In development you run two servers on two ports, which the browser treats as two **origins**. Tell Vite to forward anything starting with `/api` to your backend, and always use relative URLs in React." },
    { t: 'code', lang: 'js', title: 'vite.config.js', code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});

// in React, always relative:
// fetch('/api/todos')      not      fetch('http://localhost:3000/api/todos')`, notes: [
      { line: 7, text: 'The proxy exists only in the dev server. It does nothing in the production build' },
      { line: 8, text: 'The request keeps its path: /api/todos reaches Express as /api/todos' },
      { line: 14, text: 'A hard-coded localhost URL is the most common reason a deployed app shows no data' },
    ] },
    { t: 'callout', kind: 'info', title: 'When the API lives on another domain', text: "Then CORS is needed. The server must allow your exact origin and set `credentials: true`, and React must send `credentials: 'include'`. A wildcard `*` origin is rejected by browsers when credentials are included." },

    { t: 'h3', text: 'What CORS actually checks' },
    { t: 'p', text: 'An **origin** is scheme + host + port. A browser will not let a page on one origin read replies from another unless that other server says it may, using response headers. For a request such as a JSON `POST`, the browser first sends a **preflight**: an `OPTIONS` request that asks for permission.' },
    { t: 'diagram', kind: 'seq', title: 'Preflight, then the real request', actors: ['Page on app.com', 'API on api.app.com'], messages: [
      { from: 0, to: 1, text: 'OPTIONS /todos (Origin: https://app.com)' },
      { from: 1, to: 0, text: 'Allow-Origin: https://app.com, Allow-Credentials: true', dashed: true },
      { from: 0, to: 1, text: 'POST /todos + cookie' },
      { from: 1, to: 0, text: '201 (same Allow-Origin headers)', dashed: true },
    ] },
    { t: 'code', lang: 'js', title: 'Server side, only for the two-domain setup (npm i cors)', code: `import cors from 'cors';

app.use(cors({
  origin: 'https://app.example.com',
  credentials: true,
}));`, notes: [
      { line: 3, text: 'Register before your routes, so preflights are answered' },
      { line: 4, text: 'One exact origin: no trailing slash, never * with cookies' },
      { line: 5, text: 'Allows the browser to send and accept cookies' },
    ] },
    { t: 'h', text: 'Step 2: one API client' },
    { t: 'p', text: "Do not repeat headers and error handling in twenty components. Write one small function and let every feature use it." },
    { t: 'code', lang: 'js', title: 'src/lib/api.js', code: `export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function api(path, { body, headers, ...options } = {}) {
  const res = await fetch('/api' + path, {
    credentials: 'include',
    ...options,
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: body && JSON.stringify(body),
  });

  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data?.error ?? res.statusText);
  return data;
}

// usage
// await api('/todos');
// await api('/todos', { method: 'POST', body: { title: 'Ship it' } });
// await api('/todos/7', { method: 'DELETE' });`, notes: [
      { line: 10, text: 'Send cookies. Same-origin requests do this anyway; cross-origin ones need it' },
      { line: 19, text: '204 No Content has no body, so parsing JSON would fail' },
      { line: 21, text: 'A proxy error page is HTML, not JSON. Do not let parsing hide the real status' },
      { line: 22, text: 'fetch does not reject on 404 or 500, so you turn it into an error yourself' },
    ] },
    { t: 'hand', text: "Many teams use axios with interceptors for this. The idea is identical: one place for base URL, credentials and errors." },
    { t: 'quiz', q: 'Your React app calls `fetch("http://localhost:3000/api/users")`. It works on your laptop but not after deployment. Why?', options: ['fetch cannot be used in production builds', 'The build step removes network calls', 'Express blocks all deployed requests', 'In the visitor\'s browser, localhost means the visitor\'s own computer'], answer: 3, why: 'The code runs in the visitor\'s browser. Use a relative URL such as /api/users, or a configured public API address.' },

    { t: 'h3', text: 'A screen that reads and writes' },
    { t: 'code', lang: 'jsx', title: 'Todos.jsx', code: `import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './lib/api';

export function Todos() {
  const qc = useQueryClient();
  const todos = useQuery({ queryKey: ['todos'], queryFn: () => api('/todos') });
  const add = useMutation({
    mutationFn: (title) => api('/todos', { method: 'POST', body: { title } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),
  });

  function handleSubmit(formData) {
    add.mutate(formData.get('title'));
  }

  if (todos.isPending) return <p>Loading...</p>;
  if (todos.isError) return <p role="alert">{todos.error.message}</p>;

  return (
    <>
      <form action={handleSubmit}>
        <input name="title" required />
        <button disabled={add.isPending}>Add</button>
      </form>
      {add.isError && <p role="alert">{add.error.message}</p>}
      <ul>
        {todos.data.map((t) => <li key={t.id}>{t.title}</li>)}
      </ul>
    </>
  );
}`, notes: [
      { line: 6, text: 'The key names this data in the cache' },
      { line: 9, text: 'After saving, fetch the list again' },
      { line: 16, text: 'Every request has three outcomes: waiting, failed, done. Render all three' },
      { line: 23, text: 'Blocks a double click while saving' },
    ] },
    { t: 'steps', items: [
      { title: 'Type "Milk" and press Add', text: 'The form calls `handleSubmit` with the field values.' },
      { title: 'Mutation starts', text: '`add.isPending` is true, so the button is disabled. `POST /api/todos` with `{"title":"Milk"}` goes out.' },
      { title: 'Server answers 201', text: '`onSuccess` marks `["todos"]` as out of date.' },
      { title: 'List is fetched again', text: '`GET /api/todos` returns the new row, React draws it, the button is enabled.' },
    ] },
    { t: 'h', text: 'Step 3: login that survives a refresh' },
    { t: 'p', text: "React state is wiped on every reload. With a session or token in an **httpOnly cookie**, the browser still has the proof of login, so when the app starts you simply ask the server: who am I?" },
    { t: 'diagram', kind: 'seq', title: 'Login, then reload', actors: ['React', 'API'], messages: [
      { from: 0, to: 1, text: 'POST /api/auth/login (email, password)' },
      { from: 1, to: 0, text: '200 + Set-Cookie (httpOnly)', dashed: true },
      { from: 0, to: 1, text: 'page reloaded: GET /api/auth/me (cookie sent automatically)' },
      { from: 1, to: 0, text: '200 user, or 401 not logged in', dashed: true },
    ] },
    { t: 'code', lang: 'jsx', title: 'The current user with TanStack Query', code: `import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Navigate, Outlet } from 'react-router';
import { api } from './lib/api';

export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: () =>
      api('/auth/me').catch((err) => {
        if (err.status === 401) return null;
        throw err;
      }),
    staleTime: 5 * 60_000,
  });
}

export function useLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body) => api('/auth/login', { method: 'POST', body }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['me'] }),
  });
}

export function ProtectedRoutes() {
  const { data: user, isPending, isError } = useMe();
  if (isPending) return <p>Loading...</p>;
  if (isError) return <p role="alert">Cannot reach the server.</p>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}`, notes: [
      { line: 10, text: 'Not logged in is a normal answer, not a failure to retry' },
      { line: 21, text: 'Ask the server again; the new cookie is already stored' },
      { line: 27, text: 'Without this wait, a logged-in user is bounced to /login on every refresh' },
      { line: 29, text: 'Use as a parent route: its children render in the Outlet' },
    ] },
    { t: 'callout', kind: 'warn', title: 'Hiding a button is not security', text: "`ProtectedRoutes` improves the experience. Anyone can still call your API directly, so every endpoint must check the user and their permissions on the **server**." },
    { t: 'analogy', title: 'A wristband at an event', text: "The cookie is a wristband you cannot read or edit. The browser wears it on every visit to the same site. Your React app does not hold the wristband; it only asks the gate, \"what name is on it?\"" },

    { t: 'h3', text: 'The server side of that login' },
    { t: 'p', text: 'The three endpoints React relies on are short. This version uses `express-session`, which keeps the session on the server and gives the browser only an id.' },
    { t: 'code', lang: 'js', title: 'routes/auth.js', code: `import { Router } from 'express';
import session from 'express-session';
import bcrypt from 'bcrypt';

const router = Router();
router.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production' },
}));

router.post('/auth/login', async (req, res, next) => {
  const user = await users.findByEmail(req.body.email);
  const ok = user && await bcrypt.compare(req.body.password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Wrong email or password' });
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.userId = user.id;
    res.status(204).end();
  });
});

router.get('/auth/me', async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ error: 'Not logged in' });
  const user = await users.findById(req.session.userId);
  res.json({ id: user.id, name: user.name });
});

router.post('/auth/logout', (req, res) => {
  req.session.destroy(() => res.status(204).end());
});

export default router;`, notes: [
      { line: 10, text: 'httpOnly: page JavaScript cannot read the cookie' },
      { line: 18, text: 'A fresh session id at login stops an attacker planting one in advance' },
      { line: 20, text: 'This is the login. express-session sends the cookie by itself' },
      { line: 28, text: 'Return only what the screen needs, never the password hash' },
    ] },
    { t: 'callout', kind: 'warn', title: 'Before real users', text: 'Your todo routes need the session too, so in a full app move `app.use(session(...))` into `server.js`, above the API router. The default session store lives in memory: logins vanish on restart and do not work across several servers. Use a Redis or database store. `users` stands for your own data code. Also add rate limiting, and behind a hosting proxy set `app.set("trust proxy", 1)` or the secure cookie is never sent. After logout, call `qc.clear()` so the next person on this browser does not see cached data.' },
    { t: 'table', title: 'Cookie settings and what they protect', head: ['Setting', 'Effect', 'Guards against'], rows: [
      ['`httpOnly`', 'JavaScript cannot read the cookie', 'Token theft through XSS'],
      ['`secure`', 'Sent only over HTTPS', 'Sniffing on the network'],
      ['`sameSite: "lax"`', 'Not sent with cross-site POST requests', 'Most CSRF attacks'],
      ['`maxAge`', 'The browser deletes it after this time', 'A login that lasts forever on a shared computer'],
    ] },
    { t: 'h', text: 'Step 4: ship it as one app' },
    { t: 'p', text: "`npm run build` turns React into static files in `dist`. The simplest deployment lets Express serve them next to the API." },
    { t: 'code', lang: 'js', title: 'server.js: serve the build and the API', code: `import express from 'express';
import path from 'node:path';
import apiRouter from './routes/index.js';

const app = express();
const dist = path.resolve('client/dist');

app.use(express.json());
app.use('/api', apiRouter);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

app.use(express.static(dist));
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(process.env.PORT ?? 3000);`, notes: [
      { line: 10, text: 'Unknown API paths must return JSON 404, not your HTML page' },
      { line: 12, text: 'Real files (JS, CSS, images) are served first' },
      { line: 13, text: 'Express 5 syntax for "any path", so refreshing /todos/7 loads the app and React Router takes over' },
    ] },
    { t: 'table', title: 'When it does not work', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['CORS error in the console', 'React calls another origin', 'Use the proxy in development, or configure CORS on the server'],
      ['Unexpected token "<" while parsing JSON', 'You got HTML (wrong URL or the fallback page)', 'Check the request URL in the Network tab'],
      ['Logged in, but next request gets 401', 'Cookie not stored or not sent', 'Check `credentials`, `Secure`, `SameSite` and the cookie in DevTools'],
      ['404 when refreshing a page', 'Host does not fall back to index.html', 'Add the catch-all route or host rewrite'],
      ['Old data after saving', 'Cache not invalidated', 'Invalidate the query after the mutation'],
    ] },
    { t: 'hand', text: "Open the Network tab before you change code. Method, URL, status, request body: those four facts solve most of these in a minute." },
    { t: 'quiz', q: 'After a page refresh, your app briefly shows the login screen to a logged-in user, then they stay there. What is the usual cause?', options: ['The cookie expires on every reload', 'The route guard redirects before the "who am I" request has finished', 'React Router cannot read cookies', 'The proxy deletes cookies on reload'], answer: 1, why: 'While the request is pending, the user is unknown, not logged out. Show a loading state and redirect only once you have an answer.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Join your todo API to a Vite app. Correct result: in the Network tab every request goes to `localhost:5173/api/...` with no CORS error; adding a todo shows a `POST` followed by a `GET`; refreshing keeps you logged in; and stopping the API shows your error message, not a blank page.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'How does your React app talk to your backend in development and in production?', a: 'In development the Vite proxy forwards /api to the Express server. In production either Express serves the built files and the API from one origin, or the two are on separate domains with CORS configured for the exact frontend origin.' },
      { q: 'How do you keep a user logged in after a refresh?', a: 'The server sets an httpOnly cookie. On startup the app requests the current user, shows a loading state, then renders either the protected screens or the login page.' },
      { q: 'Why prefer an httpOnly cookie to localStorage for the token?', a: 'Page scripts cannot read an httpOnly cookie, so injected script cannot copy it. Cookies are sent automatically, so you also need CSRF protection such as SameSite and, where needed, a CSRF token.' },
    ] },
    { t: 'keypoints', items: [
      'Use relative /api URLs; let the Vite proxy handle development',
      'One API client: credentials, JSON, error status',
      'On load, ask the server who the user is; wait before redirecting',
      'Route guards are for experience; the server enforces security',
      'In production serve dist with a fallback to index.html, keeping API 404s as JSON',
    ] },
  ],
},
{
  id: 'react-19', title: 'React 19: Actions, use() & Server Components', minutes: 27, part: 'Part 6 · Modern React',
  summary: 'Actions, useActionState, useFormStatus, useOptimistic, use(), document metadata, and what Server Components really are.',
  blocks: [
    { t: 'h', text: "What's new in React 19 (and 19.2)" },
    { t: 'p', text: "React 19 became stable in December 2024. Then came 19.1 and 19.2 in 2025, and 19.3 in September 2026. The big theme: **saving data and other async work** get built-in support, so you stop hand-writing pending, error and optimistic state." },
    { t: 'table', title: 'React 19 at a glance', head: ['Feature', 'What it solves'], rows: [['**Actions** (`<form action={fn}>`)', 'Async functions as form handlers, with pending tracking and form reset'], ['`useActionState`', 'State returned by an action (result, validation errors) plus pending flag'], ['`useFormStatus`', 'Child components read the parent form\'s pending state (from `react-dom`)'], ['`useOptimistic`', 'Show the expected result instantly while the request is in flight'], ['`use(promise or context)`', 'Read a promise (with Suspense) or context, even after conditions'], ['`ref` as a prop', 'No more `forwardRef`; ref cleanup functions'], ['`<Context value>`', 'Context itself is the provider'], ['Metadata tags', '`<title>`, `<meta>`, `<link>` rendered anywhere get hoisted to `<head>`'], ['Stylesheet and script support', '`<link rel="stylesheet" precedence>` ordering, async scripts dedupe'], ['Better errors and hydration messages', 'One clear diff instead of walls of warnings'], ['Server Components and Server Functions', 'Stable for frameworks to build on (Next.js App Router, etc.)'], ['`<Activity>`, `useEffectEvent` (19.2)', 'Hide UI while keeping its state; non-reactive effect logic'], ['`<ViewTransition>`, Fragment refs (19.3)', 'Animate UI changes; get a ref to a group of elements without a wrapper']] },

    { t: 'analogy', title: 'A waiter who keeps you informed', text: 'Before Actions you tracked "order sent", "still cooking" and "kitchen error" yourself with three pieces of state. An Action is a waiter who does that tracking and just tells you the current status.' },
    { t: 'h', text: 'Actions and useActionState' },
    { t: 'p', text: "An **Action** is a function, usually async, that runs inside a transition (the non-urgent updates from the performance lecture). Passing a function to `<form action={...}>` does that automatically: React calls it with the form's `FormData` and resets the form afterwards. `useActionState` keeps the result in state and tells you when it is pending." },
    { t: 'code', lang: 'jsx', title: 'Signup with an Action', code: "import { useActionState } from 'react';\nimport { useFormStatus } from 'react-dom';\n\nasync function signupAction(prevState, formData) {\n  const email = formData.get('email');\n  const res = await fetch('/api/signup', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ email }),\n  });\n  if (!res.ok) return { error: 'Email already used' };\n  return { error: null, done: true };\n}\n\nfunction SubmitButton() {\n  const { pending } = useFormStatus();\n  return <button disabled={pending}>{pending ? 'Saving...' : 'Sign up'}</button>;\n}\n\nexport default function Signup() {\n  const [state, formAction, isPending] = useActionState(signupAction, { error: null });\n\n  return (\n    <form action={formAction}>\n      <input name=\"email\" type=\"email\" required />\n      <SubmitButton />\n      {state.error && <p role=\"alert\">{state.error}</p>}\n      {state.done && <p>Check your inbox!</p>}\n    </form>\n  );\n}", notes: [{ line: 4, text: "Receives the previous state first, then FormData. No e.preventDefault, no useState per field." }, { line: 11, text: "Return the new state: errors become data, not exceptions" }, { line: 16, text: "Must be rendered INSIDE the <form>: it reads the nearest parent form's status" }, { line: 21, text: "[state, wrappedAction, pending]. Uncontrolled inputs, values read from FormData." }, { line: 24, text: "Pass the wrapped action to the form" }] },
    { t: 'callout', kind: 'info', title: 'Form reset behaviour', text: "When a form action finishes, React resets the uncontrolled fields, **even if you returned a validation error**. To keep what the user typed, return it in your state and use `defaultValue={state.email}`. If the action throws instead, the error goes to the nearest error boundary." },

    { t: 'h', text: 'useOptimistic: feel instant' },
    { t: 'p', text: "Users hate waiting for a round trip just to see their own like or message. An **optimistic update** shows the expected result immediately. `useOptimistic` gives you a temporary copy of your state for that, which lasts only while the Action runs. Then the real state shows again." },
    { t: 'diagram', kind: 'seq', title: 'Optimistic update timeline', actors: ['User', 'UI (optimistic state)', 'Server'], messages: [{ from: 0, to: 1, text: 'click Like' }, { from: 1, to: 1, text: 'show liked instantly (pending)', dashed: true }, { from: 1, to: 2, text: 'POST /like' }, { from: 2, to: 1, text: 'success: real state matches', dashed: true }, { from: 2, to: 1, text: 'or failure: rolls back to old state', dashed: true }] },
    { t: 'hand', text: 'An optimistic update is a pencil sketch drawn over the real page. You see it at once. When the server work finishes, the sketch is rubbed out and the real state shows. So if you did not update the real state, because the request failed, the sketch simply vanishes.' },
    { t: 'code', lang: 'jsx', title: 'Optimistic todo list', code: `import { startTransition, useOptimistic, useState } from 'react';

export default function Todos({ initial, saveTodo }) {
  const [todos, setTodos] = useState(initial);
  const [error, setError] = useState('');
  const [shown, addOptimistic] = useOptimistic(
    todos,
    (current, draft) => [...current, { ...draft, sending: true }]
  );

  async function addAction(formData) {
    const text = formData.get('text');
    addOptimistic({ id: crypto.randomUUID(), text });
    try {
      const saved = await saveTodo(text);
      startTransition(() => {
        setTodos((prev) => [...prev, saved]);
        setError('');
      });
    } catch {
      startTransition(() => setError('Could not save'));
    }
  }

  return (
    <>
      <ul>
        {shown.map((t) => (
          <li key={t.id} style={{ opacity: t.sending ? 0.5 : 1 }}>
            {t.text}
          </li>
        ))}
      </ul>
      {error && <p role="alert">{error}</p>}
      <form action={addAction}>
        <input name="text" required />
        <button>Add</button>
      </form>
    </>
  );
}`, notes: [{ line: 6, text: "Takes the real state and a pure function that builds the temporary view" }, { line: 13, text: "Appears at once, marked as sending" }, { line: 16, text: "State set after an await must be wrapped in startTransition again" }, { line: 20, text: "Catch expected failures. The temporary item disappears when the Action ends." }, { line: 29, text: "Dim unsaved items so the user can tell" }] },

    { t: 'h', text: 'use(): read a promise or context during render' },
    { t: 'p', text: "`use` is not a regular hook: it can be called inside `if` and loops. Give it a **promise** and React suspends the component until it resolves (showing the nearest `<Suspense>` fallback); a rejected promise goes to the nearest error boundary. Give it a **context** and it reads it, but allowed after early returns." },
    { t: 'code', lang: 'jsx', title: 'use() with a cached promise', code: `import { use, Suspense } from 'react';

const cache = new Map();

function getComments(id) {
  if (!cache.has(id)) cache.set(id, fetchComments(id));
  return cache.get(id);
}

function Comments({ id }) {
  const comments = use(getComments(id));
  return comments.map((c) => <p key={c.id}>{c.text}</p>);
}

export function Post({ id }) {
  return (
    <Suspense fallback={<p>Loading comments...</p>}>
      <Comments id={id} />
    </Suspense>
  );
}`, notes: [{ line: 6, text: "The same promise for the same id on every render. fetchComments is your own request function." }, { line: 11, text: "Waits (suspends) until the promise is ready, then returns its value" }, { line: 17, text: "Shown while the promise is pending" }] },
    { t: 'callout', kind: 'warn', title: 'use() is not an easy fetch replacement on the client', text: "A new promise on every render means React waits forever. The tiny cache above shows the idea but never refreshes or removes entries. In real apps the promise comes from a framework, a router loader or a data library." },
    { t: 'h3', text: 'Smaller wins' },
    { t: 'codetabs', tabs: [
      { label: 'Metadata', lang: 'jsx', code: "function BlogPost({ post }) {\n  return (\n    <article>\n      <title>{post.title}</title>\n      <meta name=\"description\" content={post.summary} />\n      <h1>{post.title}</h1>\n    </article>\n  );\n}", notes: [{ line: 4, text: "React hoists these into <head>. No react-helmet needed for basic cases." }] },
      { label: 'ref cleanup', lang: 'jsx', code: "<div\n  ref={(node) => {\n    const obs = new ResizeObserver(() => {});\n    obs.observe(node);\n    return () => obs.disconnect();   // new in 19\n  }}\n/>", notes: [{ line: 5, text: "Ref callbacks can return a cleanup function, like effects" }] },
      { label: 'Activity (19.2)', lang: 'jsx', code: "import { Activity } from 'react';\n\n<Activity mode={tab === 'inbox' ? 'visible' : 'hidden'}>\n  <Inbox />\n</Activity>", notes: [{ line: 3, text: "Hidden = removed from view but state and DOM are kept, and effects are cleaned up. Great for tabs and back navigation." }] },
      { label: 'ViewTransition (19.3)', lang: 'jsx', code: `import { startTransition, ViewTransition } from 'react';

function open() {
  startTransition(() => setShowDetails(true));
}

{showDetails && (
  <ViewTransition>
    <Details />
  </ViewTransition>
)}`, notes: [{ line: 4, text: "Only transition-style updates animate" }, { line: 8, text: "A soft cross-fade by default; customise it with CSS" }] },
    ] },

    { t: 'h', text: 'Server Components: the big idea' },
    { t: 'p', text: "So far every component you wrote ran in the browser. Some apps also do **server-side rendering** (SSR): the server builds the HTML first so the page shows sooner, then the browser downloads the same components and attaches them to that HTML, a step called **hydration**. **React Server Components (RSC)** are components that run **only on the server**, at build time or per request. Their code and dependencies never ship to the client." },
    { t: 'diagram', kind: 'layers', title: 'Two kinds of components', layers: [{ label: 'Server Component (default in Next.js App Router)', sub: 'async, can await DB / fs / secrets. No state, no effects, no event handlers. Zero JS sent.', tone: 'violet' }, { label: "Client Component ('use client')", sub: 'useState, useEffect, onClick, browser APIs. Rendered on server for first HTML, then hydrated.', tone: 'cyan' }, { label: 'Server Function (\'use server\')', sub: 'Runs on the server, called from the client. Used as a form action it is a Server Action.', tone: 'amber' }] },
    { t: 'hand', text: 'A **Server Component** is cooked in the restaurant kitchen: you receive the dish, never the recipe or the knives. A **Client Component** is a meal kit sent to your table: its code travels to the browser so it can respond to clicks. Only send a kit where you need to interact.' },
    { t: 'code', lang: 'jsx', title: 'A server component using a client component', code: "// app/products/page.jsx  (Server Component by default)\nimport { db } from '@/lib/db';\nimport AddToCart from './AddToCart';\n\nexport default async function ProductsPage() {\n  const products = await db.product.findMany();   // runs on server only\n\n  return (\n    <ul>\n      {products.map((p) => (\n        <li key={p.id}>\n          {p.name} - ₹{p.price}\n          <AddToCart productId={p.id} />\n        </li>\n      ))}\n    </ul>\n  );\n}\n\n// app/products/AddToCart.jsx\n'use client';\nimport { useState } from 'react';\n\nexport default function AddToCart({ productId }) {\n  const [added, setAdded] = useState(false);\n  return <button onClick={() => setAdded(true)}>{added ? 'Added' : 'Add'}</button>;\n}", notes: [{ line: 5, text: "Components can be async. Direct DB access, no API layer needed." }, { line: 6, text: "Secrets and the db driver stay on the server and never reach the bundle" }, { line: 13, text: "Server component renders a client component and passes serialisable props" }, { line: 21, text: "'use client' marks the boundary: this file and everything it imports ships to the browser" }] },
    { t: 'table', title: 'Server vs Client components', head: ['', 'Server Component', 'Client Component'], rows: [['Runs on', 'Server only', 'Server (first HTML) + browser (hydrate)'], ['State, effects, event handlers', 'No', 'Yes'], ['Browser APIs (`window`, `localStorage`)', 'No', 'Yes'], ['Direct DB / filesystem / secrets', 'Yes', 'Never'], ['Adds to JS bundle', 'No', 'Yes'], ['Can import the other kind', 'Can render Client Components', 'Can receive Server Components as `children`'], ['Props must be', 'n/a', 'Serialisable (no functions, class instances) when coming from a server component']] },
    { t: 'hand', text: "To use Server Components you need a framework that supports them, such as the Next.js App Router. React Router's support is still marked unstable. A plain Vite app does not run them." },
    { t: 'code', lang: 'js', title: 'A Server Function', code: `// actions.js
'use server';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';

export async function createTodo(formData) {
  const user = await requireUser();
  const text = String(formData.get('text') ?? '').trim();
  if (!text) return;

  await db.todo.create({ data: { text, userId: user.id } });
}

// In a component: <form action={createTodo}>`, notes: [{ line: 2, text: "'use server' marks these exports as callable from the client. It does NOT mark a Server Component." }, { line: 7, text: "Anyone can call this over the network: check who they are" }, { line: 8, text: "And validate every input" }] },
    { t: 'callout', kind: 'warn', title: 'Keep server packages patched', text: "A critical security flaw in React Server Components was fixed in December 2025. If you use a framework with RSC, update it and React promptly when security releases appear." },
    { t: 'callout', kind: 'info', title: 'SSR vs RSC, not the same thing', text: "**SSR** renders HTML on the server, then the full component code ships and hydrates in the browser. **RSC** components never hydrate or ship at all. A real app typically combines both: RSC for data-heavy static parts, Client Components for interactivity, SSR for fast first paint." },
    { t: 'quiz', q: "Which component can read process.env.DB_PASSWORD safely?", options: ['Client Component with useEffect', "A component marked 'use client'", 'A Server Component', 'Any component using useMemo'], answer: 2, why: "Server Components run only on the server and are never sent to the browser. Anything in a client component can leak into the bundle." },
    { t: 'quiz', q: "What does useOptimistic do when the async action fails?", options: ['Keeps showing the optimistic value forever', 'Reverts to the real state when the transition ends', 'Throws and crashes the app', 'Retries automatically'], answer: 1, why: "The optimistic value only lives while the action is pending. After it settles, React shows the actual state, so a failure naturally reverts." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Rebuild a "post comment" form with `useActionState` and `useOptimistic`. Make the fake server wait one second and fail when the text is empty. Correct result: the comment appears at once in a faded style, the button is disabled while sending, and a failure shows the message and removes the temporary comment.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: "What's new in React 19?", a: "Actions and useActionState/useFormStatus/useOptimistic, the use() API, ref as a prop, Context as provider, document metadata and resource hoisting, better error reporting, and stable Server Components and Server Functions." },
      { q: 'What is a Server Component?', a: "A component that renders only on the server, can be async and access backend resources directly, and sends no JS to the client. It cannot use state, effects or event handlers." },
      { q: "What does 'use client' do?", a: "Marks a module as the boundary where the client bundle starts. The file and everything it imports become Client Components." },
      { q: 'How is use() different from other hooks?', a: "It can be called conditionally and in loops, and it reads promises (suspending) or context." },
      { q: 'What is hydration?', a: "Attaching event listeners and state to server-rendered HTML in the browser by re-running component code and matching it with the existing DOM. Mismatches between server and client output cause hydration errors." },
    ] },
    { t: 'keypoints', items: ["Actions run in a transition; <form action> gives you FormData, pending tracking and reset", "useActionState returns [state, action, isPending]; useFormStatus reads the parent form's pending flag", "useOptimistic shows expected state immediately and reverts to real state when the action ends", "use() reads promises and context, can be conditional; promises must be stable", "ref is a plain prop, <Context value> is a provider, <title>/<meta> hoist to <head>", "Server Components run on the server only, ship no JS, can be async", "'use client' marks the client boundary; 'use server' marks Server Functions, which you must secure like any API", "RSC needs a framework such as Next.js; it is different from SSR"] },
  ],
},
{
  id: 'structure-patterns-testing', title: 'Project Structure, Patterns & Testing', minutes: 30, part: 'Part 7 · Shipping',
  summary: 'Folder structure, patterns, portals, TypeScript basics, accessibility, testing, and building for production.',
  blocks: [
    { t: 'h', text: 'Structuring a React project' },
    { t: 'p', text: "There is no official folder layout. (File names below end in `.tsx` and `.ts`, which are TypeScript; in a JavaScript project they are `.jsx` and `.js`.) The mistake is organising by *file type* (`components/`, `hooks/`, `utils/` holding hundreds of unrelated files). It works for week one and hurts by month three. Organise by **feature**, and keep truly shared stuff in a small `shared/` area." },
    { t: 'diagram', kind: 'tree', title: 'Feature-based structure', root: { label: 'src/', children: [{ label: 'app/', sub: 'providers, router, root layout', tone: 'violet', children: [{ label: 'App.tsx' }, { label: 'router.tsx' }, { label: 'providers.tsx' }] }, { label: 'features/', sub: 'one folder per domain', tone: 'green', children: [{ label: 'cart/', children: [{ label: 'CartPage.tsx' }, { label: 'useCart.ts' }, { label: 'cartApi.ts' }, { label: 'cart.test.tsx' }] }, { label: 'auth/', children: [{ label: 'LoginForm.tsx' }, { label: 'AuthContext.tsx' }] }] }, { label: 'shared/', sub: 'reusable across features', tone: 'cyan', children: [{ label: 'ui/', sub: 'Button, Modal, Input' }, { label: 'hooks/', sub: 'useDebounce...' }, { label: 'lib/', sub: 'api client, formatters' }] }] }, caption: "Rule: features may import from shared/, never from each other's internals. Keep related code together; delete a feature by deleting a folder." },
    { t: 'table', title: 'Where should this go?', head: ['Code', 'Place'], rows: [['Used by one component only', 'Same file or sibling file. Don\'t extract early.'], ['Used across one feature', 'Inside that feature folder'], ['Generic UI (Button, Modal)', '`shared/ui`'], ['API calls', 'A `featureApi.ts` that returns data; components never write raw `fetch` URLs'], ['Constants, types', 'Next to the code that owns them'], ['Global providers (Router, QueryClient, Auth)', '`app/providers`']] },
    { t: 'hand', text: "Rule of three: move something into a shared folder only when it is used in three places. Copying first is fine; a wrong abstraction is expensive." },

    { t: 'analogy', title: 'A tidy workshop', text: 'Organising by file type is one drawer for all screws and another for all manuals. Organising by feature is one box per project with its screws and manual together. When you work on the cart, everything about the cart is in one place.' },
    { t: 'h', text: 'Patterns that keep components clean' },
    { t: 'cards', items: [
      { title: 'Container / presentational', text: "Split data logic from visuals. Today a custom hook usually plays the container role, and the component just renders." },
      { title: 'Compound components', text: "A set of components sharing hidden state through Context: `<Tabs><Tabs.Tab/><Tabs.Panel/></Tabs>`." },
      { title: 'Controlled and uncontrolled API', text: "Let consumers pass `value/onChange` or just `defaultValue`. Same as native inputs." },
      { title: 'Hooks over HOCs & render props', text: "A **higher-order component** (HOC) is a function that takes a component and returns a new one. Custom hooks replaced most HOCs and render props." },
    ] },
    { t: 'code', lang: 'jsx', title: 'Compound component: Tabs', code: "import { createContext, useContext, useState } from 'react';\n\nconst TabsContext = createContext(null);\n\nexport function Tabs({ defaultValue, children }) {\n  const [active, setActive] = useState(defaultValue);\n  return (\n    <TabsContext value={{ active, setActive }}>\n      <div className=\"tabs\">{children}</div>\n    </TabsContext>\n  );\n}\n\nTabs.Tab = function Tab({ value, children }) {\n  const { active, setActive } = useContext(TabsContext);\n  return (\n    <button\n      role=\"tab\"\n      aria-selected={active === value}\n      onClick={() => setActive(value)}\n    >\n      {children}\n    </button>\n  );\n};\n\nTabs.Panel = function Panel({ value, children }) {\n  const { active } = useContext(TabsContext);\n  return active === value ? <div role=\"tabpanel\">{children}</div> : null;\n};\n\n// usage: consumer decides layout, parent shares state invisibly\n<Tabs defaultValue=\"code\">\n  <Tabs.Tab value=\"code\">Code</Tabs.Tab>\n  <Tabs.Tab value=\"preview\">Preview</Tabs.Tab>\n  <Tabs.Panel value=\"code\">...</Tabs.Panel>\n  <Tabs.Panel value=\"preview\">...</Tabs.Panel>\n</Tabs>", notes: [{ line: 8, text: "Shared state lives in the parent; children read it via context" }, { line: 14, text: "Sub-components attached as static properties for a tidy API" }, { line: 18, text: "Accessibility roles/ARIA are part of the pattern" }, { line: 33, text: "Consumers compose freely instead of passing 12 config props" }] },

    { t: 'h3', text: 'A higher-order component, so you can read one' },
    { t: 'code', lang: 'jsx', title: 'withAuth.jsx', code: `export function withAuth(Page) {
  return function Protected(props) {
    const { user } = useAuth();
    if (!user) return <p>Please log in.</p>;
    return <Page {...props} />;
  };
}

const ProtectedSettings = withAuth(Settings);`, notes: [{ line: 1, text: "Takes a component as input" }, { line: 5, text: "Passes all props through to the wrapped component" }, { line: 9, text: "Create it at the top level, never inside another component" }] },
    { t: 'h', text: 'Portals: render somewhere else' },
    { t: 'p', text: "A modal inside a card with `overflow: hidden` gets cut off. A **portal** draws elements into a different DOM node, such as `document.body`, while they stay in the same place in your component tree. Context and events still work as if nothing moved." },
    { t: 'hand', text: 'A portal changes where the elements sit in the **page**, not where the component sits in **React**. The modal escapes the clipping card on screen, yet it still receives the same context, and its click events still bubble to its React parents.' },
    { t: 'code', lang: 'jsx', title: 'Modal.jsx', code: `import { createPortal } from 'react-dom';

export function Modal({ onClose, children }) {
  return createPortal(
    <div className="backdrop">
      <div role="dialog" aria-modal="true">
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}`, notes: [{ line: 4, text: "createPortal(what to draw, where to draw it)" }, { line: 6, text: "A real modal also needs focus handling and Esc to close. The native <dialog> element or a UI library handles much of it." }] },
    { t: 'h', text: 'TypeScript with React' },
    { t: 'p', text: "**TypeScript** is JavaScript with type labels that catch mistakes before the code runs. It has its own topic here, and you can skip this section until you have read it. In React you mainly type props, state, events and refs." },
    { t: 'code', lang: 'tsx', title: 'Typed component', code: "type Todo = { id: number; text: string; done: boolean };\n\ntype TodoItemProps = {\n  todo: Todo;\n  onToggle: (id: number) => void;\n  children?: React.ReactNode;\n};\n\nexport function TodoItem({ todo, onToggle, children }: TodoItemProps) {\n  return (\n    <li onClick={() => onToggle(todo.id)}>\n      {todo.text} {children}\n    </li>\n  );\n}\n\nfunction Search() {\n  const [results, setResults] = useState<Todo[]>([]);\n  const inputRef = useRef<HTMLInputElement>(null);\n\n  function onChange(e: React.ChangeEvent<HTMLInputElement>) {\n    console.log(e.target.value);\n  }\n  // ...\n}", notes: [{ line: 3, text: "Describe props with a type alias. No need for React.FC." }, { line: 6, text: "ReactNode accepts anything renderable" }, { line: 18, text: "Generic argument when TS cannot infer from an empty array" }, { line: 19, text: "Ref to a DOM element: pass the element type" }, { line: 21, text: "Event types are generic over the element" }] },

    { t: 'h', text: 'Accessibility: the part that gets people hired' },
    { t: 'list', items: ["Use **semantic HTML**: `<button>` for actions, `<a>` for navigation, `<nav>`, `<main>`, `<label htmlFor>`. A clickable `<div>` has no keyboard support or role.", "Every input needs a visible or `aria-label` label. Every image needs `alt`.", "Manage **focus** on route changes, modals (trap focus, restore on close).", "Don't rely on colour alone; keep contrast ratio at least 4.5:1 for body text.", "Test with the keyboard only (Tab, Enter, Esc), then with a screen reader once."] },

    { t: 'h', text: 'Testing React apps' },
    { t: 'p', text: "Test what the user sees and does, not implementation details. The standard stack is **Vitest** (or Jest) as the runner, **React Testing Library** to render and query, **user-event** to simulate real interactions, **MSW** to mock the network, and **Playwright/Cypress** for a few end-to-end (E2E) flows. A test runner finds and runs your tests; **jsdom** imitates a browser inside Node; to **mock** is to replace something real with a controllable fake." },
    { t: 'diagram', kind: 'layers', title: 'Testing pyramid for a React app', layers: [{ label: 'E2E (Playwright, Cypress)', sub: 'few; real browser, real flows: sign up, checkout', tone: 'red' }, { label: 'Integration / component tests (RTL + MSW)', sub: 'most of your value: render a screen, click, assert text', tone: 'violet' }, { label: 'Unit tests (Vitest)', sub: 'pure functions, reducers, utils, custom hooks', tone: 'green' }] },
    { t: 'code', lang: 'js', title: 'One-time setup', code: `// npm install -D vitest jsdom @testing-library/react
//   @testing-library/dom @testing-library/jest-dom
//   @testing-library/user-event msw

// vite.config.js
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});

// src/setupTests.js
import '@testing-library/jest-dom/vitest';

// then run: npx vitest`, notes: [{ line: 12, text: "Gives tests a browser-like document" }, { line: 13, text: "Makes it, expect and beforeAll global, and lets Testing Library clean up between tests" }, { line: 19, text: "Adds matchers such as toBeInTheDocument" }] },
    { t: 'p', text: "The first test checks the `Counter` component from the state lecture (saved in `Counter.jsx` with `export default`)." },
    { t: 'code', lang: 'jsx', title: 'Counter.test.jsx', code: "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { describe, it, expect } from 'vitest';\nimport Counter from './Counter';\n\ndescribe('Counter', () => {\n  it('increments when the button is clicked', async () => {\n    const user = userEvent.setup();\n    render(<Counter />);\n\n    expect(screen.getByText(/you clicked 0 times/i)).toBeInTheDocument();\n\n    await user.click(screen.getByRole('button', { name: /\\+1/ }));\n    await user.click(screen.getByRole('button', { name: /\\+1/ }));\n\n    expect(screen.getByText(/you clicked 2 times/i)).toBeInTheDocument();\n  });\n});", notes: [{ line: 8, text: "userEvent mimics real typing/clicking (focus, hover) better than fireEvent" }, { line: 9, text: "Renders into jsdom, the imitation browser" }, { line: 11, text: "Query by what the user sees" }, { line: 13, text: "getByRole also checks accessibility. Preferred query." }] },
    { t: 'hand', text: 'Write the test as instructions to a person: "find the button called Increment, click it, check that the screen now says 1". A person never asks what the state variable is called. If your test does not either, you can rewrite the insides and it still passes.' },
    { t: 'table', title: 'Testing Library query priority', head: ['Query', 'Use when', 'Example'], rows: [['`getByRole`', '**First choice**: buttons, headings, inputs by accessible name', "`getByRole('button', { name: /save/i })`"], ['`getByLabelText`', 'Form fields', "`getByLabelText('Email')`"], ['`getByPlaceholderText`, `getByText`', 'Non-interactive text', "`getByText('Welcome')`"], ['`getByTestId`', 'Last resort, nothing semantic to query', '`getByTestId("chart")`'], ['`findBy...`', 'Async: waits for element to appear', "`await screen.findByText('Saved')`"], ['`queryBy...`', 'Assert something is NOT there', "`expect(screen.queryByText('x')).toBeNull()`"]] },
    { t: 'p', text: "**MSW** (Mock Service Worker) answers your app's network requests with fake data. `Users` is the component from the Data Fetching lecture." },
    { t: 'code', lang: 'jsx', title: 'Async test with mocked network (MSW)', code: "import { http, HttpResponse } from 'msw';\nimport { setupServer } from 'msw/node';\n\nconst server = setupServer(\n  http.get('/api/users', () =>\n    HttpResponse.json([{ id: 1, name: 'Asha' }, { id: 2, name: 'Ravi' }])\n  )\n);\nbeforeAll(() => server.listen());\nafterEach(() => server.resetHandlers());\nafterAll(() => server.close());\n\nit('shows users after loading', async () => {\n  render(<Users />);\n  expect(screen.getByText(/loading/i)).toBeInTheDocument();\n  expect(await screen.findByText('Asha')).toBeInTheDocument();\n});\n\nit('shows an error on failure', async () => {\n  server.use(http.get('/api/users', () => new HttpResponse(null, { status: 500 })));\n  render(<Users />);\n  expect(await screen.findByRole('alert')).toHaveTextContent(/failed/i);\n});", notes: [{ line: 4, text: "Intercepts requests at the network level: your component code stays untouched" }, { line: 16, text: "findBy waits (default 1 s) for async UI" }, { line: 20, text: "Override a handler per test for error cases" }] },
    { t: 'quiz', q: 'Why mock the network in a component test?', options: ['Tests are not allowed to run async code', 'It makes the production app faster', 'Real servers cannot return JSON', 'The test stays fast and repeatable and you can force errors on demand'], answer: 3, why: 'A real server may be slow, down or changing. A mock gives the same answer every run and lets you test failure cases easily.' },
    { t: 'compare', left: { title: 'Brittle tests', tone: 'bad', items: ["Assert on state variables or internal method calls", "Snapshot tests of huge trees nobody reviews", "Querying by CSS class or DOM depth", "Mocking every child component"] }, right: { title: 'Resilient tests', tone: 'good', items: ["Assert on text, roles, visible results", "Refactor internals freely, tests still pass", "Mock only the network boundary", "Cover user flows: happy path, error, empty"] } },
    { t: 'callout', kind: 'tip', title: 'Testing a custom hook', text: "Use `renderHook` from Testing Library: `const { result } = renderHook(() => useCounter()); act(() => result.current.increment()); expect(result.current.count).toBe(1);`. Reducers need no React at all: they are plain functions." },
    { t: 'quiz', q: "Which query is preferred in Testing Library for a Save button?", options: ["getByTestId('save')", "getByRole('button', { name: /save/i })", "container.querySelector('.btn-save')", "getByClassName('save')"], answer: 1, why: "Role queries mirror how users and assistive tech find elements, and they double as accessibility checks." },
    { t: 'h', text: 'End-to-end tests with Playwright' },
    { t: 'p', text: "Component tests cannot prove that login, the API and the database work together. An **end-to-end** test opens a real browser and uses your running app. Set it up with `npm init playwright@latest`, keep these tests few, and cover the journeys that would hurt most if broken." },
    { t: 'code', lang: 'js', title: 'e2e/login.spec.js', code: `import { test, expect } from '@playwright/test';

test('a user can log in and add a todo', async ({ page }) => {
  await page.goto('http://localhost:5173/login');

  await page.getByLabel('Email').fill('asha@example.com');
  await page.getByLabel('Password').fill('correct-horse-battery');
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.getByLabel('New todo').fill('Write tests');
  await page.getByRole('button', { name: 'Add' }).click();

  await expect(page.getByRole('listitem').filter({ hasText: 'Write tests' }))
    .toBeVisible();
});

// run:    npx playwright test
// debug:  npx playwright test --ui`, notes: [
      { line: 6, text: 'The same user-first queries as Testing Library: by label and role' },
      { line: 8, text: 'Actions wait for the element to be ready, so you do not add sleeps' },
      { line: 13, text: 'expect retries until the item appears or times out' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Avoid flaky tests', text: "Give each test its own data, never depend on test order, and wait for something visible rather than for a fixed number of seconds." },
    { t: 'h', text: 'Build and deploy' },
    { t: 'diagram', kind: 'flow', title: 'From source to users', direction: 'row', steps: [{ label: 'src/', sub: 'JSX, CSS', tone: 'violet' }, { label: 'npm run build', sub: 'compile, minify', tone: 'amber' }, { label: 'dist/', sub: 'plain files', tone: 'cyan' }, { label: 'Static host', sub: 'Vercel, Netlify...', tone: 'green' }], edges: ['input', 'output', 'upload'] },
    { t: 'code', lang: 'bash', title: 'terminal', code: `npm run build
npm run preview

# .env file in the project root:
# VITE_API_URL=https://api.example.com
# read it in code: import.meta.env.VITE_API_URL`, notes: [{ line: 1, text: "Creates the optimised dist/ folder" }, { line: 2, text: "Serve that folder locally to check it" }, { line: 5, text: "Only names starting with VITE_ reach your code" }] },
    { t: 'callout', kind: 'warn', title: 'No secrets in a React app', text: "Everything in the bundle can be read by anyone, including `VITE_` variables. API secret keys belong on a server. Also, with client-side routing, set your host to return `index.html` for unknown paths, or refreshing `/products/5` gives a 404." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a test with React Testing Library for a counter: find the button by its role and name, click it with `userEvent`, and check the text. Correct result: the test passes, and it still passes after you rename internal state variables, because it only uses what a user sees.' },
    { t: 'qa', title: 'Interview check', items: [
      { q: 'How do you structure a large React codebase?', a: "By feature: each folder has its UI, hooks, API and tests. A small shared layer for common UI and utilities. Providers/router at app level. Avoid cross-feature internal imports." },
      { q: 'What is a compound component?', a: "A group of components that share state through Context and are composed by the consumer, e.g. Tabs, Tabs.Tab, Tabs.Panel. It gives flexible APIs without prop explosion." },
      { q: 'How do you test a component that fetches data?', a: "Render it with Testing Library, mock the network at the boundary with MSW, assert the loading state, then use findBy queries for the loaded UI and also test the error path." },
      { q: 'Why prefer getByRole?', a: "It queries like a real user/assistive tech does and fails when the markup is not accessible." },
      { q: 'HOC vs hooks vs render props?', a: "All share logic. HOCs wrap components, render props pass functions as children, hooks extract logic with no extra nesting. Hooks are the modern default." },
    ] },
    { t: 'keypoints', items: ["Organise by feature; keep a small shared layer; apply the rule of three before abstracting", "Custom hooks replaced most HOCs and render props; compound components give flexible APIs", "Type props with aliases; use generics for useState/useRef; use React.ChangeEvent for events", "Portals draw into another DOM node; npm run build outputs dist/ and bundles never hold secrets", "Semantic HTML, labels, keyboard support and focus management are baseline accessibility", "Test behaviour, not implementation: Vitest + RTL + user-event + MSW", "Prefer getByRole; use findBy for async; mock only the network", "A few Playwright/Cypress tests cover critical end-to-end flows"] },
  ],
},
{
  id: 'interview-qa', title: 'React Interview Playbook', minutes: 31, part: 'Part 8 · Interview',
  summary: 'The questions that actually get asked: concepts, output-prediction puzzles, bug hunts and a machine-coding checklist.',
  blocks: [
    { t: 'h', text: 'How React interviews are structured' },
    { t: 'cards', items: [
      { title: 'Concept round', text: "Virtual DOM, hooks, keys, re-renders, useEffect, state management. Explain, don't recite." },
      { title: 'Output / bug round', text: "Read a snippet and predict behaviour: stale closures, batching, keys, effect order." },
      { title: 'Machine coding', text: "Build a todo, autocomplete, pagination, accordion, tabs, or infinite scroll in 45-90 minutes." },
      { title: 'Design round (senior)', text: "Folder structure, state strategy, performance plan, data fetching, auth, testing." },
    ] },
    { t: 'hand', text: "One rule: start your answer with the *definition*, then *why it exists*, then a short *example*, all in about 3 lines. If the interviewer digs deeper, add more." },

    { t: 'analogy', title: 'A cooking exam', text: 'An examiner does not only taste the dish. They watch whether you read the order, keep the bench clean and notice when something is burning. A React interviewer does the same: a working screen matters, and so does how you think about state, edge cases and mistakes.' },
    { t: 'table', title: 'What each round is really testing', head: ['Round', 'They want to see', 'Common way to fail'], rows: [
      ['Concepts', 'You can explain why, not just what', 'Reciting a definition with no example'],
      ['Output and bugs', 'You can trace renders, snapshots and effects', 'Guessing instead of walking through one render'],
      ['Machine coding', 'Working software, sensible state, edge cases', 'Spending half the time on styling'],
      ['Design', 'Trade-offs and reasons', 'Naming libraries without saying what problem they solve'],
    ] },
    { t: 'h', text: 'Core concepts, rapid-fire' },
    { t: 'qa', title: 'Fundamentals', items: [
      { q: 'What is React and why use it?', a: "A JavaScript library for building UIs from components. Declarative rendering (UI = f(state)), component reuse, one-way data flow, a huge ecosystem, and efficient updates through reconciliation." },
      { q: 'Explain the virtual DOM and reconciliation.', a: "Components return element objects describing the UI. On state change React renders a new tree, diffs it with the previous fiber tree (same type + position updates, different type remounts, keys identify list items) and commits only the minimal DOM changes." },
      { q: 'What are keys, and why not use the array index?', a: "Keys give list items stable identity across renders. With index keys, inserting/removing/reordering shifts identities, so state (input text, focus) attaches to the wrong rows and extra DOM work occurs. Use stable ids." },
      { q: 'Props vs state?', a: "Props: inputs from the parent, read-only. State: component-owned memory that triggers re-render when updated." },
      { q: 'What is lifting state up?', a: "Moving shared state to the closest common ancestor and passing it down via props with callbacks for updates." },
      { q: 'Controlled vs uncontrolled?', a: "Controlled inputs get their value from React state (value + onChange). Uncontrolled inputs keep their value in the DOM, read through refs or FormData." },
      { q: 'Why is a component name capitalised?', a: "JSX treats lowercase tags as built-in HTML elements and capitalised names as component references." },
      { q: 'What is the difference between an element and a component?', a: "An element is a plain object describing what to render (type, props). A component is a function that returns elements." },
    ] },
    { t: 'qa', title: 'Hooks and rendering', items: [
      { q: 'When does a component re-render?', a: "When its state changes, its parent re-renders, or a context it consumes changes. Props alone don't cause it; they change because the parent rendered. React.memo can skip parent-driven re-renders." },
      { q: 'useEffect dependency array: what happens with [], [x], and none?', a: "[] runs after the first commit (and cleans up on unmount). [x] runs after commits where x changed. No array runs after every render." },
      { q: 'What is a stale closure?', a: "A function that captured values from an older render. It shows up in timers and listeners created in an effect that omitted dependencies. Fix with correct deps, functional updates or a ref." },
      { q: 'useMemo vs useCallback vs React.memo?', a: "useMemo caches a computed value, useCallback caches a function reference, React.memo caches a component's render output when props are shallow-equal. They work together to avoid unneeded work, but only matter when measured." },
      { q: 'useRef vs useState?', a: "Both persist across renders. Mutating a ref does not re-render; use refs for DOM nodes and non-UI values." },
      { q: 'Why can\'t we call hooks in conditions?', a: "React matches hooks to their state by call order per render. Changing the order breaks that matching." },
      { q: 'What is useLayoutEffect?', a: "Like useEffect but fires synchronously after DOM mutation and before paint. Use for measuring layout and avoiding flicker." },
      { q: 'How do you avoid unnecessary re-renders?', a: "Keep state close to where it is used, split components, pass children, stabilise props with memo/useCallback/useMemo (or the React Compiler), split contexts, virtualise lists, defer heavy work with transitions." },
      { q: 'What is batching?', a: "Grouping multiple state updates into a single re-render. In React 18+ this is automatic everywhere, including promises, timeouts and native handlers." },
      { q: 'What is Suspense?', a: "A mechanism to declaratively show a fallback while a subtree waits for code (lazy) or data (use, Suspense-enabled libraries), and to stream UI in pieces." },
      { q: 'Class vs function components?', a: "Both render UI. Classes use this.state and lifecycle methods; functions use hooks. New code uses functions; error boundaries are the main case that still needs a class." },
      { q: 'What is a portal?', a: "createPortal draws children into a different DOM node, used for modals and tooltips. Events and context still follow the React tree." },
    ] },

    { t: 'h', text: 'Output-prediction puzzles' },
    { t: 'p', text: "These test whether you truly understand snapshots, batching and effect timing. Try each before opening the answer." },
    { t: 'diagram', kind: 'flow', title: 'Walk every puzzle through one render cycle', direction: 'col', steps: [{ label: 'Event handler runs', sub: 'state values are the snapshot from the last render', tone: 'amber' }, { label: 'Updates are queued', sub: 'applied together after the handler finishes', tone: 'violet' }, { label: 'Render', sub: 'components run, parent before child', tone: 'cyan' }, { label: 'Commit', sub: 'DOM is updated', tone: 'green' }, { label: 'Effects', sub: 'old cleanups first, then new setups, children before parents', tone: 'gray' }], caption: 'Say which stage each line of the puzzle belongs to and the output order follows.' },
    { t: 'code', lang: 'jsx', title: 'Puzzle 1: what does the button show after ONE click?', code: "function Puzzle() {\n  const [n, setN] = useState(0);\n  function click() {\n    setN(n + 1);\n    setN(n + 1);\n    setN((x) => x + 1);\n  }\n  return <button onClick={click}>{n}</button>;\n}", notes: [{ line: 4, text: "Queue: set to 1 (n is 0)" }, { line: 5, text: "Queue: set to 1 again" }, { line: 6, text: "Queue: updater runs on the latest queued value (1) → 2" }], output: "2" },
    { t: 'code', lang: 'jsx', title: 'Puzzle 2: order of logs on mount (StrictMode off)', code: "function Child() {\n  useEffect(() => console.log('child effect'), []);\n  console.log('child render');\n  return null;\n}\nfunction Parent() {\n  useEffect(() => console.log('parent effect'), []);\n  console.log('parent render');\n  return <Child />;\n}", output: "parent render\nchild render\nchild effect\nparent effect" },
    { t: 'p', text: "Render goes top-down (parent first). Effects run bottom-up (children first) after commit. In dev StrictMode you would additionally see the mount → cleanup → mount cycle." },
    { t: 'code', lang: 'jsx', title: 'Puzzle 3: what is logged?', code: "function Puzzle() {\n  const [count, setCount] = useState(0);\n  function handle() {\n    setCount(count + 1);\n    console.log(count);\n    setTimeout(() => console.log(count), 1000);\n  }\n  return <button onClick={handle}>+</button>;\n}", output: "0   (immediately)\n0   (after 1s: still the old snapshot)" },
    { t: 'code', lang: 'jsx', title: 'Puzzle 4: why does this loop forever?', code: "function Profile({ userId }) {\n  const [user, setUser] = useState(null);\n  const options = { headers: { 'X-User': userId } };\n\n  useEffect(() => {\n    fetch('/api/user', options).then((r) => r.json()).then(setUser);\n  }, [options]);\n\n  return <p>{user?.name}</p>;\n}", notes: [{ line: 3, text: "New object identity every render" }, { line: 7, text: "options changes each render → effect runs → setUser → render → ..." }], output: "Infinite fetch loop. Fix: move options inside the effect, or depend on [userId]." },
    { t: 'quiz', q: "Puzzle 5: <Item key={Math.random()} /> inside a list. What is the effect?", options: ['Nothing, random keys are fine', 'Every render remounts every Item, losing state and hurting performance', 'React throws an error', 'Only the first item remounts'], answer: 1, why: "Keys must be stable. A new key means a new identity, so React unmounts the old item and mounts a fresh one on every render." },

    { t: 'h3', text: 'Puzzle 1, traced the way to say it aloud' },
    { t: 'p', text: 'Interviewers care more about the trace than the number. For puzzle 1, say: "In this render `n` is 0. Each call adds an item to a queue. React works through the queue before the next render."' },
    { t: 'table', head: ['Queued by', 'Item in the queue', 'Value after applying it'], rows: [
      ['`setN(n + 1)`', 'replace with 1', '1'],
      ['`setN(n + 1)`', 'replace with 1', '1'],
      ['`setN((x) => x + 1)`', 'run the function on the current value', '2'],
    ] },
    { t: 'code', lang: 'jsx', title: 'Puzzle 6: you switch tabs. What happens to the typed text?', code: `function Panel({ label }) {
  const [draft, setDraft] = useState('');
  return (
    <label>
      {label}
      <input value={draft} onChange={(e) => setDraft(e.target.value)} />
    </label>
  );
}

function Tabs() {
  const [tab, setTab] = useState('home');
  return (
    <>
      <button onClick={() => setTab('home')}>Home</button>
      <button onClick={() => setTab('work')}>Work</button>
      {tab === 'home'
        ? <Panel label="Home address" />
        : <Panel label="Work address" />}
    </>
  );
}`, notes: [
      { line: 18, text: 'Same component type in the same position, so React keeps the instance and its state' },
      { line: 19, text: 'The label changes, but the typed text carries over. Add key="home" and key="work" to separate them' },
    ] },
    { t: 'diagram', kind: 'tree', title: 'Say where each piece of state lives', root: { label: 'Is it a copy of server data?', tone: 'violet', children: [
      { label: 'Yes: a query library', sub: 'TanStack Query', tone: 'green' },
      { label: 'No: should a link or refresh keep it?', tone: 'violet', children: [
        { label: 'Yes: the URL', sub: 'filters, page, tab', tone: 'cyan' },
        { label: 'No: who needs it?', tone: 'violet', children: [
          { label: 'One component: useState', tone: 'amber' },
          { label: 'A few neighbours: lift it up', tone: 'amber' },
          { label: 'Far apart: context or a store', tone: 'pink' },
        ] },
      ] },
    ] } },
    { t: 'h', text: 'Debugging checklist (bug-hunt round)' },
    { t: 'table', title: 'Symptom → likely cause', head: ['Symptom', 'Look for'], rows: [['UI doesn\'t update after setState', 'Mutated state (push/assign) so same reference; or updating a copy'], ['State "one step behind"', 'Reading state right after setter; need updater or effect'], ['Infinite re-render', 'setState during render, or object/array/function in deps recreated each render'], ['Effect runs twice', 'StrictMode dev check; missing cleanup'], ['Input loses focus on each keystroke', 'Component defined inside another component, or changing key'], ['Old data after fast navigation', 'Race condition in fetch effect; missing abort'], ['"Each child needs a unique key"', 'No key, or duplicates'], ['Input value stuck', 'value without onChange'], ['Hydration mismatch', 'Date.now(), Math.random(), window checks in render on SSR'], ['Memo not working', 'Unstable prop references']] },

    { t: 'h', text: 'Machine-coding checklist' },
    { t: 'steps', items: [
      { title: 'Clarify and plan (3 min)', text: "Ask about requirements, edge cases and what to prioritise. Sketch component tree and state in a comment." },
      { title: 'Get a working version first', text: "Hardcoded data, minimal UI, one flow working end to end. Commit to a simple state shape." },
      { title: 'Handle the 4 states', text: "Loading, error, empty, success. Interviewers watch for this." },
      { title: 'Derive, don\'t duplicate', text: "Filtered lists, counts, totals computed during render, not stored." },
      { title: 'Polish', text: "Keys, semantic HTML, labels, keyboard support, debounce on search, disabled states during submit." },
      { title: 'Talk through trade-offs', text: "What you'd add with more time: tests, pagination, memoization, error boundary, TypeScript." },
    ] },
    { t: 'code', lang: 'jsx', title: 'Autocomplete skeleton (very common ask)', code: `function Autocomplete() {
  const [text, setText] = useState('');
  const [result, setResult] = useState({ query: '', items: [] });
  const query = useDebounce(text, 300).trim();

  useEffect(() => {
    if (!query) return;
    const ctrl = new AbortController();
    const url = '/api/search?q=' + encodeURIComponent(query);

    fetch(url, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((items) => setResult({ query, items }))
      .catch((e) => {
        if (e.name === 'AbortError') return;
        setResult({ query, items: [], failed: true });
      });

    return () => ctrl.abort();
  }, [query]);

  let status = 'idle';
  if (query) {
    if (result.query !== query) status = 'loading';
    else status = result.failed ? 'error' : 'success';
  }
  const items = status === 'success' ? result.items : [];

  return (
    <div>
      <input
        aria-label="Search"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {status === 'loading' && <p>Searching...</p>}
      {status === 'error' && <p role="alert">Something went wrong</p>}
      {status === 'success' && items.length === 0 && <p>No results</p>}
      <ul>{items.map((i) => <li key={i.id}>{i.label}</li>)}</ul>
    </div>
  );
}`, notes: [{ line: 4, text: "Debounce (from the Custom Hooks lecture): wait for a pause in typing" }, { line: 7, text: "Empty query: send nothing" }, { line: 9, text: "Always encode user input that goes into a URL" }, { line: 22, text: "Cancel the previous request, so old answers never win" }, { line: 25, text: "Status is derived, so it can never contradict the data" }] },
    { t: 'p', text: "In a full solution, add keyboard support (arrow keys, Enter, Esc) and the ARIA combobox pattern, or say that you would use an accessible UI library." },

    { t: 'h3', text: 'A second common ask: pagination' },
    { t: 'p', text: 'Build the logic first and the buttons second. The only state is the page number. Everything else, including the rows to show, is calculated from it.' },
    { t: 'code', lang: 'jsx', title: 'PagedList.jsx', code: `import { useState } from 'react';

const PAGE_SIZE = 5;

export function PagedList({ items }) {
  const [page, setPage] = useState(1);

  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const visible = items.slice(start, start + PAGE_SIZE);

  if (items.length === 0) return <p>Nothing to show.</p>;

  return (
    <>
      <ul>
        {visible.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
      <button disabled={current === 1} onClick={() => setPage(current - 1)}>
        Previous
      </button>
      <span> Page {current} of {pageCount} </span>
      <button disabled={current === pageCount} onClick={() => setPage(current + 1)}>
        Next
      </button>
    </>
  );
}`, notes: [
      { line: 8, text: 'At least one page, so an empty list never says "of 0"' },
      { line: 9, text: 'If the list shrinks while you are on page 4, clamp instead of showing nothing. No effect needed' },
      { line: 11, text: 'Derived during render: never stored in state' },
      { line: 20, text: 'Disabled buttons at the ends are the edge case interviewers look for' },
    ] },
    { t: 'table', title: 'Follow-up questions and a good direction', head: ['They ask', 'Say'], rows: [
      ['"There are a million rows"', 'Page on the server: send `?page=` or a cursor, and keep the page in the URL'],
      ['"Page flashes empty when I click Next"', 'Keep showing the previous page while loading (TanStack Query `placeholderData: keepPreviousData`)'],
      ['"Search resets are wrong"', 'Set the page back to 1 in the search `onChange` handler, not in an effect'],
      ['"How would you test it?"', 'Render 12 items, check 5 rows, click Next twice, expect 2 rows and Next disabled'],
    ] },
    { t: 'h', text: 'Senior-level and system questions' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Set a 45 minute timer and build a searchable, paginated list from a public or fake API without looking anything up. Correct result: loading, error and empty states exist, typing does not fire a request per letter, and you can explain every hook you used out loud.' },
    { t: 'qa', title: 'Be ready for these', items: [
      { q: 'How would you design state management for a large app?', a: "Separate server state (TanStack Query) from client state. Keep UI state local, lift only when needed, use URL for filters/pagination, Context for low-churn globals (auth, theme), Zustand/Redux Toolkit for shared fast-changing client state. Avoid duplicating server data." },
      { q: 'How would you improve performance of a slow React page?', a: "Profile with React DevTools and the browser performance tab. Fix structure first (colocate state, split components), then memoization, virtualisation, code-splitting, deferring heavy work, reducing bundle size, and optimising images and network." },
      { q: 'CSR vs SSR vs SSG vs RSC?', a: "CSR renders in the browser (fast navigation, slow first paint, weaker SEO). SSR renders HTML per request then hydrates. SSG pre-renders at build. RSC renders components only on the server with zero client JS, mixed with Client Components for interactivity; used via frameworks such as Next.js." },
      { q: 'How do you handle authentication in a React SPA?', a: "Prefer httpOnly, Secure, SameSite cookies set by the server (protects tokens from XSS). Keep user info in an auth context or query cache, guard routes with a wrapper that redirects, and always enforce authorisation on the server." },
      { q: 'What is hydration and what causes mismatch errors?', a: "Hydration attaches React to server HTML. Mismatch occurs when the first client render differs from the server output: time, random values, browser-only checks (typeof window), invalid HTML nesting. Fix with effects for client-only values or suppressHydrationWarning for intentional differences." },
      { q: 'How do you secure a React app against XSS?', a: "JSX escapes by default. Avoid dangerouslySetInnerHTML or sanitise with DOMPurify, validate user-supplied URLs (React 19 blocks javascript: URLs, but still allow only the schemes you expect), don't store tokens in localStorage if avoidable, and use a Content Security Policy." },
      { q: 'What changed from React 18 to 19?', a: "Actions with useActionState/useFormStatus/useOptimistic, use(), ref as prop, Context as provider, built-in metadata, stable Server Components and Server Functions; 19.2 added Activity and useEffectEvent, 19.3 added ViewTransition and Fragment refs. The React Compiler reached 1.0 separately." },
    ] },
    { t: 'callout', kind: 'interview', title: 'What makes answers stand out', text: "Mention trade-offs (\"memoization costs memory and complexity, so I profile first\"), name the failure mode (\"stale closure\", \"race condition\"), and tie it to something you built. One concrete project story beats ten definitions." },
    { t: 'compare', left: { title: 'Weak answer', tone: 'bad', items: ['"useEffect runs on mount and update."', '"I use useMemo everywhere for performance."', '"Redux is better than Context."'] }, right: { title: 'Strong answer', tone: 'good', items: ['"An effect syncs the component with an external system after commit; deps say what it reads; cleanup undoes it."', '"I profile first; I memoize hot spots with stable props, and the React Compiler covers most cases."', '"Depends: Context for low-churn globals, a store with selectors for frequent updates, TanStack Query for server data."'] } },
    { t: 'quiz', q: "A teammate stores filtered results in useState and syncs it with useEffect whenever the list or query changes. What is the best advice?", options: ['Keep it, effects are for syncing', 'Compute filtered results during render (useMemo only if slow)', 'Move it to Redux', 'Use useLayoutEffect'], answer: 1, why: "Filtered results are derived data. Computing them in render avoids an extra render pass and a possible out-of-sync state." },
    { t: 'hand', text: "Last tip: build a small project (auth + CRUD + routing + TanStack Query + tests) and put it on GitHub. If you can explain that project's decisions in an interview, you have already won half the battle." },
    { t: 'keypoints', title: 'Revision list before the interview', items: ["UI = f(state); render → reconcile → commit; keys give identity", "State is a snapshot; use updater functions and never mutate", "Effects sync with outside; deps, cleanup, races; prefer derive-in-render and event handlers", "Measure before memoizing; move state down; React Compiler exists", "Context transports, doesn't select; server state belongs to TanStack Query", "Controlled vs uncontrolled; custom hooks share logic not state", "React 19: Actions, useOptimistic, use(), ref prop, Server Components", "Test behaviour with RTL; handle loading/error/empty/success; mention trade-offs"] },
  ],
},
  ],
};
