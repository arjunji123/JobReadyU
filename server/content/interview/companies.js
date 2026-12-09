// Company types and company profiles for the interview section.
// Processes are the commonly reported shape of each company's hiring. They change by role, level, city and year,
// so every profile is shown with a reminder to check the current job posting.

export const tiers = [
  {
    id: 'bigtech', title: 'Big Tech and global MNCs', short: 'FAANG / MAANG and friends',
    blurb: 'The famous names. Heavy on data structures and algorithms, clear communication and, for experienced roles, system design.',
    who: 'Best for you if you enjoy problem solving and can invest a few months in DSA practice.',
  },
  {
    id: 'unicorn', title: 'Top product companies', short: 'Big-tech startups that grew up',
    blurb: 'Product companies and unicorns that are now household names. Strong DSA, plus machine coding and design rounds that test how you build real things.',
    who: 'Best for you if you want fast growth, real ownership and a strong engineering culture.',
  },
  {
    id: 'service', title: 'Service and IT consulting', short: 'TCS, Infosys, Wipro and more',
    blurb: 'Large hiring drives with a clear structure: an online aptitude and coding test, a technical round on fundamentals and your projects, then HR.',
    who: 'Best for you if you want a structured start, many openings and training on the job.',
  },
  {
    id: 'startup', title: 'Startups', short: 'Early, growing and AI-first',
    blurb: 'Smaller teams that care about what you can build and ship. Expect practical tasks, take-home work and wide questions across the stack.',
    who: 'Best for you if you like variety, speed and wearing many hats.',
  },
];

const r = (name, what) => ({ name, what });

