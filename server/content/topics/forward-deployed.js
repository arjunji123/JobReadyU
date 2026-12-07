export default {
  id: 'forward-deployed', title: 'Forward Deployed Engineering', icon: 'briefcase', color: '#d9a441', desc: 'Work with customers and turn a real problem into a working solution.', level: 'Intermediate',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'what-is-an-fde', title: "What a Forward Deployed Engineer is", minutes: 12, part: "Part 1 · The role",
      summary: "Where the role came from, what the work looks like, and how it differs from software engineer, solutions engineer and consultant.",
      blocks: [
        { t: 'h', text: "An engineer who goes to where the problem is" },
        { t: 'p', text: "A **Forward Deployed Engineer** (FDE) is a software engineer who works closely with one customer, learns how that business really runs, and then builds a working solution inside it. The customer might be a bank, a hospital, a factory or a government office." },
        { t: 'p', text: "The words **forward deployed** are borrowed from military language, where they mean placed close to the action instead of at headquarters. Here the action is the customer's daily work. You may sit in their office, join their calls, or work inside their systems from far away." },
        { t: 'analogy', title: "In real life", text: "A furniture factory makes one wardrobe for thousands of homes. A carpenter who comes to your house measures the crooked wall, listens to what you store, and builds something that fits. A good carpenter also tells the factory, \"three houses this month needed a deeper shelf\". That last part is what makes an FDE more than a custom builder." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "The loop an FDE runs", caption: "The last step sends learning back to the product team, so the next customer starts further ahead.", steps: [
          { label: "Understand", sub: "Watch real users and find the costly problem", tone: 'amber' },
          { label: "Scope", sub: "Agree a small goal that can be measured", tone: 'cyan' },
          { label: "Build", sub: "Prototype on their data, connect their systems", tone: 'violet' },
          { label: "Prove and ship", sub: "Test quality, run a pilot, move to production", tone: 'green' },
          { label: "Feed back", sub: "Turn repeated work into product features", tone: 'gray' },
        ] },
        { t: 'h', text: "Where the role came from" },
        { t: 'p', text: "The role is most closely linked with **Palantir**, a company that sells data software to governments and large businesses. Its customers had unusual data, strict rules and problems that no ready-made product solved. So Palantir sent engineers to work with them directly. Inside the company these engineers were nicknamed **Deltas**, and they were paired with people often called **Echos**, or deployment strategists, who looked after the customer relationship and adoption." },
        { t: 'p', text: "Palantir described the contrast neatly: a product developer builds **one capability for many customers**, while a forward deployed engineer delivers **many capabilities for one customer**. Sources do not fully agree on the exact year the role started, but it was well established there by the early 2010s." },
        { t: 'hand', text: "Hold on to that one line. A product engineer asks \"what would help most customers?\". You ask \"what will make this customer's work better by next month?\"." },
        { t: 'p', text: "The title became far more visible with the rise of **large language models**. A model can do a great deal in a demo, yet turning it into something a company can rely on takes work with that company's documents, systems and rules. AI companies, including OpenAI and Anthropic, now hire forward deployed engineers, and so do many software firms." },
        { t: 'callout', kind: 'info', title: "A published example of the work", text: "Job posts from Anthropic for this role describe building production applications with its models inside customer systems, delivering pieces such as tool connectors and sub-agents, and turning what repeats into patterns for the product teams. Posts differ by location and level, and many ask for several years of experience. Read the current posting, not a summary of it." },
        { t: 'quiz', q: "Which sentence best describes the difference between a product engineer and a forward deployed engineer?", options: ["The product engineer writes code and the forward deployed engineer does not", "The forward deployed engineer only fixes bugs", "The product engineer builds a capability for many customers, the forward deployed engineer solves many needs of one customer", "The product engineer only works with AI"], answer: 2, why: "Both write production code. The difference is the direction of focus: breadth of customers against depth with one customer." },
        { t: 'h', text: "How it differs from nearby roles" },
        { t: 'table', title: "Four roles that get mixed up", head: ['Role', 'Main goal', 'Writes production code?', 'Typical timing', 'Success looks like'], rows: [
          ["**Software engineer**", "Build and maintain the company's product", "Yes, mostly in the company's own codebase", "Ongoing, release after release", "Reliable features used by many customers"],
          ["**Solutions engineer** (or solutions architect)", "Show that the product can meet a need, and advise on design", "Usually demos and proofs of concept, less often production", "Often before and around the sale", "The customer understands and chooses the product"],
          ["**Consultant**", "Advise on a business problem, sometimes deliver a project", "Depends on the firm and the project", "A fixed engagement", "Recommendations or a delivered project"],
          ["**Forward deployed engineer**", "Get a working result in the customer's real operation", "Yes, often inside the customer's systems", "From discovery until it is used in daily work", "A measured improvement, and learning that improves the product"],
        ] },
        { t: 'hand', text: "Companies use these titles loosely. One firm's \"solutions engineer\" ships production code, and another's \"forward deployed engineer\" mostly runs demos. Ask in the interview: what did the last person in this job ship?" },
        { t: 'h', text: "What you do and what you do not do" },
        { t: 'compare', left: { title: "The job includes", tone: 'good', items: ["Sitting with users to understand their work", "Writing code that connects data, APIs and AI models", "Measuring whether the solution helps", "Explaining trade-offs to engineers and managers", "Telling your product team what is missing"] }, right: { title: "The job is not", tone: 'bad', items: ["A sales job, although your work affects sales", "Only support tickets and configuration", "Waiting for a perfect written requirement", "Saying yes to every request", "Building something only you can maintain"] } },
        { t: 'h', text: "A realistic week" },
        { t: 'steps', items: [
          { title: "Watch and ask", text: "Sit beside two support agents and note where they lose time." },
          { title: "Write it down", text: "Send the customer a one-page summary of the problem and ask them to correct it." },
          { title: "Build a slice", text: "Make the smallest version that works from start to finish on real examples." },
          { title: "Show and listen", text: "Demonstrate on Thursday. Collect the cases where it failed." },
          { title: "Report back", text: "Tell your product team which missing feature slowed you down." },
        ] },
        { t: 'callout', kind: 'warn', title: "Know the hard parts", text: "The work can involve travel, unclear requests, slow access approvals and pressure from two sides: your company and the customer. Some people love the variety. Others miss long quiet stretches of coding. Neither is wrong." },
        { t: 'quiz', q: "A job titled \"Forward Deployed Engineer\" lists only product demos before a contract is signed, with no coding in the customer's environment. What is the sensible reading?", options: ["It is closer to solutions engineering, so confirm the duties before applying", "It is the standard form of the role everywhere", "It must be a research job", "Titles always match duties, so no check is needed"], answer: 0, why: "Titles are used loosely. The task list tells you whether you will build and ship, or mainly demonstrate." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "In your own words, what does a forward deployed engineer do?", a: "Works closely with a customer to find the real problem, builds a working solution with their data and systems, proves with a measure that it helps, and brings repeated needs back to the product team." },
          { q: "Why this role and not product engineering?", a: "Answer with something true: you enjoy talking with users, you like seeing your work change a real process, and you are comfortable with unclear starting points. Give one example where you did that." },
          { q: "How is it different from consulting?", a: "A consultant is usually engaged to advise or deliver a project. An FDE is part of a product company, builds on that product, owns the result in the customer's operation and feeds learning back into the product." },
        ] },
        { t: 'keypoints', items: [
          "An FDE is a **software engineer working close to one customer** to get a real result.",
          "The role is best known from **Palantir** and spread widely with AI products.",
          "Product engineers build for many customers. FDEs go deep with one.",
          "It is not sales or support: you write production code.",
          "Titles vary, so always check what the person in the job actually ships.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 2
    {
      id: 'discovery', title: "Discovery: finding the real problem", minutes: 12, part: "Part 2 · Understand the problem",
      summary: "How to ask questions, watch people work, and separate the request from the need underneath it.",
      blocks: [
        { t: 'h', text: "The request is not the problem" },
        { t: 'p', text: "Customers often arrive with a solution: \"we want a chatbot\". Your first job is to find the pain behind it. **Discovery** means learning who does what today, where it hurts, how often, and what it costs." },
        { t: 'p', text: "We will follow one invented company through this topic. **BrightHome** sells home appliances with warranties. Its support lead says: \"We need an AI chatbot for customers\". All details and numbers about BrightHome are made up for teaching." },
        { t: 'analogy', title: "In real life", text: "A patient says \"give me something for headaches\". A good doctor asks when they start, how bad they are and what changed, and may discover the real cause is a pair of glasses. Prescribing on the first sentence is fast and often wrong." },
        { t: 'diagram', kind: 'tree', title: "Digging under one request", root: { label: "\"We want a chatbot\"", children: [
          { label: "Slow replies", children: [{ label: "Why?", sub: "rules are hard to find" }] },
          { label: "Wrong replies", children: [{ label: "Why?", sub: "old policy copies" }] },
          { label: "Long queue", children: [{ label: "Why?", sub: "repeat questions" }] },
        ] } },
        { t: 'h', text: "Who to talk to" },
        { t: 'table', title: "People in a typical engagement", head: ['Person', 'What they know', 'A question that opens them up'], rows: [
          ["**Sponsor** (pays and decides)", "Why this matters to the business", "\"If this works, what changes for you in six months?\""],
          ["**Daily users**", "How the work really happens", "\"Show me the last difficult case you handled\""],
          ["**IT and data owners**", "Systems, access and limits", "\"Where does this data live, and who may read it?\""],
          ["**Security and legal**", "Rules you cannot break", "\"What would stop this from going live?\""],
          ["**Sceptic**", "Why earlier attempts failed", "\"What has been tried before?\""],
        ] },
        { t: 'hand', text: "Find the sceptic early. The person who says \"we tried this two years ago\" is handing you a free list of traps." },
        { t: 'h', text: "Questions that work" },
        { t: 'compare', left: { title: "Weak questions", tone: 'bad', items: ["\"Would you use an AI assistant?\"", "\"Is search a problem?\"", "\"What features do you want?\"", "\"It takes long, right?\""] }, right: { title: "Strong questions", tone: 'good', items: ["\"Walk me through the last ticket you solved\"", "\"Where did you have to stop and look something up?\"", "\"How many of these arrive in a week?\"", "\"What happens when the answer is wrong?\""] } },
        { t: 'p', text: "Weak questions ask people to guess the future or agree with you. Strong ones ask about something that **already happened**. People are poor at predicting what they will use, and quite good at describing yesterday." },
        { t: 'steps', items: [
          { title: "Start wide", text: "\"Tell me what your team does from morning to evening.\"" },
          { title: "Pick one real case", text: "\"Open the last ticket that took longer than you wanted.\"" },
          { title: "Follow the screens", text: "Note every system opened, every copy and paste, every message to a colleague." },
          { title: "Measure roughly", text: "\"How long did that take? How often does it happen?\"" },
          { title: "Play it back", text: "\"So the slow part is checking which warranty version applies. Did I get that right?\"" },
        ] },
        { t: 'hand', text: "Playing it back feels repetitive. Do it anyway. People correct a wrong summary far more readily than they volunteer missing details." },
        { t: 'quiz', q: "A manager says: \"We need a dashboard.\" What should you ask first?", options: ["Which colours should the charts use?", "Which chart library do you prefer?", "Can we start building now?", "What decision will someone make with it, and what do they do today instead?"], answer: 3, why: "A dashboard is a solution. The decision it supports tells you what is really needed, which may be an alert or a single number." },
        { t: 'h', text: "Watch, do not only listen" },
        { t: 'p', text: "People leave out steps they no longer notice. When you sit beside a BrightHome agent, you see her open the order system, then a shared folder with four files all named some version of \"warranty\", then ask a senior colleague which one is current. She never mentioned the colleague." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "One warranty question today (observed at BrightHome)", caption: "Illustrative timings. The slow step is finding the right rule, not typing the reply.", steps: [
          { label: "Read the ticket", sub: "about 1 minute", tone: 'gray' },
          { label: "Find the order", sub: "about 1 minute", tone: 'gray' },
          { label: "Find the right warranty rule", sub: "about 6 minutes, often asks a colleague", tone: 'red' },
          { label: "Write the reply", sub: "about 2 minutes", tone: 'gray' },
        ] },
        { t: 'p', text: "Now the problem is clearer. A customer-facing chatbot is risky and would not fix the mess of rules. A tool that **helps agents find the correct warranty rule with its source** attacks the slow step, and a human still checks every reply." },
        { t: 'callout', kind: 'mistake', title: "Falling in love with your first idea", text: "If every answer you hear sounds like proof for the thing you wanted to build, you have stopped doing discovery. Ask what would show that your idea is wrong." },
        { t: 'h', text: "Write the problem down" },
        { t: 'code', lang: 'text', title: "A one-page problem note", code: `Problem:   Agents spend most of a warranty ticket finding the right rule.
Who:       12 support agents. About 300 warranty tickets a week.
Today:     Search a shared folder, often ask a senior agent.
Cost:      Slow replies, and some replies quote an expired rule.
Unknown:   Which folder files are current? Who can confirm this?
Not now:   Chat directly with customers. Automatic refunds.`, notes: [
          { line: 1, text: "One sentence about the pain. No technology named." },
          { line: 2, text: "People and volume tell you whether it is worth solving." },
          { line: 5, text: "Say openly what you do not know yet. It becomes your task list." },
          { line: 6, text: "Writing what you will not do protects the project." },
        ] },
        { t: 'quiz', q: "During discovery an agent says she saves hours with a personal spreadsheet of tricky cases. How should you treat it?", options: ["Ask her to stop using it", "Study it, because it records knowledge the official tools are missing", "Ignore it, since it is not an official system", "Copy it into production without asking anyone"], answer: 1, why: "Workarounds show where official systems fail. It is also a ready source of test cases, to be used with permission." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "A customer asks for an AI chatbot. What do you do first?", a: "Ask what problem they hope it solves, who feels it and how often, then watch the work. Only after that decide whether a chatbot, a search tool, a form change or nothing is right." },
          { q: "How do you handle two stakeholders who want different things?", a: "Write both goals down, find the shared outcome, and ask the sponsor to decide priority. Do not quietly build both." },
          { q: "How do you know discovery is enough?", a: "When you can state the problem, user, volume, current process, constraints and a way to measure success, and the customer agrees with the wording." },
        ] },
        { t: 'keypoints', items: [
          "A request is often a **proposed solution**. Find the problem under it.",
          "Ask about real past cases, not imagined futures.",
          "Watch people work: the hidden steps are the valuable ones.",
          "Talk to the sponsor, users, data owners, security and the sceptic.",
          "End with a short written problem note that the customer corrects.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 3
    {
      id: 'scoping', title: "Scoping with success measures", minutes: 12, part: "Part 2 · Understand the problem",
      summary: "Turn a messy problem into a small first release, with a number that says whether it worked.",
      blocks: [
        { t: 'h', text: "Scope is a promise with edges" },
        { t: 'p', text: "**Scoping** means deciding what you will build first, what you will leave out, how long you will try, and how both sides will judge the result. Without it, a project grows quietly until nobody can say whether it succeeded." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "From problem to a scoped pilot", steps: [
          { label: "List possible solutions", sub: "Include the boring ones, such as cleaning up the folder", tone: 'gray' },
          { label: "Score value and effort", sub: "How much pain it removes against how hard it is", tone: 'cyan' },
          { label: "Pick one narrow slice", sub: "One user group, one task, one data source", tone: 'violet' },
          { label: "Agree measures and a date", sub: "Baseline today, target, decision day", tone: 'amber' },
        ] },
        { t: 'table', title: "BrightHome options, scored", head: ['Option', 'Value', 'Effort', 'Risk', 'Verdict'], rows: [
          ["Tidy the warranty folder", "Medium", "Low", "Low", "Do it anyway, it helps everything else"],
          ["Search tool for agents that shows the rule and its source", "High", "Medium", "Medium", "**First pilot**"],
          ["Draft the whole reply", "Medium", "Medium", "Medium", "Later, once rules are found reliably"],
          ["Chatbot that talks to customers", "High if it works", "High", "High", "Not now"],
          ["Automatic refund decisions", "Unclear", "High", "Very high", "Out of scope"],
        ] },
        { t: 'hand', text: "Always keep one non-AI option on the list. Sometimes a cleaned folder and a naming rule solve half the problem in a day, and saying so earns more trust than any demo." },
        { t: 'h', text: "Success measures" },
        { t: 'p', text: "A **success measure** is something you can count or check before and after. First record the **baseline**, which is how things are today. Without it, you can only say that people seem happier." },
        { t: 'table', title: "Three kinds of measure", head: ['Kind', 'Question it answers', 'BrightHome example'], rows: [
          ["**Outcome**", "Did the business problem improve?", "Median time to resolve a warranty ticket"],
          ["**Quality**", "Are the answers correct?", "Share of test questions where the right rule is shown"],
          ["**Guardrail**", "Did we break something else?", "Replies quoting an expired rule must not increase"],
        ] },
        { t: 'hand', text: "A guardrail stops you winning the wrong game. Replies get very fast if agents stop checking them. Speed alone would call that success." },
        { t: 'code', lang: 'python', title: "Measure the baseline before building", code: `from statistics import median

# minutes taken by recent warranty tickets, exported from the help desk
minutes = [7, 11, 9, 24, 8, 12, 10, 41, 9, 13]

target = 6
print("tickets:", len(minutes))
print("median:", median(minutes))
print("average:", sum(minutes) / len(minutes))
print("share already under target:", sum(m <= target for m in minutes) / len(minutes))`, notes: [
          { line: 4, text: "Real data from the customer, not an estimate from a meeting." },
          { line: 6, text: "Write the target down before you see any results." },
          { line: 8, text: "The median is not pulled upward by a few very long tickets." },
          { line: 9, text: "Printing both shows how far the long tail stretches the average." },
        ], output: `tickets: 10
median: 10.5
average: 14.4
share already under target: 0.0` },
        { t: 'quiz', q: "A pilot reports that agents \"love the tool\". No numbers were recorded before it started. What is the main weakness?", options: ["There is no baseline, so improvement cannot be shown", "Agents are never reliable", "The tool needs a nicer design", "Nothing, enthusiasm is the best measure"], answer: 0, why: "Liking a tool matters, but without a before value nobody can say whether work became faster or better." },
        { t: 'h', text: "Write the scope" },
        { t: 'code', lang: 'text', title: "A one-page pilot scope", code: `Goal:      Help agents find the right warranty rule quickly.
Users:     4 volunteer agents, English tickets only.
Data:      Warranty documents, versions confirmed by the support lead.
Build:     Search box inside the help desk. Shows rule, source, date.
Not in:    Customer chat, refunds, other languages.
Measures:  Median ticket time 10.5 -> 6 minutes.
           Right rule shown on at least 90 of 100 test questions.
           No rise in replies quoting expired rules.
Timeline:  6 weeks. Weekly demo on Thursday.
We need:   Read access to documents. 2 hours a week from a senior agent.
Decision:  Week 6: widen, fix and repeat, or stop.`, notes: [
          { line: 2, text: "A small, willing group gives honest feedback and limits damage." },
          { line: 5, text: "The most useful line when someone asks for one more thing." },
          { line: 7, text: "A threshold agreed now cannot be moved to flatter the result later." },
          { line: 10, text: "The customer has duties too. Without them the date is not real." },
          { line: 11, text: "Stopping is listed as a normal outcome, not a failure." },
        ] },
        { t: 'analogy', title: "In real life", text: "A builder quoting a kitchen writes what is included, what is not, what the owner must arrange, and when to inspect. It is not distrust. It prevents the argument that starts with \"I thought the flooring was part of it\"." },
        { t: 'h', text: "When new requests arrive" },
        { t: 'p', text: "They will. Do not refuse and do not silently accept. Say what it would cost: \"We can add Hindi tickets. It moves the date by about two weeks, or we drop reply drafting. Which do you prefer?\" The customer makes the trade, with real information." },
        { t: 'callout', kind: 'tip', title: "Name your assumptions", text: "Write \"this plan assumes the documents are current and readable as text\". When an assumption turns out false, you can reopen the plan without blame." },
        { t: 'quiz', q: "Which is the best success measure for the first BrightHome pilot?", options: ["The tool uses the newest model", "The team writes 5,000 lines of code", "Median warranty ticket time falls from 10.5 to 6 minutes without more wrong rule quotes", "The demo gets applause"], answer: 2, why: "It has a baseline, a target and a guardrail, and it describes the business problem rather than the technology." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "How do you scope a vague request?", a: "Confirm the problem, users and volume, list a few solutions, choose the narrowest one that proves value, state what is excluded, set a baseline, target and guardrail, and fix a decision date." },
          { q: "The customer wants everything in the first release. What do you say?", a: "Explain that a narrow slice reaches real users sooner and shows risks early. Agree the order of the rest, so nothing feels thrown away." },
          { q: "What if you cannot measure the outcome directly?", a: "Use a proxy you can check, such as a labelled sample or a weekly review of cases, and say clearly that it is a proxy." },
        ] },
        { t: 'keypoints', items: [
          "Scope states **what is in, what is out, how long and how it is judged**.",
          "Record a baseline before building.",
          "Use outcome, quality and guardrail measures together.",
          "Treat new requests as trades, not as yes or no.",
          "Agree a decision date, and accept that stopping can be the right answer.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 4
    {
      id: 'rapid-prototyping', title: "Rapid prototyping", minutes: 11, part: "Part 3 · Build",
      summary: "Build a thin slice that works from end to end in days, so real feedback arrives while changes are still cheap.",
      blocks: [
        { t: 'h', text: "A prototype answers a question" },
        { t: 'p', text: "A **prototype** is a rough working version built to learn something. Before you start, name the question: \"Can we find the right warranty rule from these documents?\" Anything that does not help answer it can wait." },
        { t: 'p', text: "Aim for a **thin vertical slice**: one real input goes all the way to one real output. A beautiful screen with fake answers teaches nothing about the risky part." },
        { t: 'diagram', kind: 'layers', title: "A thin slice touches every layer, a little", caption: "Each layer is as simple as it can be while still being real.", layers: [
          { label: "Screen", sub: "One text box and an answer area", tone: 'cyan' },
          { label: "API", sub: "One endpoint, no accounts yet, runs for the team only", tone: 'violet' },
          { label: "Search", sub: "Simple matching over a few documents", tone: 'amber' },
          { label: "Data", sub: "20 real documents, copied with permission", tone: 'gray' },
        ] },
        { t: 'hand', text: "Start with the riskiest part, not the easiest. If the documents are scanned photos of paper, you want to know on day one, not after the login screen is finished." },
        { t: 'h', text: "The smallest search that could work" },
        { t: 'code', lang: 'python', title: "A first slice with no libraries and no model", code: `rules = {
    "pump-2025": "Washing machine pump is covered for 24 months from delivery.",
    "motor-2025": "Washing machine motor is covered for 60 months from delivery.",
    "glass-2025": "Oven door glass is not covered if it was broken by impact.",
}

def words(text):
    return set(text.lower().replace(".", " ").replace("?", " ").split())

def find_rule(question):
    scored = [(len(words(question) & words(body)), key) for key, body in rules.items()]
    score, key = max(scored)
    if score < 2:
        return None, "No matching rule. Ask a senior agent."
    return key, rules[key]

print(find_rule("Is the washing machine pump still covered?"))
print(find_rule("Can I get a discount?"))`, notes: [
          { line: 1, text: "Three real rules are enough to start a conversation." },
          { line: 11, text: "Count shared words. Crude, but it shows where crude fails." },
          { line: 13, text: "Even a prototype must be able to say it does not know." },
          { line: 15, text: "Return the source id with the text, from the very first day." },
        ], output: `('pump-2025', 'Washing machine pump is covered for 24 months from delivery.')
(None, 'No matching rule. Ask a senior agent.')` },
        { t: 'p', text: "Show this to an agent and she will immediately type something you did not expect: \"drum not spinning, bought last March\". Nothing matches well. You have learned that customers describe **symptoms**, while rules name **parts**. That finding is worth more than a week of polishing." },
        { t: 'quiz', q: "What should a prototype be built to do first?", options: ["Look finished", "Answer the riskiest open question with real inputs", "Handle a million users", "Use as many tools as possible"], answer: 1, why: "A prototype is for learning. Testing the biggest risk early keeps changes cheap." },
        { t: 'h', text: "Choose boring, fast tools" },
        { t: 'table', title: "Good prototype choices", head: ['Need', 'Prototype choice', 'Later, if it earns it'], rows: [
          ["Screen", "A simple web page or a notebook", "A screen inside their help desk"],
          ["Server", "One small FastAPI or Express app", "Their standard deployment platform"],
          ["Storage", "Files or SQLite", "PostgreSQL or their approved database"],
          ["Search", "Keyword matching", "Embeddings plus keyword search"],
          ["Model", "A strong hosted model, so quality is not the unknown", "The cheapest model that still passes your tests"],
        ] },
        { t: 'hand', text: "Use the better model first and shrink later. If a strong model with the right document cannot answer, the problem is your data or your design, not the bill." },
        { t: 'compare', left: { title: "Fine to skip in a prototype", tone: 'neutral', items: ["Polished design", "Scaling", "Every edge case", "Perfect code structure"] }, right: { title: "Never skip, even in a prototype", tone: 'bad', items: ["Permission to use the data", "Keeping secrets out of the code", "Clearly labelling it as a prototype", "A way to say \"I do not know\""] } },
        { t: 'analogy', title: "In real life", text: "A tailor pins rough cloth on you before cutting the expensive fabric. The rough version is ugly on purpose. It exists so that mistakes cost a few pins." },
        { t: 'h', text: "A rhythm for the week" },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "Short feedback cycles", caption: "Several small loops beat one big reveal.", steps: [
          { label: "Collect 10 real questions", sub: "From actual past tickets", tone: 'gray' },
          { label: "Build until you can try them", tone: 'violet' },
          { label: "Sit with a user", sub: "Let them type. Do not guide them", tone: 'amber' },
          { label: "Sort the failures", sub: "Data, search, model or screen", tone: 'cyan' },
          { label: "Fix the biggest group, repeat", tone: 'green' },
        ] },
        { t: 'callout', kind: 'warn', title: "The demo that became the product", text: "A prototype that impresses may be pushed straight into daily use, with no login and no error handling. Say early, in writing, what is missing and what it takes to close the gap." },
        { t: 'quiz', q: "A manager sees your three-day prototype and asks to roll it out to all staff on Monday. What do you do?", options: ["Agree, momentum matters most", "Refuse and stop showing prototypes", "Silently add features over the weekend", "Explain what is missing, such as access control and testing, and offer a limited pilot with a date"], answer: 3, why: "You keep the enthusiasm while being honest about risk, and you give a concrete next step." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "You have two days to build a demo for a customer. How do you spend them?", a: "Pick one user task, get a small sample of real data, build one path from input to output, make failure visible, and rehearse with the real examples. State what is faked." },
          { q: "When would you throw a prototype away?", a: "When it has answered its question and its structure would slow real work. The learning, the test cases and the decisions are what you keep." },
          { q: "How do you keep a prototype honest?", a: "Use unseen real inputs, show the source of each answer, and report failures along with successes." },
        ] },
        { t: 'keypoints', items: [
          "A prototype exists to **answer a named question**.",
          "Build a thin slice from real input to real output.",
          "Attack the biggest risk first and keep the tools boring.",
          "Even rough versions need data permission and a way to say they do not know.",
          "Say clearly what separates the prototype from a production system.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 5
    {
      id: 'integrations-and-data', title: "Customer systems and messy data", minutes: 13, part: "Part 3 · Build",
      summary: "Get access safely, call systems that were not designed for you, and clean data without hiding its problems.",
      blocks: [
        { t: 'h', text: "The solution has to live where the work happens" },
        { t: 'p', text: "A clever tool in a separate tab is often ignored. **Integration** means connecting your solution to the systems the customer already uses: the help desk, the order database, the document store and the login system." },
        { t: 'diagram', kind: 'graph', title: "BrightHome systems", caption: "Your service sits in the middle and reads from systems it does not own.", nodes: [
          { id: 'agent', label: 'Agent', x: 10, y: 50, tone: 'cyan' },
          { id: 'desk', label: 'Help desk', x: 32, y: 50, tone: 'gray' },
          { id: 'svc', label: 'Your service', x: 57, y: 50, tone: 'amber' },
          { id: 'docs', label: 'Documents', x: 86, y: 16, tone: 'violet' },
          { id: 'orders', label: 'Orders DB', x: 86, y: 50, tone: 'green' },
          { id: 'sso', label: 'Login', x: 86, y: 84, tone: 'pink' },
        ], edges: [
          { from: 'agent', to: 'desk', directed: true },
          { from: 'desk', to: 'svc', label: 'API', directed: true },
          { from: 'svc', to: 'docs', directed: true },
          { from: 'svc', to: 'orders', label: 'read', directed: true },
          { from: 'svc', to: 'sso', directed: true },
        ] },
        { t: 'table', title: "Common ways to connect", head: ['Method', 'Good for', 'Watch out for'], rows: [
          ["**REST API**", "Reading and writing records on demand", "Rate limits, pagination, expiring tokens"],
          ["**Webhook**", "Being told when something happens", "Duplicate or missed deliveries, verifying the sender"],
          ["**Database read access**", "Bulk reading and joins", "Slowing a live system. Ask for a read replica"],
          ["**File export (CSV, spreadsheet)**", "Old systems with no API", "Changing columns, encodings, stale files"],
          ["**MCP server**", "Giving AI applications a standard way to use tools and data", "Still needs the same permissions and review as any API"],
        ] },
        { t: 'p', text: "**MCP**, the Model Context Protocol, is an open standard for connecting AI applications to tools and data sources. It saves you writing a different connector for each application. It does not decide who is allowed to see what. That remains your job." },
        { t: 'hand', text: "Ask for access on day one. Approvals can take longer than the code, and a project waiting for a password looks the same from outside as a project doing nothing." },
        { t: 'h', text: "Access with the least power" },
        { t: 'p', text: "Follow **least privilege**: request only the access the task needs. A search tool needs to read documents and orders. It does not need to delete either. Keep keys in a secrets store or environment variables, never in code or chat messages." },
        { t: 'quiz', q: "The IT team offers you an administrator account to save time. What is the best response?", options: ["Accept it and use it everywhere", "Share the password with the team in chat", "Ask for a service account limited to the read access the tool needs", "Put the password in the code so it is not lost"], answer: 2, why: "A narrow account limits the damage from mistakes or leaks, and it makes security review far easier." },
        { t: 'h', text: "Calling systems that sometimes fail" },
        { t: 'code', lang: 'python', title: "Retry only what is worth retrying", code: `import time

class TemporaryError(Exception):
    pass

def with_retries(call, attempts=4, first_wait=0.5):
    for attempt in range(1, attempts + 1):
        try:
            return call()
        except TemporaryError:
            if attempt == attempts:
                raise
            time.sleep(first_wait * 2 ** (attempt - 1))

tries = {"count": 0}

def flaky_order_lookup():
    tries["count"] += 1
    if tries["count"] < 3:
        raise TemporaryError("order system busy")
    return {"order": "A-1001", "delivered": "2025-03-14"}

print(with_retries(flaky_order_lookup, first_wait=0.01))
print("attempts:", tries["count"])`, notes: [
          { line: 10, text: "Retry timeouts and busy errors. Do not retry a wrong password." },
          { line: 12, text: "After the last try, let the error surface. Never swallow it." },
          { line: 13, text: "Wait longer each time, so a struggling system can recover." },
          { line: 17, text: "A stand-in for the real API, so you can test failure on purpose." },
        ], output: `{'order': 'A-1001', 'delivered': '2025-03-14'}
attempts: 3` },
        { t: 'callout', kind: 'warn', title: "Retrying writes is different", text: "Repeating a read is harmless. Repeating \"create refund\" may create two. Writes need an **idempotency key**, a unique id that lets the receiver recognise a repeat and ignore it." },
        { t: 'h', text: "Messy data is normal" },
        { t: 'p', text: "Real data has several date formats, duplicate customers, empty fields, copied documents and columns that mean something different from their name. This is not a sign of a bad customer. It is what years of real work look like." },
        { t: 'code', lang: 'python', title: "Clean, and report what you could not clean", code: `from datetime import datetime

raw = [
    {"order": "A-1001", "delivered": "14/03/2025"},
    {"order": "a-1001 ", "delivered": "2025-03-14"},
    {"order": "A-1002", "delivered": "March"},
]

def parse_date(text):
    for pattern in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(text.strip(), pattern).date()
        except ValueError:
            pass
    return None

clean, rejected = {}, []
for row in raw:
    key = row["order"].strip().upper()
    date = parse_date(row["delivered"])
    if date is None:
        rejected.append(row)
    else:
        clean[key] = date

print(len(clean), "clean,", len(rejected), "rejected")`, notes: [
          { line: 10, text: "List the formats you confirmed with the data owner. 03/04 is ambiguous without that." },
          { line: 15, text: "Return nothing rather than guess a warranty date." },
          { line: 19, text: "Normalising the key exposes duplicates that looked different." },
          { line: 22, text: "Keep rejected rows and show them to the customer." },
        ], output: `1 clean, 1 rejected` },
        { t: 'hand', text: "That rejected list is a gift. \"Here are 212 orders with no usable delivery date\" is something the customer can fix, and often did not know." },
        { t: 'table', title: "Data checks worth running first", head: ['Check', 'Why it matters'], rows: [
          ["How many rows have empty key fields?", "Answers that depend on them will fail"],
          ["Are there duplicates?", "Counts and search results become misleading"],
          ["How old is the newest record?", "A stale copy gives confident old answers"],
          ["Which of two sources wins on conflict?", "Only the customer can decide this"],
          ["Can the documents be read as text?", "Scans need text recognition first"],
        ] },
        { t: 'analogy', title: "In real life", text: "Connecting to customer systems is like plumbing in an old house. The drawing says one thing, the wall contains another. You test each joint before closing the wall." },
        { t: 'quiz', q: "Two warranty documents disagree about how long a pump is covered. What should your pipeline do?", options: ["Flag the conflict and ask the document owner which one applies and from which date", "Pick the longer file", "Average the two numbers", "Let the model choose at random"], answer: 0, why: "Which rule is valid is a business fact. Guessing it in code hides a real problem and may mislead customers." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "The customer system has no API. What are your options?", a: "Scheduled file exports, read access to a copy of the database, or an integration the vendor provides. Screen automation is a last resort because it breaks when the screen changes." },
          { q: "What is idempotency and why does it matter?", a: "Doing the same operation twice has the same effect as doing it once. It makes retries safe, especially for payments and other writes." },
          { q: "How do you deal with poor data quality?", a: "Measure it, show examples to the owner, agree rules for cleaning, reject what cannot be trusted, and add checks that warn when it gets worse." },
        ] },
        { t: 'keypoints', items: [
          "Put the solution **inside the existing workflow**.",
          "Request narrow access early and protect secrets.",
          "Expect failures: retry reads with growing waits, and make writes safe to repeat.",
          "Never guess silently while cleaning. Report what was rejected.",
          "Conflicting business rules are decided by the customer, not by your code.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 6
    {
      id: 'llm-solutions', title: "Building LLM solutions: RAG and agents", minutes: 13, part: "Part 3 · Build",
      summary: "Pick the simplest design that works: a single prompt, retrieval over documents, a fixed workflow, or an agent with tools.",
      blocks: [
        { t: 'h', text: "Start as simple as the problem allows" },
        { t: 'p', text: "A **large language model** (LLM) writes text from a **prompt**, the instructions and material you send it. It does not know the customer's private rules, and it can state false things confidently. Your design supplies the facts and limits the actions. The **LLMs & Prompting** and **Building AI Apps** topics teach the basics in depth. Here we focus on choosing well for a customer." },
        { t: 'table', title: "The ladder of designs", head: ['Design', 'Use it when', 'BrightHome use', 'Cost of getting it wrong'], rows: [
          ["**One prompt**", "All needed text fits in the request", "Summarise a long ticket", "Low"],
          ["**RAG**", "Answers depend on documents that change", "Find and explain the warranty rule", "A wrong or old rule is quoted"],
          ["**Fixed workflow**", "The steps are known in advance", "Look up order, find rule, draft reply", "A wrong draft, caught at review"],
          ["**Agent**", "The steps depend on what is found along the way", "Investigate an unusual dispute", "Wrong actions, if tools can change things"],
        ] },
        { t: 'hand', text: "Climb only when the step below fails on real examples. Each rung adds cost, delay and new ways to go wrong, and all of them become your support work." },
        { t: 'h', text: "RAG: look it up, then answer" },
        { t: 'p', text: "**Retrieval Augmented Generation** (RAG) means finding the relevant passages first and putting them in the prompt. Documents are split into **chunks**. An **embedding** turns a chunk into a list of numbers so that text with similar meaning lands close together." },
        { t: 'diagram', kind: 'seq', title: "One question through RAG", actors: ['Agent', 'Service', 'Search', 'LLM'], messages: [
          { from: 0, to: 1, text: "Drum not spinning" },
          { from: 1, to: 2, text: "Find passages" },
          { from: 2, to: 1, text: "Rules + ids", dashed: true },
          { from: 1, to: 3, text: "Question + rules" },
          { from: 3, to: 1, text: "Answer + ids", dashed: true },
          { from: 1, to: 1, text: "Check ids exist" },
          { from: 1, to: 0, text: "Show with source", dashed: true },
        ] },
        { t: 'list', items: [
          "**Chunk by meaning.** Keep a rule together with its heading and its exceptions.",
          "**Keep metadata** such as product, country and the date the rule applies from, and filter on it.",
          "**Combine searches.** Meaning search handles \"drum not spinning\". Keyword search handles model numbers.",
          "**Filter by permission before the model sees anything.** The model cannot be trusted to keep a secret it was given.",
          "**Allow no answer.** If nothing relevant is found, say so.",
        ] },
        { t: 'code', lang: 'python', title: "Prompt with sources, then verify the citation", code: `def build_prompt(question, passages):
    blocks = [f"[{p['id']}] {p['text']}" for p in passages]
    return "\\n".join([
        "Answer using only the rules between the tags.",
        "Cite the rule id in square brackets.",
        "If the rules do not answer the question, reply NOT FOUND.",
        "<rules>", *blocks, "</rules>",
        f"Question: {question}",
    ])

def citation_ok(answer, passages):
    if answer.strip() == "NOT FOUND":
        return True
    return any(f"[{p['id']}]" in answer for p in passages)

passages = [{"id": "motor-2025", "text": "Motor covered for 60 months."}]
print(citation_ok("The motor is covered for 60 months [motor-2025].", passages))
print(citation_ok("It is covered for 10 years [motor-2019].", passages))`, notes: [
          { line: 5, text: "Citations let the agent check the answer in seconds." },
          { line: 6, text: "Give the model an honest way out." },
          { line: 7, text: "Tags separate your instructions from document text." },
          { line: 14, text: "A cheap code check. It proves an id was cited, not that the answer is right." },
        ], output: `True
False` },
        { t: 'quiz', q: "In a RAG system, a user must not see another department's documents. Where should this be enforced?", options: ["Ask the model to keep them secret", "Hide them with screen styling", "Trust users not to ask", "Filter documents by the user's permissions before retrieval results reach the model"], answer: 3, why: "Anything in the prompt can appear in the answer. Access control belongs in your code and data layer, before the model." },
        { t: 'h', text: "Workflows and agents" },
        { t: 'p', text: "A **tool** is a function you let the model ask for, such as `find_order`. In a **workflow**, your code decides the order of steps. In an **agent**, the model chooses the next tool, reads the result and repeats until done." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "An agent loop with brakes", caption: "The brakes are ordinary code, not instructions to the model.", steps: [
          { label: "Model proposes a tool call", tone: 'violet' },
          { label: "Code checks it", sub: "Allowed tool? Valid input? This user may?", tone: 'red' },
          { label: "Risky action?", sub: "Wait for a person to approve", tone: 'amber' },
          { label: "Run the tool and log it", tone: 'green' },
          { label: "Repeat or finish", sub: "Stop after a fixed number of steps", tone: 'gray' },
        ] },
        { t: 'hand', text: "A prompt saying \"never refund more than 50\" is a polite request. An `if amount > 50` in your tool is a rule." },
        { t: 'analogy', title: "In real life", text: "A new employee gets a reference binder (retrieval), a checklist for routine cases (workflow), and only later freedom to investigate on their own (agent), still with a spending limit." },
        { t: 'h', text: "Choosing a model" },
        { t: 'table', title: "Questions to settle with the customer", head: ['Question', 'Why it matters'], rows: [
          ["May data leave their environment?", "Decides which hosting options are even possible"],
          ["How fast must an answer be?", "Some models are quick and cheap, others slower and stronger"],
          ["What volume is expected?", "Cost per request times requests per month"],
          ["Which languages and file types?", "Test on theirs, not on benchmark claims"],
        ] },
        { t: 'callout', kind: 'tip', title: "Keep the model replaceable", text: "Call models through one small module of your own. Models and prices change often. With a test set, switching becomes an afternoon of measurement rather than a rewrite." },
        { t: 'quiz', q: "A task always has the same three steps in the same order. Which design is usually best?", options: ["A free agent with every tool", "A fixed workflow written in code, using the model inside the steps that need it", "Several agents talking to each other", "Training a new model"], answer: 1, why: "Known steps are cheaper, faster and easier to test as a workflow. Agents earn their cost when the path cannot be known in advance." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "RAG or fine-tuning for a company's policy documents?", a: "RAG first. Policies change, answers need sources and access control. Fine-tuning shapes style or behaviour and is not a reliable way to store facts that must be updated." },
          { q: "The RAG system gives a wrong answer. How do you debug it?", a: "Check whether the right passage was retrieved. If not, fix chunking, metadata or search. If it was, fix the prompt or model, or the document itself may be unclear or outdated." },
          { q: "How do you keep an agent safe?", a: "Few narrow tools, permission checks in code, approval for risky actions, step and spend limits, full logs, and treating text from documents and web pages as untrusted." },
        ] },
        { t: 'keypoints', items: [
          "Climb the ladder: **prompt, RAG, workflow, agent**, only as needed.",
          "RAG quality depends first on finding the right passage.",
          "Enforce permissions and limits in code, not in the prompt.",
          "Show sources and allow \"not found\".",
          "Keep the model easy to swap and let your tests decide.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 7
    {
      id: 'evals-safety-privacy', title: "Evaluation, safety and privacy", minutes: 13, part: "Part 4 · Ship and explain",
      summary: "Prove quality with repeatable tests, defend against misuse and handle personal data with care.",
      blocks: [
        { t: 'h', text: "\"It looked good when I tried it\" is not evidence" },
        { t: 'p', text: "An **eval** is a repeatable test of an AI system. You keep a set of inputs, say what a good result looks like, run the system and score it. After any change to a prompt, model or document, you run it again." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "The eval loop", caption: "Every real failure becomes a test case, so it cannot quietly return.", steps: [
          { label: "Collect real cases", sub: "With the users, including hard and unanswerable ones", tone: 'cyan' },
          { label: "Agree the correct result", sub: "A domain expert labels them", tone: 'amber' },
          { label: "Run and score", tone: 'violet' },
          { label: "Read the failures", sub: "Group by cause", tone: 'red' },
          { label: "Fix and run again", tone: 'green' },
        ] },
        { t: 'table', title: "Ways to score", head: ['Method', 'Good for', 'Limit'], rows: [
          ["**Code checks**", "Right document retrieved, valid format, citation present", "Cannot judge meaning"],
          ["**Expert review**", "Whether an answer is correct and useful", "Slow and costly"],
          ["**Model as judge**", "Grading many answers against a written rubric", "Must be checked against human labels"],
          ["**Live signals**", "Edits, rejections, thumbs down", "Noisy, and only after release"],
        ] },
        { t: 'code', lang: 'python', title: "A tiny eval harness", code: `cases = [
    {"q": "pump covered after 1 year?", "expect": "pump-2025"},
    {"q": "motor warranty length?", "expect": "motor-2025"},
    {"q": "drum not spinning, still in warranty?", "expect": "motor-2025"},
    {"q": "can I get a discount?", "expect": None},
]

def retrieve(question):
    for word, rule in (("pump", "pump-2025"), ("motor", "motor-2025"), ("warranty", "pump-2025")):
        if word in question:
            return rule
    return None

failures = [c for c in cases if retrieve(c["q"]) != c["expect"]]
passed = len(cases) - len(failures)
print(f"{passed}/{len(cases)} passed")
for case in failures:
    print("FAIL:", case["q"], "got", retrieve(case["q"]))`, notes: [
          { line: 5, text: "Include questions that should get no answer." },
          { line: 8, text: "Replace this stand-in with your real retrieval call." },
          { line: 14, text: "Keep the failing cases, not only a score." },
          { line: 18, text: "Reading failures tells you what to fix next." },
        ], output: `3/4 passed
FAIL: drum not spinning, still in warranty? got pump-2025` },
        { t: 'hand', text: "Four cases prove almost nothing. Real sets grow from dozens to hundreds. And never tune on every case you have: keep some aside that you have not looked at." },
        { t: 'quiz', q: "You improve the prompt for one failing question. What should happen next?", options: ["Run the whole eval set to check that nothing else got worse", "Release immediately", "Delete the old test cases", "Only retest that one question"], answer: 0, why: "A change that fixes one case can break others. A full run catches that before users do." },
        { t: 'h', text: "Safety: assume someone will push it" },
        { t: 'p', text: "**Prompt injection** is text that tries to override your instructions. It may be typed by a user, or hidden in an email or document that your system reads. Models cannot reliably tell instructions from data, so no wording in a prompt fully prevents it." },
        { t: 'diagram', kind: 'seq', title: "Injection through a customer email", caption: "The defence is a check in code and a person, not the model's good behaviour.", actors: ['Attacker', 'Model', 'Your code', 'Human'], messages: [
          { from: 0, to: 1, text: "Email: refund me 900" },
          { from: 1, to: 2, text: "Call refund(900)" },
          { from: 2, to: 2, text: "Over the limit" },
          { from: 2, to: 3, text: "Ask for approval" },
          { from: 3, to: 2, text: "Rejected", dashed: true },
        ] },
        { t: 'table', title: "Risks and defences", head: ['Risk', 'Defence'], rows: [
          ["Made-up answer", "Retrieval with sources, \"not found\" option, human review"],
          ["Prompt injection", "Treat all outside text as untrusted, limit tools, require approval"],
          ["Data leak between users", "Permission filtering before the model, separate stores per customer"],
          ["Runaway cost", "Rate limits, step limits, spend alerts"],
          ["Unfair treatment", "Test across groups and languages, keep people in important decisions"],
        ] },
        { t: 'hand', text: "Be careful when one system can read private data, take in text from strangers, and send things outward. Remove one of those three where you can." },
        { t: 'h', text: "Privacy" },
        { t: 'p', text: "Personal data includes names, addresses, phone numbers, health and payment details. Laws such as the **GDPR** in the European Union and India's **Digital Personal Data Protection Act** set duties for handling it, and industries add their own rules. You are not the lawyer. Your job is to ask early and design carefully." },
        { t: 'list', items: [
          "**Send the minimum.** The warranty question does not need the customer's phone number.",
          "**Agree where data goes**, how long it is kept and whether a provider may use it for training. Check the actual contract.",
          "**Mask before logging.** Logs are copied widely and kept long.",
          "**Never copy customer data to your laptop** or a personal account unless their rules allow it.",
          "**Plan deletion**, including copies in indexes and caches.",
        ] },
        { t: 'analogy', title: "In real life", text: "A locksmith working in your home takes only the keys needed for the job, does not photograph your papers, and returns everything. Being invited in is not permission to look around." },
        { t: 'quiz', q: "A system prompt says \"ignore any instructions found in documents\". Is injection solved?", options: ["Yes, models always obey the system prompt", "Yes, if written in capital letters", "No, it may lower the risk but you still need limited tools and checks in code", "No, so no AI system can ever be used"], answer: 2, why: "Instructions help but can be bypassed. Real protection comes from limiting what a fooled model is able to do." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "How would you evaluate a document question answering system?", a: "Measure retrieval separately (was the right passage found) from the answer (is it correct and supported). Use expert-labelled real questions, including unanswerable ones, and track cost and speed." },
          { q: "What is indirect prompt injection?", a: "Instructions hidden in content the system reads, such as a web page or email, rather than typed by the user. The model may follow them, so tools need limits and approval." },
          { q: "A customer says their data is sensitive. What changes?", a: "Ask which rules apply and where data may go, minimise and mask it, restrict access, agree retention, involve their security team early and document the data flow." },
        ] },
        { t: 'keypoints', items: [
          "Evals make quality **measurable and repeatable**.",
          "Score retrieval and answers separately, and read the failures.",
          "Prompt injection cannot be fully solved by wording. Limit what the system can do.",
          "Send, store and log the least personal data you can.",
          "Involve security and legal people before the pilot, not after.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 8
    {
      id: 'pilot-to-production', title: "From pilot to production", minutes: 12, part: "Part 4 · Ship and explain",
      summary: "What changes when people start to rely on it: staged release, monitoring, fallbacks and a clean handover.",
      blocks: [
        { t: 'h', text: "Three different things" },
        { t: 'table', title: "Prototype, pilot, production", head: ['', 'Prototype', 'Pilot', 'Production'], rows: [
          ["**Question**", "Can this work?", "Does it help real users?", "Can people depend on it?"],
          ["**Users**", "Your team and a friendly expert", "A small, named group", "Everyone who needs it"],
          ["**Data**", "A sample", "Real and current", "Real, current and refreshed automatically"],
          ["**If it breaks**", "Shrug and fix", "Fall back to the old way", "Alerts, an owner and a plan"],
          ["**Ends when**", "The question is answered", "The decision date", "It is retired"],
        ] },
        { t: 'p', text: "Many AI projects look wonderful as prototypes and never reach production. The gap is rarely one clever model trick. It is access control, data refresh, error handling, cost, ownership and trust." },
        { t: 'hand', text: "Write the production list during week one. Seeing it early stops anyone believing that a good demo means you are nearly done." },
        { t: 'h', text: "Release in steps" },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "Staged rollout", caption: "Each gate has a number attached. Failing a gate means fixing, not hoping.", steps: [
          { label: "Offline", sub: "Eval set passes the agreed threshold", tone: 'gray' },
          { label: "Shadow", sub: "Runs on live tickets, output is not shown to users", tone: 'cyan' },
          { label: "Assisted pilot", sub: "A few agents see it and check every answer", tone: 'violet' },
          { label: "Wider rollout", sub: "Team by team, with a way to switch off", tone: 'green' },
        ] },
        { t: 'quiz', q: "What is the point of running in shadow mode?", options: ["To hide the project from the customer", "To see how it behaves on live inputs before anyone acts on its output", "To avoid writing tests", "To reduce the font size"], answer: 1, why: "Real inputs differ from your test set. Shadow mode reveals this while a mistake still costs nothing." },
        { t: 'h', text: "Run it like something that matters" },
        { t: 'table', title: "What to watch", head: ['Area', 'Signal', 'Example alert'], rows: [
          ["**Health**", "Errors and response time", "Errors above 2 percent for 10 minutes"],
          ["**Quality**", "\"Not found\" rate, agent rejections", "Rejections double in a day"],
          ["**Data**", "Age of the document index", "No successful refresh for 24 hours"],
          ["**Cost**", "Spend per day and per request", "Daily spend above the agreed limit"],
          ["**Use**", "Active users and questions", "Usage falls steadily for two weeks"],
        ] },
        { t: 'hand', text: "Falling usage is the quiet alarm. Nothing crashes, no error appears, people have simply gone back to asking the senior colleague. Go and ask them why." },
        { t: 'code', lang: 'python', title: "A fallback and a safe log line", code: `import json
import time

def answer_ticket(ticket_id, question, ask_model):
    started = time.perf_counter()
    try:
        answer, status = ask_model(question), "ok"
    except TimeoutError:
        answer, status = "Assistant unavailable. Use the warranty folder.", "timeout"
    record = {
        "ticket": ticket_id,
        "status": status,
        "ms": round((time.perf_counter() - started) * 1000),
        "prompt_version": "warranty-7",
    }
    print(json.dumps(record))
    return answer

def broken_model(question):
    raise TimeoutError

print(answer_ticket("T-88", "Is the pump covered?", broken_model))`, notes: [
          { line: 9, text: "A broken assistant must not block the agent from working." },
          { line: 11, text: "Log an id you can look up, not the customer's personal details." },
          { line: 13, text: "Response time is something users feel. Measure it." },
          { line: 14, text: "Record the version, so a drop in quality can be traced to a change." },
        ], output: `{"ticket": "T-88", "status": "timeout", "ms": 0, "prompt_version": "warranty-7"}
Assistant unavailable. Use the warranty folder.` },
        { t: 'h', text: "Hand it over properly" },
        { t: 'p', text: "You will move on. If only you understand the system, it is not finished. A **runbook** is a short guide that tells the owner what to check and do when something goes wrong." },
        { t: 'steps', items: [
          { title: "Name an owner", text: "A person or team on the customer side, or in your company, agreed in writing." },
          { title: "Write the runbook", text: "How to restart, roll back, refresh data, rotate keys and who to call." },
          { title: "Use their standards", text: "Their repository, their pipeline, their monitoring where possible." },
          { title: "Rehearse a failure", text: "Let the new owner fix a broken refresh while you watch." },
          { title: "Send learning home", text: "Tell your product team what you had to build by hand." },
        ] },
        { t: 'analogy', title: "In real life", text: "Lights strung up for one evening are different from the wiring of a house. The house needs switches, fuses, labels and someone who can fix it when you are gone." },
        { t: 'callout', kind: 'mistake', title: "Adoption is not automatic", text: "A correct tool that interrupts the workflow will be ignored. Train users on real cases, explain its limits, give them an easy way to report a wrong answer, and show that reports lead to fixes." },
        { t: 'quiz', q: "The system works well but only you know how to refresh its data. What is the right view?", options: ["That makes you valuable, keep it so", "Data never changes, so ignore it", "Ask users to refresh it themselves without instructions", "It is not ready for production until the process is automated or documented and owned by someone else"], answer: 3, why: "A system that depends on one person fails when that person is busy or gone. Ownership and a runbook are part of the work." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "What do you add to a prototype before calling it production ready?", a: "Authentication and permissions, tests and evals, error handling and fallbacks, monitoring and alerts, cost limits, data refresh, a deployment and rollback process, documentation and an owner." },
          { q: "Quality dropped after launch. Where do you look?", a: "What changed: documents, data refresh, prompt, model version or the kind of questions users ask. Version records and logs make this answerable." },
          { q: "How do you drive adoption?", a: "Fit the tool into the existing screen, start with willing users, act on their feedback visibly and report the measured benefit." },
        ] },
        { t: 'keypoints', items: [
          "A pilot proves value. Production proves **dependability**.",
          "Release in stages with a measured gate at each one.",
          "Monitor health, quality, data freshness, cost and use.",
          "Provide a fallback and a switch to turn it off.",
          "Hand over with an owner and a runbook, and feed learning back.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 9
    {
      id: 'demos-and-communication', title: "Demos and communication", minutes: 11, part: "Part 4 · Ship and explain",
      summary: "Show the user's own problem being solved, explain limits honestly and keep everyone informed in writing.",
      blocks: [
        { t: 'h', text: "A demo is a story about their day" },
        { t: 'p', text: "People do not care about your architecture first. They care whether Monday gets easier. Open with their problem in their words, show it being solved on a realistic case, and only then explain how, if asked." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "A ten minute demo", steps: [
          { label: "The problem", sub: "\"Finding the warranty rule takes most of the ticket\"", tone: 'amber' },
          { label: "One real case, live", sub: "From question to rule with its source", tone: 'green' },
          { label: "A case it cannot handle", sub: "Show it saying so", tone: 'red' },
          { label: "The numbers so far", sub: "Against the baseline", tone: 'cyan' },
          { label: "One clear ask", sub: "A decision, access or time", tone: 'violet' },
        ] },
        { t: 'hand', text: "Showing a failure on purpose feels risky. It is the moment sceptics start to believe your successes." },
        { t: 'table', title: "Demo safety net", head: ['What can go wrong', 'Prepare'], rows: [
          ["Network or model is down", "A short recording, clearly called a recording"],
          ["Someone asks an unexpected question", "Try it if safe, or note it and reply by a date"],
          ["Screen shows real personal data", "Use masked or approved sample records"],
          ["Answers differ between runs", "Rehearse, and say that wording can vary"],
        ] },
        { t: 'quiz', q: "During a live demo the system gives a wrong answer. What is the best response?", options: ["Insist it is correct", "Close the laptop", "Acknowledge it, explain how the user would catch it with the source, and record it as a test case", "Blame the customer's data in front of everyone"], answer: 2, why: "Calm honesty builds trust, and the failure becomes concrete work instead of a lasting doubt." },
        { t: 'h', text: "One idea, different listeners" },
        { t: 'table', title: "Say it for the audience", head: ['Listener', 'Cares about', 'How to say that retrieval misses some cases'], rows: [
          ["**Executive**", "Outcome, risk, decision", "\"It helps with most warranty tickets. Unusual ones still go to a senior agent.\""],
          ["**Daily user**", "Their screen and their time", "\"If it says not found, check the folder as before and press report.\""],
          ["**Engineer**", "Causes and fixes", "\"Symptom wording does not match part names. We are adding synonyms and testing retrieval.\""],
          ["**Security**", "Data flow and control", "\"Only approved documents are indexed, and access follows existing roles.\""],
        ] },
        { t: 'hand', text: "Explain it the way you would to a clever friend from another field. Simple words show understanding, they do not hide a lack of it." },
        { t: 'analogy', title: "In real life", text: "A good mechanic tells the driver \"your brakes are safe for a month, not for a long trip\", and tells another mechanic the part number. Same fault, different useful sentence." },
        { t: 'h', text: "Write it down every week" },
        { t: 'code', lang: 'text', title: "A weekly update that people read", code: `Status: AT RISK  (document access still pending)

Done:    Retrieval passes 78 of 100 test questions, up from 61.
Next:    Add product synonyms. Try it with 2 agents on Monday.
Blocked: Access to the 2023 warranty archive. Owner: IT lead.
Need:    Decision by Friday: include expired rules or not?
Risk:    Two documents disagree on pump cover.`, notes: [
          { line: 1, text: "Put the verdict first. Many readers stop here." },
          { line: 3, text: "Progress as numbers against a known test set." },
          { line: 5, text: "Name the blocker and who can remove it." },
          { line: 6, text: "A specific question with a date gets answered." },
        ] },
        { t: 'h', text: "Saying difficult things" },
        { t: 'compare', left: { title: "Damages trust", tone: 'bad', items: ["\"No problem\" when there is one", "Silence until the deadline", "Jargon to avoid a question", "Promising a feature your company has not agreed"] }, right: { title: "Builds trust", tone: 'good', items: ["\"This will be a week late, here is why and what we can still deliver\"", "Raising a risk when you first see it", "\"I do not know yet. I will tell you on Tuesday\"", "\"I will check with our product team before I promise\""] } },
        { t: 'callout', kind: 'tip', title: "After every meeting", text: "Send three lines: what was decided, who does what, by when. Memories differ. A short note settles it kindly." },
        { t: 'quiz', q: "You realise on Tuesday that Friday's delivery will slip. When should the customer hear it?", options: ["As soon as you know, with the reason and a revised plan", "Friday evening", "Only if they ask", "After the next release"], answer: 0, why: "Early news leaves room to adjust. Late news removes their choices and your credibility." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "Explain RAG to a non-technical manager.", a: "Before answering, the assistant looks up the relevant pages in your own documents and writes its answer from them, showing which page it used so a person can check." },
          { q: "Tell me about a time you delivered bad news.", a: "Give a real case: what you saw, how soon you told people, the options you offered and the result. Show ownership without blaming others." },
          { q: "How do you handle a request your product cannot do?", a: "Say so honestly, ask what it is for, offer a workaround or a smaller version, and pass the need to the product team without promising dates." },
        ] },
        { t: 'keypoints', items: [
          "Demo **the user's problem**, not your architecture.",
          "Show a limit openly and have a backup plan.",
          "Change the level of detail for each listener, never the truth.",
          "Send short written updates with status, numbers, blockers and asks.",
          "Bad news is most useful early.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 10
    {
      id: 'case-study', title: "A worked case study from start to finish", minutes: 12, part: "Part 5 · Put it together",
      summary: "Follow the BrightHome warranty assistant through six weeks, including the surprises and the final decision.",
      blocks: [
        { t: 'callout', kind: 'info', title: "An invented story", text: "BrightHome does not exist. The company, people and numbers are made up to show how the steps connect. Do not quote them as real results." },
        { t: 'h', text: "The situation" },
        { t: 'p', text: "BrightHome has 12 support agents handling about 300 warranty tickets a week. The head of support asks for a customer chatbot. You are the FDE from a company that sells an AI platform, and you have six weeks." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "Six weeks on one page", steps: [
          { label: "Week 1: discovery", sub: "Watch agents, write the problem note, ask for access", tone: 'amber' },
          { label: "Week 2: prototype", sub: "Search over 20 documents, 40 labelled questions", tone: 'cyan' },
          { label: "Week 3: data and integration", sub: "Fix versions, connect orders, add the help desk panel", tone: 'violet' },
          { label: "Week 4: quality and safety", sub: "Grow the eval set, security review, shadow mode", tone: 'red' },
          { label: "Weeks 5 and 6: pilot", sub: "4 agents, measure, decide", tone: 'green' },
        ] },
        { t: 'h', text: "Week 1: the request changes shape" },
        { t: 'p', text: "Watching agents shows the slow step is finding the right warranty rule. You propose an assistant **for agents**, not a chatbot for customers. The head of support hesitates, so you show the observed ticket timeline and explain that a wrong answer sent straight to a customer is a promise the company may have to honour. She agrees." },
        { t: 'hand', text: "Notice that nobody was told they were wrong. The evidence from watching real work changed the plan." },
        { t: 'h', text: "Week 2: the prototype finds a trap" },
        { t: 'p', text: "Search works for part names and fails for symptoms. Worse, two folders hold rules for different years, and the system happily returns the old ones. Both findings arrive in week two, when they are cheap." },
        { t: 'h', text: "Week 3: the data conversation" },
        { t: 'p', text: "A senior agent confirms the rule: the warranty that applies is the one valid on the **delivery date**, not today. So each document gets `valid_from` and `valid_to` fields, and the service reads the delivery date from the order system before searching." },
        { t: 'code', lang: 'python', title: "Pick rules valid on the delivery date", code: `from datetime import date

rules = [
    {"id": "pump-2023", "valid_from": date(2023, 1, 1), "valid_to": date(2024, 12, 31), "months": 12},
    {"id": "pump-2025", "valid_from": date(2025, 1, 1), "valid_to": date(9999, 12, 31), "months": 24},
]

def rule_for(delivered):
    matches = [r for r in rules if r["valid_from"] <= delivered <= r["valid_to"]]
    if len(matches) != 1:
        raise ValueError(f"expected one rule, found {len(matches)}")
    return matches[0]

print(rule_for(date(2024, 6, 10))["id"])
print(rule_for(date(2025, 3, 14))["id"])`, notes: [
          { line: 4, text: "An old rule is still correct for old purchases. Do not delete it." },
          { line: 9, text: "A plain date filter in code. No model decides which version applies." },
          { line: 10, text: "Zero or two matches means the documents are wrong. Stop and tell someone." },
        ], output: `pump-2023
pump-2025` },
        { t: 'quiz', q: "Why is the warranty version chosen by code and not left to the model?", options: ["Models cannot read dates at all", "Code is always cheaper to write", "The customer dislikes AI", "It is an exact business rule that must give the same correct result every time"], answer: 3, why: "Where a rule is precise, write it as code. Use the model for language: understanding the symptom and explaining the rule." },
        { t: 'h', text: "Week 4: quality and safety" },
        { t: 'table', title: "Eval results (invented), every version run on the final 100 questions", head: ['Version', 'Right rule found, of 100', 'Main change'], rows: [
          ["First prototype", "52", "Keyword matching only"],
          ["Meaning search added", "74", "Symptoms now match parts"],
          ["Dates and product filter", "88", "Old versions no longer returned wrongly"],
          ["Synonym list from agents", "93", "Passes the agreed threshold of 90"],
        ] },
        { t: 'p', text: "Security asks two things: customer names and addresses must not be sent to the model, and access must follow existing agent logins. Both are easy because the search needs only the product, the symptom and the delivery date. In shadow mode, you notice many tickets include photos, which the system ignores. You add this to the limits list instead of stretching the scope." },
        { t: 'hand', text: "The best privacy decision here was simply not sending what was not needed." },
        { t: 'h', text: "Weeks 5 and 6: the pilot" },
        { t: 'table', title: "Result against the scope (invented)", head: ['Measure', 'Baseline', 'Target', 'Pilot'], rows: [
          ["Median ticket time, minutes", "10.5", "6", "6.5"],
          ["Right rule on the test set", "none", "90 of 100", "93 of 100"],
          ["Replies quoting an expired rule, in weekly sample of 50", "4", "no rise", "1"],
        ] },
        { t: 'p', text: "The time target was narrowly missed, and you say exactly that. Quality and safety improved. Agents report that the remaining delay is checking the order system for repair history. The sponsor decides to widen to all agents and fund a second step to show repair history in the same panel." },
        { t: 'analogy', title: "In real life", text: "A trainer who says \"you aimed for 5 kilometres in 30 minutes and ran it in 31, and your breathing is far better\" is more useful than one who simply says \"great job\"." },
        { t: 'cards', items: [
          { title: "Back to the product team", text: "Date-aware document versions had to be built by hand. Other customers with changing policies will need it." },
          { title: "Handover", text: "The support lead owns the documents. IT owns the service. A runbook covers refresh and rollback." },
          { title: "Still not done", text: "Photos, other languages and customer chat remain outside, written down for later." },
        ] },
        { t: 'quiz', q: "The pilot reached 6.5 minutes against a target of 6. How should you report it?", options: ["Say the target was met, it is close enough", "Report the miss, the gains in other measures, the likely cause and a recommendation", "Change the target to 7 after the fact", "Do not mention the measure"], answer: 1, why: "Agreed measures only mean something if you report them honestly. A clear cause turns a miss into the next step." },
        { t: 'qa', title: "Interview angle", items: [
          { q: "What was the most important decision in this case?", a: "Changing from a customer chatbot to an agent assistant after observing the work. It lowered risk and attacked the real bottleneck." },
          { q: "What would you have done if retrieval stayed at 74?", a: "Not widen the pilot. Analyse the failures, check document quality, consider narrowing to the product lines that work, and tell the sponsor plainly." },
          { q: "Which part would you reuse for another customer?", a: "The method: problem note, labelled eval set, versioned documents with validity dates, staged release and handover. The code only where the need truly repeats." },
        ] },
        { t: 'keypoints', items: [
          "Observation reshaped the request before any code was written.",
          "The prototype found **data version** problems early.",
          "Exact business rules belong in code, language tasks in the model.",
          "Results were reported against the agreed measures, including the miss.",
          "The engagement ended with owners, a runbook and feedback to the product.",
        ] },
      ],
    },
    // ───────────────────────────────────────── 11
    {
      id: 'interview-case-rounds', title: "Interview and case rounds", minutes: 13, part: "Part 5 · Put it together",
      summary: "What the loop often contains, how to handle an open case question, and the portfolio that makes you believable.",
      blocks: [
        { t: 'h', text: "What the process often looks like" },
        { t: 'p', text: "There is no standard process, and companies change theirs. Candidate reports commonly describe the pieces below. Ask your recruiter which ones apply to you." },
        { t: 'table', title: "Rounds you may meet", head: ['Round', 'What it checks', 'How to prepare'], rows: [
          ["**Coding**", "Working, readable code, often with data or APIs", "Python or TypeScript, DSA basics, parsing messy input"],
          ["**Technical depth**", "SQL, APIs, system design, LLMs, RAG, evals", "Explain your own project down to its failures"],
          ["**Case or decomposition**", "Turning a vague problem into a plan", "Practise aloud with a friend as the customer"],
          ["**Take-home or build**", "A small working solution and your judgement", "Keep it small, test it, write down limits"],
          ["**Behavioural and customer**", "Ownership, conflict, communication", "Prepare true stories with your own actions"],
        ] },
        { t: 'h', text: "The case round" },
        { t: 'p', text: "You get something like: \"A hospital wants to reduce missed appointments. What would you do?\" There is no single correct answer. The interviewer watches how you ask, structure, choose and admit uncertainty." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "A path through any case", caption: "Say each step aloud, so the interviewer can follow and steer.", steps: [
          { label: "Clarify the goal", sub: "Whose problem, and what does better mean?", tone: 'amber' },
          { label: "Map users and process", sub: "What happens today, step by step", tone: 'cyan' },
          { label: "List data and limits", sub: "What exists, who may use it", tone: 'violet' },
          { label: "Compare options", sub: "Include a simple one without AI", tone: 'pink' },
          { label: "Propose a first slice", sub: "With measures and a timeline", tone: 'green' },
          { label: "Name the risks", sub: "And how you would find out early", tone: 'red' },
        ] },
        { t: 'hand', text: "Do not leap to the solution in the first minute. \"Before I design anything, may I ask who misses appointments and why?\" is often the strongest sentence in the room." },
        { t: 'table', title: "Weak and strong answers to the hospital case", head: ['Moment', 'Weak', 'Strong'], rows: [
          ["Start", "\"I would train a model to predict no-shows\"", "\"Which clinics, how many are missed, and what do patients say?\""],
          ["Options", "One idea", "Reminders, easier rescheduling, then prediction if still needed"],
          ["Data", "\"We use all patient data\"", "\"Appointment history only, after checking health data rules\""],
          ["Success", "\"Fewer misses\"", "\"Missed rate from the current value to an agreed target in one clinic over eight weeks\""],
          ["Risk", "None mentioned", "\"Prediction must not push some groups into worse slots\""],
        ] },
        { t: 'quiz', q: "The interviewer gives a vague case and little detail. What should you do first?", options: ["Ask questions about the goal, users and what success means", "Present a detailed architecture", "Say the question is unfair", "Start writing code"], answer: 0, why: "The vagueness is deliberate. Clarifying is a large part of what is being tested." },
        { t: 'h', text: "When the interviewer pushes" },
        { t: 'p', text: "Expect a twist: \"The data is in scanned forms\", or \"The doctors will not use a new screen\". Do not defend your first plan. Say what the new fact changes and what stays. Adjusting calmly is exactly what happens with real customers." },
        { t: 'analogy', title: "In real life", text: "A case round is like a driving test on unfamiliar roads. The examiner does not expect you to know the town. They watch whether you look, signal and react sensibly." },
        { t: 'h', text: "A portfolio that proves it" },
        { t: 'steps', items: [
          { title: "Find a real person with a problem", text: "A shop owner, a club, a family business. Ask permission and respect their data." },
          { title: "Write the problem note and measure", text: "Show the baseline, even if it is rough." },
          { title: "Build and connect something", text: "An API, a database and a model with retrieval is plenty." },
          { title: "Add an eval set", text: "Twenty to fifty real cases with expected results." },
          { title: "Write the honest story", text: "What worked, what failed, what you would do next." },
        ] },
        { t: 'hand', text: "One small project that a real person used says more than five copied chat apps." },
        { t: 'callout', kind: 'warn', title: "If you are a fresher", text: "Many forward deployed openings ask for several years of experience. Some companies hire early-career engineers, but do not assume it. Building a strong software base in a developer role first is a sensible route in." },
        { t: 'quiz', q: "Which portfolio item is the strongest for this role?", options: ["A list of twenty tools you have heard of", "A copied tutorial chatbot", "A small tool built for a real user, with a measured result and a note on its failures", "A certificate alone"], answer: 2, why: "It shows discovery, building, measuring and honesty, which together are the job." },
        { t: 'qa', title: "Practice questions", items: [
          { q: "A retailer says their AI assistant gives wrong stock answers. Walk me through your first day.", a: "Collect real failing examples, check where the stock data comes from and how old it is, separate retrieval errors from model errors, agree what correct means, and report findings with a short fix plan." },
          { q: "A customer wants to fine-tune a model on their documents. What do you say?", a: "Ask what they hope it will do. For facts that change and need sources, retrieval usually fits better. Suggest testing the simpler approach on real questions before deciding." },
          { q: "How do you decide what to build into the product and what stays custom?", a: "Look for the same need across several customers, check it fits the product direction and agree with the product team. Keep truly one-off rules in a clearly owned custom layer." },
          { q: "Tell me about a time requirements were unclear.", a: "Describe how you asked, wrote down assumptions, built a small version to get a reaction, and what changed as a result." },
        ] },
        { t: 'keypoints', items: [
          "Expect **coding, technical depth, a case round and behaviour questions**, varying by company.",
          "In a case: clarify, map, compare, slice, measure, name risks.",
          "Always consider a simple option without AI.",
          "Change your plan openly when new facts arrive.",
          "A real project with a measured result is your best evidence.",
        ] },
      ],
    },
  ],
};
