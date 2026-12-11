// Word lists the resume checker leans on. Plain data, easy to extend.

// [canonical name, category, ...aliases]. Matching is case-insensitive on whole words.
// The canonical spelling is also what the "wrong capitalisation" check compares against.
const S = [
  // languages
  ['JavaScript', 'Languages', 'js', 'ecmascript', 'es6', 'es2015'], ['TypeScript', 'Languages', 'ts'],
  ['Python', 'Languages'], ['Java', 'Languages', 'core java', 'java 8', 'java 17', 'java 21'], ['C++', 'Languages', 'cpp'],
  ['C', 'Languages'], ['C#', 'Languages', 'csharp'], ['Go', 'Languages', 'golang'], ['Rust', 'Languages'], ['Kotlin', 'Languages'],
  ['Swift', 'Languages'], ['PHP', 'Languages'], ['Ruby', 'Languages'], ['Dart', 'Languages'], ['Scala', 'Languages'], ['R', 'Languages'],
  ['SQL', 'Databases', 'plsql', 'pl/sql', 't-sql'], ['Bash', 'Languages', 'shell scripting', 'shell'], ['HTML', 'Frontend', 'html5'], ['CSS', 'Frontend', 'css3'],
  // frontend
  ['React', 'Frontend', 'reactjs', 'react.js', 'react js'], ['Next.js', 'Frontend', 'nextjs', 'next js'], ['Angular', 'Frontend', 'angularjs', 'angular 2'],
  ['Vue', 'Frontend', 'vuejs', 'vue.js'], ['Svelte', 'Frontend'], ['Redux', 'Frontend', 'redux toolkit', 'rtk'], ['Tailwind CSS', 'Frontend', 'tailwind', 'tailwindcss'],
  ['Bootstrap', 'Frontend'], ['Sass', 'Frontend', 'scss'], ['Material UI', 'Frontend', 'mui', 'material-ui'], ['Webpack', 'Frontend'], ['Vite', 'Frontend'],
  ['React Native', 'Frontend'], ['Flutter', 'Frontend'], ['jQuery', 'Frontend'], ['RxJS', 'Frontend'], ['Zustand', 'Frontend'],
  // backend
  ['Node.js', 'Backend', 'nodejs', 'node js', 'node'], ['Express', 'Backend', 'expressjs', 'express.js'], ['NestJS', 'Backend', 'nest.js', 'nest js'],
  ['Spring Boot', 'Backend', 'springboot', 'spring-boot'], ['Spring', 'Backend', 'spring framework', 'spring mvc'], ['Hibernate', 'Backend'], ['JPA', 'Backend'],
  ['Django', 'Backend'], ['Flask', 'Backend'], ['FastAPI', 'Backend'], ['ASP.NET', 'Backend', '.net', 'dotnet', '.net core'], ['Laravel', 'Backend'],
  ['Ruby on Rails', 'Backend', 'rails'], ['GraphQL', 'Backend'], ['REST API', 'Backend', 'rest apis', 'restful', 'restful api', 'restful apis', 'rest'], ['gRPC', 'Backend'],
  ['WebSockets', 'Backend', 'websocket', 'socket.io'], ['Microservices', 'Backend', 'microservice'], ['JWT', 'Backend', 'json web token', 'json web tokens'],
  ['OAuth', 'Backend', 'oauth2', 'oauth 2.0'], ['Kafka', 'Backend', 'apache kafka'], ['RabbitMQ', 'Backend'], ['Mongoose', 'Backend'], ['Prisma', 'Backend'], ['Sequelize', 'Backend'],
  // databases
  ['PostgreSQL', 'Databases', 'postgres', 'psql'], ['MySQL', 'Databases'], ['MongoDB', 'Databases', 'mongo'], ['Redis', 'Databases'], ['SQLite', 'Databases'],
  ['Oracle', 'Databases', 'oracle db'], ['SQL Server', 'Databases', 'mssql', 'ms sql'], ['DynamoDB', 'Databases'], ['Elasticsearch', 'Databases', 'elastic search'],
  ['Firebase', 'Databases'], ['Supabase', 'Databases'], ['Cassandra', 'Databases'], ['NoSQL', 'Databases'],
  // cloud and devops
  ['AWS', 'Cloud and DevOps', 'amazon web services'], ['Azure', 'Cloud and DevOps', 'microsoft azure'], ['GCP', 'Cloud and DevOps', 'google cloud', 'google cloud platform'],
  ['Docker', 'Cloud and DevOps'], ['Kubernetes', 'Cloud and DevOps', 'k8s'], ['Terraform', 'Cloud and DevOps'], ['Ansible', 'Cloud and DevOps'], ['Jenkins', 'Cloud and DevOps'],
  ['GitHub Actions', 'Cloud and DevOps'], ['CI/CD', 'Cloud and DevOps', 'ci cd', 'cicd', 'ci-cd', 'continuous integration', 'continuous delivery'], ['Linux', 'Cloud and DevOps', 'unix'],
  ['Nginx', 'Cloud and DevOps'], ['Prometheus', 'Cloud and DevOps'], ['Grafana', 'Cloud and DevOps'], ['Helm', 'Cloud and DevOps'], ['Vercel', 'Cloud and DevOps'], ['Lambda', 'Cloud and DevOps', 'aws lambda'],
  ['EC2', 'Cloud and DevOps'], ['S3', 'Cloud and DevOps'], ['Serverless', 'Cloud and DevOps'],
  // tools
  ['Git', 'Tools'], ['GitHub', 'Tools'], ['GitLab', 'Tools'], ['Postman', 'Tools'], ['Jira', 'Tools'], ['VS Code', 'Tools', 'vscode', 'visual studio code'], ['Figma', 'Tools'],
  ['Maven', 'Tools'], ['Gradle', 'Tools'], ['npm', 'Tools'], ['Swagger', 'Tools', 'openapi'], ['IntelliJ', 'Tools', 'intellij idea'], ['Agile', 'Tools', 'scrum', 'kanban'],
  // testing
  ['Jest', 'Testing'], ['JUnit', 'Testing'], ['Mockito', 'Testing'], ['Cypress', 'Testing'], ['Playwright', 'Testing'], ['Selenium', 'Testing'], ['PyTest', 'Testing'],
  ['Unit Testing', 'Testing', 'unit tests', 'unit test'], ['TDD', 'Testing', 'test driven development', 'test-driven development'], ['React Testing Library', 'Testing', 'rtl'],
  // data and ai
  ['Machine Learning', 'Data and AI', 'ml'], ['Deep Learning', 'Data and AI'], ['LLM', 'Data and AI', 'llms', 'large language model', 'large language models'], ['RAG', 'Data and AI', 'retrieval augmented generation', 'retrieval-augmented generation'],
  ['Prompt Engineering', 'Data and AI'], ['LangChain', 'Data and AI'], ['OpenAI API', 'Data and AI', 'openai'], ['Pandas', 'Data and AI'], ['NumPy', 'Data and AI'],
  ['TensorFlow', 'Data and AI'], ['PyTorch', 'Data and AI'], ['scikit-learn', 'Data and AI', 'sklearn'], ['Vector Database', 'Data and AI', 'vector databases', 'pinecone', 'pgvector'],
  ['NLP', 'Data and AI', 'natural language processing'], ['Power BI', 'Data and AI'], ['Tableau', 'Data and AI'], ['Excel', 'Data and AI', 'ms excel'],
  // computer science
  ['Data Structures', 'Computer Science', 'data structure', 'dsa', 'data structures and algorithms'], ['Algorithms', 'Computer Science', 'algorithm'],
  ['System Design', 'Computer Science', 'low level design', 'high level design', 'hld', 'lld'], ['OOP', 'Computer Science', 'oops', 'object oriented programming', 'object-oriented programming', 'object oriented'],
  ['Design Patterns', 'Computer Science', 'design pattern'], ['Operating Systems', 'Computer Science', 'os concepts'], ['Computer Networks', 'Computer Science', 'networking'],
  ['DBMS', 'Computer Science', 'database management system', 'database management systems'], ['SOLID', 'Computer Science', 'solid principles'], ['Multithreading', 'Computer Science', 'concurrency'],
  ['Responsive Design', 'Frontend', 'responsive web design', 'mobile first'], ['Accessibility', 'Frontend', 'a11y', 'wcag'], ['SEO', 'Frontend'], ['Authentication', 'Backend', 'authorization', 'auth'],
  ['Caching', 'Backend'], ['API Design', 'Backend'],
];