export const companies = [
  // ---------------- Big Tech and global MNCs ----------------
  {
    id: 'google', name: 'Google', tier: 'bigtech', difficulty: 5,
    tagline: 'Algorithms first, clear thinking out loud',
    process: [r('Recruiter chat', 'Role, level and timeline.'), r('Coding screen', 'One or two data structure and algorithm problems in a shared editor.'), r('Interview loop', 'Several rounds: coding, plus system design for experienced roles, plus a behavioural round on teamwork and judgement.'), r('Hiring committee', 'Feedback is reviewed together before an offer.')],
    focus: ['Graphs and trees', 'Dynamic programming', 'Complexity analysis', 'Edge cases', 'Clear communication'],
    prep: ['Think aloud. Interviewers grade how you reason, not only the final code.', 'Always state time and space complexity, then test your code with a small example.', 'Practise medium and hard problems on graphs, trees and dynamic programming.'],
  },
  {
    id: 'amazon', name: 'Amazon', tier: 'bigtech', difficulty: 4,
    tagline: 'Coding plus Leadership Principles in every round',
    process: [r('Online assessment', 'Coding problems and a work-style questionnaire or simulation.'), r('Interview loop', 'Several rounds. Each mixes a coding or design question with behavioural questions based on the Leadership Principles.'), r('Bar raiser', 'One interviewer from outside the hiring team checks the overall standard.')],
    focus: ['Arrays and strings', 'Trees and graphs', 'Object oriented design', 'Leadership Principles', 'Ownership stories'],
    prep: ['Prepare six to eight real stories from your projects and map each to several principles, using the STAR shape.', 'Practise common medium problems until you can explain the trade-offs, not just code them.', 'Expect a design or low-level design round even for early roles in some teams.'],
  },
  {
    id: 'microsoft', name: 'Microsoft', tier: 'bigtech', difficulty: 4,
    tagline: 'Solid fundamentals and design sense',
    process: [r('Screening', 'Online or phone round with a coding problem.'), r('Technical rounds', 'Three or four rounds: data structures, design of classes or systems, and problem solving on a whiteboard or editor.'), r('Hiring manager', 'Discussion of your projects, how you work and what you want to build.')],
    focus: ['Linked lists, trees, arrays', 'Object oriented design', 'Debugging and testing', 'Projects deep dive', 'Communication'],
    prep: ['Be ready to design classes for a small real-world system and discuss extensibility.', 'Know your own projects deeply. Interviewers dig into decisions you made.', 'Practise writing clean, tested code, not just a quick solution.'],
  },
  {
    id: 'meta', name: 'Meta', tier: 'bigtech', difficulty: 5,
    tagline: 'Speed and accuracy on algorithm problems',
    process: [r('Recruiter chat', 'Role and expectations.'), r('Technical screen', 'One or two coding problems in about 45 minutes.'), r('Onsite loop', 'Coding rounds, a system design round for experienced roles and a behavioural round on impact and collaboration.')],
    focus: ['Arrays, strings, hashing', 'Trees and graphs', 'Recursion and backtracking', 'Speed under time pressure', 'Impact stories'],
    prep: ['Aim to solve two problems in one round. Practise recognising the pattern fast.', 'Talk through your approach before coding, then code cleanly without long pauses.', 'Prepare behavioural stories about conflict, ambiguity and measurable impact.'],
  },
  {
    id: 'apple', name: 'Apple', tier: 'bigtech', difficulty: 4,
    tagline: 'Team-driven hiring with technical depth',
    process: [r('Recruiter and hiring manager', 'Matching you to a specific team.'), r('Technical screens', 'Coding and questions about the area of the role.'), r('Team interviews', 'Several conversations with future teammates covering depth, design and fit.')],
    focus: ['Core language depth', 'Data structures', 'Quality and attention to detail', 'Domain knowledge', 'Passion for the product'],
    prep: ['Research the team. Questions often follow the area you are applying for.', 'Know your fundamentals deeply, including memory, concurrency and performance where relevant.', 'Be ready to explain why you care about product quality.'],
  },
  {
    id: 'netflix', name: 'Netflix', tier: 'bigtech', difficulty: 5,
    tagline: 'Experienced engineers, strong culture fit',
    process: [r('Recruiter and manager chats', 'Culture and role fit, with the culture memo as the reference.'), r('Technical deep dives', 'Real problems from your experience, system design and coding.'), r('Panel conversations', 'Several people across teams, with a focus on judgement and independence.')],
    focus: ['System design', 'Judgement and ownership', 'Distributed systems', 'Communication', 'Culture fit'],
    prep: ['Read the public culture memo and prepare honest examples of decisions you made alone.', 'Be ready to discuss trade-offs in systems you built, in detail.', 'Hiring is mostly for experienced engineers, so entry-level openings are rare.'],
  },
  {
    id: 'adobe', name: 'Adobe', tier: 'bigtech', difficulty: 3,
    tagline: 'Strong fundamentals and clean code',
    process: [r('Online test', 'Coding and sometimes aptitude questions.'), r('Technical rounds', 'Data structures, CS fundamentals, and design of a small system.'), r('Managerial and HR', 'Projects, teamwork and career goals.')],
    focus: ['Data structures', 'OS, DBMS and OOP basics', 'Low-level design', 'Projects', 'Problem solving'],
    prep: ['Revise operating systems, DBMS and OOP, because these are asked along with coding.', 'Practise medium-level problems with clean, readable solutions.', 'Be ready to design a small system with classes and relationships.'],
  },

  // ---------------- Top product companies ----------------
  {
    id: 'flipkart', name: 'Flipkart', tier: 'unicorn', difficulty: 4,
    tagline: 'DSA, machine coding and system design',
    process: [r('Online coding test', 'Data structure problems with a time limit.'), r('Machine coding', 'Build a small working system, such as a parking lot or a cab booking, in about 90 minutes.'), r('DSA and design rounds', 'Problem solving and system design depending on level.'), r('Hiring manager', 'Projects and ownership.')],
    focus: ['Data structures', 'Machine coding', 'Object oriented design', 'High-level design', 'E-commerce scale'],
    prep: ['Practise machine coding: working code, clean classes and extensibility matter more than clever tricks.', 'Learn typical e-commerce designs: cart, inventory, order flow, search and caching.', 'Keep your code modular so you can add a feature when the interviewer asks.'],
  },
  {
    id: 'swiggy', name: 'Swiggy', tier: 'unicorn', difficulty: 4,
    tagline: 'Problem solving and real-time systems',
    process: [r('Coding round', 'Data structures and algorithms.'), r('Machine coding or low-level design', 'Design and code a small system.'), r('System design', 'Order flow, delivery assignment or notifications for experienced roles.'), r('Hiring manager', 'Ownership and past work.')],
    focus: ['Data structures', 'Low-level design', 'Real-time systems', 'Geo and scheduling problems', 'Ownership'],
    prep: ['Learn how food delivery systems work: order lifecycle, rider assignment, live tracking.', 'Practise designing with clear entities and interfaces.', 'Be ready to discuss trade-offs in your own production work.'],
  },
  {
    id: 'zomato', name: 'Zomato', tier: 'unicorn', difficulty: 4,
    tagline: 'Fundamentals, speed and product thinking',
    process: [r('Coding round', 'Algorithm problems.'), r('Technical and design rounds', 'Backend or frontend depth, plus system design for experienced roles.'), r('Culture and manager round', 'Ownership, speed and how you think about the product.')],
    focus: ['Data structures', 'Backend fundamentals', 'System design', 'Product thinking', 'Ownership'],
    prep: ['Know your stack deeply and be able to explain how you would scale it.', 'Think about the user while you answer, because product sense is valued.', 'Prepare stories about shipping fast and learning from mistakes.'],
  },
  {
    id: 'razorpay', name: 'Razorpay', tier: 'unicorn', difficulty: 4,
    tagline: 'Payments, correctness and clean design',
    process: [r('Coding round', 'Data structures and problem solving.'), r('Machine coding or low-level design', 'Build a small system with clean design.'), r('System design', 'Payments, idempotency and reliability for experienced roles.'), r('Culture and manager round', 'Ownership and communication.')],
    focus: ['Data structures', 'Low-level design', 'API design', 'Payments and idempotency', 'Reliability'],
    prep: ['Learn why money systems need idempotency, retries, ledgers and reconciliation.', 'Practise REST API design with clear errors and versioning.', 'Write tests for your code in machine coding rounds.'],
  },
  {
    id: 'phonepe', name: 'PhonePe', tier: 'unicorn', difficulty: 4,
    tagline: 'Scale, concurrency and design',
    process: [r('Coding rounds', 'Data structures and algorithms.'), r('Low-level design', 'Design classes and write working code.'), r('High-level design', 'Large scale systems for experienced roles.'), r('Hiring manager', 'Projects and fit.')],
    focus: ['Data structures', 'Low-level design', 'Concurrency', 'Databases and caching', 'High-level design'],
    prep: ['Understand concurrency basics: locks, race conditions and thread-safe design.', 'Practise database design and indexing questions.', 'Prepare to discuss a system you built from end to end.'],
  },
  {
    id: 'cred', name: 'CRED', tier: 'unicorn', difficulty: 4,
    tagline: 'Engineering craft and depth',
    process: [r('Coding and problem solving', 'Algorithms plus practical coding.'), r('Design and deep dives', 'Low-level and high-level design, and detailed questions about your past work.'), r('Culture conversation', 'Values, ownership and how you collaborate.')],
    focus: ['Code quality', 'Design patterns', 'Data structures', 'Deep project questions', 'Product taste'],
    prep: ['Write clean, readable and well-named code. Quality of craft is noticed.', 'Know your own projects deeply, including what you would change.', 'Prepare to explain design choices, not only list them.'],
  },
  {
    id: 'meesho', name: 'Meesho', tier: 'unicorn', difficulty: 4,
    tagline: 'Problem solving and scalable design',
    process: [r('Coding round', 'Data structures and algorithms.'), r('Low-level and high-level design', 'Design a feature or system for a large user base.'), r('Hiring manager', 'Ownership and impact.')],
    focus: ['Data structures', 'Low-level design', 'Scalable systems', 'Databases', 'Impact'],
    prep: ['Practise designing for low-bandwidth, high-volume users.', 'Revise caching, queues and database sharding at a basic level.', 'Prepare impact stories with numbers.'],
  },
  {
    id: 'uber', name: 'Uber', tier: 'unicorn', difficulty: 5,
    tagline: 'Hard algorithms and real-time design',
    process: [r('Coding screen', 'Medium to hard data structure problems.'), r('Onsite rounds', 'Coding, low-level design and system design.'), r('Behavioural', 'Ownership and working across teams.')],
    focus: ['Graphs and heaps', 'Geo and matching problems', 'Low-level design', 'Distributed systems', 'Behavioural'],
    prep: ['Practise graph and interval problems, which suit ride and map scenarios.', 'Learn real-time matching and location-based design.', 'Prepare examples of working with ambiguity.'],
  },
  {
    id: 'atlassian', name: 'Atlassian', tier: 'unicorn', difficulty: 4,
    tagline: 'Values and practical engineering',
    process: [r('Coding round', 'Practical coding and data structures.'), r('System design and deep dive', 'Design and a detailed look at your past work.'), r('Values interview', 'Teamwork, openness and how you handle disagreement.')],
    focus: ['Practical coding', 'System design', 'Collaboration', 'Values fit', 'Clean code'],
    prep: ['Prepare honest stories about feedback, disagreement and learning.', 'Write code that others can read and extend.', 'Know how to design simple collaborative tools and their data.'],
  },
  {
    id: 'stripe', name: 'Stripe', tier: 'unicorn', difficulty: 5,
    tagline: 'Real-world coding and debugging',
    process: [r('Practical coding', 'Build or extend a small real-world feature, with realistic requirements.'), r('Debugging and integration', 'Work in an existing codebase and read APIs and documentation.'), r('System design and values', 'Design of a reliable service and a conversation about how you work.')],
    focus: ['Practical coding', 'Reading code', 'API design', 'Reliability', 'Clear communication'],
    prep: ['Practise reading unfamiliar code quickly and fixing real bugs.', 'Write clear error handling and think about edge cases for money-related logic.', 'Ask clarifying questions before you start building.'],
  },

  // ---------------- Service and IT consulting ----------------
  {
    id: 'tcs', name: 'TCS', tier: 'service', difficulty: 2,
    tagline: 'National Qualifier Test, then technical and HR',
    process: [r('Online test', 'Aptitude (numerical, verbal, reasoning) and coding sections. The Ninja, Digital and Prime tracks differ in difficulty.'), r('Technical interview', 'Programming basics, one language, DBMS, OOP and your projects.'), r('Managerial and HR', 'Communication, relocation, shifts and career goals.')],
    focus: ['Aptitude', 'Basic coding', 'OOP and DBMS', 'SQL queries', 'Communication'],
    prep: ['Practise aptitude daily; clearing the cut-off is the first gate.', 'Know one language well, with OOP concepts and simple programs.', 'Be ready to explain your final-year project clearly.'],
  },
  {
    id: 'infosys', name: 'Infosys', tier: 'service', difficulty: 2,
    tagline: 'Online test with higher tracks for strong coders',
    process: [r('Online assessment', 'Reasoning, mathematics and verbal ability, and coding for higher roles. Higher tracks use harder coding contests.'), r('Technical interview', 'Programming, DBMS, OOP and projects.'), r('HR interview', 'Communication and background check of your profile.')],
    focus: ['Aptitude and reasoning', 'Coding problems', 'DBMS and SQL', 'OOP', 'Projects'],
    prep: ['Do timed aptitude and coding practice, because the test is time-boxed.', 'Revise DBMS, SQL joins and OOP with examples.', 'Aim for higher tracks by solving harder coding problems.'],
  },
  {
    id: 'wipro', name: 'Wipro', tier: 'service', difficulty: 2,
    tagline: 'Aptitude, communication and coding test',
    process: [r('Online test', 'Aptitude, a written communication task and coding.'), r('Technical interview', 'Programming concepts, one language and your projects.'), r('HR interview', 'Fit, flexibility and expectations.')],
    focus: ['Aptitude', 'Written communication', 'Basic programming', 'DBMS', 'Projects'],
    prep: ['Practise the written communication task: clear and short email-style writing.', 'Know programming basics and be able to write simple programs on paper.', 'Be ready to say why you chose your branch and company.'],
  },
  {
    id: 'cognizant', name: 'Cognizant', tier: 'service', difficulty: 2,
    tagline: 'GenC tracks with aptitude and coding',
    process: [r('Online assessment', 'Aptitude, logical reasoning and coding. Different tracks have different difficulty and pay.'), r('Technical interview', 'Fundamentals in your language, DBMS, SQL and projects.'), r('HR interview', 'Communication and expectations.')],
    focus: ['Aptitude', 'Coding', 'SQL and DBMS', 'OOP', 'Communication'],
    prep: ['Practise coding with fast input and output handling, as tests are timed.', 'Revise SQL queries with joins and grouping.', 'Prepare a simple, honest introduction about yourself.'],
  },
  {
    id: 'accenture', name: 'Accenture', tier: 'service', difficulty: 2,
    tagline: 'Cognitive, technical and communication assessment',
    process: [r('Assessment', 'Cognitive and technical MCQs, pseudo code, coding and a communication check.'), r('Technical and HR', 'Fundamentals, projects and behaviour.')],
    focus: ['Pseudo code', 'Cloud and networking basics', 'Coding', 'Communication', 'Behaviour'],
    prep: ['Practise reading pseudo code and predicting the output.', 'Know basic networking, cloud and security terms.', 'Speak clearly and keep answers structured.'],
  },
  {
    id: 'capgemini', name: 'Capgemini', tier: 'service', difficulty: 2,
    tagline: 'Game-based aptitude, pseudo code and coding',
    process: [r('Online assessment', 'Game-based aptitude, pseudo code and coding sections.'), r('Technical interview', 'Programming, DBMS and projects.'), r('HR interview', 'Communication and flexibility.')],
    focus: ['Aptitude games', 'Pseudo code', 'Coding basics', 'DBMS', 'Communication'],
    prep: ['Practise pseudo code output questions.', 'Revise core programming and SQL basics.', 'Prepare to talk about teamwork with an example.'],
  },
  {
    id: 'hcltech', name: 'HCLTech', tier: 'service', difficulty: 2,
    tagline: 'Test, technical interview and HR',
    process: [r('Online test', 'Aptitude, technical MCQs and coding.'), r('Technical interview', 'Programming, data structures basics and projects.'), r('HR interview', 'Communication and expectations.')],
    focus: ['Aptitude', 'Technical MCQs', 'Basic data structures', 'Projects', 'Communication'],
    prep: ['Revise operating system and DBMS definitions with examples.', 'Practise simple array and string problems.', 'Know your project well enough to explain it in two minutes.'],
  },
  {
    id: 'techmahindra', name: 'Tech Mahindra', tier: 'service', difficulty: 2,
    tagline: 'Online test, technical and HR',
    process: [r('Online test', 'Aptitude, English and technical questions.'), r('Technical interview', 'Fundamentals and projects.'), r('HR interview', 'Communication and fit.')],
    focus: ['Aptitude', 'English communication', 'Programming basics', 'Networking basics', 'Projects'],
    prep: ['Improve spoken English with daily practice answers.', 'Revise networking and operating system basics.', 'Be ready to explain your academic project.'],
  },

  // ---------------- Startups ----------------
  {
    id: 'early-startup', name: 'Early-stage startups', tier: 'startup', difficulty: 3, type: true,
    tagline: 'Seed to Series A: build, ship, repeat',
    process: [r('Chat with a founder', 'Your interests, what you have built and why you want a small team.'), r('Take-home or live build', 'Build a small feature or fix a real bug, alone or paired with an engineer.'), r('Culture and ownership', 'How you handle ambiguity, speed and wearing many hats.')],
    focus: ['Full stack basics', 'Shipping quickly', 'Debugging', 'Ownership', 'Communication'],
    prep: ['Keep a few small projects deployed and ready to show.', 'Be comfortable across frontend, backend and database.', 'Show that you learn fast and finish what you start.'],
  },
  {
    id: 'growth-startup', name: 'Growth-stage startups', tier: 'startup', difficulty: 4, type: true,
    tagline: 'Series B and later: scale and structure',
    process: [r('Coding round', 'Practical problem solving, sometimes with data structures.'), r('System design', 'Design a feature for growing traffic.'), r('Take-home or pairing', 'Work in a realistic codebase.'), r('Manager and values', 'Ownership, impact and growth.')],
    focus: ['Practical coding', 'System design', 'Databases', 'Testing', 'Ownership'],
    prep: ['Practise designing for growing load: caching, queues and database indexes.', 'Write tests and clear commit history in take-home work.', 'Prepare impact stories with measurable results.'],
  },
  {
    id: 'ai-startup', name: 'AI-first startups', tier: 'startup', difficulty: 4, type: true,
    tagline: 'LLM apps, retrieval and evaluation',
    process: [r('Technical chat', 'Python or TypeScript, APIs and how LLM products work.'), r('Build or case round', 'Design a retrieval or agent workflow, or fix a flaky LLM feature.'), r('Product and values', 'Judgement about quality, cost and safety.')],
    focus: ['LLM APIs and prompting', 'RAG and embeddings', 'Evaluation', 'Python and TypeScript', 'Cost and latency'],
    prep: ['Build one small RAG or agent project and be able to measure its quality.', 'Know how to reduce cost and latency in LLM applications.', 'Understand failure modes: hallucination, prompt injection and drift.'],
  },
  {
    id: 'agency', name: 'Agencies and product studios', tier: 'startup', difficulty: 2, type: true,
    tagline: 'Client work, speed and communication',
    process: [r('Portfolio review', 'Your projects, live links and code quality.'), r('Practical task', 'Build a page or small feature from a design.'), r('Client-style conversation', 'Communication, estimates and handling changes.')],
    focus: ['Frontend skill', 'Responsive design', 'Estimation', 'Communication', 'Portfolio'],
    prep: ['Keep a polished portfolio with live links.', 'Practise turning a design into a pixel-careful responsive page.', 'Learn to give honest estimates and explain trade-offs simply.'],
  },
];

export const byId = new Map(companies.map((c) => [c.id, c]));
export const tierOf = (id) => byId.get(id)?.tier;

// How rounds and kinds are named in filters.
export const ROUNDS = [
  ['online-test', 'Online test'], ['screening', 'Screening'], ['technical', 'Technical round'],
  ['machine-coding', 'Machine coding'], ['system-design', 'System design'], ['managerial', 'Manager and HR'],
];
export const KINDS = [
  ['concept', 'Concept'], ['coding', 'Coding'], ['output', 'Output'], ['debug', 'Debugging'],
  ['design', 'Design'], ['sql', 'SQL'], ['scenario', 'Scenario'], ['behavioural', 'Behavioural'],
];
export const LEVELS = ['easy', 'medium', 'hard'];
// Topics that are not in the notes catalog.
export const EXTRA_TOPICS = [{ id: 'behavioural', title: 'Behavioural and HR', icon: 'briefcase', category: 'hr' }];
