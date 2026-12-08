export default {
  id: 'career-guide', title: 'Tech Careers Explained', icon: 'compass', color: '', desc: 'What each role does, what it does not, and how to choose.', level: 'Beginner',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'how-software-is-built', title: 'How an app is built, and who does what', minutes: 10, part: 'Part 1 · The big picture',
      summary: 'Follow one food order from your thumb to the kitchen, and meet the frontend, the backend, the database and the team around them.',
      blocks: [
        { t: 'h', text: 'Start with something you already use' },
        { t: 'p', text: 'You have probably ordered food from your phone. You open an app, pick a restaurant, add two items, pay, and watch a little rider move on a map. It takes a minute. Behind that minute is a team of people with very different jobs.' },
        { t: 'p', text: '**Software** means instructions that a computer follows. An **app** (short for application) is software built for people to use, on a phone or in a web browser such as Chrome. The written instructions are called **code**, and a **developer** is a person who writes it.' },
        { t: 'hand', text: 'No coding knowledge needed here. If a new word appears, it is explained right there.' },
        { t: 'h', text: 'One app, three main parts' },
        { t: 'p', text: 'Almost every app you use can be split into three parts. Learn these three and most job titles start to make sense.' },
        { t: 'diagram', kind: 'layers', title: 'The three parts of an app', caption: 'You only ever touch the top layer. The other two work out of sight.', layers: [
          { label: 'Frontend', sub: 'The screens, buttons and forms you see and tap', tone: 'cyan' },
          { label: 'Backend', sub: 'The program that applies the rules and makes decisions', tone: 'violet' },
          { label: 'Database', sub: 'The organised store that remembers everything', tone: 'amber' },
        ] },
        { t: 'table', title: 'The three parts in a food delivery app', head: ['Part', 'What it does', 'Food app example'], rows: [
          ['**Frontend**', 'Shows information and collects your taps and typing', 'Restaurant list, menu, cart, "Place order" button'],
          ['**Backend**', 'Checks rules, calculates, talks to other services', 'Is the restaurant open? What is the total? Did payment succeed?'],
          ['**Database**', 'Keeps data safe, even after you close the app', 'Users, menus, prices, your past orders'],
        ] },
        { t: 'p', text: 'The backend runs on a **server**. A server is simply a computer that stays switched on and answers other computers. Your phone is the **client**: the one asking.' },
        { t: 'analogy', title: 'In real life', text: 'Think of a restaurant. The dining area and menu card are the **frontend**. The kitchen, where orders are checked and cooked, is the **backend**. The store room and the order register are the **database**. The waiter carrying messages back and forth is the API, which comes next.' },
        { t: 'h', text: 'Worked example: you tap "Place order"' },
        { t: 'p', text: 'The frontend cannot walk into the database and take what it wants. It has to ask the backend. The agreed list of questions it may ask is called an **API** (Application Programming Interface). One question is a **request**, and the answer is a **response**.' },
        { t: 'hand', text: 'An **API** is like a menu. You cannot walk into the kitchen and cook, but you can order anything listed. The menu does not show how the dish is made, and the kitchen can change its method without printing a new menu.' },
        { t: 'diagram', kind: 'seq', title: 'One order, step by step', caption: 'Solid arrows ask for something. Dashed arrows answer.', actors: ['Your phone', 'Backend', 'Database'], messages: [
          { from: 0, to: 1, text: 'Place order: 2 items' },
          { from: 1, to: 2, text: 'Get real prices' },
          { from: 2, to: 1, text: 'Prices', dashed: true },
          { from: 1, to: 1, text: 'Add total, check payment' },
          { from: 1, to: 2, text: 'Save the order' },
          { from: 2, to: 1, text: 'Saved', dashed: true },
          { from: 1, to: 0, text: 'Order confirmed', dashed: true },
        ] },
        { t: 'p', text: 'What actually travels between the phone and the backend is plain, labelled text. A very common format is called **JSON**. You do not need to learn it now. Just read it like a form.' },
        { t: 'code', lang: 'json', title: 'The order your phone sends', code: `{
  "restaurantId": 42,
  "items": [
    { "dishId": 7, "quantity": 2 },
    { "dishId": 11, "quantity": 1 }
  ],
  "payWith": "upi"
}`, notes: [
          { line: 2, text: 'Which restaurant. Computers like numbers more than names.' },
          { line: 4, text: 'Dish number 7, two plates.' },
          { line: 7, text: 'Notice there is no price here. The backend looks prices up itself.' },
        ] },
        { t: 'hand', text: 'Read JSON as labels and values: `"quantity": 2` means "the box called quantity holds 2". Curly brackets `{ }` wrap one thing, such as one order. Square brackets `[ ]` wrap a list, such as the dishes in it.' },
        { t: 'callout', kind: 'remember', title: 'Never trust the frontend', text: 'Anything on your phone can be changed by a determined person. If the app sent the price, someone could send a price of 1. So important checks always happen on the backend.' },
        { t: 'quiz', q: 'Where should the final bill amount be calculated?', options: ['Only on the phone, because it is faster', 'In the backend, using prices from the database', 'By the delivery rider', 'In the design file'], answer: 1, why: 'The backend is under the company\'s control and reads the true prices. The phone may show a total, but the backend decides it.' },
        { t: 'h', text: 'The same order, seen from the backend' },
        { t: 'p', text: 'It helps to see the "kitchen" once. The backend receives the JSON above, looks up the real prices, and calculates the total itself. You do not need to understand every symbol. Read the side notes.' },
        { t: 'code', lang: 'javascript', title: 'What the backend does with an order', code: `const prices = { 7: 180, 11: 60 };          // from the database
const order = { items: [ { dishId: 7, quantity: 2 }, { dishId: 11, quantity: 1 } ] };

let total = 0;
for (const item of order.items) {
  if (!(item.dishId in prices) || item.quantity < 1) {
    throw new Error('Invalid order');
  }
  total += prices[item.dishId] * item.quantity;
}
console.log('Total:', total);`, notes: [
          { line: 1, text: 'Prices live on the server side, where users cannot edit them.' },
          { line: 5, text: 'Go through the dishes one at a time.' },
          { line: 6, text: 'Refuse nonsense: an unknown dish, or zero plates.' },
          { line: 9, text: 'Price times quantity, added to the running total.' },
        ], output: `Total: 420` },
        { t: 'table', title: 'Follow the values', head: ['Step', 'dishId', 'quantity', 'price', 'total'], rows: [
          ['Start', '-', '-', '-', '0'],
          ['First item', '7', '2', '180', '360'],
          ['Second item', '11', '1', '60', '420'],
        ] },
        { t: 'h', text: 'When something goes wrong' },
        { t: 'p', text: 'Users only see "it does not work". Teams find out **which part** is at fault. This habit alone makes you sound like a developer.' },
        { t: 'table', title: 'Symptom and the part to look at first', head: ['What the user sees', 'Likely part', 'Why'], rows: [
          ['A button overlaps the text on a small phone', 'Frontend', 'It is about how the screen is drawn'],
          ['"Something went wrong" after tapping Pay', 'Backend', 'A rule or a call to the payment service failed'],
          ['Yesterday\'s orders have vanished', 'Database', 'The remembered data is the problem'],
          ['Nothing loads at all, for everyone', 'Servers or network', 'The app cannot be reached'],
          ['Works for you, not for one user', 'Their data, device or connection', 'Compare what differs'],
        ] },
        { t: 'h', text: 'The team around the code' },
        { t: 'p', text: 'Writing code is only one part of building a product. Someone has to decide what to build, someone draws it, someone checks it, and someone keeps it running.' },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'How a new feature travels', caption: 'Example feature: "schedule an order for later". Real teams loop back often.', steps: [
          { label: 'Product manager', sub: 'Decides what problem to solve and why', tone: 'amber' },
          { label: 'UI/UX designer', sub: 'Draws the screens and the user journey', tone: 'pink' },
          { label: 'Developers', sub: 'Write frontend, backend and database code', tone: 'violet' },
          { label: 'QA engineer', sub: 'Tries to break it before users do', tone: 'red' },
          { label: 'DevOps engineer', sub: 'Releases it and watches that it stays up', tone: 'green' },
        ] },
        { t: 'table', title: 'Words you will hear in every team', head: ['Word', 'Plain meaning'], rows: [
          ['**Feature**', 'One thing the app can do, such as "apply a coupon"'],
          ['**Bug**', 'A mistake that makes the app behave wrongly'],
          ['**Testing**', 'Checking that it works, by hand or with code that checks code'],
          ['**Deploy**', 'Putting a new version online so real people use it'],
          ['**Cloud**', 'Servers you rent from a company over the internet, instead of buying them'],
        ] },
        { t: 'callout', kind: 'info', title: 'Small teams, big teams', text: 'In a three-person start-up, one developer may do the frontend, backend, testing and release. In a large company, each box above can be a whole team. The work exists either way.' },
        { t: 'quiz', q: 'Your past orders are still there after you reinstall the app. Which part made that possible?', options: ['The frontend', 'The button design', 'The database', 'Your phone battery'], answer: 2, why: 'The orders are stored in the company\'s database, not only on your phone. After you sign in again, the backend reads them and sends them back.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Choose another app you use, such as a ticket booking or music app. Write what belongs to the frontend, the backend and the database for one action, and draw the requests as arrows. A correct result: the screen never talks to the database directly, and at least one check happens on the backend.' },
        { t: 'qa', title: 'Check yourself (also common first interview questions)', items: [
          { q: 'What is the difference between frontend and backend?', a: 'The frontend is what runs on the user\'s device and what they see. The backend runs on a server, applies the rules, protects the data and answers the frontend\'s requests.' },
          { q: 'What is an API?', a: 'An agreed set of requests one program can make to another, and the shape of the responses. In an app, it is how the frontend asks the backend for things.' },
          { q: 'Why do we need a database?', a: 'To keep data safely and find it quickly, even after the app is closed or the server restarts.' },
        ] },
        { t: 'keypoints', items: [
          'An app usually has three parts: **frontend** (seen), **backend** (rules) and **database** (memory).',
          'The frontend asks and the backend answers, through an **API**.',
          'Important checks happen on the backend, never only on the phone.',
          'A product needs more than developers: product, design, testing and release are real jobs too.',
        ] },
      ],
    },
    // ───────────────────────────────────────── 2
    {
      id: 'full-stack-developer', title: 'Full Stack Developer', minutes: 10, part: 'Part 2 · The roles in this app',
      summary: 'What the job really is, what it is not, the common kinds of full stack, a normal working day and the path to get there.',
      blocks: [
        { t: 'h', text: 'What the title means' },
        { t: 'p', text: 'A **stack** is the set of technologies that together run one app. A **Full Stack Developer** can work on the whole of it: the frontend, the backend and the database from the previous lecture.' },
        { t: 'p', text: 'In plain words: give this person a feature such as "let users rate a delivery", and they can build the star buttons, write the code that receives the rating, and store it in the database.' },
        { t: 'hand', text: 'Follow the star rating through: the stars you tap are **frontend**, the code that checks "is this a number from 1 to 5, and is this your order?" is **backend**, and the saved rating is the **database**. One small feature, three places to change.' },
        { t: 'diagram', kind: 'seq', title: 'One feature, owned end to end', caption: 'A full stack developer writes the code behind every one of these arrows.', actors: ['Screen', 'API', 'Database'], messages: [
          { from: 0, to: 1, text: 'Rate order: 5 stars' },
          { from: 1, to: 1, text: 'Is this your order?' },
          { from: 1, to: 2, text: 'Save the rating' },
          { from: 2, to: 1, text: 'Saved', dashed: true },
          { from: 1, to: 0, text: 'Show "Thank you"', dashed: true },
        ] },
        { t: 'h', text: 'What the job is, and what it is not' },
        { t: 'compare', left: { title: 'A full stack developer does', tone: 'good', items: ['Builds screens that run in the browser', 'Writes server code and APIs', 'Designs database tables and reads or writes data', 'Puts the app online and fixes it when it breaks'] }, right: { title: 'It does not mean', tone: 'bad', items: ['Designing the brand and visuals from scratch (usually a designer does)', 'Being a deep expert in every layer', 'Training machine learning models (programs that learn patterns from data)', 'Knowing every language and tool'] } },
        { t: 'hand', text: '"Full stack" is about range, not about knowing everything. Most people are stronger on one side, and that is completely normal.' },
        { t: 'analogy', title: 'In real life', text: 'A family doctor can look at most problems from head to toe and handle the common ones. For a rare heart condition, they send you to a specialist. A full stack developer is the family doctor of an app.' },
        { t: 'h', text: 'What is inside the job' },
        { t: 'diagram', kind: 'tree', title: 'The skill map', root: { label: 'Full Stack', children: [
          { label: 'Frontend', children: [{ label: 'HTML, CSS' }, { label: 'React' }] },
          { label: 'Backend', children: [{ label: 'APIs' }, { label: 'Login' }] },
          { label: 'Data', children: [{ label: 'SQL' }] },
        ] } },
        { t: 'table', title: 'Skills in plain words', head: ['Skill', 'What it is for'], rows: [
          ['**HTML and CSS**', 'HTML gives a page its content and structure. CSS controls how it looks'],
          ['**JavaScript**', 'The programming language that makes web pages react'],
          ['**TypeScript**', 'JavaScript with extra checks that catch mistakes early'],
          ['**React**', 'A popular library (ready-made code) for building screens from reusable pieces'],
          ['**Node.js**', 'Lets you run JavaScript on a server, for the backend'],
          ['**Login and security**', 'Checking who the user is and what they are allowed to do'],
          ['**SQL**', 'The language for asking a database questions'],
          ['**Git**', 'Saves the history of your code and lets a team work together'],
          ['**DSA**', 'Data structures and algorithms: organising data and solving problems efficiently'],
        ] },
        { t: 'p', text: 'Why two words that look alike? **JavaScript** is the language. **TypeScript** is JavaScript with labels saying what kind of value each thing is, so mistakes show up while you type. **React** helps build the screens, and **Node.js** lets JavaScript run on the server.' },
        { t: 'h', text: 'Walkthrough: the rating feature in three layers' },
        { t: 'p', text: 'Here is the same star rating written very small, one piece per layer, so "owning a feature" becomes concrete.' },
        { t: 'code', lang: 'html', title: 'Frontend: what the user sees and sends', code: `<button id="rate">Rate 5 stars</button>
<script>
  document.querySelector('#rate').onclick = () =>
    fetch('/orders/88/rating', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stars: 5 }),
    });
</script>`, notes: [
          { line: 3, text: 'When the button is clicked, run the lines that follow.' },
          { line: 4, text: 'fetch sends a request to the backend.' },
          { line: 7, text: 'The data travels as JSON text.' },
        ] },
        { t: 'code', lang: 'javascript', title: 'Backend: check, then save (the heart of it)', code: `function rate(order, user, stars) {
  if (order.userId !== user.id) return { status: 403, body: 'Not your order' };
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) return { status: 400, body: 'Stars must be 1 to 5' };
  order.rating = stars;                       // a real app saves this in the database
  return { status: 201, body: 'Thank you' };
}

const order = { id: 88, userId: 1 };
console.log(rate(order, { id: 1 }, 5).status);
console.log(rate(order, { id: 2 }, 5).status);
console.log(rate(order, { id: 1 }, 9).status);`, notes: [
          { line: 2, text: 'Is it your order? 403 means not allowed.' },
          { line: 3, text: 'Is the value sensible? 400 means the request is wrong.' },
        ], output: `201
403
400` },
        { t: 'code', lang: 'sql', title: 'Database: what is finally remembered', code: `UPDATE orders SET rating = 5 WHERE id = 88;`, notes: [
          { line: 1, text: 'SQL reads almost like English: in the orders table, set the rating of order 88.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Early mistake', 'What goes wrong', 'Better'], rows: [
          ['Checking only in the browser', 'Anyone can send any value straight to the API', 'Check again on the server'],
          ['Learning five frameworks at once', 'Nothing sticks', 'One stack, one finished project'],
          ['Skipping SQL', 'Cannot explain your own data', 'Learn joins and indexes early'],
          ['Never deploying', '"Works on my machine" is all you can show', 'Put one project online'],
        ] },
        { t: 'h', text: 'The common kinds of full stack' },
        { t: 'p', text: 'Job posts often name a particular combination. A **framework** is a ready-made structure you build your app inside, so you do not start from an empty page.' },
        { t: 'table', title: 'Four kinds you will see in job posts', head: ['Kind', 'Made of', 'In one line'], rows: [
          ['**MERN**', 'MongoDB, Express, React, Node.js', 'JavaScript everywhere. Express is a small Node.js framework for APIs'],
          ['**Next.js stack**', 'Next.js and PostgreSQL', 'Next.js is built on React and handles screens and server code together'],
          ['**Java full stack**', 'React or Angular, Spring Boot, SQL database', 'Common in large companies. Angular is another frontend framework'],
          ['**Python full stack**', 'React, Django or FastAPI, SQL database', 'Handy when the product is close to data or AI'],
        ] },
        { t: 'hand', text: 'You will not study four times. Think of vehicles: once you can drive one car, another brand takes days, not months. "How does a request reach the server and the data get saved?" has the same answer in all four stacks.' },
        { t: 'callout', kind: 'tip', title: 'Do not collect all four', text: 'The ideas carry over: screens, requests, data, login. Learn one kind well. The **Choose Your Stack** topic, next on your roadmap, helps you pick.' },
        { t: 'quiz', q: 'A job post asks for "MERN". What does it mostly tell you?', options: ['You must know four programming languages', 'The team uses MongoDB, Express, React and Node.js', 'The job is only about design', 'You will train AI models'], answer: 1, why: 'MERN is the first letter of four tools. All of the code is typically JavaScript or TypeScript.' },
        { t: 'h', text: 'A typical day' },
        { t: 'p', text: 'Days differ from team to team. This is a realistic example for a junior developer.' },
        { t: 'steps', items: [
          { title: 'Morning stand-up', text: 'A short team meeting: what you did, what you will do, what is blocking you.' },
          { title: 'Pick up a ticket', text: 'A **ticket** is one written task, such as "show delivery time on the order page".' },
          { title: 'Read existing code', text: 'Before adding anything, you find where it belongs. This often takes longer than writing.' },
          { title: 'Build and test', text: 'Change the screen, the API and maybe the database. Try it on your own computer.' },
          { title: 'Code review', text: 'A teammate reads your changes and suggests improvements before they are accepted.' },
          { title: 'Fix a bug', text: 'A user reports that the rating button does nothing on one phone. You investigate.' },
        ] },
        { t: 'h', text: 'The entry path in this app' },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'Full Stack Developer roadmap', caption: 'The order matches the Career goal screen.', steps: [
          { label: 'Start here', sub: 'Computer Basics, Tech Careers Explained, Choose Your Stack', tone: 'gray' },
          { label: 'Web basics', sub: 'HTML & CSS, JavaScript, Git & GitHub', tone: 'cyan' },
          { label: 'Frontend', sub: 'TypeScript, React', tone: 'violet' },
          { label: 'Backend and data', sub: 'Node.js & Express, REST APIs & Auth, SQL & PostgreSQL', tone: 'green' },
          { label: 'Interview skill', sub: 'DSA Essentials', tone: 'amber' },
        ] },
        { t: 'p', text: 'Nice to have afterwards: Next.js, MongoDB, Docker & Deployment, and CS Fundamentals. Some topics may still show "Coming soon" in the app.' },
        { t: 'callout', kind: 'warn', title: 'Reading is not enough', text: 'The roadmap tells you what to learn. Projects prove that you learned it. Plan to build two or three complete apps of your own along the way.' },
        { t: 'quiz', q: 'Which of these is normally NOT part of a full stack developer\'s job?', options: ['Writing an API', 'Creating a database table', 'Fixing a broken button', 'Training a large language model from scratch'], answer: 3, why: 'Training large models is specialised research and engineering work. A full stack developer builds the application around software, not the model itself.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take the feature "let users add a note to an order". Write one line each for the screen change, the API request and the database change, plus two checks the backend must do. A correct answer includes "is this the user\'s own order?" and a limit on the note\'s length.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Are you stronger in frontend or backend?', a: 'Answer honestly and give proof: "I am stronger in backend. In my project I designed the tables and the login. I can build clean screens, and I am improving my CSS." Claiming to be equally expert in everything sounds unlikely.' },
          { q: 'Explain what happens when a user submits a form in your project.', a: 'Walk through it in order: the screen checks the input, sends a request, the backend validates it again and checks who the user is, saves to the database, and returns a response that the screen shows.' },
        ] },
        { t: 'keypoints', items: [
          'A Full Stack Developer can build a feature across **frontend, backend and database**.',
          'It means broad ability, not mastery of everything.',
          'MERN, Next.js, Java + React and Python + React are different tool sets for the same job.',
          'Entry path: web basics, then React, then backend and SQL, then DSA, with real projects throughout.',
        ] },
      ],
    },
    // ───────────────────────────────────────── 3
    {
      id: 'ai-full-stack-developer', title: 'AI Full Stack Developer', minutes: 10, part: 'Part 2 · The roles in this app',
      summary: 'A full stack developer who builds products on top of AI models, and how that differs from an ML engineer or a data scientist.',
      blocks: [
        { t: 'h', text: 'First, a few AI words' },
        { t: 'p', text: 'A **model** is a program that has learned patterns from a very large amount of data, instead of being told every rule. A **Large Language Model**, or **LLM**, is a model that has learned from text and can write, summarise and answer.' },
        { t: 'p', text: 'The text you give it is called a **prompt**. Companies such as OpenAI, Anthropic and Google let developers use their LLMs through an API, so your backend can send a prompt and get a reply.' },
        { t: 'hand', text: 'You are not building the brain. The model lives on another company\'s computers. Your backend writes it a message, gets a reply and decides what to do with it, much like calling any other API.' },
        { t: 'h', text: 'What the job is' },
        { t: 'p', text: 'An **AI Full Stack Developer** does the full stack job from the last lecture, and also builds features powered by AI models. In the food app, that could be a chat helper that answers "where is my order?" using your real order data.' },
        { t: 'diagram', kind: 'seq', title: 'An AI helper inside the food app', caption: 'The model does not know your order. Your backend looks it up and includes it in the prompt.', actors: ['App', 'Backend', 'Database', 'LLM'], messages: [
          { from: 0, to: 1, text: 'Where is my food?' },
          { from: 1, to: 2, text: 'Find my order' },
          { from: 2, to: 1, text: 'Picked up', dashed: true },
          { from: 1, to: 3, text: 'Question and facts' },
          { from: 3, to: 1, text: 'Draft reply', dashed: true },
          { from: 1, to: 0, text: 'Checked reply', dashed: true },
        ] },
        { t: 'analogy', title: 'In real life', text: 'An LLM is like a very well-read new employee who has never seen your company\'s files. They write fluently, but if you do not hand them the right file, they may guess. Your job is to hand over the right file and check the answer.' },
        { t: 'h', text: 'What is inside the job' },
        { t: 'table', title: 'The extra AI layer', head: ['Piece', 'Plain meaning', 'Food app example'], rows: [
          ['**LLM API**', 'Sending prompts to a model and reading replies', 'The help chat'],
          ['**RAG**', 'Retrieval Augmented Generation: first find the right documents, then let the model answer from them', 'Answering from the refund policy'],
          ['**Agent**', 'A model that can choose and use tools to finish a task', 'Look up an order, then raise a refund request'],
          ['**Evals**', 'Repeatable tests of how good the answers are', '50 sample questions checked after each change'],
          ['**Cost and safety**', 'Limiting spend, protecting private data, blocking misuse', 'A user can never see another user\'s order'],
        ] },
        { t: 'hand', text: '**RAG** in one picture: an open-book exam. Before the model answers, your code finds the right pages (your order data or refund policy) and puts them in the prompt. The model did not memorise your company. It reads what you hand it, each time.' },
        { t: 'callout', kind: 'warn', title: 'Models can be confidently wrong', text: 'An LLM can produce an answer that sounds perfect and is false. This is often called a **hallucination**. Good products check facts, limit what the model may do, and ask a human to confirm risky actions.' },
        { t: 'quiz', q: 'The help chat invents a refund rule that does not exist. What is the most sensible fix?', options: ['Ask users not to read replies too carefully', 'Give the model the real policy text, test the answers and restrict risky actions', 'Make the chat window bigger', 'Delete the database'], answer: 1, why: 'Supplying the right information (RAG), testing with evals and limiting actions are the normal tools for this problem. They reduce errors, though they do not remove every one.' },
        { t: 'h', text: 'What your code does around the model' },
        { t: 'p', text: 'The model call is usually only a few lines. Most of your work is what happens before and after it. This version uses a stand-in function instead of a real model, so you can run it and see the shape.' },
        { t: 'code', lang: 'javascript', title: 'Facts in, checked reply out', code: `const orders = { 88: { userId: 1, status: 'Picked up' } };

function fakeModel(prompt) {                       // a real app calls an LLM API here
  return prompt.includes('Picked up') ? 'Your food has been picked up.' : 'I do not know.';
}

function help(userId, orderId, question) {
  const order = orders[orderId];
  if (!order || order.userId !== userId) return 'I cannot find that order.';
  const prompt = \`Order status: \${order.status}. Question: \${question}\`;
  return fakeModel(prompt);
}

console.log(help(1, 88, 'Where is my food?'));
console.log(help(2, 88, 'Where is my food?'));`, notes: [
          { line: 9, text: 'Permission is checked by code, before the model sees anything.' },
          { line: 10, text: 'Your code puts the real facts into the prompt.' },
        ], output: `Your food has been picked up.
I cannot find that order.` },
        { t: 'table', title: 'Before and after the model call', head: ['Stage', 'Your code does', 'If you skip it'], rows: [
          ['Before', 'Check who is asking, fetch only their data', 'One user sees another\'s order'],
          ['Before', 'Keep the prompt short and relevant', 'Higher cost, slower, vaguer answers'],
          ['After', 'Check the format and any claimed facts', 'Broken screens, invented rules'],
          ['After', 'Log results and collect feedback', 'You never learn it is failing'],
        ] },
        { t: 'h', text: 'What it is not' },
        { t: 'compare', left: { title: 'AI Full Stack Developer does', tone: 'good', items: ['Builds complete apps', 'Uses existing models through APIs', 'Builds chat, document search and agents', 'Tests answers and controls cost and safety'] }, right: { title: 'Usually does not', tone: 'bad', items: ['Train large models from scratch', 'Do research on new model designs', 'Replace a data scientist', 'Treat model output as always correct'] } },
        { t: 'table', title: 'Three roles people mix up', head: ['Role', 'Main question', 'Daily work'], rows: [
          ['**AI Full Stack Developer**', 'How do we turn a model into a useful product?', 'Screens, APIs, prompts, retrieval, evals'],
          ['**ML Engineer**', 'How do we train or adapt a model and run it reliably?', 'Data pipelines, training, serving models, monitoring'],
          ['**Data Scientist**', 'What does the data tell us, and can we predict it?', 'Statistics, experiments, models, explaining results'],
        ] },
        { t: 'p', text: '**ML** stands for Machine Learning: building programs that learn from data. ML engineers and data scientists usually need much more mathematics and statistics. Job titles in AI are young and loosely used, so always read the task list in a job post.' },
        { t: 'hand', text: 'Some posts say "AI Engineer" for this same work. Others use it for ML work. The description tells you which.' },
        { t: 'h', text: 'The kinds of AI full stack work' },
        { t: 'cards', items: [
          { title: 'AI product builder', text: 'Chat, assistants and writing tools inside web apps.' },
          { title: 'RAG developer', text: 'Answers drawn from a company\'s own documents, with sources.' },
          { title: 'Agent developer', text: 'Models that use tools to complete multi-step tasks.' },
        ] },
        { t: 'h', text: 'A typical day' },
        { t: 'steps', items: [
          { title: 'Check yesterday\'s answers', text: 'Read replies that users marked as unhelpful and find the reason.' },
          { title: 'Improve the feature', text: 'Change the prompt, the documents being searched, or the code around the model.' },
          { title: 'Run the evals', text: 'Make sure fixing one question did not break ten others.' },
          { title: 'Ordinary full stack work', text: 'Screens, APIs, database changes, code review and bugs. This is often most of the day.' },
        ] },
        { t: 'h', text: 'Skills and the entry path' },
        { t: 'diagram', kind: 'layers', title: 'AI skills sit on top of the full stack base', caption: 'Read from the bottom up. The base comes first.', layers: [
          { label: 'Building AI Apps', sub: 'LLM APIs, streaming, RAG, tools, agents, evals', tone: 'pink' },
          { label: 'LLMs & Prompting', sub: 'How models work and how to instruct them', tone: 'violet' },
          { label: 'Full stack base', sub: 'HTML to React, Node.js, APIs & Auth, SQL, Git, DSA', tone: 'cyan' },
          { label: 'Start here', sub: 'Computer Basics, careers, choosing a stack', tone: 'gray' },
        ] },
        { t: 'p', text: 'Nice to have: Next.js, Python, Docker & Deployment and System Design (planning how a large app stays fast and reliable).' },
        { t: 'callout', kind: 'mistake', title: 'Skipping the base', text: 'It is tempting to jump straight to AI. A demo is easy. A real product needs login, data, error handling and deployment, and that is the full stack base.' },
        { t: 'quiz', q: 'You enjoy statistics and experiments more than building screens. Which role is probably a closer match?', options: ['AI Full Stack Developer', 'Data Scientist', 'Frontend developer', 'DevOps engineer'], answer: 1, why: 'Data science is centred on data, statistics and experiments. AI full stack work is centred on building the product.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Think of one AI feature for an app you use. Write the question a user asks, the facts your code must fetch, who may see them, and one thing the model must never do. Then write three test questions, including one it should refuse. A correct result names a data source and a check that is done in code, not in the prompt.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Did you train the model in your AI project?', a: 'If you used a model through an API, say so plainly. Then talk about what you did build: what data you sent, how you handled wrong answers, how you tested quality and kept cost under control.' },
          { q: 'What is RAG in one or two sentences?', a: 'Before asking the model, the app searches your documents for the relevant parts and puts them in the prompt. The model then answers from that material instead of from memory alone.' },
        ] },
        { t: 'keypoints', items: [
          'AI Full Stack = **full stack developer + products built on AI models**.',
          'You mostly use existing models. Training them is a different job.',
          'RAG, agents, evals, cost and safety are the extra skills.',
          'Learn the full stack base first, then the AI topics.',
        ] },
      ],
    },
    // ───────────────────────────────────────── 4
    {
      id: 'developer-vs-engineer', title: 'Software Developer vs Software Engineer', minutes: 8, part: 'Part 2 · The roles in this app',
      summary: 'The honest answer: the two titles overlap heavily. Here is what difference there is, and why this app still offers a separate roadmap for each.',
      blocks: [
        { t: 'h', text: 'The honest answer first' },
        { t: 'p', text: 'Many companies use **Software Developer** and **Software Engineer** for the same job. One company\'s developer does exactly what another company\'s engineer does. There is no single official rule across the industry.' },
        { t: 'hand', text: 'Please do not lose sleep over this one. Read the task list, not the title.' },
        { t: 'p', text: 'When people do draw a line, it is about **emphasis**. "Developer" leans towards building features. "Engineer" leans towards how the whole system is designed so that it keeps working as it grows.' },
        { t: 'compare', left: { title: 'Developer emphasis', tone: 'neutral', items: ['Write, test and maintain application code', 'Turn requirements into working features', 'Fix bugs and review code', 'Work with databases and APIs'] }, right: { title: 'Engineer emphasis', tone: 'neutral', items: ['All of the developer work', 'Choose data structures and algorithms that still work with a lot of data', 'Design systems that stay reliable when busy', 'Plan testing, monitoring and long-term upkeep'] } },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'The same feature, two lenses', caption: 'A good person in either role asks all of these. The difference is only where the extra attention goes.', steps: [
          { label: 'The request', sub: '"Add coupons to the food app"', tone: 'gray' },
          { label: 'Build lens', sub: 'Screen to enter a code, API to check it, table to store it', tone: 'cyan' },
          { label: 'Design lens', sub: 'What if a million people apply it at 8 pm? Can one code be used twice?', tone: 'violet' },
        ] },
        { t: 'hand', text: 'Take "add photo upload". The developer view asks: does the button work and does the photo appear? The engineer view also asks: what if the file is huge, ten thousand people upload at once, or the upload stops halfway? Same feature, more "what ifs".' },
        { t: 'analogy', title: 'In real life', text: 'One person is asked to add a room to a house. Another is asked to check that the foundation can carry it and the wiring can take the load. In many small projects, the same person does both.' },
        { t: 'h', text: 'Walkthrough: the design lens on coupons' },
        { t: 'p', text: '"Can one code be used twice?" deserves a closer look, because it shows what the extra thinking is. Two requests for the same one-time coupon arrive almost together.' },
        { t: 'diagram', kind: 'seq', title: 'The race the design lens looks for', actors: ['Phone A', 'Phone B', 'Server', 'Database'], messages: [
          { from: 0, to: 2, text: 'apply SAVE50' },
          { from: 1, to: 2, text: 'apply SAVE50' },
          { from: 2, to: 3, text: 'A: is it used?' },
          { from: 3, to: 2, text: 'no', dashed: true },
          { from: 2, to: 3, text: 'B: is it used?' },
          { from: 3, to: 2, text: 'no', dashed: true },
          { from: 2, to: 3, text: 'A: mark used, give discount' },
          { from: 2, to: 3, text: 'B: mark used, give discount' },
        ], caption: 'Each step looks correct on its own. Together they give the discount twice.' },
        { t: 'code', lang: 'javascript', title: 'Check and mark in one step', code: `const used = new Set();

function applyOnce(code) {
  if (used.has(code)) return 'already used';
  used.add(code);                    // nothing can run between these two lines here
  return 'discount given';
}

console.log(applyOnce('SAVE50'));
console.log(applyOnce('SAVE50'));`, notes: [
          { line: 4, text: 'In a real app with several servers, a Set in memory is not enough. The database must do the check and the mark as one operation, for example with a unique constraint.' },
        ], output: `discount given
already used` },
        { t: 'table', title: 'Questions each lens adds', head: ['Topic', 'Build question', 'Design question'], rows: [
          ['Search', 'Does it return matching dishes?', 'Is it still fast with a hundred thousand dishes?'],
          ['Payment', 'Does the button work?', 'What if the reply is lost after the money is taken?'],
          ['Release', 'Does it run on my laptop?', 'How do we go back if it breaks?'],
          ['Data', 'Is it saved?', 'Who may read it, and is there a backup?'],
        ] },
        { t: 'p', text: 'You can practise the design lens from your first project. Ask "what if two people do this at once, what if it is huge, what if it stops halfway?". You do not need a senior title to ask.' },
        { t: 'h', text: 'Short forms you will see' },
        { t: 'table', title: 'Titles decoded', head: ['Title', 'What it usually means'], rows: [
          ['**SDE**', 'Software Development Engineer. Developer and engineer in one title'],
          ['**SDE-1**', 'The entry level. Numbers go up with experience'],
          ['**SWE**', 'Short for Software Engineer'],
          ['**Programmer analyst, Associate engineer**', 'Entry titles used by some companies. Duties vary'],
          ['**Junior / Senior**', 'Experience and responsibility, not a different kind of work'],
        ] },
        { t: 'callout', kind: 'info', title: 'About degrees and the word "engineer"', text: 'Many companies hire software engineers without asking for a specific engineering degree, but some do set degree requirements. A few countries also regulate who may call themselves an engineer. Always check the eligibility lines of the job post.' },
        { t: 'quiz', q: 'Company A posts "Software Developer" and Company B posts "Software Engineer". What can you conclude?', options: ['B always pays more', 'A does not involve design', 'Nothing certain until you read the responsibilities and requirements', 'Only B asks coding questions'], answer: 2, why: 'Titles are set by each company. The responsibilities, required skills and interview process tell you what the job really is.' },
        { t: 'h', text: 'How the work changes with experience' },
        { t: 'p', text: 'Level words matter more than the choice between developer and engineer. Names differ between companies, but the direction is similar: more uncertainty, wider effect, and more responsibility for other people\'s work.' },
        { t: 'table', title: 'A common shape of the ladder', head: ['Level', 'You are given', 'You are expected to'], rows: [
          ['Entry (junior, SDE-1)', 'A clear task', 'Finish it well, ask early, learn the codebase'],
          ['Mid', 'A feature', 'Plan it, build it, test it, handle surprises'],
          ['Senior', 'A problem', 'Decide what to build, design it, review others'],
          ['Lead or staff', 'An area with several teams', 'Set direction and remove risks'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'Scope grows with trust', steps: [{ label: 'A task', sub: 'cyan' }, { label: 'A feature', sub: 'violet' }, { label: 'A system', sub: 'amber' }, { label: 'Several systems', sub: 'green' }] },
        { t: 'hand', text: 'In a first job, "asks good questions early" is worth more than "never asks". A day stuck in silence helps nobody.' },
        { t: 'h', text: 'Where full stack fits' },
        { t: 'p', text: '"Software developer" is a wide family name. Full stack, frontend and backend developers are all software developers. The more specific title only says which part of the app you mostly work on.' },
        { t: 'diagram', kind: 'tree', title: 'A family, not separate worlds', root: { label: 'Developer', children: [
          { label: 'Frontend' },
          { label: 'Backend' },
          { label: 'Full stack' },
          { label: 'Mobile' },
        ] } },
        { t: 'h', text: 'Why this app has two roadmaps for them' },
        { t: 'p', text: 'The two goals differ in how much they prepare you for **interview depth**. Both include DSA (problem solving with data) and CS Fundamentals (how operating systems, networks and databases work).' },
        { t: 'table', title: 'The two roadmaps compared', head: ['Topic', 'Software Developer', 'Software Engineer'], rows: [
          ['Computer Basics, careers, choosing a stack', 'Yes', 'Yes'],
          ['Git & GitHub, DSA Essentials', 'Yes', 'Yes'],
          ['Node.js, APIs & Auth, SQL, CS Fundamentals', 'Yes', 'Yes'],
          ['JavaScript', 'Yes', 'Yes'],
          ['System Design', 'Not listed', 'Yes'],
        ] },
        { t: 'p', text: '**DSA** stands for data structures and algorithms: ways of organising data, and step-by-step methods for solving problems with it. Many companies test it in interviews, which is why both roadmaps include it.' },
        { t: 'callout', kind: 'tip', title: 'New to programming?', text: 'DSA Essentials and Node.js expect basic JavaScript, so read the early **JavaScript** lectures before them. JavaScript in turn expects a little HTML, so peek at the first lectures of **HTML & CSS** too, even if your roadmap does not require it.' },
        { t: 'quiz', q: 'Which statement is the most accurate?', options: ['Developers never think about design', 'Engineers do not write code', 'The titles overlap heavily, with engineer sometimes stressing system design', 'You must pick one title forever'], answer: 2, why: 'Both write code and both think about design. Any difference is one of emphasis and depends on the company. People move between the titles all the time.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take "add a like button". Write three build tasks and three "what if" questions. Then find two job posts, one titled developer and one titled engineer, and compare their task lists. A correct result shows which lines are the same, and you will usually find that many are.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'What do you think a software engineer does beyond writing code?', a: 'Understands the problem, discusses trade-offs, tests, reviews others\' code, and thinks about what happens when the system is busy or something fails.' },
          { q: 'Should I apply to both "developer" and "engineer" openings?', a: 'Yes, if the requirements match your skills. Filtering by title alone would hide many suitable openings.' },
        ] },
        { t: 'keypoints', items: [
          'The two titles **overlap heavily** and each company uses them its own way.',
          'Where there is a difference, engineer stresses design, scale and reliability.',
          'SDE-1 is a common name for an entry-level role.',
          'Judge a job by its responsibilities, not its title.',
        ] },
      ],
    },
    // ───────────────────────────────────────── MERN
    {
      id: 'mern-stack-developer', title: "MERN Stack Developer", minutes: 11, part: "Part 2 · The roles in this app",
      summary: "One language from screen to database: what the four letters mean, the daily work, the learning order and the interview.",
      blocks: [
        { t: 'h', text: "What the four letters stand for" },
        { t: 'p', text: "A **MERN Stack Developer** is a full stack developer who builds web apps with four particular tools. A **stack** is simply the set of tools that run one app together." },
        { t: 'table', title: "MERN in plain words", head: ['Letter', 'Tool', 'What it is', 'In the food app'], rows: [
          ["**M**", "MongoDB", "A database that stores records as documents, which look much like JSON", "Keeps each order with its list of dishes"],
          ["**E**", "Express", "A small framework for writing a server's API in Node.js", "Receives \"place order\""],
          ["**R**", "React", "A library for building screens from reusable pieces", "Draws the menu and cart"],
          ["**N**", "Node.js", "A program that runs JavaScript outside the browser, such as on a server", "Runs the backend"],
        ] },
        { t: 'diagram', kind: 'layers', title: "How the four fit together", caption: "A request travels down and the answer travels back up. The same language is used at every level.", layers: [
          { label: "React", sub: "Runs in the user's browser", tone: 'cyan' },
          { label: "Express", sub: "Decides what each request should do", tone: 'violet' },
          { label: "Node.js", sub: "Runs the server code, with Express inside it", tone: 'green' },
          { label: "MongoDB", sub: "Remembers the data", tone: 'amber' },
        ] },
        { t: 'hand', text: "The big draw is **one language**. JavaScript on the screen, JavaScript on the server, and data that looks like JavaScript objects. A beginner has one grammar to learn instead of two." },
        { t: 'h', text: "What you do in a day" },
        { t: 'p', text: "Suppose the task is: \"Let customers save favourite dishes\". You touch every layer, usually in a single day or two." },
        { t: 'steps', items: [
          { title: "Pick up the task", text: "Read what is wanted and ask about unclear points, such as the largest number of favourites." },
          { title: "Shape the data", text: "Decide how a favourite is stored in MongoDB." },
          { title: "Write the endpoint", text: "An **endpoint** is one address the API answers, such as `POST /favourites`. Check who the user is first." },
          { title: "Build the screen", text: "Add a heart button in React and show a message if saving fails." },
          { title: "Test and review", text: "Try it, write tests, open a **pull request** (a request to merge your change) and reply to comments." },
        ] },
        { t: 'code', lang: 'javascript', title: "A taste of the backend part", code: `app.post('/favourites', requireLogin, async (req, res) => {
  const { dishId } = req.body;
  if (!dishId) return res.status(400).json({ error: 'dishId is required' });

  await favourites.updateOne(
    { userId: req.user.id, dishId },
    { $set: { savedAt: new Date() } },
    { upsert: true }
  );
  res.status(201).json({ saved: true });
});`, notes: [
          { line: 1, text: "Only a logged in user reaches this code." },
          { line: 3, text: "Never trust what the screen sends. Check it." },
          { line: 8, text: "Insert if new, update if it exists. Tapping twice does not make two favourites." },
        ] },
        { t: 'h', text: 'Walkthrough: one tap on the heart button' },
        { t: 'diagram', kind: 'seq', title: 'Save a favourite, end to end', actors: ['React', 'Express', 'MongoDB'], messages: [
          { from: 0, to: 1, text: 'POST /favourites { dishId: 7 } with login token' },
          { from: 1, to: 1, text: 'requireLogin: who is this?' },
          { from: 1, to: 1, text: 'is dishId present?' },
          { from: 1, to: 2, text: 'updateOne with upsert' },
          { from: 2, to: 1, text: 'done', dashed: true },
          { from: 1, to: 0, text: '201 { saved: true }', dashed: true },
          { from: 0, to: 0, text: 'fill the heart' },
        ] },
        { t: 'table', title: 'Where each failure shows up', head: ['What went wrong', 'Server replies', 'Screen should'], rows: [
          ['Not logged in', '`401`', 'Ask the user to sign in'],
          ['`dishId` missing', '`400`', 'Show an error, this is usually your bug'],
          ['Database unreachable', '`500`', 'Say it was not saved and offer retry'],
          ['No network', 'No reply at all', 'Undo the filled heart'],
        ] },
        { t: 'code', lang: 'javascript', title: 'What the stored document looks like', code: `{
  userId: 'u_501',
  dishId: 7,
  savedAt: '2026-03-14T10:15:00Z',
}`, notes: [
          { line: 2, text: 'Linking to the user by id, not copying the user\'s whole record.' },
          { line: 3, text: 'userId and dishId together should be unique. Add a unique index so the database enforces it.' },
        ] },
        { t: 'p', text: 'One note on the endpoint above: in Express 5 a rejected promise from an `async` handler is passed to your error handler. In older Express 4 projects you must catch it yourself, or the request can hang. Check the version a team uses.' },
        { t: 'h', text: "What you usually do not do" },
        { t: 'compare', left: { title: "Part of the job", tone: 'good', items: ["React screens that call your own API", "APIs with Node.js and Express", "MongoDB data design and queries", "Login, deployment and bug fixing"] }, right: { title: "Usually someone else's job", tone: 'neutral', items: ["Designing the brand and visuals from scratch", "Running large server fleets", "Training machine learning models", "Building native Android or iPhone apps"] } },
        { t: 'callout', kind: 'warn', title: "Do not stop at MongoDB", text: "Many teams also use SQL databases, and many interviews ask SQL. **SQL & PostgreSQL** is marked nice to have on this roadmap. Treat it as very nice to have." },
        { t: 'quiz', q: "In the MERN stack, which tool runs JavaScript on the server?", options: ["React", "MongoDB", "Node.js", "HTML"], answer: 2, why: "Node.js runs JavaScript outside the browser. Express is a framework that works inside it, React builds the screens and MongoDB stores data." },
        { t: 'h', text: 'Common beginner problems' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
          ['The browser says "blocked by CORS"', 'Screen and API run on different addresses and the server has not allowed it', 'Allow that origin on the server, or use a development proxy'],
          ['`req.body` is `undefined`', 'The JSON reading middleware is missing', 'Add `app.use(express.json())` before the routes'],
          ['The screen does not update after saving', 'State was not updated', 'Set new state, or fetch again'],
          ['Passwords visible in the database', 'Stored as typed', 'Store a slow salted hash, using a library such as bcrypt'],
          ['Works locally, fails online', 'Missing environment variables', 'Set the database address and secrets on the host'],
        ] },
        { t: 'p', text: '**Middleware** is a function that runs on a request before your handler, such as the login check above. **CORS** is a browser rule about which web addresses may call which servers.' },
        { t: 'h', text: "What to learn, in order" },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "MERN roadmap with topic names from this app", caption: "Build something small after each stage.", steps: [
          { label: "Start here", sub: "Computer Basics, Tech Careers Explained, Choose Your Stack", tone: 'gray' },
          { label: "Web basics", sub: "HTML & CSS, then JavaScript, then Git & GitHub", tone: 'cyan' },
          { label: "Screens", sub: "React", tone: 'violet' },
          { label: "Server and data", sub: "Node.js & Express, then MongoDB, then REST APIs & Auth", tone: 'green' },
          { label: "Interviews", sub: "DSA Essentials", tone: 'amber' },
        ] },
        { t: 'p', text: "Nice to have afterwards: **TypeScript** (JavaScript with type checks), **Next.js**, **SQL & PostgreSQL** and **Docker & Deployment**. Some topics may still show \"Coming soon\"." },
        { t: 'hand', text: "Do not start with React. If JavaScript promises and functions are shaky, React errors will feel like magic spells going wrong." },
        { t: 'h', text: "What interviews ask" },
        { t: 'table', title: "MERN interview areas", head: ['Area', 'A typical question'], rows: [
          ["JavaScript", "What is a closure? How does the event loop handle a promise?"],
          ["React", "When does a component render again? What are effects for?"],
          ["Node.js and Express", "What is middleware? How do you handle errors?"],
          ["REST and login", "How does a JWT (a signed login token) work?"],
          ["MongoDB", "When do you embed data and when do you link it? What is an index?"],
          ["Coding", "A small problem using arrays, strings or maps"],
        ] },
        { t: 'h', text: "Where it can lead" },
        { t: 'cards', items: [
          { title: "Startup builder", text: "Ships whole features from end to end." },
          { title: "Product developer", text: "Adds to a growing web app and gets deeper in one side." },
          { title: "Freelancer", text: "Builds sites and dashboards for clients." },
          { title: "Later moves", text: "Frontend or backend specialist, AI full stack, or technical lead." },
        ] },
        { t: 'analogy', title: "In real life", text: "A MERN developer is like a cook running a small cafe kitchen with one familiar set of tools. Starter, main and dessert are all within reach. A large banquet hall splits the work among specialists." },
        { t: 'hand', text: "Job posts saying MERN usually mean \"JavaScript full stack\". Read them for what else they want: TypeScript, Next.js and SQL appear often." },
        { t: 'quiz', q: "You are choosing between storing favourites only in the browser or in MongoDB. The user wants to see them on a second phone. Which is right?", options: ["In the database, through the API", "Only in the browser", "In the CSS file", "In the page title"], answer: 0, why: "Data that must follow the user between devices has to be stored on the server side." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Design "remove a favourite". Write the method and address, the checks, the database operation and the reply. A correct answer uses `DELETE /favourites/:dishId`, requires login, deletes only the record belonging to that user, and returns a success status even if it was already removed.' },
        { t: 'qa', title: "Interview angle", items: [
          { q: "Why did you choose MERN for your project?", a: "Give a real reason: one language across the app, fast to build, and a document shape that matched your data. Mention one limit you noticed." },
          { q: "What happens when a user logs in to your app?", a: "The screen sends the details over HTTPS, the server checks them against a stored password hash, then returns a session cookie or token that later requests carry." },
          { q: "How do you protect an endpoint?", a: "A middleware verifies the login before the handler runs, and the handler also checks that this user is allowed to touch this record." },
        ] },
        { t: 'keypoints', items: [
          "MERN is **MongoDB, Express, React and Node.js**.",
          "One language, JavaScript, covers screen to database.",
          "Order: web basics, React, Node and MongoDB, login, then DSA.",
          "Learn SQL too: many jobs expect it.",
          "A deployed app you can explain is your best proof.",
        ] },
      ],
    },
    // ───────────────────────────────────────── MEAN
    {
      id: 'mean-stack-developer', title: "MEAN Stack Developer", minutes: 11, part: "Part 2 · The roles in this app",
      summary: "Like MERN but with Angular: a structured framework often found in enterprise teams.",
      blocks: [
        { t: 'h', text: "One letter changes, and so does the style" },
        { t: 'p', text: "**MEAN** is **MongoDB, Express, Angular and Node.js**. Three parts match MERN. The difference is the frontend: **Angular** instead of React." },
        { t: 'p', text: "Angular is a **full framework** from Google. It arrives with its own way to do navigation, forms and calls to the server, and it is written in **TypeScript**, which is JavaScript with type checks. React is a smaller library that leaves more of those choices to the team." },
        { t: 'table', title: "Angular and React, side by side", head: ['', 'Angular (MEAN)', 'React (MERN)'], rows: [
          ["What it is", "A complete framework", "A library for screens"],
          ["Language", "TypeScript", "JavaScript or TypeScript"],
          ["Navigation and forms", "Built in", "Usually chosen from other packages"],
          ["Feel for a beginner", "More to learn at the start, then very consistent", "Quicker start, more decisions later"],
          ["Often seen in", "Large business and internal applications", "A wide range, including many startups"],
        ] },
        { t: 'hand', text: "Think of it as a furnished flat against an empty one. Angular is furnished: less choosing, but you follow the layout. React is empty: freedom, and you buy every chair yourself." },
        { t: 'h', text: "Words you will meet in Angular" },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "How data reaches an Angular screen", caption: "Each piece has one job, which keeps large applications orderly.", steps: [
          { label: "Component", sub: "One part of the screen and its behaviour", tone: 'cyan' },
          { label: "Service", sub: "Shared logic, such as fetching orders", tone: 'violet' },
          { label: "HTTP client", sub: "Sends the request to the API", tone: 'amber' },
          { label: "Express API on Node.js", sub: "Checks rules", tone: 'green' },
          { label: "MongoDB", sub: "Stores the data", tone: 'gray' },
        ] },
        { t: 'table', title: "Angular vocabulary", head: ['Word', 'Plain meaning'], rows: [
          ["**Dependency injection**", "Angular hands a component the services it needs, instead of the component creating them"],
          ["**Signals**", "Values that tell Angular when they change, so the screen can update"],
          ["**RxJS**", "A library for handling streams of values over time, such as search results while you type"],
          ["**Change detection**", "How Angular works out which parts of the screen to redraw"],
          ["**Routing**", "Showing a different screen for each web address"],
        ] },
        { t: 'h', text: "What you do in a day" },
        { t: 'steps', items: [
          { title: "Read the ticket", text: "For example, \"managers need to filter orders by branch\". Find the part of the app it belongs to." },
          { title: "Write the component and service", text: "The component shows the filter. The service asks the API." },
          { title: "Update the API", text: "Accept a branch value, check the user may see that branch, query MongoDB." },
          { title: "Test and handle errors", text: "What appears when there are no orders, or the network fails?" },
          { title: "Review and release", text: "Read a teammate's code and ship together." },
        ] },
        { t: 'quiz', q: "What is the main difference between MEAN and MERN?", options: ["MEAN uses no database", "MERN does not use Node.js", "MEAN is only for mobile phones", "MEAN uses Angular for the screens, MERN uses React"], answer: 3, why: "MongoDB, Express and Node.js are shared. Only the frontend tool differs, though it changes how you write the screens a great deal." },
        { t: 'h', text: 'A taste of Angular code' },
        { t: 'p', text: 'Reading a little code makes the vocabulary stick. This is a small component and the service it uses, in the style of current Angular.' },
        { t: 'code', lang: 'typescript', title: 'A service and a component', code: `@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);

  byBranch(branch: string) {
    return this.http.get<Order[]>('/api/orders', { params: { branch } });
  }
}

@Component({
  selector: 'app-orders',
  template: \`
    <button (click)="load('north')">North branch</button>
    @for (order of orders(); track order.id) {
      <p>{{ order.id }}: {{ order.total }}</p>
    } @empty {
      <p>No orders.</p>
    }
  \`,
})
export class OrdersComponent {
  private service = inject(OrderService);
  orders = signal<Order[]>([]);

  load(branch: string) {
    this.service.byBranch(branch).subscribe((list) => this.orders.set(list));
  }
}`, notes: [
          { line: 1, text: 'One shared copy of this service for the whole app.' },
          { line: 3, text: 'Dependency injection: ask for the HTTP client, do not create it.' },
          { line: 6, text: 'Returns a stream. Nothing is sent until someone subscribes.' },
          { line: 14, text: 'Built-in template loop, with a block for the empty case.' },
          { line: 23, text: 'A signal. Setting it updates the screen.' },
          { line: 26, text: 'Subscribe, then store the result.' },
        ] },
        { t: 'table', title: 'Walkthrough of one click', head: ['Step', 'What happens'], rows: [
          ['Click', 'The template calls `load(\'north\')`'],
          ['Service', 'Builds `GET /api/orders?branch=north`'],
          ['Express', 'Checks the user may see that branch, queries MongoDB'],
          ['Reply', 'The list arrives in `subscribe`'],
          ['Signal', '`orders.set` and Angular redraws the list'],
        ] },
        { t: 'p', text: 'The file leaves out the import lines and the `Order` type to keep it short. A real component also handles errors, for example by showing a message when the request fails.' },
        { t: 'h', text: "What you usually do not do" },
        { t: 'compare', left: { title: "Part of the job", tone: 'good', items: ["Large Angular applications in TypeScript", "APIs with Node.js and Express", "MongoDB data design", "Maintaining long lived software with a team"] }, right: { title: "Not usually part of it", tone: 'neutral', items: ["Mixing several screen libraries in one app", "Skipping TypeScript", "Designing the visuals from scratch", "Running the cloud infrastructure alone"] } },
        { t: 'h', text: "What to learn, in order" },
        { t: 'diagram', kind: 'layers', title: "MEAN roadmap, read from the top down", layers: [
          { label: "1. Start here", sub: "Computer Basics, Tech Careers Explained, Choose Your Stack", tone: 'gray' },
          { label: "2. Web basics", sub: "HTML & CSS, JavaScript, Git & GitHub", tone: 'cyan' },
          { label: "3. Frontend", sub: "TypeScript, then Angular", tone: 'pink' },
          { label: "4. Server and data", sub: "Node.js & Express, MongoDB, REST APIs & Auth", tone: 'green' },
          { label: "5. Interviews", sub: "DSA Essentials", tone: 'amber' },
        ] },
        { t: 'p', text: "Nice to have: **SQL & PostgreSQL**, **Docker & Deployment** and **CS Fundamentals**. Some topics may still show \"Coming soon\"." },
        { t: 'hand', text: "Do not skip TypeScript to reach Angular faster. Every Angular file is TypeScript, so you would be learning two things at once and blaming the wrong one." },
        { t: 'h', text: 'Common beginner problems' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
          ['Nothing is requested when you call the service', 'An `HttpClient` stream was never subscribed to', 'Subscribe, or convert it to a signal'],
          ['Error that no provider exists for `HttpClient`', 'In some versions and setups it must be registered', 'Add `provideHttpClient()` to the app configuration'],
          ['Screen shows old data', 'An array was changed in place inside a signal', 'Set a new array'],
          ['Search sends a request on every key', 'No waiting between keystrokes', 'Use RxJS `debounceTime` and `switchMap`'],
          ['Hundreds of lines in one component', 'Logic and screen mixed', 'Move logic into services'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'A search box done well', steps: [{ label: 'User types', sub: 'cyan' }, { label: 'Wait for a short pause', sub: 'debounceTime', tone: 'violet' }, { label: 'Cancel the older request', sub: 'switchMap', tone: 'amber' }, { label: 'Show the newest results', sub: 'green' }] },
        { t: 'p', text: 'This little flow is a favourite interview example, because it explains why RxJS exists: it handles values that arrive **over time**.' },
        { t: 'h', text: "What interviews ask" },
        { t: 'list', items: [
          "**TypeScript:** types, interfaces, classes, generics.",
          "**Angular:** components, dependency injection, RxJS, signals.",
          "**Angular in practice:** routing, forms and change detection.",
          "**Backend:** Node.js, Express and MongoDB.",
          "**Basics:** JavaScript fundamentals, because Angular sits on top of them.",
        ] },
        { t: 'h', text: "Where it can lead" },
        { t: 'cards', items: [
          { title: "Enterprise web developer", text: "Dashboards and internal tools." },
          { title: "Product developer", text: "Large forms, user roles and permissions." },
          { title: "Migration work", text: "Upgrading older Angular applications. Note that the old **AngularJS** is a different framework from today's Angular." },
          { title: "Later moves", text: "Frontend lead, backend developer, or architect for large applications." },
        ] },
        { t: 'analogy', title: "In real life", text: "A large hospital has fixed procedures so that any trained nurse can take over a shift. Angular gives big teams the same thing: a newcomer knows where to look." },
        { t: 'callout', kind: 'tip', title: "Choosing MEAN", text: "Pick it when the openings you want list Angular. Check several job posts in your city before deciding, since demand differs by place and company." },
        { t: 'quiz', q: "A team has twenty developers on one business application and wants everyone to structure code the same way. Why might Angular suit them?", options: ["It needs no learning", "It comes with built in patterns for structure, routing and forms", "It replaces the database", "It removes the need for testing"], answer: 1, why: "A framework with agreed conventions helps large teams stay consistent. It still has to be learned and tested." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On paper, add a second button for the south branch and describe what appears when that branch has no orders. A correct answer reuses `load` with `\'south\'` and shows the text from the `@empty` block. Then list what the API must check so a north manager cannot read south orders.' },
        { t: 'qa', title: "Interview angle", items: [
          { q: "What is dependency injection and why use it?", a: "A class receives what it needs from outside. Angular provides the services. This makes code easier to share and to test with fake versions." },
          { q: "When would you use a signal and when RxJS?", a: "Signals suit values the screen reads, such as a selected filter. RxJS suits events and asynchronous streams where you need to combine, delay or cancel." },
          { q: "Do you know React as well?", a: "Answer honestly. You can add that components, state and API calls carry over, and give an example of learning something new quickly." },
        ] },
        { t: 'keypoints', items: [
          "MEAN is **MongoDB, Express, Angular and Node.js**.",
          "Angular is a full TypeScript framework with its own conventions.",
          "Order: web basics, TypeScript, Angular, server and data, DSA.",
          "Interviews go deep into Angular itself.",
          "Common in business applications. Check local job posts.",
        ] },
      ],
    },
    // ───────────────────────────────────────── Java
    {
      id: 'java-full-stack-developer', title: "Java Full Stack Developer", minutes: 11, part: "Part 2 · The roles in this app",
      summary: "Java and Spring Boot on the server, React or Angular on the screen, with a relational database underneath.",
      blocks: [
        { t: 'h', text: "What the role is" },
        { t: 'p', text: "A **Java Full Stack Developer** writes the server side in **Java** and the screens in a web framework such as **React** or **Angular**. Data usually lives in a **relational database**, which stores it in tables with rows and columns." },
        { t: 'p', text: "**Spring Boot** is the usual Java framework. It sets up a web server and connects the pieces, so you can concentrate on the rules of the business. Java is a long established language, widely used in banking, insurance, retail and many large product companies." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "One request in a Spring Boot app", caption: "Layers keep each concern in one place. Interviewers often ask you to explain this path.", steps: [
          { label: "Screen (React or Angular)", sub: "Sends a request", tone: 'cyan' },
          { label: "Controller", sub: "Receives it and checks the input", tone: 'violet' },
          { label: "Service", sub: "Applies the business rules", tone: 'pink' },
          { label: "Repository", sub: "Reads and writes data", tone: 'amber' },
          { label: "Database", sub: "Stores the tables", tone: 'gray' },
        ] },
        { t: 'hand', text: "Same food order, three jobs: the controller takes the order, the service decides whether it is allowed and what it costs, the repository writes it into the book." },
        { t: 'table', title: "The tools in plain words", head: ['Tool', 'What it is for'], rows: [
          ["**Java**", "The programming language. Types are checked before the program runs"],
          ["**Spring Boot**", "Builds APIs and services in Java"],
          ["**JPA and Hibernate**", "Map Java objects to database tables"],
          ["**Spring Security**", "Handles login and permissions"],
          ["**Maven or Gradle**", "Build the project and fetch the libraries it needs"],
          ["**JUnit**", "Writes automated tests"],
        ] },
        { t: 'h', text: "What you do in a day" },
        { t: 'steps', items: [
          { title: "Stand-up", text: "A short team meeting about progress and blocks." },
          { title: "Add an endpoint", text: "For example \"cancel an order\": controller, service, repository." },
          { title: "Protect the data", text: "Use a **transaction** so the order status and the refund record change together or not at all." },
          { title: "Write tests", text: "Check that a delivered order cannot be cancelled." },
          { title: "Update the screen", text: "Add the cancel button and show the reason if it fails." },
          { title: "Read logs", text: "Something fails in the test environment. The log tells you where." },
        ] },
        { t: 'code', lang: 'java', title: "A taste of the service layer", code: `@Service
public class OrderService {
    private final OrderRepository orders;

    public OrderService(OrderRepository orders) {
        this.orders = orders;
    }

    @Transactional
    public void cancel(Long orderId) {
        Order order = orders.findById(orderId).orElseThrow();
        if (order.getStatus() == Status.DELIVERED) {
            throw new IllegalStateException("Delivered orders cannot be cancelled");
        }
        order.setStatus(Status.CANCELLED);
    }
}`, notes: [
          { line: 5, text: "Spring passes the repository in. This is dependency injection." },
          { line: 9, text: "All changes inside succeed together or are rolled back." },
          { line: 12, text: "The business rule lives on the server, where users cannot bypass it." },
        ] },
        { t: 'quiz', q: "In a layered Spring Boot application, where does a rule such as \"delivered orders cannot be cancelled\" belong?", options: ["In the service layer", "Only in the button's colour", "In the database password", "In the build tool"], answer: 0, why: "The service layer holds business rules. The screen may also hide the button, but the server must enforce the rule." },
        { t: 'h', text: 'Walkthrough: cancelling order 88' },
        { t: 'diagram', kind: 'seq', title: 'One cancel request', actors: ['Screen', 'Controller', 'Service', 'Repository', 'Database'], messages: [
          { from: 0, to: 1, text: 'POST /orders/88/cancel' },
          { from: 1, to: 2, text: 'cancel(88)' },
          { from: 2, to: 2, text: 'transaction begins' },
          { from: 2, to: 3, text: 'findById(88)' },
          { from: 3, to: 4, text: 'SELECT ...' },
          { from: 4, to: 3, text: 'status PREPARING', dashed: true },
          { from: 2, to: 2, text: 'rule: not delivered, so allowed' },
          { from: 2, to: 2, text: 'set status to CANCELLED' },
          { from: 2, to: 4, text: 'commit writes the UPDATE' },
          { from: 1, to: 0, text: 'success', dashed: true },
        ] },
        { t: 'p', text: 'Notice that the code never calls `save`. Inside a transaction, JPA watches the objects it loaded and writes their changes when the transaction commits. This is called **dirty checking**, and interviewers like to ask about it.' },
        { t: 'table', title: 'What if it is delivered?', head: ['Step', 'Result'], rows: [
          ['Rule check', 'Throws `IllegalStateException`'],
          ['Transaction', 'Rolls back, nothing changes'],
          ['HTTP reply', '`500` by default. Map it to `409 Conflict` with an exception handler'],
          ['Screen', 'Shows "Delivered orders cannot be cancelled"'],
        ] },
        { t: 'table', title: 'Java and JavaScript', head: ['Question', 'Java', 'JavaScript'], rows: [
          ['Types', 'Checked before running', 'Checked while running (TypeScript adds earlier checks)'],
          ['Runs on', 'The Java Virtual Machine', 'Browsers and Node.js'],
          ['Usual use here', 'Backend services', 'Screens, and backends with Node.js'],
          ['Relationship', 'Different language, despite the similar name', 'The name was chosen partly for marketing'],
        ] },
        { t: 'h', text: "What you usually do not do" },
        { t: 'compare', left: { title: "Part of the job", tone: 'good', items: ["Services and APIs with Spring Boot", "Screens with React or Angular", "Relational data and transactions", "Tests and a build pipeline"] }, right: { title: "Not required or not usual", tone: 'neutral', items: ["Mastering both React and Angular at the start", "Managing the servers alone", "Designing the visuals", "Training machine learning models"] } },
        { t: 'hand', text: "Some think Java work is all old code. There is plenty of long lived software to maintain, and plenty of new services too. Ask in the interview which you would be doing." },
        { t: 'h', text: 'Common beginner problems' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
          ['`NullPointerException`', 'Used an object that was never set', 'Check inputs, use `Optional` for missing results'],
          ['App does not start: port in use', 'Another copy is running', 'Stop it, or change `server.port`'],
          ['`@Transactional` seems ignored', 'The method was called from inside the same class', 'Call it through the Spring-managed object'],
          ['Many tiny queries for one page', 'The "N+1" problem with JPA relations', 'Fetch related rows in one query'],
          ['Rollback did not happen', 'A checked exception was thrown', 'By default only unchecked exceptions roll back. Configure `rollbackFor`'],
        ] },
        { t: 'p', text: '**N+1** means one query for a list of orders, then one more query for each order to load its items. With a hundred orders that is 101 queries. You find it by switching on SQL logging and reading what is sent.' },
        { t: 'h', text: "What to learn, in order" },
        { t: 'diagram', kind: 'layers', title: "Java full stack roadmap, read from the top down", layers: [
          { label: "1. Start here", sub: "Computer Basics, Tech Careers Explained, Choose Your Stack", tone: 'gray' },
          { label: "2. Web basics", sub: "HTML & CSS, JavaScript, Git & GitHub", tone: 'cyan' },
          { label: "3. Server", sub: "Java, then Java & Spring Boot", tone: 'violet' },
          { label: "4. Data and APIs", sub: "SQL & PostgreSQL, REST APIs & Auth", tone: 'green' },
          { label: "5. Screens", sub: "React", tone: 'pink' },
          { label: "6. Interviews", sub: "DSA Essentials, CS Fundamentals", tone: 'amber' },
        ] },
        { t: 'p', text: "Nice to have: **MySQL**, **Angular**, **Docker & Deployment** and **System Design**. On the roadmap screen, the **Java** topic may be listed below **Java & Spring Boot**. Study **Java** first. Some topics may still show \"Coming soon\"." },
        { t: 'h', text: "What interviews ask" },
        { t: 'table', title: "Java full stack interview areas", head: ['Area', 'A typical question'], rows: [
          ["Core Java", "OOP, collections, exceptions, streams and threads"],
          ["Spring Boot", "What is dependency injection? How does JPA work? How is an API secured?"],
          ["SQL", "Joins, indexes and transactions"],
          ["DSA", "A coding problem, often in Java"],
          ["Frontend", "Basic React or Angular: components, state, calling an API"],
        ] },
        { t: 'h', text: "Where it can lead" },
        { t: 'cards', items: [
          { title: "Enterprise developer", text: "Banking, insurance and retail systems." },
          { title: "Backend leaning", text: "Mostly Spring services, a common specialisation." },
          { title: "Service company roles", text: "Client projects of many kinds." },
          { title: "Later moves", text: "Senior backend developer, technical lead or architect." },
        ] },
        { t: 'analogy', title: "In real life", text: "A bank branch uses forms, checks and signatures. It feels formal, and that is why money does not go missing. Java's types and layers play a similar role in large systems." },
        { t: 'quiz', q: "You are a beginner aiming at Java full stack. Which order makes most sense?", options: ["Spring Boot first, Java later", "System Design first", "Java basics, then Spring Boot", "Both React and Angular before any Java"], answer: 2, why: "Spring Boot is written in Java and uses its classes, interfaces and annotations. Learn the language first." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Describe the three layers for "change the delivery address". A correct answer: the controller validates the new address, the service refuses if the order has already left, the repository stores it, and the whole change runs in one transaction.' },
        { t: 'qa', title: "Interview angle", items: [
          { q: "What is the difference between Java and JavaScript?", a: "They are different languages with similar names. Java is statically typed and runs on the Java Virtual Machine. JavaScript is dynamically typed and runs in browsers and on Node.js." },
          { q: "Why use a transaction?", a: "So that related changes all happen or none do, which keeps data consistent when something fails halfway." },
          { q: "What does Spring Boot add to Spring?", a: "Sensible default configuration, starter packages and a built in web server, so an application runs with far less setup." },
        ] },
        { t: 'keypoints', items: [
          "Java full stack is **Java and Spring Boot behind, React or Angular in front**.",
          "Relational databases and transactions are central.",
          "Learn Java before Spring Boot.",
          "Interviews test core Java, Spring, SQL and DSA.",
          "One screen framework is enough to start.",
        ] },
      ],
    },
    // ───────────────────────────────────────── DevOps
    {
      id: 'devops-engineer', title: "DevOps Engineer (and SRE, Platform, Cloud)", minutes: 13, part: "Part 2 · The roles in this app",
      summary: "The people who get software released safely and keep it running, and how four nearby titles differ.",
      blocks: [
        { t: 'h', text: "The problem this role solves" },
        { t: 'p', text: "Writing code is not enough. It has to be tested, put on **servers** (computers that stay on and answer requests), and watched. **DevOps** joins the words development and operations. It began as a way of working in which the people who build software and the people who run it share responsibility." },
        { t: 'p', text: "A **DevOps Engineer** builds the automation and platforms that make this possible, so that releasing is routine instead of a nervous weekend." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "From a code change to a watched service", caption: "This automated path is called a CI/CD pipeline: continuous integration and continuous delivery.", steps: [
          { label: "Developer pushes code", tone: 'cyan' },
          { label: "Build and test automatically", sub: "Stop here if a test fails", tone: 'violet' },
          { label: "Package as a container", sub: "The app with what it needs to run", tone: 'pink' },
          { label: "Release gradually", sub: "A few users first, with a way back", tone: 'green' },
          { label: "Monitor and alert", sub: "Tell a person when something is wrong", tone: 'amber' },
        ] },
        { t: 'analogy', title: "In real life", text: "Developers cook the dishes. The DevOps engineer designs the kitchen line, the temperature alarms and the delivery route, so that every dish arrives hot and any fault is noticed quickly." },
        { t: 'h', text: "Four titles that overlap" },
        { t: 'table', title: "DevOps, SRE, platform and cloud", head: ['Title', 'Main focus', 'A question they ask'], rows: [
          ["**DevOps engineer**", "Pipelines and automation between code and production", "Why does a release need ten manual steps?"],
          ["**Site reliability engineer (SRE)**", "Uptime, speed and incidents, using engineering methods. The idea was shaped at Google", "How much failure can users tolerate, and are we within it?"],
          ["**Platform engineer**", "Internal tools that let other developers ship by themselves", "How can a team get a new service running without asking us?"],
          ["**Cloud engineer**", "Rented infrastructure on AWS, Azure or Google Cloud", "Is this network secure, and what does it cost?"],
        ] },
        { t: 'hand', text: "In job posts these four blur heavily. One company's DevOps engineer is another's SRE. Read the tasks and ask whether the job includes being **on call**, which means answering urgent alerts, sometimes at night." },
        { t: 'h', text: "What you do in a day" },
        { t: 'steps', items: [
          { title: "Check the dashboards", text: "Look at overnight alerts and anything unusual." },
          { title: "Fix a slow pipeline", text: "Tests take 40 minutes. Find out why and shorten it." },
          { title: "Change infrastructure as code", text: "Instead of clicking in a web console, edit a file that describes the servers and get it reviewed." },
          { title: "Help a developer", text: "Their service works on a laptop and fails in the cloud." },
          { title: "Write it down", text: "After an outage, record what happened and how to stop a repeat, without blaming a person." },
        ] },
        { t: 'code', lang: 'bash', title: "Typical first questions on a broken server", code: `df -h
ps aux --sort=-%cpu | head -5
curl -i http://localhost:3000/health
tail -n 50 /var/log/app.log`, notes: [
          { line: 1, text: "Is a disk full? A very common cause of strange failures." },
          { line: 2, text: "Which programs are using the processor (this form is for Linux)." },
          { line: 3, text: "Does the app itself answer? The log path and port here are examples." },
        ] },
        { t: 'quiz', q: "An application works on the developer's laptop but not on the server. Which tool is designed to reduce that kind of difference?", options: ["A spreadsheet", "Containers, such as Docker", "A drawing tool", "A longer password"], answer: 1, why: "A container packages the app with its dependencies so it runs much the same in different places. Settings and data can still differ." },
        { t: 'h', text: 'A small pipeline, line by line' },
        { t: 'p', text: 'The pipeline in the first diagram is usually a text file in the repository. This one runs on GitHub Actions for a JavaScript app. **CI** (continuous integration) means testing every change automatically. **CD** (continuous delivery or deployment) means getting a tested change released automatically or with one approval.' },
        { t: 'code', lang: 'yaml', title: 'Test, then build a container', code: `name: ci
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npm test
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: docker build -t food-api .`, notes: [
          { line: 2, text: 'Start on every push.' },
          { line: 5, text: 'A fresh machine each time.' },
          { line: 11, text: 'Install exactly the versions in the lock file.' },
          { line: 14, text: 'Only build if the tests passed.' },
          { line: 18, text: 'Package the app. A fuller pipeline would then push the image and deploy it.' },
        ] },
        { t: 'h', text: 'Walkthrough: a release goes wrong' },
        { t: 'table', title: '"The new version is down"', head: ['Order', 'Check', 'What it tells you'], rows: [
          ['1', 'Did something just change?', 'A release minutes ago is the first suspect'],
          ['2', 'Roll back to the last good version', 'Users recover while you investigate'],
          ['3', 'Application logs', 'The error message and where'],
          ['4', 'Health check and resource graphs', 'Memory, processor, disk, connections'],
          ['5', 'Compare settings between old and new', 'A missing environment variable is common'],
        ] },
        { t: 'p', text: 'Restoring service comes before understanding the cause. Say that in an interview, then say how you would find the cause afterwards.' },
        { t: 'h', text: "What you usually do not do" },
        { t: 'compare', left: { title: "Part of the job", tone: 'good', items: ["Automating build, test and release", "Running containers and cloud services", "Describing infrastructure as code", "Monitoring and incident response"] }, right: { title: "Not the job", tone: 'bad', items: ["Only pressing the deploy button", "Usually, building product features", "Memorising tool names without Linux and networking", "Being the only person who cares about reliability"] } },
        { t: 'h', text: "What to learn, in order" },
        { t: 'diagram', kind: 'layers', title: "DevOps roadmap, read from the top down", layers: [
          { label: "1. Start here", sub: "Computer Basics, Tech Careers Explained", tone: 'gray' },
          { label: "2. The machine", sub: "Linux & Shell Scripting, Git & GitHub", tone: 'cyan' },
          { label: "3. Automate", sub: "Python", tone: 'violet' },
          { label: "4. How systems talk", sub: "CS Fundamentals (operating systems and networks)", tone: 'pink' },
          { label: "5. Package and release", sub: "Docker & Deployment", tone: 'green' },
          { label: "6. Run at scale", sub: "Cloud & AWS, then Kubernetes, Terraform & Monitoring", tone: 'amber' },
        ] },
        { t: 'p', text: "Nice to have: **SQL & PostgreSQL**, **Node.js & Express**, **System Design** and **REST APIs & Auth**. On the roadmap screen, **Python** may be listed lower than the order here. Some topics may still show \"Coming soon\"." },
        { t: 'table', title: "Tool names decoded", head: ['Tool', 'Plain meaning'], rows: [
          ["**Docker**", "Builds and runs containers"],
          ["**Kubernetes**", "Runs many containers across many machines and restarts failed ones"],
          ["**Terraform**", "Describes cloud resources in files, so they can be reviewed and repeated"],
          ["**GitHub Actions or Jenkins**", "Run the pipeline steps automatically"],
          ["**Prometheus and Grafana**", "Collect measurements and draw dashboards"],
        ] },
        { t: 'hand', text: "Resist starting with Kubernetes because it sounds impressive. It manages containers on Linux machines over a network. Without those three ideas it is a wall of strange words." },
        { t: 'h', text: "What interviews ask" },
        { t: 'list', items: [
          "**Linux:** commands, processes and permissions.",
          "**Networking:** DNS (names to addresses), HTTP, ports and TLS (encryption).",
          "**Delivery:** Docker, Kubernetes and CI/CD.",
          "**Cloud:** one provider well, plus Terraform.",
          "**Troubleshooting:** \"the new version is down, what do you check?\"",
        ] },
        { t: 'h', text: "Where it can lead" },
        { t: 'cards', items: [
          { title: "Site reliability engineer", text: "Uptime and incidents for important services." },
          { title: "Platform engineer", text: "Tools other developers build on." },
          { title: "Cloud engineer or architect", text: "Designing infrastructure." },
          { title: "Security focused work", text: "Often called DevSecOps: building safety checks into delivery." },
        ] },
        { t: 'callout', kind: 'info', title: "An honest note for freshers", text: "Many teams prefer some development or operations experience for this role. Entry openings and internships exist, but check what they ask. A project that deploys a small app with a pipeline and monitoring is strong evidence." },
        { t: 'quiz', q: "Which role is most focused on how much downtime a service can accept and how incidents are handled?", options: ["UI/UX designer", "Data analyst", "Mobile developer", "Site reliability engineer"], answer: 3, why: "Reliability targets and incident response are central to SRE work." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On any computer with a terminal, find your free disk space and the three busiest processes (Linux: the commands above; Mac: `df -h` and Activity Monitor). A correct result: you can say which disk has the least free space and what each of the three processes is, or how you would find out.' },
        { t: 'qa', title: "Interview angle", items: [
          { q: "What is infrastructure as code and why use it?", a: "Servers and networks are described in files kept in version control. Changes can be reviewed, repeated and undone, instead of depending on memory and clicks." },
          { q: "A release broke production. What do you do first?", a: "Reduce harm first, usually by rolling back, tell the people affected, then investigate with logs and measurements and write down how to prevent it." },
          { q: "What is the difference between CI and CD?", a: "Continuous integration merges and tests changes often. Continuous delivery keeps them ready to release, and continuous deployment releases them automatically." },
        ] },
        { t: 'keypoints', items: [
          "DevOps is about **releasing safely and keeping systems running**.",
          "SRE leans to reliability, platform to internal tools, cloud to infrastructure.",
          "Linux, networking and Git come before the famous tools.",
          "Interviews test troubleshooting, not only names.",
          "Show a project with a pipeline, a deployment and monitoring.",
        ] },
      ],
    },
    // ───────────────────────────────────────── FDE
    {
      id: 'forward-deployed-engineer', title: "Forward Deployed Engineer", minutes: 11, part: "Part 2 · The roles in this app",
      summary: "An engineer who works with customers and builds solutions, often with AI, inside their business.",
      blocks: [
        { t: 'h', text: "What the role is" },
        { t: 'p', text: "A **Forward Deployed Engineer** (FDE) is a software engineer who works directly with a customer, finds out what really slows their work, and builds something that fixes it. **Forward deployed** means placed close to where the work happens." },
        { t: 'p', text: "The role is best known from Palantir, a data software company. It has grown quickly as AI companies and others help businesses put **language models** (AI programs that read and write text) to real use." },
        { t: 'diagram', kind: 'seq', title: "A small engagement", caption: "The engineer speaks with both the customer and their own product team.", actors: ['Customer', 'FDE', 'Product team'], messages: [
          { from: 0, to: 1, text: "Replies are slow" },
          { from: 1, to: 0, text: "Show me one" },
          { from: 1, to: 1, text: "Build a first version" },
          { from: 1, to: 0, text: "Try it on your cases", dashed: true },
          { from: 0, to: 1, text: "These two fail" },
          { from: 1, to: 2, text: "A feature is missing" },
        ] },
        { t: 'analogy', title: "In real life", text: "A shop sells ready-made shelves. A fitter visits your home, finds the wall is not straight, and makes the shelves work there. Then the fitter tells the shop what customers keep needing." },
        { t: 'h', text: "What you do in a day" },
        { t: 'steps', items: [
          { title: "Talk with users", text: "Ask where they lose time and watch them do the task." },
          { title: "Plan something small", text: "Agree a goal that can be measured, such as minutes per ticket." },
          { title: "Build on their data", text: "Often messy data, pulled from systems you did not design." },
          { title: "Show it", text: "Demonstrate, collect the failures and fix the important ones." },
          { title: "Make it dependable", text: "Add checks, access control and monitoring before people rely on it." },
        ] },
        { t: 'hand', text: "Half the skill is code and half is listening. If a customer says \"we need a chatbot\", your best move is a question, not a chatbot." },
        { t: 'h', text: 'Walkthrough: from complaint to measure' },
        { t: 'table', title: 'One engagement, with invented numbers', head: ['Stage', 'What was said or done', 'Written down as'], rows: [
          ['Complaint', '"Replies are slow"', 'Not yet a problem statement'],
          ['Watching', 'Most time goes into finding the right policy', 'The slow step'],
          ['Baseline', '20 recent tickets timed, median 11 minutes', 'The starting point'],
          ['Goal', 'Median under 7 minutes without more wrong replies', 'Measure and guardrail'],
          ['Slice', 'Search over the policy documents, showing the source', 'What will be built first'],
          ['Result', 'Compare the same measure after two weeks', 'Keep, change or stop'],
        ] },
        { t: 'code', lang: 'python', title: 'The measure, in a few lines', code: `from statistics import median

before = [9, 14, 11, 22, 8, 11, 13]
after = [6, 7, 5, 18, 6, 7, 8]
print(median(before), "->", median(after))`, notes: [
          { line: 5, text: 'The median is not distorted by the one very long ticket.' },
        ], output: `11 -> 7` },
        { t: 'p', text: 'The longest ticket is still long (18 minutes). Do not hide it. Ask what made that one different, because it may be the next piece of work.' },
        { t: 'h', text: "What you do not do" },
        { t: 'compare', left: { title: "Part of the job", tone: 'good', items: ["Understanding a customer's real problem", "Building with APIs, data and AI models", "Connecting to existing systems", "Demonstrating, measuring and reporting back"] }, right: { title: "Not the job", tone: 'bad', items: ["Selling, although you meet customers often", "Only answering support tickets", "Waiting for a perfect written requirement", "Researching and training new models"] } },
        { t: 'table', title: "How it differs from nearby roles", head: ['Role', 'In one line'], rows: [
          ["Software engineer", "Builds a product for many customers"],
          ["Solutions engineer", "Shows how the product fits a need, often around the sale"],
          ["Consultant", "Advises on or delivers a project for a client"],
          ["Forward deployed engineer", "Builds and ships a working result inside one customer's operation"],
        ] },
        { t: 'quiz', q: "A customer says: \"Add AI to our process.\" What should a forward deployed engineer do first?", options: ["Pick the largest model", "Send a price list", "Find out which task is painful, for whom and how often", "Wait for a detailed specification"], answer: 2, why: "A vague request is normal in this job. Understanding the problem comes before choosing any technology." },
        { t: 'h', text: 'Where beginners go wrong' },
        { t: 'table', title: 'Mistake and better move', head: ['Mistake', 'What happens', 'Better move'], rows: [
          ['Building the first thing asked for', 'A tool nobody uses', 'Watch the work first'],
          ['Promising on the spot', 'Your company cannot deliver', '"I will confirm by Friday"'],
          ['Testing only the happy cases', 'It fails in front of users', 'Collect awkward real examples'],
          ['No owner after the project', 'It breaks and stays broken', 'Agree who maintains it'],
        ] },
        { t: 'diagram', kind: 'layers', title: 'What a finished solution needs', layers: [
          { label: 'What users see', sub: 'inside their normal tool', tone: 'cyan' },
          { label: 'Rules and AI', sub: 'with sources and limits', tone: 'violet' },
          { label: 'Connections to their systems', sub: 'least access needed', tone: 'amber' },
          { label: 'Monitoring and an owner', sub: 'so it keeps working', tone: 'green' },
        ] },
        { t: 'p', text: 'The bottom layer is the one demos leave out. The **Forward Deployed Engineering** topic walks through each of these with one worked story.' },
        { t: 'h', text: "What to learn, in order" },
        { t: 'diagram', kind: 'layers', title: "FDE roadmap, read from the top down", layers: [
          { label: "1. Start here", sub: "Computer Basics, Tech Careers Explained", tone: 'gray' },
          { label: "2. Code", sub: "Git & GitHub, Python", tone: 'cyan' },
          { label: "3. Data and APIs", sub: "SQL & PostgreSQL, FastAPI & Django, REST APIs & Auth", tone: 'violet' },
          { label: "4. AI", sub: "LLMs & Prompting, Building AI Apps", tone: 'pink' },
          { label: "5. The customer craft", sub: "Forward Deployed Engineering", tone: 'amber' },
          { label: "6. Bigger systems", sub: "System Design", tone: 'green' },
        ] },
        { t: 'p', text: "Nice to have: **JavaScript**, **TypeScript**, **React**, **Docker & Deployment** and **Cloud & AWS**. On the roadmap screen, **Python** may be listed lower than the order here. Study it early. Some topics may still show \"Coming soon\"." },
        { t: 'h', text: "What interviews ask" },
        { t: 'table', title: "FDE interview areas", head: ['Area', 'What it looks like'], rows: [
          ["Coding", "Python or TypeScript, often with data or APIs"],
          ["Data", "APIs, SQL and cleaning messy records"],
          ["AI", "LLMs, RAG (answering from retrieved documents), agents and testing quality"],
          ["Case study", "Scope a vague customer problem aloud"],
          ["Communication", "Explain a technical idea simply"],
        ] },
        { t: 'h', text: "Where it can lead" },
        { t: 'cards', items: [
          { title: "Senior or lead FDE", text: "Larger engagements and guiding others." },
          { title: "Product engineering or product management", text: "You know what customers really need." },
          { title: "Solutions architect", text: "Designing how systems fit together." },
          { title: "Founder", text: "Some use what they learn about real problems to start a company." },
        ] },
        { t: 'callout', kind: 'warn', title: "Check the experience asked for", text: "Many openings for this role ask for several years of work, and some involve regular travel. If you are starting out, a developer role that builds your base is a sensible first step." },
        { t: 'hand', text: "You can practise now: help a real shop or club with one small problem, and write down what you asked, built and measured." },
        { t: 'quiz', q: "Which person is likely to enjoy this role most?", options: ["Someone who likes coding and also enjoys talking with users about unclear problems", "Someone who wants fixed, fully written tasks and no meetings", "Someone who wants only to design logos", "Someone who dislikes explaining their work"], answer: 0, why: "The job mixes hands-on engineering with close, frequent contact with people whose needs are not yet clear." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take the sentence "Our stock counts are always wrong". Write five questions you would ask before building anything. A correct set asks about a real recent example, who notices, how often, where the numbers come from and what happens when they are wrong. None of the five names a technology.' },
        { t: 'qa', title: "Interview angle", items: [
          { q: "Why do you want to work with customers?", a: "Tell a true story where talking to a user changed what you built, and what the result was." },
          { q: "Is this a sales role?", a: "No. You may support a sale by showing that something works, but the core is building and shipping software that solves the customer's problem." },
          { q: "How would you explain an API to a manager?", a: "It is an agreed way for one system to ask another for information or to do something, like ordering from a menu." },
        ] },
        { t: 'keypoints', items: [
          "An FDE **builds solutions inside a customer's business**.",
          "The work mixes discovery, coding, integration and communication.",
          "Python, data, APIs and AI are the core skills.",
          "It is not a sales job and not only support.",
          "Many openings expect experience, so plan the route.",
        ] },
      ],
    },
    // ───────────────────────────────────────── Compare
    {
      id: 'compare-all-roles', title: "All nine roles compared: which suits me?", minutes: 12, part: "Part 2 · The roles in this app",
      summary: "One table for all nine roles in this app, plain questions to narrow them down, and what they share.",
      blocks: [
        { t: 'h', text: "Nine roles, three families" },
        { t: 'p', text: "This app has roadmaps for nine roles. They look like nine separate worlds. They are closer to three families that share a lot." },
        { t: 'diagram', kind: 'tree', title: "The nine roles by family", root: { label: "Nine roles", children: [
          { label: "Build apps", children: [{ label: "Full Stack" }, { label: "AI Full Stack" }, { label: "MERN" }, { label: "MEAN" }, { label: "Java Full Stack" }] },
          { label: "General", children: [{ label: "Developer" }, { label: "Engineer" }] },
          { label: "Special paths", children: [{ label: "DevOps" }, { label: "Forward Deployed" }] },
        ] } },
        { t: 'table', title: "All nine at a glance", head: ['Role', 'You spend the day on', 'Core tools', 'Interviews lean to', 'People contact'], rows: [
          ["**Full Stack Developer**", "Features from screen to database", "React, Node.js, SQL", "JavaScript, APIs, SQL, DSA", "Mostly your team"],
          ["**AI Full Stack Developer**", "Web features built around AI models", "Full stack plus LLM APIs and RAG", "Full stack plus LLMs and evaluation", "Mostly your team"],
          ["**Software Developer**", "Writing and maintaining application code", "One language, databases, APIs", "DSA, language depth, projects", "Mostly your team"],
          ["**Software Engineer**", "Code plus design for scale and reliability", "DSA, CS fundamentals, system design", "DSA, OS, networks, design", "Your team and other teams"],
          ["**MERN Stack Developer**", "JavaScript web apps", "MongoDB, Express, React, Node.js", "JavaScript, React, Node, MongoDB", "Team, sometimes clients"],
          ["**MEAN Stack Developer**", "Large Angular applications and their APIs", "MongoDB, Express, Angular, Node.js", "TypeScript, Angular, Node", "Mostly your team"],
          ["**Java Full Stack Developer**", "Business services and their screens", "Java, Spring Boot, SQL, React or Angular", "Core Java, Spring, SQL, DSA", "Team, sometimes clients"],
          ["**DevOps Engineer**", "Releases, infrastructure and incidents", "Linux, Docker, cloud, Kubernetes, Terraform", "Linux, networking, troubleshooting", "Developers across teams"],
          ["**Forward Deployed Engineer**", "A customer's problem, from talk to working system", "Python, SQL, APIs, LLMs", "Coding, AI and a case study", "Customers, very often"],
        ] },
        { t: 'hand', text: "Read the second column and ignore the names. Which day would you not mind repeating next week, and the week after?" },
        { t: 'h', text: "Which suits me?" },
        { t: 'table', title: "Match what you like", head: ['If you say', 'Look first at', 'Also consider'], rows: [
          ["\"I want to see my work on screen\"", "Full Stack", "MERN"],
          ["\"I want one language to start with\"", "MERN", "Full Stack"],
          ["\"I like clear structure and rules\"", "Java Full Stack", "MEAN"],
          ["\"The jobs near me ask for Angular\"", "MEAN", "Java Full Stack with Angular"],
          ["\"AI products excite me\"", "AI Full Stack", "Forward Deployed"],
          ["\"I love puzzles and how big systems work\"", "Software Engineer", "Software Developer"],
          ["\"I want a broad base before specialising\"", "Software Developer", "Full Stack"],
          ["\"I enjoy terminals, automation and fixing outages\"", "DevOps", "Software Engineer"],
          ["\"I enjoy people as much as code\"", "Forward Deployed", "AI Full Stack"],
        ] },
        { t: 'quiz', q: "You enjoy automating repetitive work, are comfortable in a terminal and like finding why a system failed. Which role is the closest match?", options: ["MEAN Stack Developer", "UI/UX designer", "AI Full Stack Developer", "DevOps Engineer"], answer: 3, why: "Automation, Linux and troubleshooting are the centre of DevOps work." },
        { t: 'h', text: 'The shared core, as a picture' },
        { t: 'diagram', kind: 'layers', title: 'From shared to special', layers: [
          { label: 'Specialist tools', sub: 'Angular, Spring, Kubernetes, LLM tools', tone: 'pink' },
          { label: 'A server language and a database', sub: 'most roles here', tone: 'violet' },
          { label: 'Web and programming basics', sub: 'the app-building roles', tone: 'cyan' },
          { label: 'Computer basics, careers, Git', sub: 'all nine roles', tone: 'gray' },
        ], caption: 'The lower a layer, the more of it you keep when you switch.' },
        { t: 'code', lang: 'text', title: 'A comparison worth writing for yourself', code: `Role I am considering:   MERN
A day looks like:        build screens and APIs, fix bugs, review code
I already enjoy:         seeing a page change
I am unsure about:       databases
Posts near me ask for:   (copy the repeated skills here)
Review this choice on:   (a date three months from now)

@ other-tech-roles
^ What this app covers today
## One incident, many roles
p Roles make most sense when you watch them work together. The app's payment page fails during a busy evening.
seq Who does what :: Monitoring, DevOps, Backend dev, QA, Product manager
m 0 1 alert: errors rising
m 1 2 started after the 6 pm release, rolling back
m 1 4 payments are recovering
m 2 3 here is the fix, please try the odd cases
d 3 2 passes, including a double tap
m 2 1 ready to release again
m 4 4 write to affected users
tb Easy to confuse :: Pair | The difference
r QA and SDET | QA covers test planning and exploring. SDET writes test code. Many people do both
r UI and UX | Looks against the whole experience of getting a task done
r Product manager and project manager | What to build and why, against schedule and coordination
r Security and DevOps | Finding and reducing risk, against releasing and running

@ how-to-choose-role
^ Scoring your experiment
## Walkthrough: one person's week
p An invented example. Meena likes puzzles and also likes making things look neat. She picks two roles and tries them.
tb Meena's week :: Day | What she did | What she noticed
r Monday | Copied a login screen with HTML and CSS | Spent an extra hour aligning the buttons
r Wednesday | Wrote rules for a delivery fee | Enjoyed finding the awkward cases
r Friday | Read ten job posts | Many full stack posts asked for both
r Sunday | Chose Full Stack for three months | Plans one small app with a fee calculator
flow Her loop :: Try~cyan > Notice~violet > Check openings~amber > Commit for a while~green > Review~gray

@ hiring-and-using-the-app
^ Projects that count
## Preparing for the live coding part
tb What to do aloud, in order :: Step | Say something like
r Restate | "So I get a list of orders and return the total per city"
r Ask about edges | "Can the list be empty? Can a city be missing?"
r State a plan | "I will walk the list once and keep a total in a map"
r Code | Narrate the important choices, not every character
r Test | "With two orders from one city I expect one line"
code javascript The kind of answer that practice produces
function totalByCity(orders) {
  const totals = {};
  for (const { city = 'unknown', amount } of orders) {
    totals[city] = (totals[city] ?? 0) + amount;
  }
  return totals;
}

console.log(totalByCity([{ city: 'Pune', amount: 120 }, { city: 'Pune', amount: 80 }, { amount: 50 }]));
console.log(totalByCity([]));`, notes: [
          { line: 3, text: 'A missing city gets a label instead of crashing or vanishing.' },
          { line: 4, text: '`??` means: use 0 if there is no total for this city yet.' },
        ], output: `{ Pune: 200, unknown: 50 }
{}` },
        { t: 'p', text: 'You have not learned JavaScript yet if you are following the roadmap in order. Come back to this after the JavaScript lectures and try writing it without looking.' },
        { t: 'h', text: "Four questions that narrow it down" },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "A quick decision path", caption: "Take the first yes. If every answer is no, start with Full Stack.", steps: [
          { label: "Drawn to running systems, not features?", sub: "Yes: DevOps Engineer", tone: 'green' },
          { label: "Want daily customer contact?", sub: "Yes: Forward Deployed Engineer (often after developer experience)", tone: 'amber' },
          { label: "Preparing for deep DSA and design rounds?", sub: "Yes: Software Engineer or Software Developer", tone: 'violet' },
          { label: "Do target jobs name a stack?", sub: "Yes: MERN, MEAN or Java Full Stack to match. AI features: AI Full Stack", tone: 'cyan' },
        ] },
        { t: 'analogy', title: "In real life", text: "Choosing among these is like choosing a first route into a city. Several roads reach the centre. Picking one and walking is better than studying the map for a month." },
        { t: 'h', text: 'One feature, nine viewpoints' },
        { t: 'p', text: 'To feel the difference, give every role the same request: "add live order tracking to the food app".' },
        { t: 'table', title: 'Who does what with the same feature', head: ['Role', 'Their part of it'], rows: [
          ['Full Stack or MERN', 'Map screen, location API, storing positions'],
          ['MEAN', 'The same, with an Angular screen'],
          ['Java Full Stack', 'A Spring Boot service for locations, a screen to show them'],
          ['AI Full Stack', 'A helper that answers "why is it late?" from real order data'],
          ['Software Developer', 'The services and code behind positions and status changes'],
          ['Software Engineer', 'How it copes with very many riders sending positions at once'],
          ['DevOps', 'Releasing it safely, watching load and errors'],
          ['Forward Deployed', 'Fitting it into one restaurant chain\'s own dispatch system'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'The same feature moving through roles', steps: [{ label: 'Shape it', sub: 'product and design', tone: 'amber' }, { label: 'Build it', sub: 'developer roles', tone: 'violet' }, { label: 'Make it hold up', sub: 'engineer lens', tone: 'cyan' }, { label: 'Run it', sub: 'DevOps', tone: 'green' }, { label: 'Fit it to a customer', sub: 'FDE', tone: 'pink' }] },
        { t: 'table', title: 'Mistakes when comparing', head: ['Mistake', 'Why it misleads', 'Instead'], rows: [
          ['Choosing by the title that sounds grandest', 'Titles are used loosely', 'Read the task list'],
          ['Comparing tools only', 'Tools change, the daily work changes less', 'Compare a typical day'],
          ['Assuming one is entry level everywhere', 'Companies differ', 'Check what current posts ask'],
        ] },
        { t: 'h', text: "What carries over" },
        { t: 'p', text: "All nine include **Computer Basics**, **Tech Careers Explained** and **Git & GitHub**. Beyond that, the seven app-building and software roles also share **Choose Your Stack** and **DSA Essentials**. Marked lectures stay marked if you change your goal." },
        { t: 'table', title: "Cheap and costly switches", head: ['From', 'To', 'What you add'], rows: [
          ["MERN", "Full Stack", "TypeScript and SQL"],
          ["Full Stack", "AI Full Stack", "LLMs & Prompting, Building AI Apps"],
          ["MERN", "MEAN", "TypeScript and Angular"],
          ["Software Developer", "Software Engineer", "System Design and more interview depth"],
          ["AI Full Stack", "Forward Deployed", "Python, FastAPI & Django, customer skills, System Design"],
          ["Any developer role", "DevOps", "Linux, cloud and operations, which is the larger step"],
        ] },
        { t: 'hand', text: "Switching is not starting over. A database is a database and a request is a request, whatever the badge on the job says." },
        { t: 'callout', kind: 'warn', title: "No ranking, no guarantees", text: "None of these is the best role. Demand and pay differ by place, company and year, and no roadmap guarantees a job. Check current job posts before you commit." },
        { t: 'quiz', q: "A student wants the widest base because they are not sure what they like yet. What is the most sensible choice?", options: ["Study all nine roadmaps at once", "Begin with Full Stack or Software Developer and decide on a speciality after building something", "Wait until one role feels certain", "Start with Kubernetes"], answer: 1, why: "A broad base keeps many doors open, and real building shows what you enjoy." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Pick your top two roles from the table. For each, write one task you would enjoy and one you would dislike, then read three current job posts for each. A correct result is a short comparison in your own words, with skills copied from real posts, and a decision on which to try first.' },
        { t: 'qa', title: "Interview angle", items: [
          { q: "Why this role and not another one?", a: "Compare honestly: name what you enjoy in this role's daily work, give a project that shows it, and avoid criticising other roles." },
          { q: "You studied MERN. Can you work on a Java team?", a: "Say what transfers, such as APIs, data modelling and Git, be clear about what you would need to learn, and describe how you would learn it." },
          { q: "What is the difference between MERN, MEAN and Java full stack?", a: "All cover screen, server and data. MERN and MEAN use Node.js and MongoDB, with React or Angular. Java full stack uses Spring Boot, usually with a relational database." },
        ] },
        { t: 'keypoints', items: [
          "The nine roles form **three families** and share a base.",
          "Choose by the daily work, then check job posts near you.",
          "MERN, MEAN and Java are tool choices for full stack work.",
          "DevOps runs systems. Forward Deployed works with customers.",
          "A first choice can be changed without starting over.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 5
    {
      id: 'other-tech-roles', title: 'Other tech roles: what each does and does not do', minutes: 9, part: 'Part 3 · The wider team',
      summary: 'Frontend, backend, mobile, DevOps, cloud, data, ML, security, testing, design and product, each in plain words.',
      blocks: [
        { t: 'h', text: 'A map before the list' },
        { t: 'p', text: 'There are many roles, but you can sort them by one question: **what do they spend their day on?**' },
        { t: 'diagram', kind: 'tree', title: 'Four groups of tech work', root: { label: 'Tech roles', children: [
          { label: 'Build', sub: 'the app' },
          { label: 'Run', sub: 'and protect' },
          { label: 'Data', sub: 'and models' },
          { label: 'Shape', sub: 'the product' },
        ] } },
        { t: 'hand', text: 'The "does not" columns are tendencies. Small companies blur every one of these lines.' },
        { t: 'h', text: 'Roles that build the app' },
        { t: 'table', title: 'Frontend, backend, mobile', head: ['Role', 'What they do', 'Usually does not'], rows: [
          ['**Frontend developer**', 'Builds web screens; makes them fast, usable on all screen sizes and accessible (usable by people with disabilities)', 'Design the database or manage servers'],
          ['**Backend developer**', 'Writes server code and APIs, models data, handles login and rules', 'Polish layouts and animations'],
          ['**Mobile developer**', 'Builds apps for Android and iPhone, using Kotlin, Swift, React Native or Flutter', 'Own the whole server side'],
        ] },
        { t: 'h', text: 'Roles that run and protect it' },
        { t: 'table', title: 'DevOps, cloud, security', head: ['Role', 'What they do', 'Usually does not'], rows: [
          ['**DevOps engineer**', 'Automates how code is tested and released; watches that the app stays up', 'Build the app\'s features'],
          ['**Cloud engineer**', 'Sets up rented servers, storage and networks on services such as AWS, Azure or Google Cloud', 'Design screens or decide features'],
          ['**Cybersecurity specialist**', 'Finds weak points, monitors for attacks, responds to incidents, with permission', 'Break into systems without permission. That is a crime'],
        ] },
        { t: 'hand', text: 'Cloud and DevOps are easy to blur. **Cloud** is about *where* the app runs: renting and setting up servers, storage and networks. **DevOps** is about *how* new code gets there safely and often: automatic tests, releases and alerts.' },
        { t: 'analogy', title: 'In real life', text: 'Developers build the shop. Cloud engineers arrange the land, power and water. DevOps engineers set up the daily delivery system that gets stock onto shelves. Security people check the locks and watch the cameras.' },
        { t: 'quiz', q: 'The app goes down every time a new version is released. Whose skills are most directly useful?', options: ['UI/UX designer', 'Data analyst', 'DevOps engineer', 'Product manager'], answer: 2, why: 'Safe, repeatable releases are the heart of DevOps. Developers would help too, since the cause may be in the code.' },
        { t: 'h', text: 'Roles that work with data and models' },
        { t: 'table', title: 'Analyst, scientist, ML engineer', head: ['Role', 'What they do', 'Usually does not'], rows: [
          ['**Data analyst**', 'Uses SQL, spreadsheets and charts to explain what happened and why', 'Build the app or train complex models'],
          ['**Data scientist**', 'Uses statistics, experiments and models to predict and recommend', 'Build the app\'s screens'],
          ['**ML engineer**', 'Turns models into reliable software: data pipelines, training, serving, monitoring', 'Decide business strategy'],
        ] },
        { t: 'hand', text: 'One question shows the difference. "How many orders were late last week?" is analyst work. "What is likely to make an order late?" is data science. "Make the app predict lateness for every order, live" is ML engineering.' },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'One question, three roles', caption: 'The food company asks about late deliveries.', steps: [
          { label: 'Data analyst', sub: '"Where and when were orders late last month?"', tone: 'cyan' },
          { label: 'Data scientist', sub: '"Which orders are likely to be late tonight?"', tone: 'violet' },
          { label: 'ML engineer', sub: '"Run that prediction for every order, quickly and reliably"', tone: 'green' },
        ] },
        { t: 'h', text: 'What their work looks like' },
        { t: 'p', text: 'A title tells you little until you see the thing that person produces. Here is one small sample from each group.' },
        { t: 'code', lang: 'sql', title: 'A data analyst answers a question', code: `SELECT city, COUNT(*) AS late_orders
FROM orders
WHERE delivered_at > promised_at
GROUP BY city
ORDER BY late_orders DESC;`, notes: [
          { line: 1, text: 'Count rows and call the result late_orders.' },
          { line: 3, text: 'Keep only orders that arrived after the promised time.' },
          { line: 4, text: 'One result line per city.' },
        ] },
        { t: 'code', lang: 'text', title: 'A QA engineer reports a bug', code: `Title:    Coupon can be applied twice by tapping quickly
Steps:    1. Add any dish  2. Enter SAVE50  3. Tap Apply twice fast
Expected: Discount of 50 once
Actual:   Discount of 100
Device:   Android phone, app version 3.2`, notes: [
          { line: 2, text: 'Anyone should be able to repeat it from these steps.' },
          { line: 4, text: 'What happened, with no blame and no guessing.' },
        ] },
        { t: 'table', title: 'What each role hands over', head: ['Role', 'Typical output'], rows: [
          ['Frontend or mobile developer', 'A working screen'],
          ['Backend developer', 'An API and its data model'],
          ['Cloud engineer', 'A network and servers described in files'],
          ['Cybersecurity specialist', 'A finding, its risk and how to fix it'],
          ['Data scientist', 'An analysis or a tested model'],
          ['UI/UX designer', 'Research notes and a clickable design'],
          ['Product manager', 'A prioritised problem and how success is judged'],
        ] },
        { t: 'h', text: 'Trying a role before choosing it' },
        { t: 'p', text: 'Each of these can be sampled in an evening with free tools. The aim is not skill. It is to find out whether the work holds your attention.' },
        { t: 'table', title: 'A first taste of each', head: ['Role', 'Try this', 'You may like it if'], rows: [
          ['Frontend or mobile', 'Copy one screen of an app you use', 'Small visual details matter to you'],
          ['Backend', 'Write the rules for a delivery fee, including odd cases', 'You enjoy "but what if"'],
          ['Cloud or DevOps', 'Learn ten terminal commands and use them', 'You like making a machine do the repeating'],
          ['Security', 'Read about one common web attack and how it is prevented, on a legal practice site only', 'You think about how things break'],
          ['Data analyst', 'Chart a month of your own spending', 'A pattern in numbers excites you'],
          ['QA', 'Try to break a sign-up form and write the bugs down', 'You notice what others miss'],
          ['Designer', 'Redraw a confusing screen and watch a friend use your sketch', 'You care why people get stuck'],
          ['Product', 'Ask three people about one problem and rank their wishes', 'Deciding what not to do feels useful'],
        ] },
        { t: 'h', text: 'Roles that shape the product and its quality' },
        { t: 'table', title: 'QA, design, product', head: ['Role', 'What they do', 'Usually does not'], rows: [
          ['**QA engineer**', 'Plans tests, tries unusual cases, reports bugs clearly', 'Fix every bug personally'],
          ['**SDET**', 'Software Development Engineer in Test: writes code that tests the app automatically', 'Only click through screens by hand'],
          ['**UI/UX designer**', 'UX is how it works for the user; UI is how it looks. Researches users and draws screens, often in a tool called Figma', 'Write the production code'],
          ['**Product manager**', 'Decides what to build and why, sets priorities, checks if it helped', 'Write the code or act as the developers\' boss'],
        ] },
        { t: 'callout', kind: 'mistake', title: '"Non-coding means easy"', text: 'Testing, design and product work are skilled jobs with their own interviews and portfolios. Choose them because you like the work, not to avoid effort.' },
        { t: 'quiz', q: 'You love noticing what is confusing on a screen and sketching a better version, but you do not enjoy writing code. Which role fits best?', options: ['Backend developer', 'UI/UX designer', 'Cloud engineer', 'ML engineer'], answer: 1, why: 'UI/UX design is about how people experience a product, and does not depend on writing production code.' },
        { t: 'h', text: 'What this app covers today' },
        { t: 'p', text: 'Nine roles have roadmaps: Full Stack, AI Full Stack, Software Developer, Software Engineer, MERN, MEAN, Java Full Stack, DevOps and Forward Deployed Engineer. The other roles on the **Career goal** screen are marked as coming soon. Some basics, such as Git and SQL, are still useful for many of them.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take one app you use. Write a bug report for something that annoys you, in the five-line format above. Then sketch a better version of that screen. A correct report lets someone else reproduce it. Notice whether you enjoyed the reporting or the sketching more: that is a small clue.' },
        { t: 'qa', title: 'Check yourself', items: [
          { q: 'How is a data analyst different from a data scientist?', a: 'An analyst mainly explains what has happened using queries and charts. A scientist goes further into statistics, experiments and prediction. Companies sometimes mix the titles.' },
          { q: 'How is DevOps different from cloud engineering?', a: 'Cloud work focuses on the rented infrastructure itself. DevOps focuses on the process of getting code safely from a developer to users and keeping it healthy. They overlap a lot.' },
          { q: 'How do QA and developers work together?', a: 'Developers test their own code first. QA looks for cases they missed, reports clear steps to reproduce each bug, and verifies the fix.' },
        ] },
        { t: 'keypoints', items: [
          'Group roles by the daily work: **build, run and protect, data, shape the product**.',
          'Analyst explains, data scientist predicts, ML engineer makes models run in products.',
          'Not every tech career is mainly coding.',
          'Boundaries blur, especially in small teams.',
        ] },
      ],
    },
    // ───────────────────────────────────────── 6
    {
      id: 'how-to-choose-role', title: 'How to choose a role', minutes: 8, part: 'Part 4 · Your plan',
      summary: 'Match the daily work to what you enjoy, run small experiments, then commit long enough to find out.',
      blocks: [
        { t: 'h', text: 'Choose the daily work, not the title' },
        { t: 'p', text: 'A title can sound exciting while the everyday tasks bore you. So ask a better question: **which problems would I not mind being stuck on for an afternoon?** Being stuck is a normal part of every one of these jobs.' },
        { t: 'table', title: 'From what you enjoy to a role to explore', head: ['If you enjoy', 'Explore'], rows: [
          ['Seeing something appear on screen quickly', 'Frontend or Full Stack'],
          ['Rules, logic and how data is organised', 'Backend or Software Developer'],
          ['Hard puzzles and designing big systems', 'Software Engineer'],
          ['Building products and experimenting with AI', 'AI Full Stack'],
          ['Building whole web apps in JavaScript alone', 'MERN, or MEAN if you want Angular'],
          ['Strong structure and large business systems', 'Java Full Stack'],
          ['Automation, servers and keeping things running', 'DevOps Engineer'],
          ['Solving problems face to face with customers', 'Forward Deployed Engineer'],
          ['Numbers, charts and explaining findings', 'Data Analyst or Data Scientist'],
          ['Drawing screens and watching people use them', 'UI/UX Designer'],
          ['Finding what others missed', 'QA / SDET or Cybersecurity'],
        ] },
        { t: 'hand', text: 'These are starting points, not a personality test. You only really know after trying the work.' },
        { t: 'h', text: 'Run a one-week experiment' },
        { t: 'steps', items: [
          { title: 'Pick two roles', text: 'Not six. Two is enough to compare.' },
          { title: 'Try a tiny task from each', text: 'For example, make a simple web page, then answer a few questions about a table of orders.' },
          { title: 'Read real job posts', text: 'Look at five openings for each role. Note the skills that repeat.' },
          { title: 'Talk to one person', text: 'Ask someone in the role what they did last week.' },
          { title: 'Decide for three months', text: 'Pick one and stick with it long enough to build something real.' },
        ] },
        { t: 'hand', text: 'Make the tiny tasks concrete. Frontend: copy the look of a login screen. Backend: write rules that decide a delivery fee. Data: take a month of your own expenses and find one pattern. Notice which one you kept working on after you meant to stop.' },
        { t: 'analogy', title: 'In real life', text: 'Choosing a role is like choosing a sport. Reading about all of them tells you little. One afternoon of playing tells you a lot.' },
        { t: 'h', text: 'Scoring your experiment' },
        { t: 'p', text: 'Memory is unfair: you remember the last hour and forget the rest. Write a few numbers right after each tiny task.' },
        { t: 'table', title: 'A score card (1 low, 5 high), example values', head: ['Question', 'Task A: web page', 'Task B: data question'], rows: [
          ['Did I lose track of time?', '4', '2'],
          ['When stuck, did I want to continue?', '4', '3'],
          ['Do openings I can reach ask for it?', '4', '3'],
          ['Can I practise it with what I have?', '5', '5'],
        ] },
        { t: 'code', lang: 'javascript', title: 'Add it up', code: `const scores = {
  'web page': [4, 4, 4, 5],
  'data question': [2, 3, 3, 5],
};

for (const [task, values] of Object.entries(scores)) {
  console.log(task, values.reduce((sum, v) => sum + v, 0));
}`, output: `web page 17
data question 13` },
        { t: 'p', text: 'The total is a prompt to think, not a verdict. If the number says one thing and your gut says another, ask yourself why. Often one question matters much more to you than the others.' },
        { t: 'table', title: 'Where people get stuck', head: ['Stuck because', 'What helps'], rows: [
          ['"I might choose wrong"', 'Decide for three months, then review. Much of the learning carries over'],
          ['"I am bad at maths"', 'Many app roles need little advanced maths. Data science and ML need more'],
          ['"I am starting late"', 'Compare with yourself last month, not with others'],
          ['"I like two things equally"', 'Take the one with more openings you can actually apply for'],
        ] },
        { t: 'diagram', kind: 'layers', title: 'What a good decision rests on', layers: [
          { label: 'The daily work you enjoy', sub: 'most important', tone: 'violet' },
          { label: 'Openings you can realistically apply for', sub: 'check yourself', tone: 'cyan' },
          { label: 'What you can practise now', sub: 'time and equipment', tone: 'green' },
          { label: 'What others say is hot', sub: 'least reliable', tone: 'gray' },
        ] },
        { t: 'h', text: 'Reading a job post like a detective' },
        { t: 'p', text: 'Step three of the experiment says to read real posts. This invented one shows what to look for.' },
        { t: 'code', lang: 'text', title: 'An example post, with the useful lines marked', code: `Title: Software Engineer
You will build screens in React and APIs in Node.js.
Must have: JavaScript, SQL, Git.
Good to have: Docker, AWS.
You will join an on-call rota after six months.`, notes: [
          { line: 1, text: 'The title says little.' },
          { line: 2, text: 'The real job: this is full stack work.' },
          { line: 3, text: 'What the interview is likely to test.' },
          { line: 4, text: 'Do not delay applying because of these.' },
          { line: 5, text: 'A condition of daily life. Ask what it involves.' },
        ] },
        { t: 'table', title: 'Questions to answer for each post', head: ['Question', 'Why'], rows: [
          ['What will I make or run?', 'That is the daily work'],
          ['Which skills are required?', 'Your study list'],
          ['Who would teach or review me?', 'It matters greatly in a first job'],
          ['Are there hours or travel conditions?', 'They affect your life more than the title'],
        ] },
        { t: 'h', text: 'A simple decision path' },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'For the roadmaps in this app', caption: 'If you cannot decide, Full Stack is a broad, flexible place to begin.', steps: [
          { label: 'Want to build whole web apps?', sub: 'Yes: Full Stack. Want AI features too: AI Full Stack', tone: 'cyan' },
          { label: 'Prefer logic and backend?', sub: 'Yes: Software Developer', tone: 'violet' },
          { label: 'Preparing for deep SDE interviews?', sub: 'Yes: Software Engineer', tone: 'amber' },
          { label: 'Target jobs name a stack?', sub: 'Yes: MERN, MEAN or Java Full Stack', tone: 'pink' },
          { label: 'Prefer operations or customer work?', sub: 'Yes: DevOps or Forward Deployed Engineer', tone: 'green' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Switching later is normal', text: 'The roadmaps share topics: Computer Basics, this one and Git & GitHub appear in all nine, and many share SQL, APIs & Auth or DSA. Changing your goal does not erase the lectures you have marked as done.' },
        { t: 'quiz', q: 'You have read about ten roles for two weeks and still cannot decide. What helps most now?', options: ['Read about ten more roles', 'Try a small task from two roles and then commit for a few months', 'Wait until you feel completely certain', 'Study all roadmaps at the same time'], answer: 1, why: 'Doing gives information that reading cannot. Certainty usually arrives after you start, not before.' },
        { t: 'compare', left: { title: 'Weak reasons', tone: 'bad', items: ['"Everyone in my class chose it"', '"A video said it is the only future"', '"It sounds impressive"'] }, right: { title: 'Better reasons', tone: 'good', items: ['"I enjoyed the small task"', '"Openings I can apply for ask for it"', '"I can see myself practising it daily"'] } },
        { t: 'callout', kind: 'warn', title: 'Be careful with promises', text: 'No role or course can guarantee a job or a salary. Demand differs by city, company and year. Check current job posts yourself instead of trusting a number from an advertisement.' },
        { t: 'quiz', q: 'Which is the best sign that a role suits you?', options: ['Its title sounds senior', 'You keep going on a small task even after hitting a problem', 'A friend picked it', 'It has the most tools to memorise'], answer: 1, why: 'Staying curious while stuck is a strong signal, because that is what much of the work feels like.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Do two tiny tasks this week and fill in the score card the same day for each. A correct result: two honest columns, one sentence on what surprised you, and a date three months ahead when you will review the choice.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Why do you want this role?', a: 'Point to something you actually did: "I built a small order tracker and enjoyed designing the tables and the API, so I want backend work." Specific beats grand.' },
        ] },
        { t: 'keypoints', items: [
          'Choose by the **daily work** you enjoy.',
          'Try small tasks, read job posts, then commit for a few months.',
          'A first choice is not permanent.',
          'Be wary of guaranteed jobs or salaries.',
        ] },
      ],
    },
    // ───────────────────────────────────────── 7
    {
      id: 'hiring-and-using-the-app', title: 'How hiring works, and how to use this app', minutes: 9, part: 'Part 4 · Your plan',
      summary: 'Resume, projects, online test and interviews, then how to set your goal, track progress and skip what you already know.',
      blocks: [
        { t: 'h', text: 'What hiring usually looks like' },
        { t: 'p', text: 'Every company has its own process. Many entry-level processes for developer roles look something like this, sometimes with steps merged or missing.' },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'A common path to an offer', caption: 'Not every company uses every step.', steps: [
          { label: 'Application', sub: 'Resume, often with links to your projects', tone: 'gray' },
          { label: 'Online test', sub: 'Coding problems, and sometimes aptitude or quiz questions', tone: 'cyan' },
          { label: 'Technical interviews', sub: 'Coding, fundamentals and questions on your projects', tone: 'violet' },
          { label: 'Final or HR round', sub: 'Communication, teamwork, expectations', tone: 'amber' },
          { label: 'Offer', sub: 'Read the terms before accepting', tone: 'green' },
        ] },
        { t: 'table', title: 'What each step checks', head: ['Step', 'They want to see', 'How to prepare'], rows: [
          ['**Resume**', 'Relevant skills and proof, quickly', 'One clear page for a fresher; list what you built'],
          ['**Projects**', 'That you can finish something real', 'Two or three apps you can explain line by line'],
          ['**Online test**', 'Problem solving under a time limit', 'Practise DSA regularly, with a timer'],
          ['**Technical interview**', 'How you think and explain', 'Speak your reasoning aloud'],
          ['**Final / HR**', 'That you are good to work with', 'Short honest stories about your own experience'],
        ] },
        { t: 'hand', text: 'Think of the steps as filters, each asking a different question. Resume: should we spend time on you? Test: can you solve basic problems? Interview: do you understand what you wrote? Final round: would we enjoy working with you? Prepare for each one separately.' },
        { t: 'h', text: 'A one page resume, in order' },
        { t: 'diagram', kind: 'tree', title: 'What a fresher resume can contain', root: { label: 'Resume', children: [{ label: 'Name and contact', sub: 'email, GitHub link, portfolio link' }, { label: 'Projects', sub: 'two or three, each with what you did and a link' }, { label: 'Skills', sub: 'only what you can discuss' }, { label: 'Education' }, { label: 'Other experience', sub: 'internships, jobs, teaching, club work' }] }, caption: 'Order can change. Put your strongest proof nearest the top.' },
        { t: 'compare', left: { title: 'A weak project line', tone: 'bad', items: ['"Worked on a web application using many technologies."'] }, right: { title: 'A clear project line', tone: 'good', items: ['"Built a fee tracker in React and Node with a PostgreSQL database. Added a server check that stops duplicate payments. Live link and code on GitHub."'] } },
        { t: 'p', text: 'Write only what happened. If you built it by following a tutorial, say what you changed or added yourself. Invented users, numbers or experience tend to fall apart at the second question.' },
        { t: 'h', text: 'Projects that count' },
        { t: 'compare', left: { title: 'Weak project', tone: 'bad', items: ['Copied from a video, unchanged', 'Runs only on your computer', 'You cannot explain why it works'] }, right: { title: 'Strong project', tone: 'good', items: ['Solves a small real problem', 'Is online with a link to try', 'Has a README (a short page explaining it) and you can defend your choices'] } },
        { t: 'hand', text: 'The real test of a project is the second question. "I built a chat app" is easy to say. "Why that database? What happens if two messages arrive together? What broke and how did you fix it?" can only be answered by someone who built it.' },
        { t: 'callout', kind: 'mistake', title: 'Listing what you cannot explain', text: 'Every tool on your resume is an invitation for a question. Ten tools you barely know are weaker than four you can discuss with confidence.' },
        { t: 'quiz', q: 'In an interview you do not know an answer. What is the best response?', options: ['Make something up confidently', 'Stay silent', 'Say what you do know, and how you would work out the rest', 'Change the subject'], answer: 2, why: 'Interviewers value honesty and reasoning. A confident invention is easy to catch and hurts trust.' },
        { t: 'h', text: 'Turning a project into answers' },
        { t: 'p', text: 'Interviewers often start with "tell me about a project". Prepare it like a short story with a beginning, a choice, a problem and a result.' },
        { t: 'table', title: 'A two minute project story', head: ['Part', 'Say', 'Example'], rows: [
          ['The problem', 'Who needed what', '"My club lost track of who paid fees"'],
          ['What you built', 'One sentence', '"A web page that records payments"'],
          ['One choice', 'And why', '"A database table with one row per payment, so history is kept"'],
          ['One difficulty', 'What broke and how you found it', '"Double clicks saved two payments"'],
          ['The fix and result', 'Honest', '"I blocked the duplicate on the server"'],
          ['Next step', 'Shows judgement', '"I would add login before more people use it"'],
        ] },
        { t: 'code', lang: 'markdown', title: 'A README that helps a reviewer', code: `# Club Fees

Records who has paid the monthly fee.

## Try it
Link to the live page, and a test login.

## Run it yourself
1. npm install
2. npm run dev

## What I would improve
Login, and an export to a spreadsheet.`, notes: [
          { line: 1, text: 'In Markdown, # makes a heading.' },
          { line: 3, text: 'What it does, in one line.' },
          { line: 9, text: 'Someone must be able to run it from these steps alone.' },
          { line: 13, text: 'Honest limits show that you see them.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['What happens', 'Likely cause', 'What to change'], rows: [
          ['No replies to applications', 'The resume does not show proof', 'Add project links and say what you did'],
          ['Fail the online test', 'Not enough timed practice', 'Practise problems with a clock'],
          ['Freeze in the interview', 'Never practised aloud', 'Explain solutions to a friend or a recorder'],
          ['"Tell me more" goes badly', 'The project was copied', 'Build a smaller one you understand fully'],
        ] },
        { t: 'h', text: 'How to use this app' },
        { t: 'steps', items: [
          { title: 'Set your goal', text: 'Open **Career goal**, tap a role, look at its roadmap and choose **Make this my goal**.' },
          { title: 'Follow your path', text: '**Home** shows your learning path, progress and a lecture to continue.' },
          { title: 'Read actively', text: 'Answer each quick check before looking at the explanation. Try interview questions before revealing them.' },
          { title: 'Mark lectures done', text: 'This updates your progress. You can also bookmark a lecture and write your own notes beside it.' },
          { title: 'Build alongside', text: 'After a few lectures, make something tiny with what you learned.' },
        ] },
        { t: 'table', title: 'Reading the roadmap', head: ['You see', 'It means'], rows: [
          ['Required topic', 'Part of your chosen role'],
          ['Nice to have', 'Useful extra; do it after the required ones'],
          ['Short tags such as **FS** or **AI**', 'Which roles need that topic'],
          ['"This is enough" flag', 'The point where that role\'s required topics end'],
          ['Coming soon', 'Notes are not available yet'],
        ] },
        { t: 'h', text: 'Skip what you already know' },
        { t: 'p', text: 'Nothing here forces you to start at lecture one. **Any topic or lecture that you already know can be skipped.** On a topic page, **Skip this topic** leaves it out of your roadmap, and you can add it back at any time. At the end of a lecture, **Skip for now** moves to the next one.' },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'Should I skip this lecture?', steps: [
          { label: 'Read the recap', sub: 'The key points box at the end of the lecture', tone: 'gray' },
          { label: 'Try the quick checks', sub: 'Answer without scrolling back', tone: 'cyan' },
          { label: 'Explain it aloud', sub: 'Pretend a friend asked you', tone: 'violet' },
          { label: 'All easy?', sub: 'Skip it and move on. Otherwise, read it', tone: 'green' },
        ] },
        { t: 'hand', text: 'Be honest with yourself. "I have heard of it" and "I can use it" are very different things.' },
        { t: 'analogy', title: 'In real life', text: 'A roadmap is like a map app. It shows a route from the beginning, but if you are already halfway there, you simply start from where you stand.' },
        { t: 'quiz', q: 'You already write HTML and CSS comfortably. What should you do?', options: ['Read every HTML & CSS lecture anyway, or the app will not let you continue', 'Check the recaps and quick checks, then skip what you truly know', 'Delete your account and start again', 'Give up on the roadmap'], answer: 1, why: 'Lectures can be opened in any order. A quick self-check protects you from hidden gaps without wasting your time.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write the six-line story for something you have built or helped organise, and say it aloud with a timer. A correct result takes about two minutes, includes one real difficulty, and contains nothing you could not answer a follow-up question about.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Tell me about a project you built.', a: 'Use a simple order: the problem, what you built, the parts (frontend, backend, database), one difficulty and how you solved it, and what you would improve.' },
          { q: 'How do you learn a new technology?', a: 'Describe a real habit: read the official guide, build something small, break it, fix it, then explain it to someone.' },
        ] },
        { t: 'keypoints', items: [
          'Hiring often goes **resume, test, interviews, final round**, but varies by company.',
          'Projects you can explain are your strongest proof.',
          'Set a career goal, follow the roadmap and mark lectures done.',
          'Skip anything you already know, after a quick honest check.',
          'Next for most roadmaps: **Choose Your Stack**. DevOps and Forward Deployed roadmaps move on to their own topics.',
        ] },
      ],
    },
  ],
};