export const SKILLS = S.map(([name, category, ...aliases]) => ({ name, category, aliases: [name.toLowerCase(), ...aliases.map((a) => a.toLowerCase())] }));

// Names that are also plain English words or single letters. These only count when the text clearly means the tool.
export const AMBIGUOUS = new Set(['C', 'R', 'Go', 'Rust', 'Swift', 'Spring', 'Express', 'Lambda', 'Excel', 'Agile', 'Oracle', 'Authentication', 'Caching', 'Algorithms', 'S3', 'Helm', 'Vite']);

export const SOFT_SKILLS = [
  ['Communication', 'communication', 'communicated', 'communicating', 'presented', 'presentation', 'presentations'],
  ['Teamwork', 'teamwork', 'team player', 'collaborat', 'cross-functional', 'cross functional'],
  ['Leadership', 'leadership', 'led a team', 'led the team', 'team lead', 'mentored', 'mentoring', 'mentor'],
  ['Problem solving', 'problem solving', 'problem-solving', 'troubleshoot', 'debugging', 'root cause'],
  ['Ownership', 'ownership', 'end-to-end', 'end to end', 'owned'],
  ['Adaptability', 'adaptab', 'quick learner', 'fast learner', 'learn new'],
  ['Time management', 'time management', 'deadline', 'prioritis', 'prioritiz'],
  ['Stakeholder management', 'stakeholder', 'client facing', 'client-facing', 'customer facing'],
  ['Analytical thinking', 'analytical', 'data-driven', 'data driven'],
];

