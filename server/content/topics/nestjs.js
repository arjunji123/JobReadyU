export default {
  id: 'nestjs', title: 'NestJS', icon: 'nestjs', color: '#c28f2c', desc: 'Structured, TypeScript-first Node backends.', level: 'Intermediate',
  lectures: [
    {
      id: 'why-nestjs',
      title: 'Why NestJS, and your first app',
      minutes: 16,
      part: 'Part 1 · The building blocks',
      summary: 'What Nest adds on top of Express, how decorators work, and what every generated file does.',
      blocks: [
        { t: 'p', text: 'You can already build an API with Express. You write a route, read `req.body`, talk to the database and call `res.json()`. For ten routes that is lovely. For two hundred routes written by eight people, the question changes from "how do I handle a request" to "==where does this code go, and how do I test it=="?' },
        { t: 'p', text: '**NestJS** is a framework for Node.js, written in TypeScript, that answers that question. It does not replace Express. By default it ==runs on top of Express== (you can swap in Fastify) and gives you a fixed way to organise everything around it.' },
        { t: 'analogy', title: 'A home kitchen and a restaurant kitchen', text: 'At home you cook anywhere: one counter, one person, everything within reach. A restaurant kitchen has stations. One person takes orders, one cooks, one manages the stock, and a new cook knows where to stand on day one. Express is the empty room with a good stove. Nest is the same stove with the stations already marked on the floor.' },

        { t: 'h', text: 'The problem, shown in code' },
        { t: 'p', text: 'Here is one Express route that creates a task. Read it and count how many different jobs it does.' },
        { t: 'codetabs', tabs: [
          { label: 'Express', lang: 'ts', code: `app.post('/tasks', async (req, res, next) => {
  try {
    if (!req.headers.authorization) return res.status(401).end();
    const { title } = req.body;
    if (typeof title !== 'string' || title.length < 3) {
      return res.status(400).json({ message: 'title too short' });
    }
    const task = await db.task.insert({ title });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});`, notes: [
            { line: 3, text: 'Job 1: security' },
            { line: 5, text: 'Job 2: checking input' },
            { line: 8, text: 'Job 3: database work, using a global db that is hard to fake in a test' },
            { line: 11, text: 'Job 4: error handling, repeated in every route' },
          ] },
          { label: 'NestJS', lang: 'ts', code: `@Controller('tasks')
@UseGuards(AuthGuard)
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasks.create(dto);
  }
}`, notes: [
            { line: 2, text: 'Security lives in a guard, reused on any controller' },
            { line: 4, text: 'The database code lives in a service that Nest hands to you' },
            { line: 7, text: 'Input rules live on the CreateTaskDto class' },
            { line: 8, text: 'Return a value; Nest turns it into the response and catches errors' },
          ] },
        ] },
        { t: 'p', text: 'The Nest version is not shorter because it does less. Each job moved to its own named place. The rest of this course is a tour of those places, one per lecture.' },
        { t: 'table', title: 'Where each job goes', head: ['Job', 'In plain Express', 'In NestJS', 'Lecture'], rows: [
          ['Group a feature', 'A folder, if the team agrees', '**Module**', 'Modules'],
          ['Map URL to code', '`router.get()`', '**Controller**', 'Controllers'],
          ['Business logic', 'Wherever it fits', '**Provider** (service)', 'Providers and DI'],
          ['Check input', 'Manual `if`s or a library', '**DTO** and **pipe**', 'Validation'],
          ['Handle errors', 'Error middleware', '**Exception filter**', 'Validation and errors'],
          ['Allow or refuse', 'Middleware', '**Guard**', 'Request lifecycle'],
          ['Wrap a request (timing, shaping)', 'Middleware tricks', '**Interceptor**', 'Request lifecycle'],
        ] },

        { t: 'h', text: 'Decorators: the one new piece of syntax' },
        { t: 'p', text: 'The `@Something` lines are **decorators**. A decorator is just a function that runs once, when the class is *defined*, and receives the thing it is written above. Most Nest decorators do one small job: they ==attach a label (metadata) to a class or method==. Later, at startup, Nest reads the labels and wires everything up.' },
        { t: 'code', lang: 'ts', title: 'A tiny decorator of our own, to remove the magic', code: `const routes: { method: string; path: string; handler: string }[] = [];

function Get(path: string) {
  return (target: object, name: string) => {
    routes.push({ method: 'GET', path, handler: name });
  };
}

class TasksController {
  @Get('/tasks')
  findAll() { return []; }
}

console.log(routes);`, notes: [
          { line: 3, text: 'Get("/tasks") returns the actual decorator function' },
          { line: 5, text: 'It only writes down a fact. It does not call findAll' },
          { line: 10, text: 'Runs as soon as the class is defined, before any request' },
        ], output: `[ { method: 'GET', path: '/tasks', handler: 'findAll' } ]` },
        { t: 'p', text: 'This example needs `experimentalDecorators: true` in `tsconfig.json`, which every Nest project already has. The second important setting is `emitDecoratorMetadata: true`. It makes TypeScript save the ==constructor parameter types== into the compiled JavaScript. That is how Nest can look at `constructor(tasks: TasksService)` and know which class to hand you.' },
        { t: 'diagram', kind: 'flow', title: 'What happens when a Nest app starts', direction: 'col', steps: [
          { label: 'main.ts calls NestFactory.create(AppModule)', tone: 'amber' },
          { label: 'Scan modules', sub: 'start at AppModule and follow every imports array', tone: 'gray' },
          { label: 'Create providers and controllers', sub: 'dependencies first, one instance of each', tone: 'green' },
          { label: 'Map routes', sub: 'read @Controller and @Get labels, register them on Express', tone: 'green' },
          { label: 'app.listen(3000)', sub: 'now requests can arrive', tone: 'amber' },
        ], caption: 'All wiring happens once at startup. A missing dependency fails here, not on a user request.' },

        { t: 'h', text: 'Create a project' },
        { t: 'p', text: 'This course follows **NestJS 12**. Running a Nest 12 app needs Node.js 20.19+ or 22.12+. The CLI generators ask for a newer Node (22.22.3+, 24.15+ or 26+), so install the current LTS and you are covered.' },
        { t: 'code', lang: 'bash', title: 'Install the CLI, create and run', code: `npm install -g @nestjs/cli
nest new taskflow        # asks: ESM (default) or CommonJS
cd taskflow
npm run start:dev        # restarts on every save
curl http://localhost:3000`, notes: [
          { line: 2, text: 'ESM projects test with Vitest, CommonJS projects with Jest' },
          { line: 4, text: 'Use this while developing' },
        ], output: `Hello World!` },
        { t: 'diagram', kind: 'tree', title: 'The files that matter', root: { label: 'taskflow/', children: [
          { label: 'src/', children: [
            { label: 'main.ts', sub: 'starts the server' },
            { label: 'app.module.ts', sub: 'the root module' },
            { label: 'app.controller.ts', sub: 'routes' },
            { label: 'app.service.ts', sub: 'logic' },
            { label: 'app.controller.spec.ts', sub: 'unit test' },
          ] },
          { label: 'test/app.e2e-spec.ts', sub: 'HTTP level test' },
          { label: 'nest-cli.json', sub: 'CLI settings' },
          { label: 'tsconfig.json', sub: 'decorator settings live here' },
        ] } },
        { t: 'code', lang: 'ts', title: 'src/main.ts', code: `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();`, notes: [
          { line: 2, text: 'ESM projects write .js in relative imports, even though the file is .ts' },
          { line: 5, text: 'Builds the whole object graph from the root module' },
          { line: 6, text: 'The platform you deploy to usually sets PORT' },
        ] },
        { t: 'callout', kind: 'info', title: 'ESM or CommonJS', text: 'Nest 12 packages are published as ES modules. New projects default to ESM. Older company codebases are usually CommonJS: same decorators and classes, but imports have no `.js` ending and tests use Jest. This course writes ESM style.' },

        { t: 'h', text: 'One request, traced' },
        { t: 'p', text: 'The starter app has one controller and one service. Follow `GET /` through them.' },
        { t: 'codetabs', tabs: [
          { label: 'app.module.ts', lang: 'ts', code: `@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}` },
          { label: 'app.controller.ts', lang: 'ts', code: `@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}` },
          { label: 'app.service.ts', lang: 'ts', code: `@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}` },
        ] },
        { t: 'diagram', kind: 'seq', title: 'GET /', actors: ['curl', 'Express (inside Nest)', 'AppController', 'AppService'], messages: [
          { from: 0, to: 1, text: 'GET /' },
          { from: 1, to: 2, text: 'getHello()' },
          { from: 2, to: 3, text: 'appService.getHello()' },
          { from: 3, to: 2, text: "'Hello World!'", dashed: true },
          { from: 2, to: 1, text: 'return value', dashed: true },
          { from: 1, to: 0, text: '200 Hello World!', dashed: true },
        ] },
        { t: 'p', text: 'You never wrote `new AppService()` and you never touched `res`. Nest created the service, passed it into the controller, and sent the returned value. Those two habits, ==let the framework create objects, and return values instead of writing responses==, are most of the mental shift from Express.' },

        { t: 'h', text: 'How Nest knows what to inject' },
        { t: 'p', text: 'It is worth seeing once, because it explains many errors later. With `emitDecoratorMetadata` on, the compiler adds a hidden note to every decorated class listing its constructor parameter types. The small `reflect-metadata` library stores and reads those notes.' },
        { t: 'code', lang: 'js', title: 'Roughly what the compiled controller looks like', code: `AppController = __decorate([
  Controller(),
  __metadata("design:paramtypes", [AppService])
], AppController);`, notes: [
          { line: 3, text: 'Your TypeScript type became a real runtime value: the AppService class' },
        ] },
        { t: 'table', title: 'What survives compilation', head: ['In your constructor you write', 'Nest sees at runtime', 'Result'], rows: [
          ['A class: `AppService`', '`AppService`', 'Injected'],
          ['An interface: `Mailer`', '`Object`', 'Fails; needs a token'],
          ['A class imported with `import type`', '`Object` or nothing', 'Fails; use a normal import'],
          ['A primitive: `string`', '`String`', 'Fails; use `@Inject` with a token'],
        ] },
        { t: 'h3', text: 'Your Express knowledge still works' },
        { t: 'p', text: 'Nest talks to Express through an **adapter**, a thin layer that translates "register this route" and "send this response" into Express calls. Because of that layer you can use Express middleware as before, and reach Express features when you need them.' },
        { t: 'code', lang: 'ts', code: `const app = await NestFactory.create<NestExpressApplication>(AppModule);
app.use(cookieParser());
app.useStaticAssets('public');
app.set('trust proxy', 'loopback');`, notes: [
          { line: 1, text: 'The type argument exposes Express-only methods' },
          { line: 2, text: 'Ordinary Express middleware' },
        ] },
        { t: 'p', text: 'Swapping to Fastify means passing `new FastifyAdapter()` to `NestFactory.create`. Controllers and services stay the same, provided they do not use Express objects directly. That is one more reason to return values and avoid touching `res`.' },
        { t: 'h3', text: 'Read the startup log' },
        { t: 'p', text: 'Nest prints what it builds. When something is missing, this log is the first place to look.' },
        { t: 'code', lang: 'text', title: 'Typical lines (timestamps removed)', code: `[NestFactory] Starting Nest application...
[InstanceLoader] AppModule dependencies initialized
[RoutesResolver] AppController {/}:
[RouterExplorer] Mapped {/, GET} route
[NestApplication] Nest application successfully started`, notes: [
          { line: 2, text: 'One line per module that was built' },
          { line: 4, text: 'If your route is not listed here, it does not exist' },
        ] },
        { t: 'h', text: 'Express or Nest?' },
        { t: 'compare', left: { title: 'Stay with Express', tone: 'neutral', items: ['A small service or a webhook receiver', 'One or two developers', 'You want to choose every library yourself', 'Cold start size matters a lot'] }, right: { title: 'Reach for Nest', tone: 'good', items: ['Many features and a growing team', 'You want testing and structure from day one', 'You need auth, validation, queues, websockets in one style', 'People coming from Java Spring or Angular'] } },
        { t: 'table', title: 'Common mistakes in the first week', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['A new route returns 404', 'The controller is not listed in any module', 'Add it to `controllers` of a module'],
          ['`Nest can\'t resolve dependencies`', 'A class is used but not provided or imported', 'Lecture 4 explains how to read this error'],
          ['`Cannot find module ./x` at runtime', 'ESM import without `.js`', "Write `'./x.js'`"],
          ['Editing a file changes nothing', 'Running `npm run start`, which does not watch', 'Use `npm run start:dev`'],
        ] },
        { t: 'quiz', q: 'What does NestJS use to handle HTTP by default?', options: ['Its own HTTP server written from scratch', 'Express, through an adapter', 'Fastify only', 'The browser fetch API'], answer: 1, why: 'Nest sits on an HTTP adapter. Express is the default and Fastify is a supported alternative. Your Express knowledge still applies.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What problem does NestJS solve that Express does not?', a: 'Express is unopinionated: it routes requests and runs middleware. Nest adds an architecture (modules, controllers, providers), dependency injection, and standard places for validation, authorization and error handling, so large codebases stay consistent and testable.' },
          { q: 'What is a decorator?', a: 'A function applied with `@` to a class, method, property or parameter. It runs when the class is defined. Nest decorators mostly store metadata that the framework reads at startup or per request.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create a project, add a `@Get("health")` method to `AppController` that returns `{ status: "ok" }`, and call it with curl. Correct result: status 200, a JSON body `{"status":"ok"}`, and a `Content-Type` of `application/json` even though you never set it.' },
        { t: 'hand', text: 'Do not memorise decorators today. Learn which job lives where. The names will stick on their own.' },
        { t: 'keypoints', items: [
          'Nest is a structured layer over Express (or Fastify), written for TypeScript.',
          'Decorators label classes and methods; Nest reads the labels at startup.',
          'Modules group, controllers receive requests, providers hold logic.',
          'Return values from handlers; Nest builds the response.',
          'Nest 12 projects default to ESM and Vitest; many existing ones are CommonJS with Jest.',
        ] },
      ],
    },

    {
      id: 'modules',
      title: 'Modules',
      minutes: 14,
      part: 'Part 1 · The building blocks',
      summary: 'How an app is split into features, what imports and exports really control, and dynamic modules.',
      blocks: [
        { t: 'p', text: 'A **module** is a class with `@Module()` on it. The class body is usually empty. The useful part is the object inside the decorator, which says: ==these classes belong together, this is what they need from outside, and this is what they offer to others==.' },
        { t: 'analogy', title: 'Departments in a company', text: 'The accounts department has its own staff. Others cannot walk in and use any employee. They can only use the services the department officially offers at its front desk (exports), and a department must formally ask to work with another (imports).' },

        { t: 'h', text: 'The four arrays' },
        { t: 'code', lang: 'ts', title: 'tasks/tasks.module.ts', code: `import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

@Module({
  imports: [UsersModule],
  controllers: [TasksController],
  providers: [TasksService],
  exports: [TasksService],
})
export class TasksModule {}`, notes: [
          { line: 7, text: 'Brings in whatever UsersModule exports' },
          { line: 8, text: 'Classes that receive requests' },
          { line: 9, text: 'Classes Nest creates and can inject inside this module' },
          { line: 10, text: 'The public part: only these are visible to importers' },
        ] },
        { t: 'table', title: 'Module metadata', head: ['Key', 'Holds', 'Visible to'], rows: [
          ['`providers`', 'Services, repositories, guards, factories', 'This module only'],
          ['`controllers`', 'Route classes', 'The router; they are never injected'],
          ['`imports`', 'Other modules', 'Their exports become available here'],
          ['`exports`', 'Providers (or imported modules) to share', 'Any module that imports this one'],
        ] },

        { t: 'h', text: 'Encapsulation: the rule people trip on' },
        { t: 'p', text: 'Providers are ==private to their module by default==. Listing a service in `providers` does not make it available to the whole app. To use it elsewhere you need two lines in two files: the owner **exports** it, and the user **imports the owner module**.' },
        { t: 'codetabs', tabs: [
          { label: 'Owner exports', lang: 'ts', code: `@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}` },
          { label: 'User imports the module', lang: 'ts', code: `@Module({
  imports: [UsersModule],
  providers: [TasksService],
})
export class TasksModule {}` },
          { label: 'Service just asks', lang: 'ts', code: `@Injectable()
export class TasksService {
  constructor(private readonly users: UsersService) {}
}` },
          { label: 'Wrong', lang: 'ts', code: `// Compiles, but creates a SECOND UsersService
// and breaks if UsersService has its own dependencies.
@Module({
  providers: [TasksService, UsersService],
})
export class TasksModule {}` },
        ] },
        { t: 'diagram', kind: 'graph', title: 'A module graph for TaskFlow', nodes: [
          { id: 'app', label: 'AppModule', x: 50, y: 10, tone: 'amber' },
          { id: 'auth', label: 'AuthModule', x: 18, y: 45, tone: 'green' },
          { id: 'tasks', label: 'TasksModule', x: 75, y: 45, tone: 'green' },
          { id: 'users', label: 'UsersModule', x: 45, y: 80, tone: 'gray' },
        ], edges: [
          { from: 'app', to: 'auth', label: 'imports', directed: true },
          { from: 'app', to: 'tasks', label: 'imports', directed: true },
          { from: 'auth', to: 'users', label: 'imports', directed: true },
          { from: 'tasks', to: 'users', label: 'imports', directed: true },
        ], caption: 'UsersModule is imported twice but created once. Both sides share the same UsersService instance.' },
        { t: 'p', text: 'Modules are **singletons**. Ten modules can import `UsersModule` and Nest still builds it one time. That is why declaring `UsersService` in a second `providers` array is a real bug: you get two instances, and anything the service keeps in memory (a cache, a counter) silently splits in two.' },

        { t: 'h', text: 'Walkthrough: how Nest resolves an import' },
        { t: 'steps', items: [
          { title: 'Start at the root', text: '`NestFactory.create(AppModule)` reads `imports: [AuthModule, TasksModule]`.' },
          { title: 'Follow the imports', text: '`TasksModule` imports `UsersModule`, so `UsersModule` is added to the graph.' },
          { title: 'Build the leaves first', text: '`UsersService` is created because other classes will need it.' },
          { title: 'Build TasksService', text: 'Its constructor asks for `UsersService`. Nest looks in `TasksModule` providers (not there), then in the exports of imported modules (found).' },
          { title: 'Build the controller', text: '`TasksController` gets the ready `TasksService`.' },
        ] },

        { t: 'h', text: 'Organise by feature' },
        { t: 'compare', left: { title: 'By file type', tone: 'bad', lang: 'text', code: `src/
  controllers/
    tasks.controller.ts
    users.controller.ts
  services/
    tasks.service.ts
    users.service.ts` }, right: { title: 'By feature', tone: 'good', lang: 'text', code: `src/
  tasks/
    tasks.module.ts
    tasks.controller.ts
    tasks.service.ts
    dto/create-task.dto.ts
  users/
    users.module.ts
    users.service.ts` } },
        { t: 'code', lang: 'bash', title: 'Let the CLI create and register files', code: `nest g module tasks
nest g controller tasks
nest g service tasks
nest g resource projects   # module, controller, service and DTOs in one go`, notes: [
          { line: 1, text: 'g is short for generate; it also adds TasksModule to AppModule' },
          { line: 4, text: 'Asks whether you want REST, GraphQL, websockets or microservice' },
        ] },

        { t: 'h', text: 'Who can see what' },
        { t: 'p', text: 'Take three modules. `UsersModule` provides `UsersService` and `PasswordHasher` but exports only the service. `AuthModule` imports `UsersModule`. `TasksModule` imports `AuthModule` only.' },
        { t: 'table', title: 'Visibility, class by class', head: ['Consumer', 'Wants', 'Works?', 'Reason'], rows: [
          ['`UsersService`', '`PasswordHasher`', 'Yes', 'Same module'],
          ['`AuthService`', '`UsersService`', 'Yes', 'Exported and imported'],
          ['`AuthService`', '`PasswordHasher`', 'No', 'Not exported'],
          ['`TasksService`', '`UsersService`', 'No', 'Imports are not passed along'],
          ['`TasksService`', '`UsersService`, if `AuthModule` exports `UsersModule`', 'Yes', 'Re-export'],
        ] },
        { t: 'p', text: 'The fourth row surprises people. Importing `AuthModule` gives you what **AuthModule** exports, not everything it uses. This keeps a module free to change its own helpers without breaking others.' },
        { t: 'h3', text: 'Three kinds of module you will meet' },
        { t: 'table', head: ['Kind', 'Contains', 'Imported by'], rows: [
          ['Feature module', 'One business area: controller, service, entities', 'The root module and features that need it'],
          ['Shared module', 'Helpers with no business rules: mail, storage, hashing', 'Any feature that needs them'],
          ['Root module', 'App-wide setup: config, database, global guards', 'Nobody; Nest starts here'],
        ] },
        { t: 'code', lang: 'ts', title: 'A tidy root module', code: `@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync(databaseOptions),
    AuthModule,
    UsersModule,
    TasksModule,
  ],
})
export class AppModule {}`, notes: [
          { line: 3, text: 'Infrastructure first, so it reads top to bottom' },
          { line: 7, text: 'Then one line per feature; no controllers or services here' },
        ] },
        { t: 'p', text: 'A good test of your boundaries: could you delete the `tasks` folder and one import line, and still have an app that starts? If many other files break, the features are tangled.' },
        { t: 'h', text: 'Global modules and re-exports' },
        { t: 'p', text: '`@Global()` makes a module’s exports available everywhere without importing it. It still has to be imported once, normally in the root module. Use it for truly app-wide things such as configuration or a database client. If everything is global, you can no longer read a module and know what it depends on.' },
        { t: 'code', lang: 'ts', code: `@Global()
@Module({
  providers: [LoggerService],
  exports: [LoggerService],
})
export class LoggerModule {}

@Module({
  imports: [UsersModule, TasksModule],
  exports: [UsersModule, TasksModule],
})
export class CoreModule {}`, notes: [
          { line: 1, text: 'Exports become visible app-wide' },
          { line: 10, text: 'Re-export: whoever imports CoreModule gets both' },
        ] },

        { t: 'h', text: 'Dynamic modules: modules that take settings' },
        { t: 'p', text: 'Sometimes a module needs configuration: which database, which secret. A **dynamic module** is a static method that returns the module description at runtime. You have already seen the shape in libraries: `ConfigModule.forRoot()`, `JwtModule.register()`, `TypeOrmModule.forFeature()`.' },
        { t: 'code', lang: 'ts', title: 'Writing one yourself', code: `@Module({})
export class MailModule {
  static register(options: { from: string }): DynamicModule {
    return {
      module: MailModule,
      providers: [
        { provide: 'MAIL_OPTIONS', useValue: options },
        MailService,
      ],
      exports: [MailService],
    };
  }
}

// elsewhere
@Module({ imports: [MailModule.register({ from: 'no-reply@taskflow.dev' })] })
export class AppModule {}`, notes: [
          { line: 3, text: 'A plain static method; the name is a convention' },
          { line: 5, text: 'Required: says which class this description belongs to' },
          { line: 7, text: 'Settings become an injectable value (next lectures)' },
        ] },
        { t: 'table', title: 'Naming convention used by Nest libraries', head: ['Method', 'Meaning'], rows: [
          ['`forRoot()` / `forRootAsync()`', 'Configure once for the whole app'],
          ['`forFeature()`', 'Use the root setup, add things for this feature (entities, queues)'],
          ['`register()` / `registerAsync()`', 'Configure separately for each importing module'],
          ['`...Async`', 'Settings are computed at startup, often from `ConfigService`'],
        ] },

        { t: 'h', text: 'Circular imports' },
        { t: 'p', text: 'If `UsersModule` imports `TasksModule` and `TasksModule` imports `UsersModule`, neither can be built first. `forwardRef(() => OtherModule)` on both sides makes it work, but treat it as a warning sign. The better fix is to move the shared logic into a third module that both import.' },
        { t: 'p', text: 'To check a suspected loop, read the import lines at the top of each file as well as the `imports` arrays. Index files that re-export everything from a folder (often called barrel files) are a frequent hidden cause: two files import each other through the index, and one of them receives `undefined`.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`UnknownDependenciesException`', 'Provider not exported, or its module not imported', 'Export in the owner, import in the user'],
          ['In-memory data differs between features', 'Same provider listed in two modules', 'Provide once, export, import the module'],
          ['Module in `imports` is `undefined` at startup', 'Circular file or module dependency', 'Extract the shared part, or `forwardRef`'],
          ['Service listed in `imports`', 'Only modules go there', 'Move it to `providers`'],
        ] },
        { t: 'h3', text: 'Async dynamic modules' },
        { t: 'p', text: 'The `register` method above needs its options immediately. Real libraries also offer `registerAsync`, which accepts a factory. Writing that by hand is repetitive, so Nest ships `ConfigurableModuleBuilder`, which generates both.' },
        { t: 'code', lang: 'ts', code: `export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder<{ from: string }>().build();

@Module({ providers: [MailService], exports: [MailService] })
export class MailModule extends ConfigurableModuleClass {}

// MailService receives the options
constructor(@Inject(MODULE_OPTIONS_TOKEN) private options: { from: string }) {}`, notes: [
          { line: 2, text: 'Describe the shape of the options once' },
          { line: 5, text: 'MailModule now has register() and registerAsync()' },
          { line: 8, text: 'The same token works for both ways of registering' },
        ] },
        { t: 'quiz', q: '`ReportsService` needs `UsersService`, which lives in `UsersModule`. What is the right setup?', options: ['Add UsersService to ReportsModule providers', 'Export UsersService from UsersModule and import UsersModule into ReportsModule', 'Add UsersService to ReportsModule imports', 'Create it with new inside ReportsService'], answer: 1, why: 'Visibility needs both sides: export in the owner, import the module in the consumer. Listing the service again would create a second instance.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between providers and exports?', a: '`providers` are what this module creates and can use internally. `exports` is the subset other modules may use once they import this module.' },
          { q: 'What is a dynamic module?', a: 'A module whose metadata is returned by a static method at runtime, so the importer can pass options. `ConfigModule.forRoot()` is the everyday example.' },
          { q: 'Are modules singletons?', a: 'Yes. A module imported in many places is instantiated once and its providers are shared.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Generate `users` and `tasks` modules. Inject `UsersService` into `TasksService` without exporting it and start the app. You should see an error that names `TasksService`, the argument `UsersService` at index 0, and the `TasksModule` context. Then add the export and the import, and the app starts.' },
        { t: 'keypoints', items: [
          'A module groups one feature and declares what it needs and what it shares.',
          'Providers are private unless exported; the consumer imports the module, not the service.',
          'Modules are singletons, so exported providers are shared.',
          'Dynamic modules (`forRoot`, `register`) accept settings.',
          'A circular import usually means a third module wants to exist.',
        ] },
      ],
    },

    {
      id: 'controllers',
      title: 'Controllers and routing',
      minutes: 15,
      part: 'Part 1 · The building blocks',
      summary: 'Map URLs to methods, read every part of a request, and control the status code and response.',
      blocks: [
        { t: 'p', text: 'A **controller** is the class that receives HTTP requests. Its job is small and clear: read what the client sent, call the right service method, and return the result. ==No business rules and no database queries live here.==' },
        { t: 'analogy', title: 'A waiter', text: 'The waiter takes your order, passes it to the kitchen and brings back the plate. A waiter who starts cooking at your table makes the restaurant slow and impossible to manage. Thin controllers are good waiters.' },

        { t: 'h', text: 'Routes from decorators' },
        { t: 'p', text: 'The path in `@Controller()` is a prefix. The path in `@Get()`, `@Post()` and friends is added to it.' },
        { t: 'code', lang: 'ts', title: 'tasks/tasks.controller.ts', code: `import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  findAll() { return this.tasks.findAll(); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.tasks.findOne(Number(id)); }

  @Post()
  create(@Body() dto: CreateTaskDto) { return this.tasks.create(dto); }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    return this.tasks.update(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.tasks.remove(Number(id)); }
}`, notes: [
          { line: 3, text: 'Prefix for every route in this class' },
          { line: 10, text: ':id is a route parameter, same idea as Express' },
          { line: 11, text: 'Route params always arrive as strings' },
          { line: 14, text: '@Body() gives you the parsed JSON body' },
        ] },
        { t: 'table', title: 'The route table this creates', head: ['Method and path', 'Handler', 'Default status'], rows: [
          ['GET /tasks', '`findAll`', '200'],
          ['GET /tasks/:id', '`findOne`', '200'],
          ['POST /tasks', '`create`', '**201**'],
          ['PATCH /tasks/:id', '`update`', '200'],
          ['DELETE /tasks/:id', '`remove`', '200'],
        ] },
        { t: 'p', text: 'Only `@Post()` defaults to 201. Everything else defaults to 200. When you start the app, Nest logs each mapped route, which is the quickest way to check a path.' },

        { t: 'h', text: 'Reading the request' },
        { t: 'table', title: 'Parameter decorators', head: ['Decorator', 'Express equivalent', 'Example'], rows: [
          ['`@Param("id")`', '`req.params.id`', '`/tasks/7`'],
          ['`@Query("status")`', '`req.query.status`', '`/tasks?status=open`'],
          ['`@Body()` / `@Body("title")`', '`req.body` / `req.body.title`', 'POST JSON'],
          ['`@Headers("authorization")`', '`req.headers.authorization`', 'Bearer token'],
          ['`@Ip()`', '`req.ip`', 'Rate limiting, logs'],
          ['`@Req()` / `@Res()`', '`req` / `res`', 'Escape hatch'],
        ] },
        { t: 'code', lang: 'ts', title: 'Query strings with defaults and conversion', code: `@Get()
findAll(
  @Query('status') status?: string,
  @Query('page', new DefaultValuePipe(1), ParseIntPipe) page?: number,
) {
  return this.tasks.findAll({ status, page });
}`, notes: [
          { line: 3, text: 'Optional: undefined when not sent' },
          { line: 4, text: 'Pipes run left to right: fill in 1, then turn the string into a number' },
        ] },

        { t: 'h', text: 'ParseIntPipe: stop converting by hand' },
        { t: 'p', text: '`Number("abc")` gives `NaN`, which then travels into your database query. A **pipe** is a small class that converts or checks a value ==before your method runs==. Put one on the parameter.' },
        { t: 'code', lang: 'ts', code: `@Get(':id')
findOne(@Param('id', ParseIntPipe) id: number) {
  return this.tasks.findOne(id);
}`, notes: [
          { line: 2, text: 'id is really a number now, or the method is never called' },
        ], output: `GET /tasks/7    -> 200, id is the number 7
GET /tasks/abc  -> 400 {"message":"Validation failed (numeric string is expected)",
                        "error":"Bad Request","statusCode":400}` },
        { t: 'p', text: 'Other built-in pipes follow the same shape: `ParseBoolPipe`, `ParseUUIDPipe`, `ParseEnumPipe`, `ParseArrayPipe`, `ParseDatePipe` and `DefaultValuePipe`. The full object validator is the subject of the validation lecture.' },
        { t: 'diagram', kind: 'flow', title: 'GET /tasks/7 on its way to the method', steps: [
          { label: 'URL /tasks/7', tone: 'gray' },
          { label: 'Router matches', sub: 'tasks/:id', tone: 'amber' },
          { label: '@Param("id")', sub: 'the string "7"', tone: 'gray' },
          { label: 'ParseIntPipe', sub: 'number 7, or 400', tone: 'green' },
          { label: 'findOne(7)', tone: 'green' },
        ] },

        { t: 'h', text: 'Route order matters' },
        { t: 'p', text: 'Express matches routes in the order they were registered, and Nest registers them in the order they appear in the class. A parameter route written above a fixed route will swallow it.' },
        { t: 'compare', left: { title: 'Broken', tone: 'bad', lang: 'ts', code: `@Get(':id')
findOne() {}

@Get('stats')   // never reached:
stats() {}      // "stats" matches :id` }, right: { title: 'Fixed', tone: 'good', lang: 'ts', code: `@Get('stats')   // specific first
stats() {}

@Get(':id')
findOne() {}` } },

        { t: 'h', text: 'Controlling the response' },
        { t: 'p', text: 'What you return decides the body. An object or array is sent as JSON. A string is sent as text. A promise is awaited, and an RxJS Observable is subscribed to and its final value sent.' },
        { t: 'code', lang: 'ts', code: `@Delete(':id')
@HttpCode(204)
async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
  await this.tasks.remove(id);
}

@Get('export')
@Header('Content-Disposition', 'attachment; filename="tasks.csv"')
@Header('Content-Type', 'text/csv')
export() { return this.tasks.toCsv(); }

@Get('docs')
@Redirect('https://docs.nestjs.com', 302)
docs() {}`, notes: [
          { line: 2, text: '204 No Content: success with an empty body' },
          { line: 8, text: 'Set fixed response headers declaratively' },
          { line: 13, text: 'Redirect without touching res' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'The @Res() trap', text: 'If you inject `@Res() res`, Nest assumes **you** will send the response. Return a value and nothing happens: the request hangs. Interceptors that shape responses stop working too. If you only need to set a cookie or a status, use `@Res({ passthrough: true })` and keep returning values.' },
        { t: 'code', lang: 'ts', code: `@Post('login')
@HttpCode(200)
async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
  const { token, user } = await this.auth.login(dto);
  res.cookie('access_token', token, { httpOnly: true, secure: true, sameSite: 'lax' });
  return user;
}`, notes: [
          { line: 3, text: 'passthrough: use res for extras, let Nest send the body' },
          { line: 6, text: 'Still returned the normal Nest way' },
        ] },

        { t: 'h', text: 'One request from start to finish' },
        { t: 'p', text: 'A client sends `PATCH /tasks/7?notify=true` with the body `{"done":true}`. The handler is `update(@Param("id", ParseIntPipe) id, @Query("notify", ParseBoolPipe) notify, @Body() dto)`.' },
        { t: 'table', title: 'The values, step by step', head: ['Step', 'id', 'notify', 'dto'], rows: [
          ['Arrives as text', '`"7"`', '`"true"`', '`{"done":true}`'],
          ['After Express parses', '`"7"`', '`"true"`', 'object `{ done: true }`'],
          ['After pipes', 'number `7`', 'boolean `true`', 'checked object'],
          ['Handler returns the task', 'sent as JSON with status 200', '', ''],
        ] },
        { t: 'h3', text: 'Async handlers' },
        { t: 'p', text: 'Handlers can be `async`. Nest waits for the promise. A rejected promise goes to the exception layer, so you do not need `try`, `catch` and `next(err)` as you did in older Express code. The one rule: ==await or return every promise you start==. A promise left floating is outside the request, so its error is never turned into a response.' },
        { t: 'compare', left: { title: 'Error is lost', tone: 'bad', lang: 'ts', code: `@Post()
create(@Body() dto: CreateTaskDto) {
  this.tasks.create(dto);   // not returned
  return { ok: true };      // lies if it fails
}` }, right: { title: 'Error reaches Nest', tone: 'good', lang: 'ts', code: `@Post()
create(@Body() dto: CreateTaskDto) {
  return this.tasks.create(dto);
}` } },
        { t: 'h3', text: 'File uploads' },
        { t: 'p', text: 'Uploads arrive as `multipart/form-data`, not JSON. On Express, Nest wraps the **multer** library in an interceptor. Always limit size and type; an unlimited upload endpoint is an easy way to fill your server.' },
        { t: 'code', lang: 'ts', code: `@Post(':id/attachment')
@UseInterceptors(FileInterceptor('file'))
upload(
  @UploadedFile(
    new ParseFilePipe({ validators: [new MaxFileSizeValidator({ maxSize: 1_000_000 })] }),
  )
  file: Express.Multer.File,
) {
  return { name: file.originalname, bytes: file.size };
}`, notes: [
          { line: 2, text: '"file" is the form field name the client must use' },
          { line: 5, text: 'Reject anything above about 1 MB with a 400' },
          { line: 7, text: 'Types come from the @types/multer package' },
        ] },
        { t: 'h3', text: 'Naming routes well' },
        { t: 'table', head: ['Instead of', 'Write', 'Why'], rows: [
          ['`GET /getAllTasks`', '`GET /tasks`', 'The method already says "get"'],
          ['`POST /tasks/delete/7`', '`DELETE /tasks/7`', 'Use the HTTP verb'],
          ['`GET /task/7`', '`GET /tasks/7`', 'One plural noun everywhere'],
          ['`GET /tasks` returning 50,000 rows', '`GET /tasks?page=2`', 'Always paginate'],
        ] },
        { t: 'h', text: 'Prefix, versioning and nested routes' },
        { t: 'code', lang: 'ts', title: 'main.ts and a nested controller', code: `app.setGlobalPrefix('api');
app.enableVersioning({ type: VersioningType.URI });
app.enableCors({ origin: 'https://app.taskflow.dev', credentials: true });

@Controller({ path: 'projects/:projectId/tasks', version: '1' })
export class ProjectTasksController {
  @Get()
  list(@Param('projectId', ParseIntPipe) projectId: number) {
    return { projectId };
  }
}
// GET /api/v1/projects/3/tasks  ->  {"projectId":3}`, notes: [
          { line: 1, text: 'Every route now starts with /api' },
          { line: 2, text: 'Adds /v1, /v2 to the URL' },
          { line: 3, text: 'Which browser origins may call you' },
        ] },
        { t: 'diagram', kind: 'tree', title: 'How the final URL is assembled', root: { label: '/api', sub: 'global prefix', children: [
          { label: '/v1', sub: 'version', children: [
            { label: '/projects/:projectId/tasks', sub: 'controller path', children: [
              { label: 'GET', sub: 'list()' },
              { label: 'POST', sub: 'create()' },
              { label: 'GET /:taskId', sub: 'findOne()' },
            ] },
          ] },
        ] } },
        { t: 'callout', kind: 'info', title: 'Wildcards changed with Express 5', text: 'Since Nest 11 the default platform is Express 5. A bare `*` in a path is replaced by a named wildcard such as `*splat`, and `{*splat}` also matches the empty path. Old tutorials still show the bare star.' },

        { t: 'h3', text: 'A custom parameter decorator' },
        { t: 'p', text: 'If several handlers dig the same thing out of the request, give it a name. `createParamDecorator` builds your own version of `@Body()` or `@Query()`.' },
        { t: 'code', lang: 'ts', code: `export const ClientLanguage = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest();
    return req.headers['accept-language']?.split(',')[0] ?? 'en';
  },
);

@Get('greeting')
greeting(@ClientLanguage() language: string) {
  return { language };
}`, notes: [
          { line: 2, text: 'data is whatever you pass in the brackets; unused here' },
          { line: 4, text: 'Take the first preference, or fall back' },
        ], output: `GET /tasks/greeting  Accept-Language: fr-FR,fr;q=0.9  ->  {"language":"fr-FR"}
GET /tasks/greeting                                  ->  {"language":"en"}` },
        { t: 'h', text: 'Mistakes seen in reviews' },
        { t: 'table', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`id === 7` is false', 'Params are strings; the `number` type does not convert', 'Add `ParseIntPipe`'],
          ['Request hangs forever', '`@Res()` injected and never answered', '`passthrough: true` or remove it'],
          ['`/tasks/stats` returns a 400 about numbers', '`:id` route declared above `stats`', 'Move fixed routes up'],
          ['`req.body` style field is `undefined`', 'Client did not send `Content-Type: application/json`', 'Set the header'],
          ['Fat controller, impossible to test', 'Queries and rules inside handlers', 'Move them to a service'],
        ] },
        { t: 'quiz', q: 'A handler is `findOne(@Param("id") id: number)` with no pipe and no global transform. What is `typeof id` for `/tasks/5`?', options: ['number', 'string', 'undefined', 'object'], answer: 1, why: 'TypeScript types vanish at runtime. Without a pipe the value from the URL stays a string.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the responsibility of a controller?', a: 'Handle the HTTP side only: routing, extracting input, choosing status codes, and delegating to providers.' },
          { q: 'Why avoid `@Res()`?', a: 'It switches off Nest’s standard response handling, so interceptors and `@HttpCode` stop applying, the code is tied to Express, and testing gets harder. Use `passthrough: true` if you need the response object.' },
          { q: 'Which status does a POST return by default?', a: '201 Created. Change it with `@HttpCode()`.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build the five task routes using an in-memory array. Correct result: `POST /tasks` answers 201 with the new task, `GET /tasks/abc` answers 400 once `ParseIntPipe` is added, and `DELETE /tasks/1` with `@HttpCode(204)` answers with an empty body.' },
        { t: 'keypoints', items: [
          'Controller path plus method path makes the URL.',
          'Parameter decorators replace digging through `req`.',
          'Params and query values are strings until a pipe converts them.',
          'Return values; use `@HttpCode`, `@Header`, `@Redirect` for the rest.',
          'Declare fixed routes before parameter routes.',
        ] },
      ],
    },

    {
      id: 'providers-di',
      title: 'Providers and dependency injection',
      minutes: 15,
      part: 'Part 1 · The building blocks',
      summary: 'Services, how the container builds them, custom providers with tokens, and scopes.',
      blocks: [
        { t: 'p', text: 'A **provider** is anything Nest can create and hand to someone who asks for it. The most common kind is a **service**: a class holding your business rules. Repositories, guards, helpers and even plain config objects can be providers.' },
        { t: 'p', text: '**Dependency injection (DI)** means a class ==does not create the things it needs; it declares them and receives them==. The part of Nest that creates and delivers them is the **IoC container** (IoC stands for inversion of control: control over creating objects moved from your class to the framework).' },
        { t: 'analogy', title: 'A hotel room', text: 'You do not buy your own bed and towels when you check in. You state what you need, and the hotel supplies it. The hotel can change its towel supplier without you noticing. Your class is the guest; the container is the hotel.' },

        { t: 'h', text: 'Why it matters' },
        { t: 'codetabs', tabs: [
          { label: 'Creating it yourself', lang: 'ts', code: `export class TasksService {
  private mailer = new SmtpMailer('smtp.company.com', 587);

  async complete(id: number) {
    await this.mailer.send('Task done');  // a test would send real mail
  }
}`, notes: [
            { line: 2, text: 'Hard-wired: this class decides which mailer and how to build it' },
          ] },
          { label: 'Injecting it', lang: 'ts', code: `@Injectable()
export class TasksService {
  constructor(private readonly mailer: MailerService) {}

  async complete(id: number) {
    await this.mailer.send('Task done');
  }
}

// in a test:
const service = new TasksService({ send: async () => {} } as MailerService);`, notes: [
            { line: 3, text: 'private readonly creates and assigns a field in one line' },
            { line: 11, text: 'Swap in a fake with no framework at all' },
          ] },
        ] },

        { t: 'h', text: 'A real service' },
        { t: 'code', lang: 'ts', title: 'tasks/tasks.service.ts', code: `import { Injectable, NotFoundException } from '@nestjs/common';

export interface Task { id: number; title: string; done: boolean }

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException(\`Task \${id} not found\`);
    return task;
  }

  create(title: string): Task {
    const task = { id: this.nextId++, title, done: false };
    this.tasks.push(task);
    return task;
  }
}`, notes: [
          { line: 5, text: 'Marks the class so the container can manage it' },
          { line: 7, text: 'State survives between requests because there is one instance' },
          { line: 16, text: 'Nest turns this into a 404 response' },
        ] },
        { t: 'p', text: 'The data here lives in memory and disappears on restart. The database lecture replaces the array, and thanks to DI the controller will not change at all.' },

        { t: 'h', text: 'How the container works' },
        { t: 'steps', items: [
          { title: 'Register', text: '`providers: [TasksService]` tells the module: you may create this.' },
          { title: 'Read the constructor', text: '`emitDecoratorMetadata` saved the parameter types, so Nest sees that `TasksController` needs `TasksService`.' },
          { title: 'Resolve recursively', text: 'Whatever `TasksService` needs is created first, and so on down the chain.' },
          { title: 'Cache', text: 'The instance is stored under its **token** (by default the class itself). The next class that asks gets the same object.' },
        ] },
        { t: 'diagram', kind: 'tree', title: 'Dependency chain for one controller', root: { label: 'TasksController', children: [
          { label: 'TasksService', children: [
            { label: 'TasksRepository', children: [{ label: 'Database client' }] },
            { label: 'MailerService', children: [{ label: 'ConfigService' }] },
          ] },
        ] }, caption: 'Nest builds it from the leaves upwards.' },

        { t: 'h', text: 'Tokens and custom providers' },
        { t: 'p', text: 'A **token** is the name the container uses to find a provider. Writing `providers: [TasksService]` is shorthand for `{ provide: TasksService, useClass: TasksService }`. Spelling it out lets you change what gets delivered.' },
        { t: 'codetabs', tabs: [
          { label: 'useClass', lang: 'ts', code: `{
  provide: MailerService,
  useClass: process.env.NODE_ENV === 'production' ? SesMailer : ConsoleMailer,
}
// Everyone asks for MailerService and gets the chosen class.` },
          { label: 'useValue', lang: 'ts', code: `{
  provide: 'APP_LIMITS',
  useValue: { maxTasksPerUser: 100 },
}

// receive it
constructor(@Inject('APP_LIMITS') private limits: { maxTasksPerUser: number }) {}` },
          { label: 'useFactory', lang: 'ts', code: `{
  provide: 'REDIS',
  inject: [ConfigService],
  useFactory: async (config: ConfigService) => {
    const client = createClient({ url: config.getOrThrow('REDIS_URL') });
    await client.connect();
    return client;
  },
}` },
          { label: 'useExisting', lang: 'ts', code: `{
  provide: 'AUDIT_LOG',
  useExisting: LoggerService,   // an alias: same instance, second name
}` },
        ] },
        { t: 'table', title: 'Which one when', head: ['Recipe', 'Delivers', 'Typical use'], rows: [
          ['`useClass`', 'A new instance of the named class', 'Swap implementations'],
          ['`useValue`', 'The exact value you wrote', 'Constants, test fakes'],
          ['`useFactory`', 'Whatever the function returns (may be async)', 'Connections, SDK clients'],
          ['`useExisting`', 'Another provider already registered', 'Aliases'],
        ] },

        { t: 'h', text: 'Injecting an interface' },
        { t: 'p', text: 'TypeScript interfaces do not exist after compilation, so Nest cannot use one as a token. Use a `Symbol` or string token, or an abstract class (which does exist at runtime).' },
        { t: 'code', lang: 'ts', code: `export interface PaymentGateway { charge(amount: number): Promise<void> }
export const PAYMENT_GATEWAY = Symbol('PAYMENT_GATEWAY');

// module
providers: [{ provide: PAYMENT_GATEWAY, useClass: StripeGateway }]

// consumer
constructor(@Inject(PAYMENT_GATEWAY) private readonly payments: PaymentGateway) {}`, notes: [
          { line: 2, text: 'A Symbol cannot collide with another library’s string' },
          { line: 8, text: '@Inject names the token; the interface only helps the type checker' },
        ] },

        { t: 'h', text: 'Lifecycle hooks' },
        { t: 'p', text: 'A constructor cannot `await`. When a provider must connect or warm a cache before the app takes traffic, implement a **lifecycle hook**: a method Nest calls at a fixed moment.' },
        { t: 'code', lang: 'ts', code: `@Injectable()
export class RatesService implements OnModuleInit, OnApplicationShutdown {
  private rates = new Map<string, number>();
  private timer?: NodeJS.Timeout;

  async onModuleInit() {
    await this.refresh();
    this.timer = setInterval(() => void this.refresh().catch(console.error), 60_000);
  }

  onApplicationShutdown() {
    clearInterval(this.timer);
  }

  private async refresh() {
    this.rates.set('USD', 1);
  }
}`, notes: [
          { line: 6, text: 'Nest waits for this before it starts listening' },
          { line: 8, text: 'Catch errors here: no request will do it for you' },
          { line: 11, text: 'Runs on app.close(), or on SIGTERM if shutdown hooks are enabled' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'The life of an application', steps: [
          { label: 'Constructors', tone: 'gray' },
          { label: 'onModuleInit', tone: 'amber' },
          { label: 'onApplicationBootstrap', tone: 'amber' },
          { label: 'Serving requests', tone: 'green' },
          { label: 'onModuleDestroy', tone: 'violet' },
          { label: 'beforeApplicationShutdown', tone: 'violet' },
          { label: 'onApplicationShutdown', tone: 'violet' },
        ] },
        { t: 'p', text: 'Request-scoped classes do not receive these hooks, since they come and go with each request.' },
        { t: 'h', text: 'Circular and optional dependencies' },
        { t: 'p', text: 'If `UsersService` needs `TasksService` and `TasksService` needs `UsersService`, neither constructor can run first. `@Inject(forwardRef(() => TasksService))` on both sides defers one lookup. Prefer to remove the loop: move the shared rule into a third service, or let one side publish an event the other listens to.' },
        { t: 'compare', left: { title: 'Loop', tone: 'bad', items: ['UsersService calls TasksService to count tasks', 'TasksService calls UsersService to check the owner', 'Needs forwardRef on both sides'] }, right: { title: 'No loop', tone: 'good', items: ['A TaskStatsService depends on both repositories', 'UsersService and TasksService stay unaware of each other', 'Each is testable alone'] } },
        { t: 'p', text: 'For a dependency that may be absent, add `@Optional()`. The parameter is then `undefined` instead of causing a startup error, so give it a sensible default.' },
        { t: 'h', text: 'Reading the famous error' },
        { t: 'code', lang: 'text', code: `Nest can't resolve dependencies of the AuthService (?). Please make sure
that the argument UsersService at index [0] is available in the BadModule context.` },
        { t: 'table', title: 'Decode it', head: ['Part', 'Meaning'], rows: [
          ['`AuthService (?)`', 'The class being built; `?` marks the argument that failed'],
          ['`UsersService at index [0]`', 'Which constructor parameter is missing'],
          ['`BadModule context`', 'The module where Nest looked'],
          ['Argument shown as `dependency` or `Object`', 'An interface or type-only import was used; add a real token'],
        ] },

        { t: 'h', text: 'Scopes' },
        { t: 'p', text: 'By default a provider is a **singleton**: one instance for the whole app, shared by all requests. That is fast and safe in Node, ==as long as you never store per-user data in a field==.' },
        { t: 'table', head: ['Scope', 'New instance', 'Cost', 'Use'], rows: [
          ['`DEFAULT`', 'Once at startup', 'None', 'Almost everything'],
          ['`REQUEST`', 'For every request', 'Higher; everything that depends on it becomes request-scoped too', 'Per-request context, some multi-tenant setups'],
          ['`TRANSIENT`', 'For each class that injects it', 'Moderate', 'A logger that remembers its owner'],
        ] },
        { t: 'compare', left: { title: 'Data leak between users', tone: 'bad', lang: 'ts', code: `@Injectable()
export class ProfileService {
  private currentUserId: number;   // shared!

  async load(userId: number) {
    this.currentUserId = userId;
    await this.audit();            // another request runs here
    return this.find(this.currentUserId);
  }
}` }, right: { title: 'Keep it in variables', tone: 'good', lang: 'ts', code: `@Injectable()
export class ProfileService {
  async load(userId: number) {
    await this.audit();
    return this.find(userId);
  }
}` } },
        { t: 'diagram', kind: 'seq', title: 'How the bad version leaks', actors: ['Request A (user 1)', 'ProfileService', 'Request B (user 2)'], messages: [
          { from: 0, to: 1, text: 'load(1): currentUserId = 1, then await' },
          { from: 2, to: 1, text: 'load(2): currentUserId = 2' },
          { from: 1, to: 0, text: 'returns the profile of user 2', dashed: true },
        ], caption: 'One shared object, two requests, one very bad day.' },
        { t: 'h3', text: 'Getting a provider by hand' },
        { t: 'p', text: 'Constructor injection covers nearly everything. Occasionally the choice is only known while the program runs, for example which payment provider this order used. Inject the candidates and pick, which keeps dependencies visible.' },
        { t: 'code', lang: 'ts', code: `@Injectable()
export class PaymentRouter {
  constructor(
    private readonly stripe: StripeGateway,
    private readonly razorpay: RazorpayGateway,
  ) {}

  for(currency: string): PaymentGateway {
    return currency === 'INR' ? this.razorpay : this.stripe;
  }
}`, notes: [
          { line: 4, text: 'Both are listed in the module providers' },
          { line: 9, text: 'The decision is plain code that is easy to test' },
        ] },
        { t: 'p', text: '`ModuleRef.get()` can also fetch a provider by token at run time. Use it sparingly: it hides what a class depends on, and a missing provider then fails during a request instead of at startup.' },
        { t: 'quiz', q: 'Why can an interface not be used directly as an injection token?', options: ['Interfaces are slower', 'Interfaces are erased at compile time, so nothing exists at runtime to look up', 'Nest only allows classes ending in Service', 'Interfaces cannot have methods'], answer: 1, why: 'The container needs a runtime value as a key: a class, a string or a Symbol.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is dependency injection and why use it?', a: 'A class receives its dependencies instead of constructing them. It lowers coupling, allows swapping implementations, and makes testing with fakes easy.' },
          { q: 'What is the default provider scope?', a: 'Singleton. One instance shared across the application.' },
          { q: 'When would you use `useFactory`?', a: 'When creating the value needs logic, other providers or `await`, such as building a client from configuration.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add a `NotifierService` that logs a message, inject it into `TasksService`, and call it from `create`. Then register `{ provide: NotifierService, useValue: { notify: () => console.log("fake") } }`. Correct result: creating a task prints `fake`, and you did not edit `TasksService`.' },
        { t: 'hand', text: 'When the DI error appears, do not guess. Read the class, the index and the module. It tells you all three.' },
        { t: 'keypoints', items: [
          'Providers are objects the container creates and injects.',
          'Constructor types are the shopping list; modules decide what is on the shelf.',
          'Custom providers: `useClass`, `useValue`, `useFactory`, `useExisting`.',
          'Interfaces need a Symbol or string token with `@Inject`.',
          'Singletons by default: never keep request data in fields.',
        ] },
      ],
    },

    {
      id: 'validation-and-errors',
      title: 'DTOs, validation pipes and exception filters',
      minutes: 18,
      part: 'Part 2 · Requests done properly',
      summary: 'Reject bad input before it reaches your code, and give clients one consistent error shape.',
      blocks: [
        { t: 'p', text: 'Anyone can send anything to your API. TypeScript cannot protect you, because ==types are erased before the program runs==. A body typed as `{ title: string }` can still arrive as `{ title: 42, isAdmin: true }`. You need a check that runs at runtime, at the door.' },
        { t: 'analogy', title: 'The ticket check at a venue', text: 'Staff check your ticket at the entrance, once. Inside, nobody asks again. Validation at the door means every service behind it can trust what it receives. The exception filter is the help desk: whatever goes wrong, the visitor gets a polite, consistent answer.' },

        { t: 'h', text: 'DTOs' },
        { t: 'p', text: 'A **DTO** (data transfer object) is a class that describes the shape of data crossing a boundary, usually a request body. It is a **class**, not an interface, because the validator needs something that still exists at runtime to hang its rules on.' },
        { t: 'code', lang: 'bash', code: `npm install class-validator class-transformer` },
        { t: 'code', lang: 'ts', title: 'tasks/dto/create-task.dto.ts', code: `import { IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  priority?: number;
}`, notes: [
          { line: 4, text: 'class-validator decorators record the rules' },
          { line: 8, text: 'Skip the other rules when the value is missing or null' },
          { line: 11, text: 'The ? is for TypeScript; @IsOptional is for runtime' },
        ] },

        { t: 'h', text: 'Turn on the ValidationPipe' },
        { t: 'p', text: 'Rules do nothing on their own. The built-in `ValidationPipe` reads them. Register it once for the whole app.' },
        { t: 'code', lang: 'ts', title: 'main.ts', code: `app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);`, notes: [
          { line: 3, text: 'Remove properties that have no decorator in the DTO' },
          { line: 4, text: 'Better: reject the request instead of silently removing' },
          { line: 5, text: 'Hand your method a real CreateTaskDto instance and convert primitive params' },
        ] },
        { t: 'code', lang: 'bash', title: 'Three requests, three outcomes', code: `curl -X POST localhost:3000/tasks -H 'content-type: application/json' \\
  -d '{"title":"Ship it","priority":2}'
curl -X POST localhost:3000/tasks -H 'content-type: application/json' \\
  -d '{"title":"a","priority":"high"}'
curl -X POST localhost:3000/tasks -H 'content-type: application/json' \\
  -d '{"title":"Ship it","isAdmin":true}'`, output: `201  the created task

400  {"message":["title must be longer than or equal to 3 characters",
                 "priority must not be less than 1",
                 "priority must be an integer number"],
      "error":"Bad Request","statusCode":400}

400  {"message":["property isAdmin should not exist"],
      "error":"Bad Request","statusCode":400}` },
        { t: 'callout', kind: 'warn', title: 'Why whitelist is a security setting', text: 'Without it, `{"title":"x","role":"admin"}` passes through. If your service then saves the whole object, the user just changed their own role. This is called **mass assignment**.' },
        { t: 'diagram', kind: 'flow', title: 'Inside the ValidationPipe', direction: 'col', steps: [
          { label: 'Plain JSON body', tone: 'gray' },
          { label: 'class-transformer', sub: 'build a CreateTaskDto instance from it', tone: 'amber' },
          { label: 'class-validator', sub: 'run each decorator, apply whitelist', tone: 'amber' },
          { label: 'Errors?', sub: 'yes: throw BadRequestException', tone: 'red' },
          { label: 'Handler receives the DTO', tone: 'green' },
        ] },
        { t: 'table', title: 'Decorators you will use weekly', head: ['Decorator', 'Checks'], rows: [
          ['`@IsString()` `@IsInt()` `@IsBoolean()`', 'Basic type'],
          ['`@IsNotEmpty()`', 'Not empty string, null or undefined'],
          ['`@IsEmail()` `@IsUUID()` `@IsUrl()`', 'Format'],
          ['`@MinLength()` `@MaxLength()` `@Min()` `@Max()`', 'Bounds'],
          ['`@IsEnum(Status)` `@IsIn(["a","b"])`', 'Allowed values'],
          ['`@IsDateString()`', 'ISO 8601 date text'],
          ['`@ValidateNested()` plus `@Type(() => ItemDto)`', 'Nested objects; **both** are required'],
          ['`@IsArray()` with `{ each: true }` on a rule', 'Every element of a list'],
        ] },

        { t: 'h3', text: 'Trace one bad request' },
        { t: 'p', text: 'The body is `{"title":"a","priority":"high"}`. Here is each rule meeting each value.' },
        { t: 'table', head: ['Rule', 'Value', 'Passes?'], rows: [
          ['`title` is a string', '`"a"`', 'Yes'],
          ['`title` has at least 3 characters', '`"a"`', 'No'],
          ['`priority` is missing (`@IsOptional`)', '`"high"` is present', 'So the other rules run'],
          ['`priority` is an integer', '`"high"`', 'No'],
          ['`priority` is at least 1', '`"high"`', 'No'],
        ] },
        { t: 'p', text: 'All failures are collected and returned together, so the client can fix every field at once. `stopAtFirstError: true` changes that to one message per property.' },
        { t: 'callout', kind: 'warn', title: 'Be careful with implicit conversion', text: '`transformOptions: { enableImplicitConversion: true }` converts values based on the declared type without `@Type`. It is convenient and surprising: for a `boolean` property the string `"false"` becomes `true`, because any non-empty string is truthy. Prefer explicit conversion for booleans.' },
        { t: 'h3', text: 'Your own rule' },
        { t: 'p', text: 'When no built-in decorator fits, such as "the due date must be in the future", write a validator.' },
        { t: 'code', lang: 'ts', code: `@ValidatorConstraint({ name: 'isFuture' })
export class IsFutureConstraint implements ValidatorConstraintInterface {
  validate(value: unknown) {
    return typeof value === 'string' && Date.parse(value) > Date.now();
  }
  defaultMessage() {
    return '$property must be a date in the future';
  }
}

export class ScheduleDto {
  @Validate(IsFutureConstraint)
  dueDate: string;
}`, notes: [
          { line: 3, text: 'Return true to accept' },
          { line: 7, text: '$property is replaced with the field name' },
          { line: 12, text: 'Use it like any other rule' },
        ] },
        { t: 'p', text: 'Rules that need the database, such as "this email is not taken", belong in the service, next to the write, with a unique constraint as the final guarantee.' },
        { t: 'h', text: 'Query strings, nesting and partial updates' },
        { t: 'code', lang: 'ts', code: `export class ListTasksDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;
}

export class UpdateTaskDto extends PartialType(CreateTaskDto) {}

export class CreateProjectDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTaskDto)
  tasks: CreateTaskDto[];
}`, notes: [
          { line: 3, text: 'Query values are strings: convert before checking' },
          { line: 6, text: 'Default used when ?page is absent' },
          { line: 9, text: 'Same rules, all optional. From @nestjs/mapped-types' },
          { line: 14, text: 'Without @Type the nested items are never validated properly' },
        ], output: `GET /tasks?page=3  ->  page is the number 3
GET /tasks         ->  page is the number 1` },
        { t: 'p', text: '`PartialType`, `PickType`, `OmitType` and `IntersectionType` build new DTOs from existing ones so rules are written once. If the project uses Swagger, import them from `@nestjs/swagger` instead so the API docs follow.' },

        { t: 'h', text: 'The newer option: schema validation' },
        { t: 'p', text: 'Nest 12 also accepts any **Standard Schema** library, such as Zod, Valibot or ArkType. You attach a schema to the parameter and register `StandardSchemaValidationPipe`. Both styles can live in one app.' },
        { t: 'code', lang: 'ts', code: `import { z } from 'zod';

const createTask = z.object({
  title: z.string().min(3),
  priority: z.number().int().min(1).optional(),
});
type CreateTask = z.infer<typeof createTask>;

app.useGlobalPipes(new StandardSchemaValidationPipe());   // main.ts

@Post()
create(@Body({ schema: createTask }) body: CreateTask) {
  return this.tasks.create(body);
}`, notes: [
          { line: 7, text: 'The type is derived from the schema: one source of truth' },
          { line: 12, text: 'The schema option is new in Nest 12' },
        ] },
        { t: 'table', head: ['', 'class-validator DTO', 'Schema (Zod and friends)'], rows: [
          ['Types and rules', 'Written on a class', 'Type inferred from the schema'],
          ['Found in', 'Most existing Nest codebases', 'Newer code, shared with frontends'],
          ['Swagger CLI plugin and mapped types', 'Works with them', 'Handled differently'],
        ] },

        { t: 'h', text: 'Custom pipes' },
        { t: 'code', lang: 'ts', code: `@Injectable()
export class TrimPipe implements PipeTransform {
  transform(value: unknown) {
    return typeof value === 'string' ? value.trim() : value;
  }
}

search(@Query('q', TrimPipe) q: string) { return this.tasks.search(q); }`, notes: [
          { line: 3, text: 'Receives the raw value; returns what the handler should get' },
          { line: 8, text: 'Throw a BadRequestException inside a pipe to reject' },
        ] },

        { t: 'h', text: 'Exceptions: how errors become responses' },
        { t: 'p', text: 'Anything thrown while handling a request lands in Nest’s **exception layer**. Throw an `HttpException` (or a built-in subclass) and the client gets that status. Throw anything else and the client gets a plain 500, so internal details do not leak.' },
        { t: 'code', lang: 'ts', code: `throw new NotFoundException('Task 99 not found');
throw new ConflictException();
throw new HttpException({ code: 'X', message: 'custom' }, 409);
throw new BadRequestException('Password is too weak', { errorCode: 'WEAK_PASSWORD' });
throw new Error('db password is hunter2');`, notes: [
          { line: 3, text: 'An object replaces the whole body' },
          { line: 4, text: 'errorCode (Nest 12) gives clients a stable value to switch on' },
          { line: 5, text: 'Not an HttpException: logged on the server, hidden from the client' },
        ], output: `404 {"message":"Task 99 not found","error":"Not Found","statusCode":404}
409 {"message":"Conflict","statusCode":409}
409 {"code":"X","message":"custom"}
400 body includes "message" and "errorCode":"WEAK_PASSWORD"
500 {"statusCode":500,"message":"Internal server error"}` },
        { t: 'table', title: 'Built-in exceptions', head: ['Class', 'Status', 'Meaning'], rows: [
          ['`BadRequestException`', '400', 'Input is wrong'],
          ['`UnauthorizedException`', '401', 'Who are you?'],
          ['`ForbiddenException`', '403', 'I know you; you may not'],
          ['`NotFoundException`', '404', 'No such thing'],
          ['`ConflictException`', '409', 'Clashes with current state (duplicate email)'],
          ['`UnprocessableEntityException`', '422', 'Understood but cannot process'],
          ['`InternalServerErrorException`', '500', 'Our fault'],
        ] },

        { t: 'h', text: 'Exception filters' },
        { t: 'p', text: 'An **exception filter** takes over the job of turning an error into a response. Write one when you want every error to share one shape, or want to translate a library error into a sensible status.' },
        { t: 'code', lang: 'ts', title: 'common/all-exceptions.filter.ts', code: `@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const res = http.getResponse<Response>();
    const req = http.getRequest<Request>();

    const known = exception instanceof HttpException;
    const status = known ? exception.getStatus() : 500;
    const body = known ? exception.getResponse() : 'Internal server error';
    if (!known) this.logger.error(exception);

    res.status(status).json({
      statusCode: status,
      error: body,
      path: req.url,
      time: new Date().toISOString(),
    });
  }
}`, notes: [
          { line: 1, text: 'Empty @Catch() means catch everything' },
          { line: 6, text: 'ArgumentsHost also works for websockets and RPC' },
          { line: 13, text: 'Log the real cause; never send it to the client' },
        ], output: `GET /tasks/99  ->  404
{"statusCode":404,
 "error":{"message":"Task 99 not found","error":"Not Found","statusCode":404},
 "path":"/tasks/99","time":"2026-12-09T10:15:00.000Z"}` },
        { t: 'code', lang: 'ts', title: 'Register it so it can use DI', code: `@Module({
  providers: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }],
})
export class AppModule {}`, notes: [
          { line: 2, text: 'Global, and created by the container. app.useGlobalFilters(new X()) cannot inject anything' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'A missing task, traced', actors: ['Client', 'ValidationPipe / ParseIntPipe', 'TasksService', 'AllExceptionsFilter'], messages: [
          { from: 0, to: 1, text: 'GET /tasks/99' },
          { from: 1, to: 2, text: 'findOne(99)' },
          { from: 2, to: 3, text: 'throw NotFoundException' },
          { from: 3, to: 0, text: '404 with your JSON shape', dashed: true },
        ] },
        { t: 'p', text: 'Use `@Catch(SomeError)` for one type, for example to turn a database "unique violation" into a 409. Filters can be bound to a method, a controller or globally, and ==the most specific one that matches wins==. Filters only see errors from the request chain: a rejected promise you forgot to `await` never reaches them.' },
        { t: 'h3', text: 'Translate a database error' },
        { t: 'p', text: 'This is the most useful small filter in real projects. PostgreSQL reports a duplicate key with the code `23505`.' },
        { t: 'code', lang: 'ts', code: `@Catch(QueryFailedError)
export class DatabaseErrorFilter extends BaseExceptionFilter {
  catch(error: QueryFailedError, host: ArgumentsHost) {
    const code = (error.driverError as { code?: string }).code;
    if (code === '23505') {
      return super.catch(new ConflictException('That value is already used'), host);
    }
    super.catch(error, host);
  }
}`, notes: [
          { line: 1, text: 'Only TypeORM query errors arrive here' },
          { line: 6, text: 'Reuse the default response format with a better status' },
          { line: 8, text: 'Everything else stays a logged 500' },
        ] },
        { t: 'p', text: 'Register it with `APP_FILTER`. If you also have a catch-all filter, list the catch-all **first** in `providers`, so that the specific filter is tried before it.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Invalid data accepted', 'No `ValidationPipe` registered', 'Add it globally'],
          ['Every field rejected as "should not exist"', 'DTO properties have no decorators (with whitelist)', 'Decorate each property'],
          ['Body never validated', '`@Body()` typed as interface or `any`', 'Use a DTO class'],
          ['`?page=2` fails `@IsInt()`', 'Value is a string', '`@Type(() => Number)`'],
          ['Duplicate email gives 500', 'Database error not translated', 'Catch it and throw `ConflictException`'],
        ] },
        { t: 'quiz', q: 'A service throws `new Error("connection refused 10.0.0.5")` and there is no custom filter. What does the client see?', options: ['The full message and stack', '400 with the message', '500 with "Internal server error"', 'The request hangs'], answer: 2, why: 'Unknown errors become a generic 500 so internal details stay private. The real error is logged on the server.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Why must a DTO be a class?', a: 'Validation decorators and the reflected parameter type need a runtime value. Interfaces disappear at compile time.' },
          { q: 'What do `whitelist` and `forbidNonWhitelisted` do?', a: 'The first strips undeclared properties. Adding the second rejects the request with 400 instead.' },
          { q: 'Pipe or exception filter?', a: 'A pipe transforms or validates input before the handler. A filter runs only when something was thrown and shapes the error response.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add a `dueDate` field that is optional and must be an ISO date. Correct result: `"2026-12-31"` is accepted, `"next week"` gives 400 with a message mentioning `dueDate`, and leaving it out is accepted.' },
        { t: 'keypoints', items: [
          'TypeScript types do not validate runtime input.',
          'DTO classes plus a global `ValidationPipe` with `whitelist` and `transform`.',
          'Nest 12 can validate with Standard Schema libraries such as Zod.',
          'Throw `HttpException` subclasses; unknown errors become 500.',
          'Exception filters give one error shape; register with `APP_FILTER` for DI.',
        ] },
      ],
    },

    {
      id: 'request-lifecycle',
      title: 'Middleware, guards, interceptors and the request lifecycle',
      minutes: 15,
      part: 'Part 2 · Requests done properly',
      summary: 'The exact order a request travels through, and which tool to pick for each job.',
      blocks: [
        { t: 'p', text: 'In Express nearly everything is middleware: logging, auth, error handling. Nest splits those jobs into separate tools with ==fixed places in a fixed order==. Learn the order once and you can predict what any Nest app does.' },
        { t: 'analogy', title: 'Airport', text: 'The entrance doors let everyone in and maybe count them (middleware). Passport control decides if you may pass (guard). A staff member notes when you entered a lounge and when you left (interceptor). Baggage is weighed and repacked to fit the rules (pipe). Lost property handles anything that goes wrong (filter).' },
        { t: 'diagram', kind: 'flow', title: 'The request lifecycle', direction: 'col', steps: [
          { label: '1. Middleware', sub: 'raw req and res', tone: 'gray' },
          { label: '2. Guards', sub: 'may this request continue?', tone: 'amber' },
          { label: '3. Interceptors (before)', sub: 'start timers, check cache', tone: 'green' },
          { label: '4. Pipes', sub: 'convert and validate arguments', tone: 'green' },
          { label: '5. Handler and services', tone: 'violet' },
          { label: '6. Interceptors (after)', sub: 'shape the result', tone: 'green' },
          { label: '7. Response', tone: 'gray' },
        ], caption: 'Exception filters catch anything thrown along the way and send the error response instead.' },

        { t: 'h', text: 'Middleware' },
        { t: 'p', text: 'Exactly what you know from Express: a function with `req`, `res`, `next`. It runs ==before Nest knows which handler will be used==, so it cannot read decorators on that handler.' },
        { t: 'code', lang: 'ts', title: 'A request id for every request', code: `@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const id = req.headers['x-request-id'] ?? randomUUID();
    res.setHeader('x-request-id', id);
    next();
  }
}

@Module({})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('{*splat}');
  }
}`, notes: [
          { line: 6, text: 'Forget this and the request hangs' },
          { line: 12, text: 'Middleware is bound here, not with a decorator' },
          { line: 13, text: 'All routes, in Express 5 wildcard syntax' },
        ] },
        { t: 'p', text: 'Plain Express middleware such as `helmet()` or `compression()` can be added with `app.use()` in `main.ts`.' },

        { t: 'h', text: 'Guards' },
        { t: 'p', text: 'A **guard** answers one question with `true` or `false`: may this request go on? It receives an `ExecutionContext`, which, unlike middleware, knows ==which class and method are about to run==. `false` produces a 403; throw `UnauthorizedException` yourself if a 401 is right.' },
        { t: 'code', lang: 'ts', code: `@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    if (req.headers['x-api-key'] !== process.env.API_KEY) {
      throw new UnauthorizedException('Bad API key');
    }
    return true;
  }
}

@UseGuards(ApiKeyGuard)
@Controller('reports')
export class ReportsController {}`, notes: [
          { line: 4, text: 'Get the underlying Express request' },
          { line: 6, text: '401 with your message' },
          { line: 12, text: 'Protect one controller or one method' },
        ], output: `GET /reports                      -> 401 Bad API key
GET /reports  x-api-key: correct  -> 200` },

        { t: 'h', text: 'Metadata: guards that read the handler' },
        { t: 'p', text: 'You can put your own label on a route and let a guard read it with the `Reflector`. This is how role checks and "public route" flags work.' },
        { t: 'code', lang: 'ts', code: `export const Roles = Reflector.createDecorator<string[]>();

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext) {
    const required = this.reflector.getAllAndOverride(Roles, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (!required) return true;
    const { user } = ctx.switchToHttp().getRequest();
    return required.includes(user?.role);
  }
}

@Roles(['admin'])
@Delete(':id')
remove() {}`, notes: [
          { line: 1, text: 'A typed decorator that stores an array of strings' },
          { line: 8, text: 'Method label wins over class label' },
          { line: 12, text: 'No label means no restriction' },
          { line: 14, text: 'Someone earlier must have set req.user: the auth guard in the JWT lecture' },
        ] },

        { t: 'h', text: 'Interceptors' },
        { t: 'p', text: 'An **interceptor** wraps the handler: code before, then code after, with access to the result. `next.handle()` runs the rest and returns an **Observable** (an RxJS stream; here it delivers one value, your return value). You add steps with `pipe()`.' },
        { t: 'code', lang: 'ts', title: 'Timing and a response envelope', code: `@Injectable()
export class TimingInterceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler) {
    const req = ctx.switchToHttp().getRequest();
    const start = Date.now();
    return next.handle().pipe(
      tap(() => console.log(\`\${req.method} \${req.url} \${Date.now() - start}ms\`)),
    );
  }
}

@Injectable()
export class EnvelopeInterceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(map((data) => ({ data })));
  }
}`, notes: [
          { line: 6, text: 'Not calling next.handle() means the handler never runs (useful for caching)' },
          { line: 7, text: 'tap looks without changing' },
          { line: 15, text: 'map changes the value that will be sent' },
        ], output: `GET /tasks  ->  {"data":[{"id":1,"title":"Ship it","done":false}]}
console:        GET /tasks 4ms` },
        { t: 'table', title: 'RxJS operators worth knowing here', head: ['Operator', 'Use in an interceptor'], rows: [
          ['`map`', 'Transform the response'],
          ['`tap`', 'Log or record, change nothing. Runs on success unless you pass an `error` handler'],
          ['`catchError`', 'Replace one error with another'],
          ['`timeout`', 'Give up on a slow handler'],
          ['`of(value)`', 'Return a cached value without calling the handler'],
        ] },
        { t: 'p', text: 'A built-in example: `@UseInterceptors(ClassSerializerInterceptor)` honours `@Exclude()` on class properties, so a `passwordHash` never leaves the server. It works only when you return class instances, not plain objects.' },

        { t: 'h3', text: 'Two more interceptors you will want' },
        { t: 'code', lang: 'ts', code: `@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      timeout(5000),
      catchError((err) =>
        throwError(() => (err instanceof TimeoutError ? new RequestTimeoutException() : err)),
      ),
    );
  }
}

@Injectable()
export class CacheListInterceptor implements NestInterceptor {
  private readonly cache = new Map<string, unknown>();

  intercept(ctx: ExecutionContext, next: CallHandler) {
    const { method, url } = ctx.switchToHttp().getRequest();
    if (method !== 'GET') return next.handle();
    if (this.cache.has(url)) return of(this.cache.get(url));
    return next.handle().pipe(tap((data) => this.cache.set(url, data)));
  }
}`, notes: [
          { line: 5, text: 'Give up after five seconds and answer 408' },
          { line: 7, text: 'Pass other errors through unchanged' },
          { line: 20, text: 'The handler is skipped completely on a cache hit' },
        ] },
        { t: 'callout', kind: 'warn', title: 'This cache is a teaching example', text: 'It never expires, and it uses only the URL as the key, so one user could be served another user’s list. A real cache sets a time limit and includes the user in the key. `@nestjs/cache-manager` handles the storage. Also note that a timeout stops waiting; it does not cancel the database query already running.' },
        { t: 'table', title: 'ExecutionContext methods', head: ['Method', 'Returns'], rows: [
          ['`switchToHttp().getRequest()`', 'The request object'],
          ['`getHandler()`', 'The method about to run'],
          ['`getClass()`', 'The controller class'],
          ['`getType()`', "`'http'`, `'ws'` or `'rpc'`"],
        ] },
        { t: 'h', text: 'Where to bind them' },
        { t: 'table', head: ['Level', 'How', 'DI available'], rows: [
          ['One method', '`@UseGuards()` above the method', 'Yes'],
          ['One controller', 'above the class', 'Yes'],
          ['Global, in main.ts', '`app.useGlobalGuards(new X())`', '**No**'],
          ['Global, in a module', '`{ provide: APP_GUARD, useClass: X }`', 'Yes'],
        ] },
        { t: 'p', text: 'The same pattern exists for `APP_PIPE`, `APP_INTERCEPTOR` and `APP_FILTER`.' },

        { t: 'h', text: 'Walkthrough: prove the order' },
        { t: 'p', text: 'Put a `console.log` in a global, controller and route version of each, then call `POST /life/5?x=1` on a handler declared as `run(@Body() b, @Param("id") id, @Query() q)` with a logging pipe on each parameter.' },
        { t: 'code', lang: 'text', title: 'What gets printed', code: `middleware
global guard
controller guard
route guard
global interceptor in
controller interceptor in
route interceptor in
pipe: query
pipe: param
pipe: body
handler
route interceptor out
controller interceptor out
global interceptor out`, notes: [
          { line: 2, text: 'Going in: global, then controller, then route' },
          { line: 8, text: 'Parameter pipes run from the last parameter to the first' },
          { line: 12, text: 'Coming out: reversed, like closing brackets' },
        ] },
        { t: 'diagram', kind: 'layers', title: 'Interceptors wrap like layers', layers: [
          { label: 'Global interceptor', sub: 'first in, last out', tone: 'amber' },
          { label: 'Controller interceptor', tone: 'green' },
          { label: 'Route interceptor', tone: 'gray' },
          { label: 'Pipes and handler', tone: 'violet' },
        ] },
        { t: 'h3', text: 'When something throws, what still runs' },
        { t: 'table', head: ['Thrown in', 'Skipped', 'Handled by'], rows: [
          ['Middleware', 'Guards, interceptors, pipes, handler', 'Global exception filters only'],
          ['Guard', 'Interceptors, pipes, handler', 'Exception filters'],
          ['Pipe', 'Handler', 'Interceptor `catchError` sees it, then filters'],
          ['Handler or service', 'Nothing before it', 'Interceptor `catchError`, then filters'],
        ] },
        { t: 'p', text: 'The first two rows explain a common puzzle: your logging interceptor never records the 401s. The request was refused before any interceptor started. To log every request including refused ones, log in middleware and listen for the response to finish.' },
        { t: 'code', lang: 'ts', code: `use(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on('finish', () => {
    this.logger.log(\`\${req.method} \${req.originalUrl} \${res.statusCode} \${Date.now() - start}ms\`);
  });
  next();
}`, notes: [
          { line: 3, text: 'Fires after the response is sent, whatever produced it' },
        ], output: `GET /tasks 200 6ms
GET /tasks 401 1ms` },
        { t: 'table', title: 'Pick the right tool', head: ['I want to', 'Use', 'Why'], rows: [
          ['Add headers, parse cookies, request ids', 'Middleware', 'Only needs req and res'],
          ['Check login or role', 'Guard', 'Runs early, can read route metadata'],
          ['Time requests, cache, wrap responses', 'Interceptor', 'Sees before and after'],
          ['Convert or validate arguments', 'Pipe', 'Works per argument'],
          ['Format errors', 'Exception filter', 'Only runs on a throw'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Common mistakes', text: 'Doing role checks in middleware (it cannot see `@Roles`). Expecting a `tap` logger to record failed requests without an error handler. Expecting a validation error to appear before a guard rejects: guards run first, so an unauthenticated bad request gets 401, not 400.' },
        { t: 'quiz', q: 'Which runs first for an incoming request?', options: ['Pipe', 'Interceptor', 'Guard', 'Exception filter'], answer: 2, why: 'Order is middleware, guards, interceptors, pipes, handler. Filters run only when something throws.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Guard versus middleware?', a: 'Middleware runs before routing details are known and just calls `next()`. A guard has an `ExecutionContext`, can read metadata of the target handler, and returns whether execution may continue.' },
          { q: 'What can an interceptor do that a guard cannot?', a: 'Run logic after the handler, change or replace the result, map errors, and skip the handler entirely.' },
          { q: 'Explain the request lifecycle.', a: 'Middleware, guards, interceptors before, pipes, handler, interceptors after, response; filters handle exceptions. Within a level: global, controller, route on the way in.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write the `TimingInterceptor`, register it with `APP_INTERCEPTOR`, then add a guard that always returns `false`. Correct result: you get 403 and the timing line is **not** printed, because the guard stopped the request before interceptors ran.' },
        { t: 'hand', text: 'If you can recite "middleware, guard, interceptor, pipe, handler" without looking, you are ahead of many candidates.' },
        { t: 'keypoints', items: [
          'Order: middleware, guards, interceptors, pipes, handler, interceptors, response.',
          'Guards decide; interceptors wrap; pipes shape arguments; filters shape errors.',
          'Guards and interceptors can read route metadata through `ExecutionContext`.',
          'Use `APP_*` tokens for global instances that need injection.',
        ] },
      ],
    },

    {
      id: 'configuration',
      title: 'Configuration and environments',
      minutes: 12,
      part: 'Part 3 · A real application',
      summary: 'Read settings safely with ConfigModule, fail fast on mistakes and keep secrets out of code.',
      blocks: [
        { t: 'p', text: 'The same code runs on your laptop, on a test server and in production. What differs is the **configuration**: database address, secrets, feature switches. Those come from **environment variables**, which you already read in Node as `process.env`.' },
        { t: 'analogy', title: 'A travel adapter', text: 'The device stays the same in every country; only the plug changes. Your build is the device and the environment variables are the plug. You never rebuild the device for a new socket.' },
        { t: 'p', text: 'Reading `process.env` all over the code has three problems: every value is a string or `undefined`, a typo in a name is silent, and you find a missing variable only when that line runs, perhaps at 3 am. `@nestjs/config` fixes all three.' },
        { t: 'code', lang: 'bash', code: `npm install @nestjs/config zod` },
        { t: 'code', lang: 'bash', title: '.env  (never commit this file)', code: `PORT=3000
DATABASE_URL=postgres://app:secret@localhost:5432/taskflow
JWT_SECRET=change-me-to-a-long-random-string-of-32-chars-or-more`, notes: [
          { line: 3, text: 'Commit a .env.example with the names and fake values instead' },
        ] },

        { t: 'h', text: 'Load and validate once' },
        { t: 'code', lang: 'ts', title: 'app.module.ts', code: `import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});
export type Env = z.infer<typeof envSchema>;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
    }),
  ],
})
export class AppModule {}`, notes: [
          { line: 6, text: 'coerce turns the string "3000" into a number' },
          { line: 8, text: 'Reject weak secrets before the app starts' },
          { line: 15, text: 'No need to import ConfigModule in every feature' },
          { line: 16, text: 'Any Standard Schema library; older projects use Joi here' },
        ] },
        { t: 'p', text: 'If a value is missing or wrong, ==the app refuses to start== and names the problem. That is called **failing fast**, and it turns a production incident into a failed deployment, which is far cheaper.' },
        { t: 'diagram', kind: 'flow', title: 'What happens at startup', steps: [
          { label: '.env file', tone: 'gray' },
          { label: 'Merge with process.env', sub: 'real env wins', tone: 'amber' },
          { label: 'Validate with schema', tone: 'amber' },
          { label: 'Bad: stop', sub: 'good: ConfigService ready', tone: 'green' },
        ] },

        { t: 'h', text: 'Reading values' },
        { t: 'code', lang: 'ts', code: `@Injectable()
export class MailerService {
  constructor(private readonly config: ConfigService<Env, true>) {}

  settings() {
    const port = this.config.get('PORT', { infer: true });
    const secret = this.config.getOrThrow<string>('JWT_SECRET');
    const region = this.config.get<string>('AWS_REGION', 'ap-south-1');
    return { port, secret, region };
  }
}`, notes: [
          { line: 3, text: 'Env gives key names and types; true says validation already ran' },
          { line: 6, text: 'port is typed as number, and a typo in "PORT" is a compile error' },
          { line: 7, text: 'Throws if undefined; use for must-have values' },
          { line: 8, text: 'Second argument is a fallback' },
        ] },
        { t: 'table', title: 'Ways to read', head: ['Call', 'Missing value gives', 'Use for'], rows: [
          ['`process.env.X`', '`undefined`, silently', 'Only bootstrap files and tooling'],
          ['`config.get("X")`', '`undefined`', 'Optional settings'],
          ['`config.get("X", fallback)`', 'the fallback', 'Settings with a safe default'],
          ['`config.getOrThrow("X")`', 'an error', 'Required settings'],
        ] },
        { t: 'p', text: 'In `main.ts` there is no constructor to inject into, so ask the app: `const config = app.get(ConfigService)`.' },

        { t: 'h', text: 'Grouping settings with registerAs' },
        { t: 'code', lang: 'ts', title: 'config/database.config.ts', code: `export default registerAs('database', () => ({
  url: process.env.DATABASE_URL!,
  poolSize: Number(process.env.DB_POOL ?? 10),
  logging: process.env.DB_LOGGING === 'true',
}));

// module:    ConfigModule.forRoot({ load: [databaseConfig] })

@Injectable()
export class ReportsService {
  constructor(
    @Inject(databaseConfig.KEY)
    private readonly db: ConfigType<typeof databaseConfig>,
  ) {}
}`, notes: [
          { line: 1, text: 'A named group of settings' },
          { line: 4, text: 'Boolean("false") is true, so compare with the string' },
          { line: 12, text: 'Inject just this group, fully typed' },
        ] },

        { t: 'h', text: 'Configuring other modules: forRootAsync' },
        { t: 'p', text: 'Libraries need settings *after* configuration has loaded. The async variants take a factory that can inject `ConfigService`.' },
        { t: 'code', lang: 'ts', code: `JwtModule.registerAsync({
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    secret: config.getOrThrow<string>('JWT_SECRET'),
    signOptions: { expiresIn: '15m' },
  }),
})`, notes: [
          { line: 2, text: 'What the factory should receive' },
          { line: 4, text: 'Read at startup, not when the file is imported' },
        ] },
        { t: 'compare', left: { title: 'Read at import time', tone: 'bad', lang: 'ts', code: `// may run before .env is loaded
JwtModule.register({
  secret: process.env.JWT_SECRET,
})` }, right: { title: 'Read through a factory', tone: 'good', lang: 'ts', code: `JwtModule.registerAsync({
  inject: [ConfigService],
  useFactory: (c: ConfigService) => ({
    secret: c.getOrThrow('JWT_SECRET'),
  }),
})` } },

        { t: 'h', text: 'Follow one value' },
        { t: 'p', text: 'Here is the life of `PORT`, from a line of text to an open socket.' },
        { t: 'table', head: ['Moment', 'Value', 'Type'], rows: [
          ['Line in `.env`', '`PORT=3000`', 'text in a file'],
          ['Loaded by `ConfigModule`', '`"3000"`', 'string'],
          ['After `z.coerce.number()`', '`3000`', 'number'],
          ['`config.get("PORT", { infer: true })`', '`3000`', 'number, typed'],
          ['`app.listen(port)`', 'server on 3000', ''],
        ] },
        { t: 'code', lang: 'ts', title: 'main.ts', code: `async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get<ConfigService<Env, true>>(ConfigService);
  await app.listen(config.get('PORT', { infer: true }));
}
await bootstrap();`, notes: [
          { line: 2, text: 'Validation has already happened by the time this returns' },
          { line: 3, text: 'app.get fetches any provider from the container' },
        ] },
        { t: 'h3', text: 'Different environments' },
        { t: 'p', text: '`NODE_ENV` tells libraries which mode they are in. Avoid scattering `if (NODE_ENV === "production")` through the code. Give each behaviour its own setting, such as `LOG_LEVEL` or `MAIL_ENABLED`, so you can turn one thing on in a test server without pretending to be production.' },
        { t: 'table', head: ['Environment', 'Where values come from', 'Example difference'], rows: [
          ['Local', '`.env` file', 'Emails printed to the console'],
          ['Automated tests', 'Test setup or `.env.test`', 'Separate database'],
          ['Staging', 'Platform settings', 'Real services with test accounts'],
          ['Production', 'Secrets manager', 'Real everything'],
        ] },
        { t: 'h3', text: 'Configuration in tests' },
        { t: 'p', text: 'A class that depends on `ConfigService` is easy to test: provide a fake with only the method it uses.' },
        { t: 'code', lang: 'ts', code: `const moduleRef = await Test.createTestingModule({
  providers: [
    MailerService,
    { provide: ConfigService, useValue: { getOrThrow: () => 'test-secret', get: () => 3000 } },
  ],
}).compile();`, notes: [
          { line: 4, text: 'No .env file and no global process.env edits needed' },
        ] },
        { t: 'h', text: 'Which value wins' },
        { t: 'diagram', kind: 'layers', title: 'Priority, highest first (default settings)', layers: [
          { label: 'Real environment variables', sub: 'set by the shell, Docker or your host', tone: 'amber' },
          { label: 'First file in envFilePath', sub: '.env.development.local', tone: 'green' },
          { label: 'Later files', sub: '.env', tone: 'gray' },
          { label: 'Schema defaults and get() fallbacks', tone: 'gray' },
        ] },
        { t: 'table', title: 'forRoot options', head: ['Option', 'Does'], rows: [
          ['`isGlobal`', 'Make `ConfigService` available everywhere'],
          ['`envFilePath`', 'One file or a list; first definition wins'],
          ['`ignoreEnvFile`', 'Read only real environment variables'],
          ['`validationSchema` / `validate`', 'Check values at startup'],
          ['`load`', 'Add config factories such as `registerAs` groups'],
          ['`expandVariables`', 'Allow `${HOST}` references inside `.env`'],
          ['`cache`', 'Faster repeated reads'],
        ] },
        { t: 'h', text: 'One typed config for your own code' },
        { t: 'p', text: 'As a project grows, feature code should not need to know variable names at all. A small provider can read the raw settings once and offer them with meaningful names and units. If a variable is renamed, one file changes.' },
        { t: 'code', lang: 'ts', title: 'config/app-config.ts', code: `@Injectable()
export class AppConfig {
  constructor(private readonly config: ConfigService<Env, true>) {}

  get isProduction() {
    return this.config.get('NODE_ENV', { infer: true }) === 'production';
  }

  get jwt() {
    return {
      secret: this.config.get('JWT_SECRET', { infer: true }),
      expiresInSeconds: 15 * 60,
    };
  }
}`, notes: [
          { line: 5, text: 'A question your code really asks, instead of a string comparison everywhere' },
          { line: 12, text: 'The unit is in the name, so nobody guesses minutes or seconds' },
        ] },
        { t: 'table', title: 'What belongs in configuration', head: ['Value', 'Config?', 'Why'], rows: [
          ['Database URL, API keys', 'Yes', 'Differs per environment and is secret'],
          ['Upload size limit, token lifetime', 'Often', 'Operators may need to tune it'],
          ['Task status names', 'No', 'Part of the program’s logic'],
          ['Price of a plan', 'Usually the database', 'Changes without a deployment'],
        ] },
        { t: 'p', text: 'Environment variables are read when the process starts. Changing one means restarting the app, which your platform normally does for you when you save new settings. Anything that must change while the app runs, such as a feature flag you flip during an incident, belongs in a database or a feature flag service.' },
        { t: 'diagram', kind: 'tree', title: 'A tidy config folder', root: { label: 'src/config/', children: [
          { label: 'env.schema.ts', sub: 'the schema and the Env type' },
          { label: 'app-config.ts', sub: 'named getters' },
          { label: 'database.config.ts', sub: 'registerAs group' },
          { label: 'config.module.ts', sub: 'forRoot plus exports' },
        ] } },
        { t: 'h', text: 'Secrets' },
        { t: 'list', items: [
          'Add `.env` to `.gitignore` **and** `.dockerignore`.',
          'In production, inject variables from the platform or a secrets manager, not from a file in the image.',
          'Never log the whole config object.',
          'A secret that reached git is burned. Rotate it; deleting the commit is not enough.',
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Value is `undefined` in a module definition', 'Read at import time', 'Use the async factory form'],
          ['Edited `.env` but nothing changes', 'The shell already exports that name', '`unset` it, or check your host settings'],
          ['`PORT + 1` gives `"30001"`', 'Strings from the environment', '`z.coerce.number()` or `Number()`'],
          ['Feature flag `"false"` acts as on', 'Non-empty string is truthy', 'Compare `=== "true"`'],
        ] },
        { t: 'quiz', q: '`.env` has `PORT=3000` and the shell has `export PORT=4000`. With default settings, which port does the config report?', options: ['3000', '4000', 'Both, as an array', 'An error'], answer: 1, why: 'Real environment variables take priority over values in .env files.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Why validate environment variables?', a: 'To fail at startup with a clear message instead of failing later on a live request, and to convert strings into correct types.' },
          { q: 'What is `forRootAsync` for?', a: 'It builds a module’s options with a factory at startup, so the options can come from `ConfigService` or other async sources.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add the schema above, delete `JWT_SECRET` from `.env` and start the app. Correct result: startup stops with a validation error that names `JWT_SECRET`. Put it back and the app starts.' },
        { t: 'keypoints', items: [
          'Configuration comes from the environment; the build stays the same.',
          '`ConfigModule.forRoot` with a schema makes mistakes fail at startup.',
          'Use `getOrThrow` for required values and `registerAs` for groups.',
          'Use async factories to configure other modules.',
          'Secrets never go into git or images.',
        ] },
      ],
    },

    {
      id: 'database',
      title: 'Database access with TypeORM and Prisma',
      minutes: 17,
      part: 'Part 3 · A real application',
      summary: 'Entities, repositories, relations, transactions and migrations, plus how Prisma differs.',
      blocks: [
        { t: 'p', text: 'It is time to replace the in-memory array with a real database. You can write SQL by hand, but most Nest teams use an **ORM** (object-relational mapper): a library that maps table rows to JavaScript objects and writes common SQL for you. The two you will meet are **TypeORM** and **Prisma**.' },
        { t: 'analogy', title: 'An interpreter', text: 'You speak TypeScript, the database speaks SQL. The ORM translates both ways. A good interpreter saves hours, but you still need to know enough of the other language to notice when something was translated badly.' },
        { t: 'diagram', kind: 'layers', title: 'Where the ORM sits', layers: [
          { label: 'TasksController', sub: 'HTTP', tone: 'gray' },
          { label: 'TasksService', sub: 'business rules', tone: 'green' },
          { label: 'Repository<Task>', sub: 'find, save, delete', tone: 'amber' },
          { label: 'TypeORM and the pg driver', sub: 'builds SQL, pools connections', tone: 'amber' },
          { label: 'PostgreSQL', tone: 'violet' },
        ] },

        { t: 'h', text: 'Connect' },
        { t: 'code', lang: 'bash', code: `npm install @nestjs/typeorm typeorm pg` },
        { t: 'code', lang: 'ts', title: 'app.module.ts', code: `TypeOrmModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    type: 'postgres',
    url: config.getOrThrow<string>('DATABASE_URL'),
    autoLoadEntities: true,
    synchronize: false,
  }),
})`, notes: [
          { line: 6, text: 'Entities registered with forFeature are picked up automatically' },
          { line: 7, text: 'true would alter tables to match your classes: it can destroy data' },
        ] },

        { t: 'h', text: 'Entities' },
        { t: 'p', text: 'An **entity** is a class mapped to a table. Each decorated property is a column.' },
        { t: 'code', lang: 'ts', title: 'tasks/task.entity.ts', code: `import {
  Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, type Relation,
} from 'typeorm';
import { User } from '../users/user.entity.js';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  title: string;

  @Column({ default: false })
  done: boolean;

  @ManyToOne(() => User, (user) => user.tasks, { nullable: false, onDelete: 'CASCADE' })
  owner: Relation<User>;

  @CreateDateColumn()
  createdAt: Date;
}`, notes: [
          { line: 6, text: 'Table name' },
          { line: 17, text: 'Many tasks belong to one user; the foreign key lives here' },
          { line: 18, text: 'Relation<> avoids a circular import crash in ESM projects' },
          { line: 20, text: 'Filled in automatically on insert' },
        ] },
        { t: 'code', lang: 'ts', title: 'users/user.entity.ts (the other side)', code: `@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  passwordHash: string;

  @Column({ default: 'member' })
  role: 'member' | 'admin';

  @OneToMany(() => Task, (task) => task.owner)
  tasks: Relation<Task[]>;
}`, notes: [
          { line: 6, text: 'The database enforces uniqueness, not just your code' },
          { line: 9, text: 'Never loaded unless you ask for it' },
          { line: 15, text: 'The inverse side: no column in this table' },
        ] },

        { t: 'h', text: 'Repositories' },
        { t: 'p', text: 'A **repository** is the object that queries one entity. `forFeature` registers it in the module, and `@InjectRepository` asks for it.' },
        { t: 'codetabs', tabs: [
          { label: 'tasks.module.ts', lang: 'ts', code: `@Module({
  imports: [TypeOrmModule.forFeature([Task])],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}` },
          { label: 'tasks.service.ts', lang: 'ts', code: `@Injectable()
export class TasksService {
  constructor(@InjectRepository(Task) private readonly repo: Repository<Task>) {}

  findAll(ownerId: number, page = 1) {
    return this.repo.find({
      where: { owner: { id: ownerId } },
      order: { createdAt: 'DESC' },
      take: 20,
      skip: (page - 1) * 20,
    });
  }

  async findOne(id: number, ownerId: number) {
    const task = await this.repo.findOneBy({ id, owner: { id: ownerId } });
    if (!task) throw new NotFoundException(\`Task \${id} not found\`);
    return task;
  }

  create(dto: CreateTaskDto, ownerId: number) {
    return this.repo.save(this.repo.create({ ...dto, owner: { id: ownerId } }));
  }

  async remove(id: number, ownerId: number) {
    const result = await this.repo.delete({ id, owner: { id: ownerId } });
    if (!result.affected) throw new NotFoundException();
  }
}`, notes: [
            { line: 7, text: 'Always filter by owner so users cannot read each other’s rows' },
            { line: 21, text: 'create builds an object in memory; save writes it' },
          ] },
        ] },
        { t: 'table', title: 'Repository methods', head: ['Method', 'SQL idea', 'Note'], rows: [
          ['`find({ where, order, take, skip })`', 'SELECT', 'Always paginate lists'],
          ['`findOneBy({ id })`', 'SELECT LIMIT 1', 'Returns `null` when missing'],
          ['`create(data)`', 'none', 'Only builds the object'],
          ['`save(entity)`', 'INSERT or UPDATE', 'May SELECT first'],
          ['`update(where, values)`', 'UPDATE', 'No entity hooks, no relation cascade'],
          ['`delete(where)`', 'DELETE', 'Check `affected`'],
        ] },
        { t: 'callout', kind: 'warn', title: 'TypeORM 1.x differences', text: 'Version 1 removed the string forms `relations: ["owner"]` and `select: ["id"]`; write `relations: { owner: true }`. It also **throws** when a `where` value is `null` or `undefined` instead of ignoring it; use `IsNull()` to search for nulls. Older projects are on 0.3.' },

        { t: 'h', text: 'Follow a request into SQL' },
        { t: 'p', text: 'Turn on `logging: true` in development and read what the ORM sends. This table shows the shape of the SQL, simplified.' },
        { t: 'table', head: ['Request', 'Repository call', 'SQL, roughly'], rows: [
          ['`GET /tasks?page=2`', '`find` with `take: 20, skip: 20`', '`SELECT ... WHERE owner_id = $1 ORDER BY created_at DESC LIMIT 20 OFFSET 20`'],
          ['`GET /tasks/5`', '`findOneBy`', '`SELECT ... WHERE id = $1 AND owner_id = $2 LIMIT 1`'],
          ['`POST /tasks`', '`save`', '`INSERT INTO tasks (...) VALUES (...) RETURNING ...`'],
          ['`DELETE /tasks/5`', '`delete`', '`DELETE FROM tasks WHERE id = $1 AND owner_id = $2`'],
        ] },
        { t: 'p', text: 'The `$1` markers are **parameters**: values travel separately from the SQL text, which is what protects you from injection. Real column names depend on your naming settings; by default TypeORM keeps the property names, such as `"createdAt"`.' },
        { t: 'h3', text: 'Pages need a total' },
        { t: 'code', lang: 'ts', code: `async page(ownerId: number, page: number) {
  const [items, total] = await this.repo.findAndCount({
    where: { owner: { id: ownerId } },
    order: { createdAt: 'DESC', id: 'DESC' },
    take: 20,
    skip: (page - 1) * 20,
  });
  return { items, total, page, pages: Math.ceil(total / 20) };
}`, notes: [
          { line: 2, text: 'Two queries: the rows and a COUNT' },
          { line: 4, text: 'A second sort key keeps pages stable when times are equal' },
        ] },
        { t: 'p', text: 'Add an index for the columns you filter and sort by, here `@Index(["owner", "createdAt"])` on the entity. Without it the database reads the whole table for every page. Connections are also limited: TypeORM keeps a **pool** of open connections, and ten app instances with ten connections each already use a hundred.' },
        { t: 'h', text: 'Relations and the N+1 problem' },
        { t: 'p', text: 'Related rows are not loaded unless you ask. Loading them one by one in a loop sends one query for the list and one more for each row: the **N+1 problem**.' },
        { t: 'compare', left: { title: '1 + 20 queries', tone: 'bad', lang: 'ts', code: `const tasks = await repo.find({ take: 20 });
for (const t of tasks) {
  t.owner = await users.findOneBy({
    tasks: { id: t.id },
  });
}` }, right: { title: '1 query with a join', tone: 'good', lang: 'ts', code: `const tasks = await repo.find({
  take: 20,
  relations: { owner: true },
});` } },
        { t: 'p', text: 'For reports and complex filters, drop to the query builder: `repo.createQueryBuilder("task").where("task.title ILIKE :q", { q }).getMany()`. Always pass values as `:parameters`, never by gluing strings, or you open an SQL injection hole.' },

        { t: 'h', text: 'Transactions' },
        { t: 'p', text: 'A **transaction** groups writes so that all succeed or none do. Moving a task to another user and writing an audit row is a good example.' },
        { t: 'code', lang: 'ts', code: `constructor(private readonly dataSource: DataSource) {}

async reassign(taskId: number, newOwnerId: number) {
  await this.dataSource.transaction(async (manager) => {
    await manager.update(Task, taskId, { owner: { id: newOwnerId } });
    await manager.save(AuditLog, { taskId, action: 'reassigned' });
  });
}`, notes: [
          { line: 4, text: 'A thrown error rolls everything back' },
          { line: 5, text: 'Use manager, not your injected repository, or the write escapes the transaction' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'The second write fails', actors: ['Service', 'TypeORM', 'PostgreSQL'], messages: [
          { from: 0, to: 1, text: 'transaction(callback)' },
          { from: 1, to: 2, text: 'BEGIN' },
          { from: 1, to: 2, text: 'UPDATE tasks' },
          { from: 1, to: 2, text: 'INSERT audit_log (fails)' },
          { from: 1, to: 2, text: 'ROLLBACK' },
          { from: 1, to: 0, text: 'error thrown, task unchanged', dashed: true },
        ] },

        { t: 'h', text: 'Migrations' },
        { t: 'p', text: 'A **migration** is a versioned file that changes the schema (`up`) and can undo it (`down`). It is how the production database follows your code safely. The TypeORM command line runs outside Nest, so it needs its own `DataSource` file.' },
        { t: 'code', lang: 'bash', title: 'After building with npm run build', code: `npx typeorm migration:generate src/migrations/AddDueDate -d dist/data-source.js
npm run build
npx typeorm migration:run -d dist/data-source.js
npx typeorm migration:revert -d dist/data-source.js`, notes: [
          { line: 1, text: 'Compares entities with the database and writes the difference. Read the file before trusting it' },
          { line: 4, text: 'Undoes the last migration' },
        ] },

        { t: 'codetabs', tabs: [
          { label: 'data-source.ts (for the CLI)', lang: 'ts', code: `import 'dotenv/config';
import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/migrations/*.js'],
});`, notes: [
            { line: 1, text: 'The CLI does not use ConfigModule, so load .env yourself' },
            { line: 7, text: 'It reads the built files' },
          ] },
          { label: 'A migration', lang: 'ts', code: `export class AddDueDate1765270000000 implements MigrationInterface {
  async up(queryRunner: QueryRunner) {
    await queryRunner.query('ALTER TABLE "tasks" ADD "dueDate" date');
  }

  async down(queryRunner: QueryRunner) {
    await queryRunner.query('ALTER TABLE "tasks" DROP COLUMN "dueDate"');
  }
}`, notes: [
            { line: 1, text: 'The timestamp in the name fixes the order' },
            { line: 3, text: 'A new column that allows null is safe for old rows and old code' },
          ] },
        ] },
        { t: 'p', text: 'The database keeps a table of migrations already applied, so each one runs once. Never edit a migration that has run somewhere else; write a new one.' },
        { t: 'h', text: 'The Prisma way' },
        { t: 'p', text: 'Prisma starts from a schema file instead of decorated classes, and generates a fully typed client. In Nest you wrap the client in a provider.' },
        { t: 'codetabs', tabs: [
          { label: 'schema.prisma', lang: 'text', code: `generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}
datasource db {
  provider = "postgresql"
}
model Task {
  id    Int     @id @default(autoincrement())
  title String
  done  Boolean @default(false)
}` },
          { label: 'prisma.service.ts', lang: 'ts', code: `import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(config: ConfigService) {
    super({ adapter: new PrismaPg({ connectionString: config.getOrThrow('DATABASE_URL') }) });
  }
  async onModuleInit() { await this.$connect(); }
  async onModuleDestroy() { await this.$disconnect(); }
}` },
          { label: 'usage', lang: 'ts', code: `constructor(private readonly prisma: PrismaService) {}

findOpen() {
  return this.prisma.task.findMany({ where: { done: false }, take: 20 });
}` },
        ] },
        { t: 'p', text: 'These examples are for Prisma 7: install with an explicit `@7`, put the connection URL in the Prisma config file that `prisma init` creates, and run `npx prisma migrate dev` then `npx prisma generate` after schema changes.' },
        { t: 'table', title: 'TypeORM or Prisma', head: ['', 'TypeORM', 'Prisma'], rows: [
          ['Model defined in', 'Decorated TypeScript classes', 'schema.prisma'],
          ['Style', 'Repository pattern, query builder', 'Generated client, object queries'],
          ['Type safety of results', 'Good, but partial loads can mislead', 'Very precise'],
          ['Nest integration', 'Official `@nestjs/typeorm`', 'A small service you write'],
          ['Pick when', 'The codebase or team already uses it', 'New project that values types'],
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`No metadata for "Task" was found`', 'Entity not registered', 'Add it to `forFeature`'],
          ['`owner` is `undefined`', 'Relation not requested', '`relations: { owner: true }`'],
          ['Column vanished with its data', '`synchronize: true` after renaming a property', 'Migrations only'],
          ['Slow list endpoint', 'N+1 queries, no index, no pagination', 'Join, index, `take`'],
        ] },
        { t: 'quiz', q: 'Why is `synchronize: true` dangerous in production?', options: ['It is slow to type', 'It changes the schema to match entities on startup and can drop columns and data', 'It disables transactions', 'It only works with MySQL'], answer: 1, why: 'Schema changes happen automatically and without review. Use migrations.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the N+1 query problem?', a: 'One query fetches a list and then one extra query runs per item for related data. Fix with a join (`relations`) or a batched query.' },
          { q: 'What does a repository give you?', a: 'A single object for querying one entity. It is injectable, so tests can replace it with a fake.' },
          { q: 'How do you make two writes atomic?', a: 'Run both inside one transaction using the transaction’s manager or client; a thrown error rolls back.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Move your task API onto PostgreSQL. Correct result: tasks survive a restart, `GET /tasks/999` still returns 404, and with `logging: true` in the TypeORM options a list that includes owners prints a single SELECT with a join.' },
        { t: 'keypoints', items: [
          'Entities map to tables; repositories query them.',
          '`forRoot` connects once, `forFeature` registers entities per module.',
          'Never use `synchronize` in production; use migrations.',
          'Load relations deliberately to avoid N+1.',
          'Inside a transaction use only the transaction’s manager.',
        ] },
      ],
    },

    {
      id: 'auth-jwt-roles',
      title: 'Authentication with JWT and roles',
      minutes: 16,
      part: 'Part 3 · A real application',
      summary: 'Hash passwords, issue tokens, protect every route by default and add role and ownership checks.',
      blocks: [
        { t: 'p', text: 'Two different questions, often mixed up. **Authentication**: who are you? **Authorization**: what are you allowed to do? A failed first question is **401**; a failed second one is **403**.' },
        { t: 'analogy', title: 'A hotel key card', text: 'At reception you show your passport once and get a key card (login and token). The card opens your room and the gym, not the staff office (authorization). The card expires at checkout, and the doors check the card itself without phoning reception.' },

        { t: 'h', text: 'What a JWT is' },
        { t: 'p', text: 'A **JSON Web Token** is a string with three parts joined by dots: header, payload and signature. The server signs it with a secret. Later it can check that the token was issued by it and not edited. ==The payload is only encoded, not encrypted==: anyone holding the token can read it.' },
        { t: 'diagram', kind: 'cells', title: 'The three parts', rows: [
          { label: 'token', cells: ['header', 'payload', 'signature'], highlight: [2] },
          { label: 'contains', cells: ['alg: HS256', 'sub: 7, role: admin, exp', 'HMAC of the first two'] },
        ], caption: 'Change one character of the payload and the signature no longer matches.' },
        { t: 'diagram', kind: 'seq', title: 'Login, then a protected request', actors: ['Client', 'AuthController / Service', 'AuthGuard', 'TasksController'], messages: [
          { from: 0, to: 1, text: 'POST /auth/login (email, password)' },
          { from: 1, to: 0, text: 'access token', dashed: true },
          { from: 0, to: 2, text: 'GET /tasks  Authorization: Bearer ...' },
          { from: 2, to: 3, text: 'token valid: set req.user' },
          { from: 3, to: 0, text: '200 my tasks', dashed: true },
        ] },

        { t: 'h', text: 'Passwords first' },
        { t: 'p', text: 'Never store a password. Store a **hash**: the output of a deliberately slow one-way function, with a random salt built in. `bcrypt`, `argon2` and Node’s own `scrypt` are all accepted choices. A fast hash such as SHA-256 is not.' },
        { t: 'code', lang: 'bash', code: `npm install @nestjs/jwt bcrypt
npm install -D @types/bcrypt` },
        { t: 'code', lang: 'ts', title: 'auth/auth.service.ts', code: `@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    if (await this.users.findByEmail(dto.email)) {
      throw new ConflictException('Email already used');
    }
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.users.create({ email: dto.email, passwordHash });
    return { id: user.id, email: user.email };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmailWithHash(dto.email);
    const ok = user && (await bcrypt.compare(dto.password, user.passwordHash));
    if (!ok) throw new UnauthorizedException('Wrong email or password');

    const payload = { sub: user.id, role: user.role };
    return { accessToken: await this.jwt.signAsync(payload) };
  }
}`, notes: [
          { line: 12, text: '12 is the cost: higher is slower for you and for attackers' },
          { line: 14, text: 'Never return the hash' },
          { line: 20, text: 'One message for both cases, so attackers cannot discover which emails exist' },
          { line: 22, text: 'sub (subject) is the standard claim for the user id' },
        ] },
        { t: 'p', text: '`findByEmailWithHash` must ask for the hidden column, for example `repo.findOne({ where: { email }, select: { id: true, role: true, passwordHash: true } })`. Also keep the unique constraint on `email`: two sign-ups at the same moment can both pass the first check.' },

        { t: 'h', text: 'Wire the module' },
        { t: 'code', lang: 'ts', title: 'auth/auth.module.ts', code: `@Module({
  imports: [
    UsersModule,
    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '15m' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AuthModule {}`, notes: [
          { line: 5, text: 'JwtService becomes injectable everywhere' },
          { line: 9, text: 'Short life limits the damage of a stolen token' },
          { line: 16, text: 'Every route now needs a token' },
          { line: 17, text: 'Registered second, so req.user already exists when it runs' },
        ] },

        { t: 'h', text: 'The auth guard, and public routes' },
        { t: 'p', text: 'Protecting everything by default is safer: ==a forgotten decorator makes a route locked, not open==. The few public routes are marked explicitly.' },
        { t: 'code', lang: 'ts', title: 'auth/auth.guard.ts', code: `export const Public = Reflector.createDecorator<boolean>();

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride(Public, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (isPublic) return true;

    const req = ctx.switchToHttp().getRequest();
    const [type, token] = req.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) throw new UnauthorizedException();

    try {
      req.user = await this.jwt.verifyAsync(token, { algorithms: ['HS256'] });
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
    return true;
  }
}`, notes: [
          { line: 1, text: 'Use as @Public(true)' },
          { line: 18, text: '"Bearer abc.def.ghi" splits into two parts' },
          { line: 22, text: 'Checks signature and expiry; pinning the algorithm is a safety habit' },
          { line: 24, text: 'Bad token: 401' },
        ] },
        { t: 'code', lang: 'ts', title: 'Controllers using it', code: `export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => ctx.switchToHttp().getRequest().user,
);

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public(true)
  @Post('register')
  register(@Body() dto: RegisterDto) { return this.auth.register(dto); }

  @Public(true)
  @Post('login')
  @HttpCode(200)
  login(@Body() dto: LoginDto) { return this.auth.login(dto); }

  @Get('me')
  me(@CurrentUser() user: { sub: number; role: string }) { return user; }
}`, notes: [
          { line: 1, text: 'Your own parameter decorator, so handlers never touch req' },
          { line: 9, text: 'No token needed to register or log in' },
          { line: 19, text: 'Protected, because the guard is global' },
        ], output: `GET  /auth/me                     -> 401
POST /auth/login (good password)  -> 200 {"accessToken":"eyJhbGciOi..."}
GET  /auth/me  Bearer <token>     -> 200 {"sub":7,"role":"member","iat":...,"exp":...}
GET  /auth/me  Bearer <token>x    -> 401 Invalid or expired token` },

        { t: 'h3', text: 'Follow one token' },
        { t: 'table', head: ['Step', 'What exists', 'Where'], rows: [
          ['Login succeeds', '`{ sub: 7, role: "member" }`', 'AuthService'],
          ['`signAsync`', 'adds `iat` (issued at) and `exp` (issued at plus 900 seconds), then signs', 'JwtService'],
          ['Client stores it', 'one long string with two dots', 'Browser or app'],
          ['Next request', '`Authorization: Bearer <string>`', 'Request header'],
          ['`verifyAsync`', 'signature checked, `exp` compared with now', 'AuthGuard'],
          ['Handler', '`@CurrentUser()` gives `{ sub: 7, role: "member", iat, exp }`', 'Controller'],
        ] },
        { t: 'p', text: 'Notice that the database is not asked on a protected request. That is the speed advantage and the weakness of a JWT in one sentence: the server trusts what it signed earlier, even if the user was deleted a minute ago.' },
        { t: 'h', text: 'Roles' },
        { t: 'p', text: 'The `RolesGuard` from the lifecycle lecture now has what it needs, because `req.user.role` exists.' },
        { t: 'code', lang: 'ts', code: `@Roles(['admin'])
@Delete('users/:id')
removeUser(@Param('id', ParseIntPipe) id: number) {
  return this.users.remove(id);
}`, output: `no token       -> 401
member token   -> 403
admin token    -> 200` },
        { t: 'p', text: 'Roles are not enough on their own. A `member` may edit tasks, but only **their own**. That is an **ownership check**, and it belongs in the query or service: `findOneBy({ id, owner: { id: user.sub } })`. Skipping it is the common hole called **IDOR** (insecure direct object reference): change the id in the URL and read someone else’s data.' },
        { t: 'table', title: 'The status codes', head: ['Situation', 'Status'], rows: [
          ['No token, bad token, expired token', '401'],
          ['Valid token, role not allowed', '403'],
          ['Someone else’s record', '404 (or 403); 404 reveals less'],
        ] },

        { t: 'h', text: 'Expiry, refresh and logout' },
        { t: 'p', text: 'A signed token stays valid until it expires; the server keeps no list to remove it from. So access tokens are short, and a second long-lived **refresh token**, stored (hashed) in the database, is used to get new ones. Logging out deletes the refresh token. A role change takes effect when the next access token is issued.' },
        { t: 'diagram', kind: 'flow', title: 'Refresh cycle', steps: [
          { label: 'Access token expires', tone: 'gray' },
          { label: 'Send refresh token', tone: 'amber' },
          { label: 'Check it in the database', tone: 'amber' },
          { label: 'New access and refresh', sub: 'old refresh revoked', tone: 'green' },
        ], caption: 'Replacing the refresh token each time is called rotation. A reused old one signals theft.' },
        { t: 'code', lang: 'ts', title: 'A refresh endpoint, simplified', code: `async refresh(userId: number, presented: string) {
  const stored = await this.sessions.findActive(userId, sha256(presented));
  if (!stored) throw new UnauthorizedException();

  await this.sessions.revoke(stored.id);
  const next = randomBytes(32).toString('base64url');
  await this.sessions.create(userId, sha256(next), inDays(30));

  const user = await this.users.findOne(userId);
  return {
    accessToken: await this.jwt.signAsync({ sub: user.id, role: user.role }),
    refreshToken: next,
  };
}`, notes: [
          { line: 2, text: 'Only a hash is stored. A random token can use a fast hash, unlike a password' },
          { line: 5, text: 'Each refresh token works once' },
          { line: 6, text: 'Random bytes, not a JWT: it is only looked up in the database' },
          { line: 9, text: 'Read the user again so a role change takes effect' },
        ] },
        { t: 'p', text: '`sessions`, `sha256` and `inDays` are your own small helpers. In production, revoke and create inside one transaction so that two simultaneous refreshes cannot both succeed.' },
        { t: 'table', title: 'Where a browser keeps the token', head: ['Place', 'Risk', 'Note'], rows: [
          ['`localStorage`', 'Readable by any injected script (XSS)', 'Simple, weakest'],
          ['`httpOnly` cookie', 'Sent automatically, so consider CSRF', 'Use `secure` and `sameSite`'],
          ['Memory only', 'Lost on reload', 'Pair with a refresh cookie'],
        ] },

        { t: 'h', text: 'Libraries you will see' },
        { t: 'table', head: ['Option', 'What it is'], rows: [
          ['`@nestjs/jwt` with your own guard', 'What this lecture does: small and clear'],
          ['`@nestjs/passport` with `passport-jwt`', 'Very common in existing projects; "strategies" for many login methods'],
          ['`@nestjs/authentication`', 'A newer official package (1.0 in late 2026) with sessions, JWT, Google sign-in and more built in'],
          ['A hosted provider (Auth0, Cognito, Clerk)', 'They issue tokens; your guard verifies them'],
        ] },
        { t: 'p', text: 'Whatever you pick, add rate limiting to login with `@nestjs/throttler` so passwords cannot be guessed thousands of times a minute.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Login itself returns 401', 'Global guard, route not public', '`@Public(true)`'],
          ['403 for an admin', 'Roles guard ran before auth, or old token', 'Check provider order; log in again'],
          ['`secretOrPrivateKey must have a value`', 'Secret not loaded', 'Use `registerAsync` and validate env'],
          ['Every token "invalid signature" after deploy', 'Different secret per instance', 'One shared secret'],
        ] },
        { t: 'quiz', q: 'Which statement about a JWT is true?', options: ['The payload is encrypted', 'Anyone with the token can read the payload, but cannot change it without breaking the signature', 'The server must store every token', 'It never expires'], answer: 1, why: 'A signed JWT protects integrity, not secrecy. Do not put passwords or private data in it.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Authentication versus authorization?', a: 'Authentication verifies identity (401 on failure). Authorization decides permissions (403 on failure).' },
          { q: 'How do you log a user out with JWTs?', a: 'Delete or revoke the refresh token and let the short access token expire. For immediate cut-off keep a denylist or token version checked on each request.' },
          { q: 'How are roles implemented in Nest?', a: 'A metadata decorator on routes and a guard that reads it with `Reflector` and compares it with the user set by the auth guard.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create two users, each with one task. Log in as user A and request user B’s task id. Correct result: 404. If you receive the task, your query is missing the owner condition.' },
        { t: 'hand', text: 'Roles are easy to demo. Ownership is what actually gets companies in the news.' },
        { t: 'keypoints', items: [
          'Hash passwords with a slow, salted algorithm.',
          'A JWT is signed, not secret; keep it short lived.',
          'Make the auth guard global and opt out with a public marker.',
          'Roles guard after auth guard; check ownership in the query.',
          'Refresh tokens give you logout and rotation.',
        ] },
      ],
    },

    {
      id: 'testing',
      title: 'Testing NestJS applications',
      minutes: 15,
      part: 'Part 4 · Shipping it',
      summary: 'Unit tests with fakes, the testing module, and end-to-end tests over real HTTP.',
      blocks: [
        { t: 'p', text: 'A test is code that runs your code and checks the result, so you find breakage before users do. Nest is pleasant to test for one reason: everything arrives through the constructor, so ==you can hand a class a fake version of anything==.' },
        { t: 'analogy', title: 'A flight simulator', text: 'Pilots practise engine failure without a real engine failing. A fake repository lets you practise "the database returned nothing" without a database. Before the plane carries passengers, you still do a real test flight: the end-to-end test.' },
        { t: 'diagram', kind: 'layers', title: 'The testing pyramid', layers: [
          { label: 'End-to-end', sub: 'few: real HTTP through the whole app', tone: 'amber' },
          { label: 'Integration', sub: 'some: service plus a real test database', tone: 'green' },
          { label: 'Unit', sub: 'many: one class, fakes around it, milliseconds', tone: 'gray' },
        ] },
        { t: 'p', text: 'New ESM projects use **Vitest**; CommonJS projects use **Jest**. The APIs are nearly the same. Where this lecture writes `vi.fn()` and `vi.spyOn()`, Jest writes `jest.fn()` and `jest.spyOn()`.' },

        { t: 'h', text: 'The smallest unit test' },
        { t: 'code', lang: 'ts', title: 'tasks/tasks.service.spec.ts (in-memory service)', code: `import { NotFoundException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { TasksService } from './tasks.service.js';

describe('TasksService', () => {
  it('creates a task that is not done', () => {
    const service = new TasksService();
    const task = service.create('Write tests');
    expect(task).toEqual({ id: 1, title: 'Write tests', done: false });
  });

  it('throws when the task does not exist', () => {
    const service = new TasksService();
    expect(() => service.findOne(99)).toThrow(NotFoundException);
  });
});`, notes: [
          { line: 7, text: 'A service is a normal class; no framework needed' },
          { line: 14, text: 'Wrap in a function so expect can catch the throw' },
        ] },

        { t: 'h', text: 'Faking dependencies with a testing module' },
        { t: 'p', text: '`Test.createTestingModule` builds a small Nest module just for the test, so decorators and tokens work as in the app. You replace the heavy providers.' },
        { t: 'code', lang: 'ts', title: 'The database version of TasksService', code: `describe('TasksService with a repository', () => {
  let service: TasksService;
  const repo = { findOneBy: vi.fn() };

  beforeEach(async () => {
    vi.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: getRepositoryToken(Task), useValue: repo },
      ],
    }).compile();
    service = moduleRef.get(TasksService);
  });

  it('returns the task of its owner', async () => {
    repo.findOneBy.mockResolvedValue({ id: 5, title: 'Deploy' });

    await expect(service.findOne(5, 7)).resolves.toMatchObject({ title: 'Deploy' });
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 5, owner: { id: 7 } });
  });

  it('turns "no row" into a 404', async () => {
    repo.findOneBy.mockResolvedValue(null);
    await expect(service.findOne(5, 7)).rejects.toThrow(NotFoundException);
  });
});`, notes: [
          { line: 6, text: 'Forget old answers and call records between tests' },
          { line: 10, text: 'The token @InjectRepository(Task) asks for' },
          { line: 20, text: 'Proves the ownership filter is really applied' },
          { line: 25, text: 'await rejects, or the test can pass without checking' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'Same class, different wiring', direction: 'col', steps: [
          { label: 'App: TasksService gets a real Repository', sub: 'talks to PostgreSQL', tone: 'amber' },
          { label: 'Test: TasksService gets { findOneBy: vi.fn() }', sub: 'answers instantly with what you choose', tone: 'green' },
        ], caption: 'The class under test cannot tell the difference. That is DI paying off.' },
        { t: 'table', title: 'Test doubles', head: ['Tool', 'Does'], rows: [
          ['`vi.fn()`', 'A fake function that records its calls'],
          ['`mockReturnValue` / `mockResolvedValue`', 'Decide the answer (plain / promise)'],
          ['`mockRejectedValue`', 'Simulate a failure'],
          ['`vi.spyOn(obj, "method")`', 'Watch or replace a method on a real object'],
          ['`overrideProvider(X).useValue(fake)`', 'Replace a provider inside an imported module'],
          ['`useMocker(factory)`', 'Auto-fake every missing dependency'],
        ] },

        { t: 'h', text: 'Testing a controller and a guard' },
        { t: 'code', lang: 'ts', code: `const moduleRef = await Test.createTestingModule({
  controllers: [TasksController],
  providers: [{ provide: TasksService, useValue: { findAll: vi.fn().mockResolvedValue([]) } }],
}).compile();

// A guard is a class too: give it a fake context
const guard = new RolesGuard({ getAllAndOverride: () => ['admin'] } as any);
const ctx = {
  getHandler: () => null,
  getClass: () => null,
  switchToHttp: () => ({ getRequest: () => ({ user: { role: 'member' } }) }),
} as any;

expect(guard.canActivate(ctx)).toBe(false);`, notes: [
          { line: 7, text: 'The fake reflector says the route requires admin' },
          { line: 14, text: 'A member is refused' },
        ] },

        { t: 'h3', text: 'The shape of a good test' },
        { t: 'p', text: 'Every readable test has three parts: **arrange** the situation, **act** once, **assert** the outcome. Name the test after the behaviour, such as "refuses to delete another user’s task", so a failure reads like a bug report.' },
        { t: 'table', title: 'What to test in TaskFlow', head: ['Piece', 'Worth testing', 'Skip'], rows: [
          ['Service', 'Rules, not found, ownership, conflicts', 'That TypeORM can save'],
          ['Guard', 'Allowed, refused, missing user', 'Nest calling it'],
          ['DTO', 'Unusual custom rules', 'That `@IsString` works'],
          ['Controller', 'Usually covered by e2e', 'One-line delegation'],
          ['Whole app', 'Login, create, list, forbidden access', 'Every field combination'],
        ] },
        { t: 'h', text: 'End-to-end tests' },
        { t: 'p', text: 'An **e2e** test boots the application and sends HTTP requests with `supertest`. It is the only test that proves routing, pipes, guards and filters work together.' },
        { t: 'code', lang: 'ts', title: 'test/tasks.e2e-spec.ts', code: `import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, it } from 'vitest';
import { AppModule } from '../src/app.module.js';

describe('Tasks (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => { await app.close(); });

  it('rejects a request without a token', () =>
    request(app.getHttpServer()).get('/tasks').expect(401));

  it('validates the body at login', () =>
    request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'not-an-email' })
      .expect(400));
});`, notes: [
          { line: 13, text: 'Things set in main.ts are NOT applied here; repeat them' },
          { line: 14, text: 'Initialises without opening a real port' },
          { line: 17, text: 'Closes database connections so the runner can exit' },
          { line: 20, text: 'Return the promise so the test waits' },
        ] },
        { t: 'callout', kind: 'tip', title: 'One setup function', text: 'Put pipes, prefix and filters in `configureApp(app)` and call it from both `main.ts` and the e2e tests. The two can then never drift apart. Registering them with `APP_PIPE` and friends in a module also works, since tests import the module.' },
        { t: 'diagram', kind: 'seq', title: 'What an e2e test exercises', actors: ['Test', 'App (in memory)', 'Test database'], messages: [
          { from: 0, to: 1, text: 'POST /tasks with token' },
          { from: 1, to: 1, text: 'guards, pipes, handler' },
          { from: 1, to: 2, text: 'INSERT' },
          { from: 2, to: 1, text: 'row', dashed: true },
          { from: 1, to: 0, text: '201 and JSON', dashed: true },
        ] },
        { t: 'p', text: 'Point e2e tests at a **separate** database (set `DATABASE_URL` in the test environment), run migrations before the suite and clean the tables between tests. Replace outside services such as email or payments with `overrideProvider`.' },
        { t: 'h3', text: 'A full flow with a logged-in user' },
        { t: 'code', lang: 'ts', title: 'Inside the same describe block', code: `it('lets a user create and then read a task', async () => {
  const http = request(app.getHttpServer());
  const user = { email: \`\${Date.now()}@test.dev\`, password: 'a-long-password' };

  await http.post('/auth/register').send(user).expect(201);
  const login = await http.post('/auth/login').send(user).expect(200);
  const auth = { Authorization: \`Bearer \${login.body.accessToken}\` };

  const created = await http.post('/tasks').set(auth).send({ title: 'Ship it' }).expect(201);
  await http
    .get(\`/tasks/\${created.body.id}\`)
    .set(auth)
    .expect(200)
    .expect(({ body }) => expect(body.title).toBe('Ship it'));
});`, notes: [
          { line: 3, text: 'A unique email keeps repeated runs from clashing' },
          { line: 7, text: 'Use the real token, so the guard is tested too' },
          { line: 14, text: 'Needs expect imported from vitest' },
        ] },
        { t: 'code', lang: 'ts', title: 'Replacing an outside service in e2e', code: `const sendMail = vi.fn();

const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(MailerService)
  .useValue({ send: sendMail })
  .compile();`, notes: [
          { line: 4, text: 'Everything else stays real' },
          { line: 5, text: 'Afterwards you can assert that sendMail was called' },
        ] },
        { t: 'code', lang: 'bash', code: `npm run test        # unit tests
npm run test:e2e    # end-to-end
npm run test:cov    # coverage report` },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`can\'t resolve dependencies` in a test', 'A provider the class needs is not listed', 'Add a fake for that token'],
          ['Validation passes in e2e but not in the app', 'Global pipe only set in `main.ts`', 'Shared setup function'],
          ['Runner never exits', 'Open connection or timer', '`await app.close()`'],
          ['Test passes although the code is broken', 'Promise assertion not awaited', '`await expect(...).rejects`'],
          ['Tests fail only when run together', 'Shared state or data', 'Reset mocks and clean tables in `beforeEach`'],
        ] },
        { t: 'h3', text: 'Keeping the test database clean' },
        { t: 'p', text: 'Tests that share data fail at random depending on order. Start each test from a known state. The simplest reliable way for a small suite is to empty the tables before each test.' },
        { t: 'code', lang: 'ts', code: `beforeEach(async () => {
  const dataSource = app.get(DataSource);
  if (!process.env.DATABASE_URL?.endsWith('_test')) {
    throw new Error('Refusing to wipe a non-test database');
  }
  await dataSource.query('TRUNCATE TABLE tasks, users RESTART IDENTITY CASCADE');
});`, notes: [
          { line: 3, text: 'A cheap safety net against pointing tests at real data' },
          { line: 6, text: 'PostgreSQL: empty the tables and reset the id counters' },
        ] },
        { t: 'p', text: 'Test files may run in parallel. If they share one database, either run the e2e suite one file at a time or give each worker its own database. **Coverage** reports show which lines ran during tests. They are useful for finding untested branches, but a line that ran is not necessarily a line that was checked.' },
        { t: 'quiz', q: 'How do you give `TasksService` a fake TypeORM repository in a test?', options: ['{ provide: Repository, useValue: fake }', '{ provide: getRepositoryToken(Task), useValue: fake }', 'Assign it after compile()', 'It is not possible'], answer: 1, why: '@InjectRepository(Task) asks for a specific token, which getRepositoryToken(Task) returns.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Unit test versus e2e test in Nest?', a: 'A unit test exercises one class with fakes. An e2e test boots the app with `createNestApplication` and sends HTTP requests with supertest.' },
          { q: 'What does `Test.createTestingModule` give you?', a: 'A real DI container configured for the test, where providers, guards and others can be overridden.' },
          { q: 'What would you test first?', a: 'Business rules in services, especially failure paths and permission checks, then a few e2e tests for the main flows.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write the two repository tests, then remove `owner` from the query in the service. Correct result: the first test fails and shows the expected and actual call arguments. Restore it and both pass.' },
        { t: 'keypoints', items: [
          'DI lets you test a class with fakes.',
          '`createTestingModule` plus `useValue` or `overrideProvider`.',
          'e2e tests use `createNestApplication` and supertest.',
          'Apply the same global setup in tests as in `main.ts`.',
          'Test failure paths and permissions, not only success.',
        ] },
      ],
    },

    {
      id: 'queues-websockets-microservices',
      title: 'Queues, WebSockets and microservices',
      minutes: 15,
      part: 'Part 4 · Shipping it',
      summary: 'Move slow work to the background, push live updates, and know what splitting into services costs.',
      blocks: [
        { t: 'p', text: 'So far every conversation was "client asks, server answers now". Real products need three more shapes: work that happens **later**, messages the server sends **on its own**, and services that talk **to each other**.' },
        { t: 'table', title: 'Pick by the problem', head: ['Problem', 'Tool', 'Example'], rows: [
          ['The request is slow because of work the user need not wait for', 'Queue', 'Send email, resize images, build a PDF'],
          ['The browser must learn of changes immediately', 'WebSocket gateway', 'Chat, live dashboard'],
          ['Separate deployable services must communicate', 'Microservice transport', 'Orders service tells billing'],
          ['Run something on a timetable', '`@nestjs/schedule`', 'Nightly cleanup'],
        ] },

        { t: 'h', text: 'Queues with BullMQ' },
        { t: 'analogy', title: 'A coffee shop', text: 'The cashier takes your order, hands you a number and serves the next person. A barista works through the slips. If the barista drops a cup, the slip is still there and the drink is made again. The slips are the queue, kept somewhere safe.' },
        { t: 'p', text: 'A **producer** adds a **job** to a queue. A **consumer** (worker) picks it up and does it. **BullMQ** stores the queue in **Redis**, so jobs survive an app restart.' },
        { t: 'diagram', kind: 'flow', title: 'Sign-up with a welcome email', steps: [
          { label: 'POST /auth/register', tone: 'gray' },
          { label: 'Add job', sub: 'a few milliseconds', tone: 'amber' },
          { label: '201 to the user', tone: 'green' },
          { label: 'Redis queue', tone: 'violet' },
          { label: 'Worker sends mail', sub: 'seconds later, with retries', tone: 'amber' },
        ] },
        { t: 'code', lang: 'bash', code: `npm install @nestjs/bullmq bullmq ioredis` },
        { t: 'codetabs', tabs: [
          { label: 'Setup', lang: 'ts', code: `@Module({
  imports: [
    BullModule.forRoot({ connection: { host: 'localhost', port: 6379 } }),
    BullModule.registerQueue({ name: 'mail' }),
  ],
  providers: [AuthService, MailProcessor],
})
export class AuthModule {}`, notes: [
            { line: 3, text: 'Redis connection, once per app (normally in AppModule)' },
            { line: 6, text: 'The processor must be a provider or no jobs are consumed' },
          ] },
          { label: 'Producer', lang: 'ts', code: `@Injectable()
export class AuthService {
  constructor(@InjectQueue('mail') private readonly mail: Queue) {}

  async afterRegister(userId: number) {
    await this.mail.add(
      'welcome',
      { userId },
      { attempts: 5, backoff: { type: 'exponential', delay: 1000 } },
    );
  }
}`, notes: [
            { line: 8, text: 'Send ids, not whole objects: read fresh data when the job runs' },
            { line: 9, text: 'Retry up to 5 tries, waiting longer each time' },
          ] },
          { label: 'Consumer', lang: 'ts', code: `@Processor('mail')
export class MailProcessor extends WorkerHost {
  async process(job: Job<{ userId: number }>) {
    switch (job.name) {
      case 'welcome':
        await this.sendWelcome(job.data.userId);
        break;
    }
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job, error: Error) {
    console.error(job.id, job.attemptsMade, error.message);
  }
}`, notes: [
            { line: 3, text: 'Throwing here marks the attempt as failed and triggers a retry' },
            { line: 4, text: 'BullMQ has one process method; branch on the job name' },
          ] },
        ] },
        { t: 'diagram', kind: 'graph', title: 'Job states', nodes: [
          { id: 'w', label: 'waiting', x: 10, y: 50, tone: 'gray' },
          { id: 'a', label: 'active', x: 45, y: 50, tone: 'amber' },
          { id: 'c', label: 'completed', x: 85, y: 20, tone: 'green' },
          { id: 'd', label: 'delayed', x: 45, y: 90, tone: 'violet' },
          { id: 'f', label: 'failed', x: 85, y: 80, tone: 'red' },
        ], edges: [
          { from: 'w', to: 'a', directed: true },
          { from: 'a', to: 'c', label: 'ok', directed: true },
          { from: 'a', to: 'd', label: 'error, retry', directed: true },
          { from: 'd', to: 'w', directed: true },
          { from: 'a', to: 'f', label: 'no tries left', directed: true },
        ] },
        { t: 'callout', kind: 'remember', title: 'Jobs must be idempotent', text: 'A job can run more than once (a retry after the email was already sent, a crashed worker). **Idempotent** means running it twice has the same effect as once. Record "welcome sent" and check it first, or use an idempotency key with the outside service.' },

        { t: 'table', title: 'Useful job options', head: ['Option', 'Effect'], rows: [
          ['`attempts`', 'Total number of tries'],
          ['`backoff`', 'Wait between tries: fixed or exponential'],
          ['`delay`', 'Do not start before this many milliseconds'],
          ['`jobId`', 'A job with an id that already exists is not added again'],
          ['`removeOnComplete`', 'Stop finished jobs from piling up in Redis'],
        ] },
        { t: 'p', text: 'With exponential backoff and a delay of 1000, the waits are about 1, 2, 4 and 8 seconds. Workers handle one job at a time by default; `@Processor("mail", { concurrency: 5 })` raises that. For heavy work run workers as a separate process, using `NestFactory.createApplicationContext(WorkerModule)`, which builds the providers without an HTTP server.' },
        { t: 'h3', text: 'Scheduled tasks' },
        { t: 'code', lang: 'ts', code: `// AppModule imports: ScheduleModule.forRoot()   (npm install @nestjs/schedule)
@Injectable()
export class CleanupService {
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async removeExpiredSessions() {
    await this.sessions.deleteExpired();
  }
}`, notes: [
          { line: 4, text: 'Runs inside the app process' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Cron and several instances', text: 'With three instances of your app the task runs three times. Make it safe to repeat, take a lock, or schedule it once through the queue.' },
        { t: 'h', text: 'WebSockets: gateways' },
        { t: 'p', text: 'An HTTP request ends after the response. A **WebSocket** is a connection that stays open so both sides can send at any time. In Nest the class that handles it is a **gateway**. This example uses Socket.IO.' },
        { t: 'code', lang: 'bash', code: `npm install @nestjs/websockets @nestjs/platform-socket.io` },
        { t: 'code', lang: 'ts', title: 'chat/board.gateway.ts', code: `@WebSocketGateway({ cors: { origin: 'https://app.taskflow.dev' } })
export class BoardGateway implements OnGatewayConnection {
  @WebSocketServer() server: Server;

  handleConnection(client: Socket) {
    console.log('connected', client.id);
  }

  @SubscribeMessage('join')
  join(@MessageBody() projectId: number, @ConnectedSocket() client: Socket) {
    client.join(\`project:\${projectId}\`);
    return { joined: projectId };
  }

  taskChanged(projectId: number, task: unknown) {
    this.server.to(\`project:\${projectId}\`).emit('task:changed', task);
  }
}`, notes: [
          { line: 1, text: 'Shares the HTTP port by default' },
          { line: 9, text: 'Like @Get, but for a named message' },
          { line: 12, text: 'The return value is sent back as the acknowledgement' },
          { line: 16, text: 'A service calls this to push to everyone watching the project' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'Live update on a shared board', actors: ['Browser A', 'Server', 'Browser B'], messages: [
          { from: 2, to: 1, text: "emit 'join' 3" },
          { from: 0, to: 1, text: 'PATCH /tasks/9' },
          { from: 1, to: 2, text: "'task:changed'" },
          { from: 1, to: 0, text: '200 OK', dashed: true },
        ] },
        { t: 'p', text: 'Two things to get right. **Authenticate the connection** (check the token in a Socket.IO middleware or a guard, and check the user may join that project). And with **more than one server instance**, add the Redis adapter, otherwise a message only reaches clients connected to the same instance. In gateways throw `WsException`, not `HttpException`. If you only need server-to-browser updates, Server-Sent Events (`@Sse()`) are simpler.' },

        { t: 'code', lang: 'ts', title: 'Authenticating the connection', code: `export class BoardGateway implements OnGatewayInit {
  constructor(private readonly jwt: JwtService) {}

  afterInit(server: Server) {
    server.use(async (socket, next) => {
      try {
        socket.data.user = await this.jwt.verifyAsync(socket.handshake.auth.token);
        next();
      } catch {
        next(new Error('unauthorized'));
      }
    });
  }
}`, notes: [
          { line: 5, text: 'Runs once per connection, before any message' },
          { line: 7, text: 'The client passes { auth: { token } } when connecting' },
          { line: 10, text: 'The connection is refused' },
        ] },
        { t: 'h', text: 'Microservices overview' },
        { t: 'p', text: 'A **monolith** is one deployable app. **Microservices** split it into several that deploy separately and talk over a network. Nest calls the communication channel a **transporter**: TCP, Redis, NATS, MQTT, RabbitMQ, Kafka or gRPC.' },
        { t: 'codetabs', tabs: [
          { label: 'Billing service', lang: 'ts', code: `// main.ts
const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
  transport: Transport.TCP,
  options: { port: 3001 },
});
await app.listen();

// billing.controller.ts
@Controller()
export class BillingController {
  @MessagePattern({ cmd: 'quote' })
  quote(@Payload() data: { seats: number }) {
    return { total: data.seats * 500 };
  }

  @EventPattern('user_registered')
  onRegistered(@Payload() data: { userId: number }) {
    console.log('create billing profile', data.userId);
  }
}`, notes: [
            { line: 11, text: 'Request and reply' },
            { line: 16, text: 'Event: no reply' },
          ] },
          { label: 'API service (client)', lang: 'ts', code: `@Module({
  imports: [
    ClientsModule.register([
      { name: 'BILLING', transport: Transport.TCP, options: { port: 3001 } },
    ]),
  ],
})
export class OrdersModule {}

@Injectable()
export class OrdersService {
  constructor(@Inject('BILLING') private readonly billing: ClientProxy) {}

  quote(seats: number) {
    return firstValueFrom(
      this.billing.send<{ total: number }>({ cmd: 'quote' }, { seats }).pipe(timeout(3000)),
    );
  }

  registered(userId: number) {
    this.billing.emit('user_registered', { userId });
  }
}`, notes: [
            { line: 16, text: 'send returns an Observable; nothing is sent until someone subscribes' },
            { line: 21, text: 'emit fires immediately' },
          ] },
        ] },
        { t: 'table', title: 'send or emit', head: ['', '`send`', '`emit`'], rows: [
          ['Style', 'Request and response', 'Event'],
          ['Handler', '`@MessagePattern`', '`@EventPattern`'],
          ['Caller waits', 'Yes', 'No'],
          ['Use', '"What is the price?"', '"A user registered"'],
        ] },
        { t: 'p', text: 'One app can serve HTTP and listen to a transporter at once with `app.connectMicroservice()` followed by `app.startAllMicroservices()`. This is called a **hybrid application**.' },
        { t: 'compare', left: { title: 'Modular monolith', tone: 'good', items: ['One deploy, one database, simple debugging', 'Function calls between modules', 'Transactions just work', 'The right start for most teams'] }, right: { title: 'Microservices', tone: 'neutral', items: ['Teams deploy independently', 'Scale parts separately', 'Network failures, timeouts, retries', 'No shared transaction; harder tracing and testing'] } },
        { t: 'hand', text: 'Well separated Nest modules are the cheapest preparation for microservices you may never need.' },
        { t: 'h3', text: 'Events inside one app' },
        { t: 'p', text: 'You often want decoupling without a network: "a user registered, whoever cares can react". `@nestjs/event-emitter` does that in memory. Unlike a queue, nothing is saved and nothing is retried.' },
        { t: 'code', lang: 'ts', code: `// AppModule imports: EventEmitterModule.forRoot()
this.events.emit('user.registered', { userId: user.id });   // AuthService

@Injectable()
export class WelcomeListener {
  @OnEvent('user.registered')
  async handle(event: { userId: number }) {
    await this.mail.add('welcome', event);
  }
}`, notes: [
          { line: 2, text: 'AuthService does not know who is listening' },
          { line: 6, text: 'Add more listeners without touching AuthService' },
          { line: 8, text: 'Hand anything that must not be lost to the queue' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Jobs pile up in waiting', 'Processor not registered or worker not running', 'Add to `providers`'],
          ['Users get two emails', 'Job retried, not idempotent', 'Record and check what was done'],
          ['Some users miss live updates', 'Several instances, no shared adapter', 'Socket.IO Redis adapter'],
          ['`send()` seems to do nothing', 'Observable never subscribed', '`firstValueFrom`'],
          ['One slow service hangs the others', 'No timeout', '`timeout()`, retries, fallbacks'],
        ] },
        { t: 'quiz', q: 'A registration endpoint is slow because it waits for an email provider. What is the best fix?', options: ['Remove await and ignore errors', 'Put an email job on a queue and respond immediately', 'Split the app into microservices', 'Use a WebSocket for registration'], answer: 1, why: 'A queue keeps the request fast and still retries failed emails. Dropping the await loses failures and jobs on restart.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Why use a queue instead of just not awaiting a promise?', a: 'The queue persists the job, retries it, limits concurrency and lets separate workers process it. A floating promise is lost on restart and its errors can go unnoticed.' },
          { q: '`@MessagePattern` versus `@EventPattern`?', a: 'The first handles request and response; the second handles fire-and-forget events.' },
          { q: 'How do you scale WebSockets horizontally?', a: 'Use a pub/sub adapter such as Redis so instances forward messages to each other, and sticky sessions if long-polling fallback is enabled.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'With Redis running, add the `mail` queue and make the processor throw on its first attempt (`if (job.attemptsMade === 0) throw new Error("boom")`). Correct result: the endpoint answers immediately, the failure is logged once, and about a second later the retry succeeds.' },
        { t: 'keypoints', items: [
          'Queues move slow work out of the request and retry it; jobs must be idempotent.',
          'Gateways handle open connections; authenticate them and share messages across instances.',
          'Microservices use transporters: `send` for replies, `emit` for events.',
          'Start with a modular monolith.',
        ] },
      ],
    },

    {
      id: 'deployment',
      title: 'Deploying to production',
      minutes: 13,
      part: 'Part 4 · Shipping it',
      summary: 'Build, harden, containerise, health-check and shut down cleanly.',
      blocks: [
        { t: 'p', text: '"Deploying" means running your app on a machine other people can reach, and keeping it running. A Nest app is a Node process, so everything you know about deploying Node applies. This lecture adds the Nest specific checklist.' },
        { t: 'analogy', title: 'Opening night', text: 'Rehearsal happens with the lights on and the director shouting corrections (watch mode). On opening night the set is fixed, the exits are marked, someone watches for trouble, and there is a plan for closing the curtain properly.' },
        { t: 'diagram', kind: 'flow', title: 'From code to running service', direction: 'col', steps: [
          { label: 'Push to git', tone: 'gray' },
          { label: 'CI: install, lint, test, build', tone: 'amber' },
          { label: 'Build a container image', tone: 'amber' },
          { label: 'Run database migrations', sub: 'once per release', tone: 'violet' },
          { label: 'Start new instances', sub: 'health check passes', tone: 'green' },
          { label: 'Move traffic, stop old instances', tone: 'green' },
        ] },

        { t: 'h', text: 'Build and run' },
        { t: 'code', lang: 'bash', code: `npm ci                                  # exact versions from the lock file
npm run build                           # TypeScript to dist/
NODE_ENV=production node dist/main.js   # no watch mode, no ts-node`, notes: [
          { line: 3, text: 'Never run start:dev in production' },
        ] },

        { t: 'h', text: 'Production bootstrap' },
        { t: 'code', lang: 'ts', title: 'main.ts', code: `async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: new ConsoleLogger({ json: true }),
  });
  app.use(helmet());
  app.enableCors({ origin: ['https://app.taskflow.dev'], credentials: true });
  app.set('trust proxy', 'loopback');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
await bootstrap();`, notes: [
          { line: 3, text: 'One JSON object per log line, easy for log tools to search' },
          { line: 5, text: 'Sensible security headers (npm install helmet)' },
          { line: 7, text: 'Set to your proxy’s address so client IPs are correct' },
          { line: 9, text: 'React to SIGTERM so connections close cleanly' },
          { line: 10, text: '0.0.0.0 so the container accepts outside connections' },
        ] },
        { t: 'p', text: 'Add rate limiting with `@nestjs/throttler`. Note that `ttl` is in milliseconds.' },
        { t: 'code', lang: 'ts', code: `@Module({
  imports: [ThrottlerModule.forRoot({ throttlers: [{ ttl: 60_000, limit: 100 }] })],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}`, notes: [
          { line: 2, text: '100 requests per minute per client' },
          { line: 3, text: 'Over the limit gives 429 Too Many Requests' },
        ] },

        { t: 'h', text: 'The release checklist' },
        { t: 'table', head: ['Item', 'How to confirm it'], rows: [
          ['Configuration validated', 'Remove a variable in staging: startup fails with its name'],
          ['Unknown fields rejected', 'Send `isAdmin: true`: you get 400 or it is stripped'],
          ['CORS limited', 'A request from another origin gets no allow header'],
          ['Errors hide internals', 'Force a 500: the body has no stack or SQL'],
          ['Login rate limited', 'Repeated wrong passwords end in 429'],
          ['No secrets in the image', '`docker history` and the file list show no `.env`'],
        ] },
        { t: 'h3', text: 'Trace a first deployment' },
        { t: 'steps', items: [
          { title: 'Create the database', text: 'A managed PostgreSQL gives you a connection URL. Allow access only from your app.' },
          { title: 'Set variables', text: '`DATABASE_URL`, `JWT_SECRET` (generate a fresh long random value) and `NODE_ENV=production`.' },
          { title: 'Run migrations', text: 'As a one-off or release command, before the new code serves traffic.' },
          { title: 'Deploy the image', text: 'The platform starts a container and passes `PORT`.' },
          { title: 'Verify', text: 'Call `/health/ready`, then log in and create one record. Read the logs for warnings.' },
          { title: 'Know the way back', text: 'Keep the previous image so you can roll back in minutes. A rollback restores code, not data, which is why migrations should be backward compatible.' },
        ] },
        { t: 'h', text: 'A good Dockerfile' },
        { t: 'p', text: 'A **multi-stage** build compiles in one image and copies only the result into a small final image, without TypeScript or test tools.' },
        { t: 'code', lang: 'dockerfile', title: 'Dockerfile', code: `FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
RUN npm prune --omit=dev

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]`, notes: [
          { line: 3, text: 'Copy manifests first so the install layer is cached' },
          { line: 7, text: 'Drop development dependencies' },
          { line: 12, text: 'package.json carries "type": "module" for ESM apps' },
          { line: 15, text: 'Do not run as root' },
          { line: 17, text: 'Run node directly so it receives SIGTERM itself' },
        ] },
        { t: 'code', lang: 'text', title: '.dockerignore', code: `node_modules
dist
.env*
.git
*.log` },
        { t: 'diagram', kind: 'layers', title: 'A typical production setup', layers: [
          { label: 'Load balancer', sub: 'HTTPS ends here', tone: 'amber' },
          { label: 'Two or more app containers', sub: 'identical and stateless', tone: 'green' },
          { label: 'PostgreSQL and Redis', sub: 'managed services hold the state', tone: 'violet' },
        ] },
        { t: 'p', text: '**Stateless** means an instance keeps nothing important in its own memory or disk: no sessions in a variable, no uploaded files saved locally. Then you can add, remove or replace instances freely.' },

        { t: 'h', text: 'Health checks' },
        { t: 'p', text: 'The platform needs a way to ask "are you OK?". `@nestjs/terminus` builds that endpoint.' },
        { t: 'code', lang: 'ts', code: `// npm install @nestjs/terminus ; import TerminusModule in HealthModule
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
  ) {}

  @Public(true)
  @Get('live')
  live() { return { status: 'ok' }; }

  @Public(true)
  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() => this.db.pingCheck('database')]);
  }
}`, notes: [
          { line: 9, text: 'The load balancer has no token' },
          { line: 11, text: 'Liveness: is the process responding? No dependencies' },
          { line: 17, text: 'Readiness: can it serve traffic? 503 if the database is unreachable' },
        ] },
        { t: 'table', head: ['Check', 'Question', 'On failure'], rows: [
          ['Liveness', 'Is the process stuck?', 'Restart it'],
          ['Readiness', 'Can it handle requests now?', 'Stop sending traffic, do not restart'],
        ] },

        { t: 'h', text: 'Graceful shutdown' },
        { t: 'diagram', kind: 'seq', title: 'Replacing an instance during a release', actors: ['Platform', 'Nest app', 'Database'], messages: [
          { from: 0, to: 1, text: 'SIGTERM' },
          { from: 1, to: 1, text: 'onModuleDestroy' },
          { from: 1, to: 1, text: 'finish in-flight requests' },
          { from: 1, to: 2, text: 'close connections' },
          { from: 1, to: 0, text: 'process exits', dashed: true },
        ] },
        { t: 'p', text: 'Without `enableShutdownHooks()` the lifecycle hooks never run on a signal. Put your own cleanup in `onModuleDestroy` or `onApplicationShutdown`.' },

        { t: 'h', text: 'Logs and monitoring' },
        { t: 'p', text: 'Once the app runs on a server you cannot attach a debugger. Logs, numbers and alerts are your eyes. Use Nest’s `Logger` rather than `console.log`, so every line has a level and a context.' },
        { t: 'code', lang: 'ts', code: `private readonly logger = new Logger(BookingsService.name);

this.logger.log(\`booking created id=\${booking.id} user=\${userId}\`);
this.logger.warn(\`payment slow ms=\${elapsed}\`);
this.logger.error('payment failed', error.stack);`, notes: [
          { line: 1, text: 'The class name appears on every line' },
          { line: 3, text: 'Log ids, never passwords, tokens or card numbers' },
          { line: 5, text: 'Keep the stack trace for errors' },
        ] },
        { t: 'table', title: 'What to watch', head: ['Signal', 'Alert when'], rows: [
          ['Error rate (5xx)', 'It rises above its normal level'],
          ['Latency (95th percentile)', 'Slow requests become common'],
          ['Traffic', 'A sudden drop or spike'],
          ['Saturation: CPU, memory, database connections', 'Close to the limit'],
          ['Queue length', 'Jobs arrive faster than they finish'],
        ] },
        { t: 'h', text: 'Releasing safely' },
        { t: 'p', text: 'During a release, old and new instances run side by side against **one** database. A migration that renames a column breaks the old instances at once. Do it in stages, often called **expand and contract**.' },
        { t: 'diagram', kind: 'flow', title: 'Renaming a column without downtime', steps: [
          { label: 'Add the new column', tone: 'green' },
          { label: 'Release code that writes both', tone: 'amber' },
          { label: 'Copy old data', tone: 'amber' },
          { label: 'Release code that uses only new', tone: 'amber' },
          { label: 'Drop the old column', tone: 'violet' },
        ] },
        { t: 'code', lang: 'yaml', title: '.github/workflows/ci.yml, the core of it', code: `name: ci
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build`, notes: [
          { line: 10, text: 'A clean, reproducible install' },
          { line: 13, text: 'A type error stops the release here, not in production' },
        ] },
        { t: 'h', text: 'Where to host' },
        { t: 'table', head: ['Option', 'Good for', 'Watch for'], rows: [
          ['Platform (Render, Railway, Fly.io)', 'Small teams, quick start', 'Cost at scale'],
          ['Containers (AWS ECS, Cloud Run, Kubernetes)', 'Most companies', 'More setup'],
          ['A virtual machine with PM2 or systemd', 'Simple, cheap', 'You patch and restart it'],
          ['Serverless functions', 'Spiky, light traffic', 'Cold starts; poor fit for WebSockets and workers'],
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Platform says the app never became healthy', 'Wrong port or listening on localhost only', 'Use `PORT` and `0.0.0.0`'],
          ['`Cannot find module dist/main.js`', 'Entry ended up in `dist/src/main.js`', 'Exclude stray `.ts` files from the build or adjust the path'],
          ['Errors right after release: column missing', 'Migrations not run', 'Run them as a release step'],
          ['Everyone shares one rate limit', 'Proxy IP seen as client', 'Configure `trust proxy`'],
          ['Requests fail during every deploy', 'No graceful shutdown or readiness check', 'Add both'],
        ] },
        { t: 'quiz', q: 'Why run `node dist/main.js` rather than `npm run start:dev` in production?', options: ['The dev command watches files, uses more memory and compiles at runtime', 'npm cannot run in Linux', 'start:dev disables HTTPS', 'There is no difference'], answer: 0, why: 'Production runs the compiled output only. Watch mode is a development convenience.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How do you prepare a Nest app for production?', a: 'Compiled build, validated configuration, security headers, CORS allow list, validation, rate limiting, structured logs, health checks, shutdown hooks, migrations and monitoring.' },
          { q: 'What does stateless mean and why care?', a: 'Instances hold no important local data, so any instance can serve any request and you can scale horizontally.' },
          { q: 'Why a multi-stage Docker build?', a: 'A smaller image with fewer tools: faster to ship and less to attack.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build the image and run it with your environment variables, then stop the database. Correct result: `/health/live` still returns 200, `/health/ready` returns 503, and `docker stop` ends the container quickly instead of waiting ten seconds to be killed.' },
        { t: 'keypoints', items: [
          'Build once, run `node dist/main.js`, configure through the environment.',
          'Harden: helmet, CORS, validation, rate limits.',
          'Multi-stage Docker, non-root user, stateless instances.',
          'Liveness and readiness are different checks.',
          'Enable shutdown hooks and run migrations as a release step.',
        ] },
      ],
    },

    {
      id: 'interview-round',
      title: 'NestJS interview round',
      minutes: 13,
      part: 'Part 5 · Interview',
      summary: 'How to answer, the questions asked most, debugging scenarios and a design exercise.',
      blocks: [
        { t: 'p', text: 'Nest interviews rarely ask you to recite decorators. They check three things: do you understand ==what the framework does for you==, can you **place code correctly**, and can you **debug** when it does not behave.' },
        { t: 'analogy', title: 'A driving test', text: 'The examiner does not ask you to name engine parts. They watch where you look, what you do first, and how you react when something unexpected happens. Narrate your reasoning the same way.' },
        { t: 'steps', items: [
          { title: 'One sentence definition', text: '"A guard decides whether a request may continue."' },
          { title: 'Where it sits', text: '"It runs after middleware and before interceptors and pipes."' },
          { title: 'A real use', text: '"We used a global JWT guard with a public decorator."' },
          { title: 'A trade-off or trap', text: '"Registering it with `APP_GUARD` allows injection; `useGlobalGuards` does not."' },
        ] },
        { t: 'diagram', kind: 'tree', title: 'Your map of the subject', root: { label: 'NestJS', children: [
          { label: 'Structure', children: [{ label: 'Modules' }, { label: 'Controllers' }, { label: 'Providers and DI' }] },
          { label: 'Request path', children: [{ label: 'Middleware, guards' }, { label: 'Interceptors, pipes' }, { label: 'Filters' }] },
          { label: 'Real app', children: [{ label: 'Config, database' }, { label: 'Auth' }, { label: 'Testing, deploy' }] },
        ] } },

        { t: 'h', text: 'Fundamentals' },
        { t: 'qa', items: [
          { q: 'What is NestJS and how does it relate to Express?', a: 'A TypeScript framework that adds architecture and dependency injection on top of an HTTP adapter, Express by default or Fastify.' },
          { q: 'Walk me through what happens at startup.', a: 'Nest scans modules from the root, builds the dependency graph, instantiates providers and controllers, runs init lifecycle hooks, maps routes and listens.' },
          { q: 'What is inversion of control?', a: 'The framework, not your class, creates and supplies dependencies.' },
          { q: 'What are the injection scopes?', a: 'Singleton (default), request and transient. Request scope costs performance and spreads to dependants.' },
          { q: 'What are lifecycle hooks?', a: '`onModuleInit`, `onApplicationBootstrap`, `onModuleDestroy`, `beforeApplicationShutdown`, `onApplicationShutdown`. Shutdown hooks on signals need `enableShutdownHooks()`.' },
        ] },
        { t: 'h', text: 'Request handling and data' },
        { t: 'qa', items: [
          { q: 'Order of the request lifecycle?', a: 'Middleware, guards, interceptors, pipes, handler, interceptors in reverse, response. Exception filters handle throws.' },
          { q: 'How do you validate input?', a: 'DTO classes with class-validator and a global `ValidationPipe` using `whitelist` and `transform`, or Standard Schema validation in Nest 12.' },
          { q: 'How would you give every response the same shape?', a: 'An interceptor with `map` for success and an exception filter for errors.' },
          { q: 'How do you avoid N+1 queries?', a: 'Load relations with a join or batch by ids, and check the SQL log.' },
          { q: 'How do you handle transactions?', a: '`dataSource.transaction` in TypeORM or `$transaction` in Prisma, using the provided manager or client for every query inside.' },
        ] },
        { t: 'table', title: 'Pairs interviewers like to contrast', head: ['Pair', 'The one line difference'], rows: [
          ['Middleware vs guard', 'A guard knows which handler will run'],
          ['Guard vs interceptor', 'Decide versus wrap'],
          ['Pipe vs filter', 'Before the handler on input versus after a throw'],
          ['`providers` vs `exports`', 'What I own versus what I share'],
          ['`useClass` vs `useExisting`', 'New instance versus alias'],
          ['`send` vs `emit`', 'Reply expected or not'],
          ['401 vs 403', 'Unknown caller versus not permitted'],
        ] },

        { t: 'h', text: 'Architecture and testing' },
        { t: 'qa', items: [
          { q: 'How do you structure a large Nest application?', a: 'One module per business area with a small exported surface, shared infrastructure modules, thin controllers, rules in services, and no circular imports.' },
          { q: 'Why is a Nest service easy to unit test?', a: 'Dependencies arrive through the constructor, so a test supplies fakes directly or through `Test.createTestingModule`.' },
          { q: 'What is a dynamic module and where have you used one?', a: 'A module configured by a static method such as `forRoot` or `registerAsync`. Typical uses: configuration, database, JWT and queues.' },
          { q: 'When would you choose microservices?', a: 'When teams need to deploy and scale parts independently and can handle the network failures, data consistency and operations that come with it. Otherwise a modular monolith.' },
          { q: 'What are the downsides of NestJS?', a: 'More concepts and boilerplate than Express, reliance on decorators and metadata, and a DI container that can hide wiring from newcomers. For a tiny service that cost may not pay off.' },
        ] },
        { t: 'h', text: 'Debugging scenarios' },
        { t: 'table', head: ['Interviewer says', 'You check'], rows: [
          ['"App fails: cannot resolve dependencies"', 'Class, index and module in the message; provide, export, import; interface or circular import'],
          ['"Validation does nothing"', 'Pipe registered? DTO a class? Imported with `import type`, which erases it?'],
          ['"A request hangs"', '`next()` missing in middleware, or `@Res()` without a reply'],
          ['"Users sometimes see others’ data"', 'Per-request state stored in a singleton; missing owner filter'],
          ['"Memory and latency rose after a change"', 'Request-scoped provider high in the dependency chain'],
          ['"Works locally, fails in production"', 'Environment variables, migrations, port binding'],
        ] },
        { t: 'code', lang: 'ts', title: 'Find three bugs', code: `@Controller('orders')
export class OrdersController {
  private currentUser: number;

  constructor(private readonly orders: OrdersService) {}

  @Get(':id')
  findOne(@Param('id') id: number, @Req() req, @Res() res) {
    this.currentUser = req.user.sub;
    return this.orders.find(id, this.currentUser);
  }
}` },
        { t: 'callout', kind: 'interview', title: 'Answer', text: 'Line 3 and 9: request data stored on a shared singleton. Line 8: `id` is a string at runtime without `ParseIntPipe` (or a global `transform`). Line 8: `@Res()` without `passthrough`, so the returned value is never sent and the request hangs.' },

        { t: 'h', text: 'A live coding task' },
        { t: 'p', text: '"Write a decorator and guard so that a route can be limited to certain subscription plans." This is the roles pattern in new clothes. Say your steps first: a metadata decorator, a guard reading it, the user set by an earlier auth guard, and the right status code.' },
        { t: 'code', lang: 'ts', code: `export const Plans = Reflector.createDecorator<string[]>();

@Injectable()
export class PlanGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const allowed = this.reflector.getAllAndOverride(Plans, [ctx.getHandler(), ctx.getClass()]);
    if (!allowed) return true;

    const { user } = ctx.switchToHttp().getRequest();
    if (!user) throw new UnauthorizedException();
    if (!allowed.includes(user.plan)) {
      throw new ForbiddenException('Upgrade your plan to use this');
    }
    return true;
  }
}`, notes: [
          { line: 9, text: 'Routes without the label stay unrestricted' },
          { line: 12, text: '401: we do not know the caller' },
          { line: 14, text: '403 with a message the client can show' },
        ] },
        { t: 'p', text: 'Follow-ups to expect: how would you test it (a fake reflector and context), where do you register it (`APP_GUARD` after the auth guard), and what if the plan changes while the token is still valid (look the plan up, or accept the delay until the token expires).' },
        { t: 'h', text: 'Experience questions' },
        { t: 'table', head: ['Question', 'A strong answer mentions'], rows: [
          ['"How did you structure your project?"', 'Feature modules, what is shared, what you would change'],
          ['"Tell me about a hard bug."', 'The symptom, how you narrowed it down, the root cause, the prevention'],
          ['"How do you keep an API from breaking clients?"', 'Additive changes, versioning, e2e tests'],
          ['"An endpoint is slow. What do you do?"', 'Measure first, then queries, indexes, N+1, caching, queues'],
          ['"Why Nest and not plain Express here?"', 'Team size, consistency, testing, and the cost in learning and boilerplate'],
        ] },
        { t: 'h', text: 'A design exercise' },
        { t: 'p', text: '"Design the backend for a ticket booking service in Nest." Say your plan in this order and you will sound organised.' },
        { t: 'diagram', kind: 'graph', title: 'Sketch to draw', nodes: [
          { id: 'api', label: 'API: events, bookings, auth', x: 45, y: 12, tone: 'amber' },
          { id: 'db', label: 'PostgreSQL', x: 12, y: 55, tone: 'violet' },
          { id: 'q', label: 'Redis queue', x: 80, y: 55, tone: 'gray' },
          { id: 'w', label: 'Worker: mail, expiry', x: 80, y: 90, tone: 'green' },
        ], edges: [
          { from: 'api', to: 'db', label: 'transaction', directed: true },
          { from: 'api', to: 'q', label: 'jobs', directed: true },
          { from: 'q', to: 'w', directed: true },
        ] },
        { t: 'list', ordered: true, items: [
          'Modules: `AuthModule`, `UsersModule`, `EventsModule`, `BookingsModule`.',
          'Entities and constraints: a unique key on (event, seat) so two people cannot book one seat.',
          'Endpoints with DTOs, global validation, JWT guard, admin role for creating events.',
          'Booking in a transaction; translate the unique violation into 409.',
          'Queue for confirmation email and for releasing unpaid holds.',
          'Tests for the double booking case; health checks, logs and rate limits.',
        ] },
        { t: 'quiz', q: 'Two users book the last seat at the same instant. What reliably prevents a double booking?', options: ['An if statement that checks first', 'A unique constraint or row lock in the database', 'A singleton service', 'A ValidationPipe'], answer: 1, why: 'Two requests can both pass a check before either writes. Only the database can enforce it across all instances.' },
        { t: 'quiz', q: 'A custom guard needs `UsersService`. How should it be registered globally?', options: ['app.useGlobalGuards(new UsersGuard())', '{ provide: APP_GUARD, useClass: UsersGuard } in a module that can see UsersService', 'In main.ts with app.use', 'As an exception filter'], answer: 1, why: 'The APP_GUARD form lets the container create the guard and inject its dependencies.' },
        { t: 'table', title: 'Facts that show you are current', head: ['Topic', 'Say'], rows: [
          ['Version', 'NestJS 12: packages ship as ES modules; new projects default to ESM with Vitest'],
          ['Validation', 'Standard Schema support alongside class-validator'],
          ['Platform', 'Express 5 by default since Nest 11, so wildcards are named'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Set a 5 minute timer and explain the request lifecycle and dependency injection aloud, with one example each. A correct attempt names the order without notes, gives a token example, and mentions one mistake you personally made.' },
        { t: 'hand', text: '"I have not used that, but here is how I would find out" is a perfectly good answer. Inventing an API is not.' },
        { t: 'keypoints', items: [
          'Answer with definition, place, use and trade-off.',
          'Know the lifecycle order and the DI error by heart.',
          'Explain bugs through singletons, runtime types and module visibility.',
          'In design questions, cover constraints, transactions and background work.',
        ] },
      ],
    },
  ],
};