// Strong ways to begin an achievement bullet.
export const ACTION_VERBS = new Set(`accelerated achieved adapted added administered advised analysed analyzed architected assembled audited authored automated boosted brought built cached captured centralised centralized championed cleaned coached collaborated compiled completed composed configured consolidated containerised containerized contributed converted coordinated created cut debugged decreased defined delivered deployed derived designed detected developed devised diagnosed directed discovered documented doubled drafted drove eliminated enabled encrypted engineered enhanced established evaluated exceeded executed expanded extended extracted fixed forecasted formulated founded generated guided handled identified implemented improved increased influenced initiated innovated inspected installed instituted integrated introduced investigated joined launched learned led leveraged lowered maintained managed mapped maximised maximized measured mentored merged migrated minimised minimized modelled modeled modernised modernized monitored negotiated normalised normalized onboarded operated optimised optimized orchestrated organised organized outperformed overhauled owned packaged parsed partnered performed piloted pioneered planned presented prioritised prioritized processed produced profiled programmed prototyped provided published queried raised rebuilt reduced refactored refined released reengineered rendered replaced replicated reported researched resolved restructured retrieved revamped reviewed rewrote scaled scheduled scripted secured served shaped shipped simplified simulated solved spearheaded split standardised standardized streamlined strengthened studied supervised supported synchronised synchronized tested tracked trained transformed translated tuned unified updated upgraded validated visualised visualized wrote`.split(/\s+/));

// Openers that hide what the person actually did.
export const WEAK_STARTS = [
  ['responsible for', 'Say what you did, not what you were in charge of.'],
  ['worked on', 'Name the exact thing you built or fixed.'],
  ['worked with', 'Say what you produced while working with it.'],
  ['helped', 'Say what you did yourself, and what changed.'],
  ['assisted', 'Say your own part and the result.'],
  ['involved in', 'Say your own part and the result.'],
  ['participated in', 'Say your own part and the result.'],
  ['duties included', 'Replace the duty with the result you delivered.'],
  ['tasked with', 'Start with what you delivered.'],
  ['was responsible', 'Start with the action instead.'],
  ['in charge of', 'Start with the action instead.'],
  ['handled', 'Say what you did, with a number if you can.'],
  ['dealt with', 'Say what you did, with a number if you can.'],
];

export const CLICHES = [
  'team player', 'hard-working', 'hard working', 'hardworking', 'passionate', 'go-getter', 'detail-oriented', 'detail oriented', 'results-driven', 'results driven',
  'self-motivated', 'self motivated', 'synergy', 'dynamic', 'think outside the box', 'fast learner', 'quick learner', 'highly motivated', 'seeking a challenging',
  'challenging position', 'ninja', 'rockstar', 'guru', 'proven track record', 'excellent communication skills', 'good communication skills', 'multitasker', 'out of the box',
];

// Things that do not belong on a resume. Sent to the person as a privacy and fairness tip.
export const PERSONAL_DATA = [
  [/\b(date of birth|d\.?o\.?b\.?)\b\s*[:\-]/i, 'date of birth'],
  [/\bmarital status\b/i, 'marital status'],
  [/\b(father'?s?|mother'?s?) name\b/i, "parent's name"],
  [/\b(religion|caste)\b\s*[:\-]/i, 'religion or caste'],
  [/\bgender\b\s*[:\-]/i, 'gender'],
  [/\bnationality\b\s*[:\-]/i, 'nationality'],
  [/\bpassport( no| number)?\b\s*[:\-]/i, 'passport number'],
  [/\b(aadhaar|aadhar)\b/i, 'Aadhaar'],
  [/\b\d{4}\s?\d{4}\s?\d{4}\b(?!\d)/, 'a 12-digit ID number'],
  [/\bpermanent address\b/i, 'full home address'],
];

// Headings people invent. We suggest the plain one every parser knows.
export const CREATIVE_HEADINGS = [
  [/^(my )?(tool ?box|tech ?stack|arsenal|superpowers?|weapons|what i know|what i can do|stuff i know|tools? i use)$/i, 'Skills'],
  [/^(what i did|where i worked|my journey|career story|work story|professional journey|my career|jobs?)$/i, 'Experience'],
  [/^(about me|who am i|hello|hi|my story|bio|profile|introduction|objective|career objective)$/i, 'Summary'],
  [/^(school|where i studied|my education|academics|academic background|qualifications?|studies)$/i, 'Education'],
  [/^(things i built|what i built|my work|my projects|side projects|stuff i made|portfolio)$/i, 'Projects'],
  [/^(wins|my wins|highlights|accomplishments|awards and honours|awards and honors)$/i, 'Achievements'],
];

// Heading text (lower case, no colon) -> section id.
export const HEADINGS = {
  summary: ['summary', 'professional summary', 'career summary', 'profile', 'about', 'about me', 'objective', 'career objective', 'executive summary', 'personal statement'],
  experience: ['experience', 'work experience', 'professional experience', 'employment', 'employment history', 'work history', 'internship', 'internships', 'internship experience', 'career history', 'industry experience', 'relevant experience'],
  education: ['education', 'academic background', 'academics', 'education and training', 'academic qualifications', 'qualifications', 'educational qualifications', 'academic details'],
  skills: ['skills', 'technical skills', 'key skills', 'core skills', 'core competencies', 'skills and tools', 'tech stack', 'technologies', 'skills summary', 'areas of expertise', 'tools and technologies', 'technical proficiency'],
  projects: ['projects', 'personal projects', 'academic projects', 'key projects', 'selected projects', 'side projects', 'project experience', 'notable projects'],
  certifications: ['certifications', 'certificates', 'licenses and certifications', 'courses', 'training', 'courses and certifications', 'certifications and courses', 'professional certifications'],
  achievements: ['achievements', 'awards', 'honors', 'honours', 'awards and achievements', 'accomplishments', 'achievements and awards', 'extracurricular', 'extracurricular activities', 'positions of responsibility', 'leadership', 'activities'],
  openSource: ['open source', 'open-source', 'open source contributions', 'publications', 'research', 'papers'],
  extras: ['languages', 'interests', 'hobbies', 'volunteering', 'volunteer experience', 'references', 'additional information', 'personal details', 'declaration'],
};

export const MONTHS = 'jan feb mar apr may jun jul aug sep sept oct nov dec january february march april june july august september october november december'.split(' ');

// Indian and common cities, to recognise a location line.
export const PLACES = `bengaluru bangalore mumbai delhi new delhi pune hyderabad chennai kolkata ahmedabad jaipur lucknow noida gurgaon gurugram chandigarh indore bhopal kochi cochin coimbatore nagpur surat vadodara patna ranchi bhubaneswar visakhapatnam vijayawada thiruvananthapuram mysuru mysore mangaluru dehradun nashik raipur guwahati india remote usa uk united kingdom canada germany singapore dubai australia`.split(' ');

// For each role on the site: the skills a recruiter expects to see. Used for the "no job description" check.
export const ROLE_SKILLS = {
  default: { label: 'Software developer (general)', core: ['Git', 'SQL', 'Data Structures'], any: [['JavaScript', 'Python', 'Java', 'C++', 'TypeScript'], ['React', 'Node.js', 'Spring Boot', 'Django', 'Angular'], ['PostgreSQL', 'MySQL', 'MongoDB']] },
  fullstack: { label: 'Full Stack Developer', core: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'REST API', 'HTML', 'CSS'], any: [['PostgreSQL', 'MySQL', 'MongoDB'], ['TypeScript', 'Next.js'], ['Docker', 'AWS']] },
  'ai-fullstack': { label: 'AI Full Stack Developer', core: ['JavaScript', 'React', 'Node.js', 'Python', 'REST API', 'LLM', 'Git'], any: [['RAG', 'Prompt Engineering', 'LangChain', 'OpenAI API'], ['PostgreSQL', 'MongoDB', 'Vector Database'], ['Docker', 'AWS']] },
  'software-developer': { label: 'Software Developer', core: ['Data Structures', 'Algorithms', 'OOP', 'SQL', 'Git'], any: [['Java', 'Python', 'C++', 'JavaScript'], ['Spring Boot', 'Node.js', 'Django'], ['REST API', 'Microservices']] },
  'software-engineer': { label: 'Software Engineer', core: ['Data Structures', 'Algorithms', 'System Design', 'OOP', 'SQL', 'Git'], any: [['Java', 'Python', 'C++', 'Go'], ['DBMS', 'Operating Systems', 'Computer Networks'], ['Docker', 'AWS']] },
  'mern-stack': { label: 'MERN Stack Developer', core: ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript', 'REST API', 'Git'], any: [['Redux', 'Zustand'], ['JWT', 'Authentication'], ['TypeScript', 'Docker']] },
  'mean-stack': { label: 'MEAN Stack Developer', core: ['MongoDB', 'Express', 'Angular', 'Node.js', 'JavaScript', 'TypeScript', 'REST API', 'Git'], any: [['RxJS'], ['JWT', 'Authentication'], ['Docker']] },
  'java-fullstack': { label: 'Java Full Stack Developer', core: ['Java', 'Spring Boot', 'SQL', 'REST API', 'Git', 'HTML', 'CSS', 'JavaScript'], any: [['React', 'Angular'], ['Hibernate', 'JPA'], ['MySQL', 'PostgreSQL'], ['Docker', 'Microservices']] },
  'devops-engineer': { label: 'DevOps Engineer', core: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'AWS', 'Bash'], any: [['Terraform', 'Ansible'], ['Jenkins', 'GitHub Actions'], ['Prometheus', 'Grafana']] },
  'forward-deployed': { label: 'Forward Deployed Engineer', core: ['Python', 'SQL', 'REST API', 'Git', 'LLM'], any: [['JavaScript', 'TypeScript'], ['Docker', 'AWS'], ['RAG', 'Prompt Engineering']] },
};
