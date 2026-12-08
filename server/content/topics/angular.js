export default {
  id: 'angular', title: 'Angular', icon: 'angular', color: '#b83a2e', desc: 'The batteries-included framework used across enterprises.', level: 'Beginner to Advanced',
  lectures: [
{
  id: 'setup-and-cli', title: 'Setup and the Angular CLI', minutes: 15, part: 'Part 1 · Getting started',
  summary: 'What Angular gives you, how to create a project, and what every generated file is for.',
  blocks: [
    { t: 'h', text: 'What is Angular?' },
    { t: 'p', text: "You already know HTML, CSS, JavaScript and TypeScript. **Angular** is a framework from Google for building web applications with them. The elements the browser builds from your HTML are called the **DOM**. In plain JavaScript you update the DOM yourself. In Angular you describe the screen for your data, and Angular keeps the DOM in step." },
    { t: 'p', text: "A **library** is code you call when you need it. A **framework** gives you the structure and calls your code. Angular is a framework: page navigation, forms, server requests and testing support all come from the same team and are released together. That is why people call it batteries included." },
    { t: 'table', title: 'What comes in the box', head: ['Need', 'Angular answer', 'Lecture topic'], rows: [['Build screens', 'Components and templates', 'Components'], ['Keep the screen up to date', 'Linking your data to the page', 'Binding'], ['Share logic', 'Services: classes many screens use', 'Services'], ['Several pages', 'Router', 'Routing'], ['User input', 'Forms', 'Forms'], ['Talk to a server', 'HttpClient', 'HTTP'], ['Check your work', 'Testing tools', 'Testing']] },
    { t: 'p', text: "Most Angular apps are **single page applications** (SPA): the browser loads one HTML page, and JavaScript swaps the content as the user moves around, without full page reloads." },
    { t: 'analogy', title: 'In real life', text: "A library is a box of good tools you pick from. A framework is a furnished office with a floor plan. You lose a little freedom, but a new colleague can walk in and know where everything is. Large teams value that a lot." },
    { t: 'hand', text: "Old tutorials online talk about AngularJS or NgModules. AngularJS is a different, retired framework. For this course, follow current Angular only." },

    { t: 'h', text: 'Install the tools' },
    { t: 'p', text: "This course uses **Angular 22**. You need **Node.js**, the program that runs JavaScript outside the browser. It comes with **npm**, which downloads packages. Angular 22 needs Node 22.22.3 or newer in the 22 line, 24.15.0 or newer in the 24 line, or 26. It also needs TypeScript 6, which the project installs for you." },
    { t: 'p', text: "The **Angular CLI** (command line interface) is the `ng` command. It creates projects, generates files, runs a development server, runs tests and builds the app for release." },
    { t: 'code', lang: 'bash', title: 'terminal', code: `node -v
npm install -g @angular/cli
ng version
ng new shop-app --style=css --ssr=false
cd shop-app
ng serve --open`, notes: [{ line: 1, text: "Check your Node version before anything else. A wrong version is the most common setup error." }, { line: 2, text: "-g installs the ng command for your whole machine" }, { line: 4, text: "Creates the project. --ssr=false means pages are drawn in the browser, which is simplest while learning." }, { line: 6, text: "Starts a local server at http://localhost:4200 and reloads when you save" }] },
    { t: 'p', text: "`ng new` may ask a few questions, such as which AI tool setup you want. The defaults are fine. **SSR** (server-side rendering), which the flag turned off, means the server draws the first page. You will meet it again in the deployment lecture." },

    { t: 'h', text: 'The project, file by file' },
    { t: 'diagram', kind: 'tree', title: 'The files that matter', root: { label: 'shop-app/', children: [{ label: 'angular.json', sub: 'build and serve settings' }, { label: 'package.json', sub: 'packages and scripts' }, { label: 'public/', sub: 'images, favicon' }, { label: 'src/', sub: 'your code', tone: 'green', children: [{ label: 'index.html', sub: 'has <app-root>', tone: 'amber' }, { label: 'main.ts', sub: 'starts the app', tone: 'red' }, { label: 'styles.css', sub: 'global styles' }, { label: 'app/', sub: 'features', tone: 'cyan', children: [{ label: 'app.ts' }, { label: 'app.html' }, { label: 'app.config.ts' }, { label: 'app.routes.ts' }] }] }] } },
    { t: 'p', text: "A **component** is one piece of the screen: a TypeScript class plus the HTML it controls. `App` is the top component, and everything else sits inside it. Starting the app with that top component is called **bootstrapping**." },
    { t: 'code', lang: 'ts', title: 'src/main.ts', code: `import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));`, notes: [{ line: 2, text: "App-wide settings live in a separate file" }, { line: 3, text: "The root component class" }, { line: 5, text: "Find the root component's tag in index.html and draw App inside it" }, { line: 6, text: "If startup fails, you see why in the browser console" }] },
    { t: 'code', lang: 'ts', title: 'src/app/app.config.ts', code: `import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
  ],
};`, notes: [{ line: 6, text: "providers is the list of features and shared objects the whole app can use" }, { line: 7, text: "Reports errors that nothing else caught to Angular's error handler" }, { line: 8, text: "Turns on page navigation. The routes array starts empty." }] },
    { t: 'diagram', kind: 'flow', title: 'What happens on page load', direction: 'row', steps: [{ label: 'index.html', sub: '<app-root>', tone: 'amber' }, { label: 'main.ts', sub: 'bootstrap', tone: 'red' }, { label: 'appConfig', sub: 'providers', tone: 'gray' }, { label: 'App', sub: 'template drawn', tone: 'green' }], edges: ['loads', 'reads', 'creates'] },

    { t: 'h3', text: 'Your first change, traced' },
    { t: 'p', text: 'Open `src/app/app.ts` and replace the generated component with this small one. `ng new` writes a long welcome page in `app.html`, which you can delete. Then watch the browser while you save.' },
    { t: 'code', lang: 'ts', title: 'src/app/app.ts', code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h1>{{ title() }}</h1>
    <button (click)="rename()">Rename</button>
  \`,
})
export class App {
  protected readonly title = signal('shop-app');

  protected rename() {
    this.title.set('My first shop');
  }
}`, notes: [{ line: 4, text: 'The tag that appears in index.html.' }, { line: 6, text: 'Double braces show a value from the class.' }, { line: 7, text: '(click) runs a method when the button is pressed.' }, { line: 11, text: 'A signal is a value Angular watches. Read it as title(). It has its own lecture.' }, { line: 14, text: 'Changing it redraws the heading.' }] },
    { t: 'diagram', kind: 'seq', title: 'What happens when you save the file', actors: ['Editor', 'ng serve', 'Browser'], messages: [{ from: 0, to: 1, text: 'file changed' }, { from: 1, to: 1, text: 'compile TypeScript and template' }, { from: 1, to: 2, text: 'send the new code', dashed: true }, { from: 2, to: 2, text: 'update or reload the page' }], caption: 'If compiling fails, nothing is sent. The terminal shows the error and the browser keeps the old version or shows an error overlay.' },
    { t: 'table', title: 'The three settings files', head: ['File', 'You change it when', 'Example'], rows: [['`package.json`', 'adding a package or a script', '`npm start` runs `ng serve`'], ['`angular.json`', 'changing how the app is built or served', 'global styles, size budgets, dev proxy'], ['`tsconfig.json`', 'changing TypeScript rules', 'strictness settings, on by default']] },
    { t: 'h', text: 'Let the CLI write the boilerplate' },
    { t: 'p', text: "**Boilerplate** means the repeated starter code every new file needs. `ng generate` (short: `ng g`) writes it for you with the right names." },
    { t: 'code', lang: 'bash', title: 'Commands you will use daily', code: `ng g component product-card
ng g service cart
ng g interface models/product
ng g component admin/report --dry-run
ng test
ng build`, notes: [{ line: 1, text: "Creates product-card/ with .ts, .html, .css and .spec.ts. The class is ProductCard." }, { line: 2, text: "A service holds logic shared between components. You will learn it later." }, { line: 4, text: "--dry-run prints what would be created and writes nothing" }, { line: 5, text: "Runs the unit tests" }, { line: 6, text: "Produces optimized files for release in dist/" }] },
    { t: 'callout', kind: 'info', title: 'File names changed in recent versions', text: "New projects use short names such as `app.ts` and `product-card.ts`. Older projects use `app.component.ts` and classes like `AppComponent`. Both work. At work, follow whatever the codebase already does." },
    { t: 'hand', text: "Use ng g even when copying a file looks faster. Hand-copied components carry old selectors and half-edited names." },
    { t: 'h3', text: 'Development and production are different runs' },
    { t: 'table', title: 'serve against build', head: ['', '`ng serve`', '`ng build`'], rows: [['Output', 'kept in memory', 'files in `dist/`'], ['Optimised', 'no, quick to rebuild', 'yes, small files'], ['Reloads on save', 'yes', 'no'], ['Used by', 'you, while coding', 'real visitors']] },
    { t: 'p', text: 'To add a library that knows about Angular, use `ng add`, for example `ng add @angular/material`. It installs the package and also edits the settings files for you. A plain `npm install` only downloads.' },
    {"t":"h","text":"When setup goes wrong"},
    {"t":"p","text":"Almost every first-day problem is about versions, folders or ports, not about Angular itself. Read the first error line in the terminal, because the later lines are usually consequences of it. Then match it against this list."},
    {"t":"table","title":"First-day problems","head":["What you see","Likely cause","What to do"],"rows":[["`ng: command not found`","The CLI is not installed globally, or the terminal was opened before installing","Open a new terminal, or run `npx @angular/cli` inside the project"],["A message that your Node version is not supported","Node is older than Angular 22 allows","Install a supported LTS (long-term support) release of Node"],["Port 4200 is already in use","Another `ng serve` is still running","Stop it, or run `ng serve --port 4300`"],["`ng` says you are not in a workspace","You are outside the project folder","`cd` into the folder that holds `angular.json`"],["The page does not change after saving","A compile error stopped the rebuild","Look at the terminal, not only the browser"]]},
    {"t":"p","text":"One habit helps a lot: run `ng version` inside the project. It prints the versions that project really uses, which may differ from your global CLI. Share that output when you ask a teammate for help."},
    { t: 'quiz', q: "In an Angular project, which file starts the application by calling bootstrapApplication?", options: ['`angular.json`', '`app.routes.ts`', '`main.ts`', '`styles.css`'], answer: 2, why: "`main.ts` calls `bootstrapApplication` with the root component and the app configuration. `angular.json` only holds tool settings." },
    { t: 'quiz', q: "What does `ng serve` do in an Angular project?", options: ['Builds the app and runs a local development server that reloads on changes', 'Publishes the app to a hosting provider', 'Runs the unit tests once', 'Upgrades Angular to the newest version'], answer: 0, why: "`ng serve` is for development. Release files come from `ng build`, tests from `ng test`, upgrades from `ng update`." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create a project, change the heading as above, then run `ng g component product-card` and show `<app-product-card />` under the button (you must import `ProductCard` in `app.ts`; the next lecture explains why). It is correct when the page shows your heading, the button renames it without a reload, and the text "product-card works!" appears.' },
    { t: 'qa', items: [
      { q: "How is a framework like Angular different from a UI library?", a: "A library is called by your code and usually solves one problem. A framework sets the structure and calls your code. Angular ships page navigation, forms, server requests and testing support as one versioned set, so teams do not have to choose and combine them." },
      { q: "What is the Angular CLI used for?", a: "Creating projects (`ng new`), generating components and services (`ng g`), running the development server (`ng serve`), testing (`ng test`), building (`ng build`) and upgrading (`ng update`)." },
      { q: "What happens when an Angular application starts?", a: "The browser loads `index.html` and the JavaScript bundle. `main.ts` calls `bootstrapApplication` with the root component and an `ApplicationConfig`. Angular sets up the app-wide features listed there, creates the root component and renders it into its tag in the page." },
    ] },
    { t: 'keypoints', items: ['Angular is a full framework in TypeScript: screens, navigation, forms, HTTP and testing.', 'Check your Node version first. The `ng` command comes from `@angular/cli`.', '`main.ts` bootstraps the root component with `app.config.ts`.', '`ng g` creates files, `ng serve` develops, `ng build` releases.'] },
  ],
},
{
  id: 'components-templates', title: 'Components and Templates', minutes: 16, part: 'Part 2 · Components',
  summary: 'The building block of every Angular screen: a class, a template, styles and a list of what it uses.',
  blocks: [
    { t: 'h', text: 'Anatomy of a component' },
    { t: 'p', text: "A component has a **class** (data and behaviour), a **template** (the HTML it draws) and optional **styles**. Angular learns how these fit together from a **decorator**: a TypeScript label starting with `@`, placed on a class, that attaches extra information to it. The component decorator is `@Component`." },
    { t: 'code', lang: 'ts', title: 'src/app/product-card/product-card.ts', code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  protected name = 'Mechanical keyboard';
  protected price = 2499;
}`, notes: [{ line: 3, text: "The decorator turns an ordinary class into a component" }, { line: 4, text: "The custom HTML tag for this component. The app- prefix avoids clashing with real tags." }, { line: 5, text: "Where the template lives" }, { line: 6, text: "Styles that apply only to this component" }, { line: 9, text: "protected: the template can read it, outside code should not" }] },
    { t: 'code', lang: 'html', title: 'src/app/product-card/product-card.html', code: `<article class="card">
  <h2>{{ name }}</h2>
  <p>Price: {{ price }} rupees</p>
</article>`, notes: [{ line: 2, text: "Double curly braces print a class field. This is called interpolation." }, { line: 3, text: "Text and values can sit side by side" }], output: "Mechanical keyboard\nPrice: 2499 rupees" },
    { t: 'diagram', kind: 'flow', title: 'One component, three files', direction: 'row', steps: [{ label: 'Class', sub: 'name, price', tone: 'red' }, { label: 'Template', sub: '{{ name }}', tone: 'amber' }, { label: 'DOM', sub: '<h2>...</h2>', tone: 'green' }], edges: ['data read by', 'Angular renders'] },
    { t: 'hand', text: "Read the template as a view of the class. If a name appears in curly braces, you should be able to point at it in the class." },

    { t: 'h3', text: 'What Angular does with a template' },
    { t: 'p', text: 'Your HTML is never handed to the browser as it is. At build time the Angular compiler turns each template into JavaScript instructions. That is why a typo in a field name fails the build instead of showing a blank spot.' },
    { t: 'diagram', kind: 'flow', title: 'The two jobs of a compiled template', steps: [{ label: 'Create (once)', sub: 'make the h2 and p elements', tone: 'gray' }, { label: 'Fill', sub: 'write name and price into them', tone: 'violet' }, { label: 'Something changes', sub: 'Angular is notified', tone: 'amber' }, { label: 'Update', sub: 'rewrite only the text that differs', tone: 'green' }], caption: 'The elements are not rebuilt on every change. Only the changed values are written.' },
    { t: 'h', text: 'Using one component inside another' },
    { t: 'p', text: "Writing `<app-product-card />` in another template is not enough. The other component must list `ProductCard` in its `imports`. Components that declare their own dependencies like this are called **standalone**, and it is the default in current Angular. Older apps grouped components into **NgModules** instead, and you will still meet them in legacy code." },
    { t: 'code', lang: 'ts', title: 'src/app/app.ts', code: `import { Component } from '@angular/core';
import { ProductCard } from './product-card/product-card';

@Component({
  selector: 'app-root',
  imports: [ProductCard],
  template: \`
    <h1>Shop</h1>
    <app-product-card />
    <app-product-card />
  \`,
})
export class App {}`, notes: [{ line: 2, text: "The normal TypeScript import brings the class into this file" }, { line: 6, text: "The Angular imports array tells the template it may use that tag. You need both." }, { line: 7, text: "template holds inline HTML. Use templateUrl once it grows." }, { line: 9, text: "Each tag creates a separate ProductCard object with its own data" }] },
    { t: 'diagram', kind: 'tree', title: 'A screen is a tree of components', root: { label: 'App', tone: 'red', children: [{ label: 'Header', children: [{ label: 'CartBadge' }] }, { label: 'ProductList', tone: 'amber', children: [{ label: 'ProductCard', tone: 'green' }, { label: 'ProductCard', tone: 'green' }] }, { label: 'Footer' }] } },
    { t: 'callout', kind: 'mistake', title: 'is not a known element', text: "The error `'app-product-card' is not a known element` nearly always means you forgot to add the class to `imports` of the component whose template uses it." },
    { t: 'analogy', title: 'In real life', text: "A component is like a form template in an office. The blank design exists once. Every time you use it you get a separate sheet that can hold different answers." },

    { t: 'h', text: 'Styles stay inside' },
    { t: 'p', text: "CSS in a component's style file affects only that component's template. Angular adds a hidden attribute to the elements and rewrites your selectors to match it. This is called **view encapsulation**." },
    { t: 'table', title: 'Where styles go', head: ['Place', 'Affects', 'Use for'], rows: [['`src/styles.css`', 'Whole app', 'Resets, fonts, theme variables'], ['Component CSS', 'This component only', 'Almost everything else'], ['`:host { }`', "The component's own tag", 'Layout of the component itself'], ['CSS variables', 'Pass down into children', 'Theming without breaking encapsulation']] },
    { t: 'code', lang: 'css', title: 'product-card.css', code: `:host {
  display: block;
}

.card {
  border: 1px solid #ddd;
  padding: 1rem;
}`, notes: [{ line: 1, text: ":host means the app-product-card element itself" }, { line: 2, text: "Custom tags are inline by default, which surprises people during layout" }, { line: 5, text: "Another component's .card is not touched" }] },

    { t: 'h3', text: 'Settings on the component tag itself' },
    { t: 'p', text: 'Sometimes the class or attribute belongs on the outer tag, such as `app-stock-badge`, not on something inside the template. The `host` property of `@Component` sets it.' },
    { t: 'code', lang: 'ts', title: 'host bindings', code: `@Component({
  selector: 'app-alert',
  template: \`<ng-content />\`,
  host: {
    role: 'alert',
    '[class.urgent]': 'urgent()',
  },
})
export class Alert {
  readonly urgent = input(false);
}`, notes: [{ line: 3, text: 'ng-content shows whatever the parent puts between the tags. Covered in the communication lecture.' }, { line: 5, text: 'A fixed attribute on <app-alert>.' }, { line: 6, text: 'A class that follows a value, on the host element.' }] },
    { t: 'h', text: 'Pipes: format at the last moment' },
    { t: 'p', text: "A **pipe** transforms a value for display using the `|` character. The data stays unchanged. Pipes also go in the `imports` array." },
    { t: 'code', lang: 'ts', title: 'invoice-line.ts', code: `import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-invoice-line',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe],
  template: \`
    <p>{{ code | uppercase }}</p>
    <p>{{ total | currency: 'INR' }}</p>
    <p>{{ paidOn | date: 'd MMM y' }}</p>
  \`,
})
export class InvoiceLine {
  protected code = 'inv-104';
  protected total = 2499;
  protected paidOn = new Date(2026, 11, 7);
}`, notes: [{ line: 6, text: "Each pipe is imported like a component" }, { line: 9, text: "Text after the colon is an argument to the pipe" }, { line: 16, text: "Months start at 0, so 11 is December" }], output: "INV-104\n₹2,499.00\n7 Dec 2026" },
    { t: 'hand', text: "Format in the template, store raw values in the class. A price saved as a formatted string cannot be added up later." },
    { t: 'h3', text: 'A card with a little behaviour' },
    { t: 'code', lang: 'ts', title: 'stock-badge.ts', code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-stock-badge',
  template: \`
    <p [class.low]="left() < 3">{{ message() }}</p>
    <button (click)="sell()">Sell one</button>
  \`,
  styles: \`.low { color: crimson; }\`,
})
export class StockBadge {
  protected readonly left = signal(4);

  protected message() {
    return this.left() === 0 ? 'Sold out' : this.left() + ' left';
  }

  protected sell() {
    this.left.update((n) => Math.max(0, n - 1));
  }
}`, notes: [{ line: 6, text: 'Adds the class "low" while fewer than 3 remain. Binding syntax is the next lecture.' }, { line: 9, text: 'Small styles can live beside the template.' }, { line: 12, text: 'The data. signal makes changes visible to Angular.' }, { line: 20, text: 'update calculates the new value from the old one; it never goes below 0.' }] },
    { t: 'table', title: 'Walkthrough: three clicks', head: ['Click', 'left()', 'Text', 'Red?'], rows: [['start', '4', '4 left', 'no'], ['1', '3', '3 left', 'no'], ['2', '2', '2 left', 'yes'], ['4', '0', 'Sold out', 'yes']] },
    {"t":"h","text":"Deciding where one component ends"},
    {"t":"p","text":"Beginners often put a whole page into one component. It works, and then the file reaches four hundred lines and nobody wants to touch it. Split when a part of the screen repeats, when it has its own state or behaviour, or when you can give it a clear name such as `OrderSummary`. Do not split every heading and paragraph, because each extra component is another file to open while reading."},
    {"t":"table","title":"Signs to split or keep together","head":["Situation","Choice"],"rows":[["The same card appears in three places","Make a component"],["A block has its own button logic and data","Make a component"],["The template needs scrolling to understand","Split by screen area"],["Two lines of markup used once","Keep them inline"],["Only the formatting of a value repeats","Use a pipe, not a component"]]},
    {"t":"p","text":"Name components after what they show in the business, not after how they look. `InvoiceTable` stays correct after a redesign. `BlueBox` does not. Keep each feature in its own folder, so the component, its template, styles and test sit side by side."},
    { t: 'quiz', q: "An Angular template uses `<app-user-badge />` and the build says it is not a known element. What is the usual fix?", options: ['Rename the selector to a single word', 'Add the UserBadge class to the `imports` array of the component using it', 'Add the tag to `index.html`', 'Move the styles to `styles.css`'], answer: 1, why: "A standalone component can only use what is listed in its own `imports`. A TypeScript import at the top of the file alone is not enough." },
    { t: 'quiz', q: "A style `h2 { color: red; }` is written in one Angular component's own CSS file. Which headings turn red with default settings?", options: ['Every `h2` in the application', 'The `h2` elements in all child components too', 'No headings, because tag selectors are not allowed', "Only the `h2` elements in that component's own template"], answer: 3, why: "View encapsulation scopes component styles to that component's template. Child components have their own scope." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`Property \'nme\' does not exist`', 'typo in the template', 'match the class field'], ['`{{ price | currency }}` fails to build', '`CurrencyPipe` not in `imports`', 'add it'], ['The tag shows nothing at all', 'template path or selector wrong', 'check `templateUrl` and the tag name'], ['Width on the component tag has no effect', 'custom elements are inline', '`:host { display: block; }`'], ['Styles do not reach a child component', 'view encapsulation', 'style inside the child, or pass a CSS variable']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make a `ProfileCard` with a name, a role and a joining date shown with the `date` pipe, and use it three times in `App`. It is correct when three cards appear, a `border` rule in the card CSS affects only the cards, and DevTools shows an `app-profile-card` element wrapping each one.' },
    { t: 'qa', items: [
      { q: "What is a standalone component in Angular?", a: "A component that declares its own template dependencies in its `imports` array instead of being declared in an NgModule. It is the default in current Angular, and you no longer need to write `standalone: true`." },
      { q: "How does Angular keep component styles from leaking?", a: "By default it uses emulated view encapsulation. It adds unique attributes to the component's elements and rewrites the CSS selectors to include them. `ViewEncapsulation.None` turns it off, and `ShadowDom` uses the browser's native isolation." },
      { q: "What is a pipe?", a: "A template transformation written as `value | name:argument`. It changes how a value is shown without changing the value. Pure pipes, the default, run again only when their input or arguments change." },
    ] },
    { t: 'keypoints', items: ['A component is a class plus template plus styles, joined by `@Component`.', 'List every component and pipe a template uses in `imports`.', 'Component CSS is scoped. `:host` styles the component tag.', 'Pipes format values for display only.'] },
  ],
},
{
  id: 'data-binding-control-flow', title: 'Data Binding and Control Flow', minutes: 16, part: 'Part 2 · Components',
  summary: 'Connect the class and the template in both directions, then show, hide and repeat with @if, @for and @switch.',
  blocks: [
    { t: 'h', text: 'Binding: the wiring between class and template' },
    { t: 'p', text: "**Data binding** keeps a part of the template connected to your class. The kind of brackets tells you which way the data travels." },
    { t: 'table', title: 'The binding cheat sheet', head: ['Syntax', 'Name', 'Direction', 'Example'], rows: [['`{{ }}`', 'Interpolation', 'Class to screen', '`{{ title }}`'], ['`[x]`', 'Property binding', 'Class to element', '`[disabled]="isSaving"`'], ['`(x)`', 'Event binding', 'Element to class', '`(click)="save()"`'], ['`[(x)]`', 'Two-way binding', 'Both', '`[(ngModel)]="name"`'], ['`[attr.x]`', 'Attribute binding', 'Class to attribute', '`[attr.aria-label]="label"`'], ['`[class.x]`', 'Class binding', 'Class to CSS class', '`[class.active]="isOn"`']] },
    { t: 'diagram', kind: 'graph', title: 'Which way data moves', nodes: [{ id: 'c', label: 'Component class', x: 15, y: 50, tone: 'red' }, { id: 't', label: 'Template and DOM', x: 85, y: 50, tone: 'amber' }, { id: 'p', label: '[prop] and {{ }}', x: 50, y: 15, tone: 'green' }, { id: 'e', label: '(event)', x: 50, y: 85, tone: 'cyan' }], edges: [{ from: 'c', to: 'p', directed: true }, { from: 'p', to: 't', directed: true }, { from: 't', to: 'e', directed: true }, { from: 'e', to: 'c', directed: true }] },
    { t: 'code', lang: 'ts', title: 'cart-line.ts', code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-cart-line',
  template: \`
    <p [class.big-order]="quantity > 5">Quantity: {{ quantity }}</p>
    <button [disabled]="quantity === 0" (click)="change(-1)">Less</button>
    <button (click)="change(1)">More</button>
    <input (input)="rename($event)" (keyup.enter)="save()" />
    <p>{{ note }}</p>
  \`,
})
export class CartLine {
  protected quantity = 1;
  protected note = '';

  protected change(step: number) {
    this.quantity += step;
  }

  protected rename(event: Event) {
    this.note = (event.target as HTMLInputElement).value;
  }

  protected save() {
    console.log('Saving', this.note);
  }
}`, notes: [{ line: 6, text: "Adds the CSS class big-order only while the condition is true" }, { line: 7, text: "Square brackets set a property from code, round brackets listen for an event" }, { line: 9, text: "$event is the browser event. keyup.enter fires only for the Enter key." }, { line: 18, text: "Just change the field. Angular redraws after an event from the template." }, { line: 22, text: "TypeScript only knows it is some target, so we tell it this is an input" }] },
    { t: 'hand', text: "Square brackets point in, round brackets call out. Two-way is both at once, which people remember as banana in a box: [( )]." },
    { t: 'callout', kind: 'warn', title: 'Plain fields have a limit', text: "Changing a normal field works when the change starts from a template event. A change made later by a timer or a server reply will **not** redraw the screen by itself in current Angular. **Signals** solve this, and they have their own lecture soon." },
    { t: 'p', text: "Two-way binding on form inputs uses `ngModel`, which you get by adding `FormsModule` to `imports`. `[(ngModel)]=\"note\"` shows the value in the box and writes typing back into `note`." },

    { t: 'h3', text: 'Walkthrough: one keystroke, there and back' },
    { t: 'code', lang: 'ts', title: 'greeting.ts', code: `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-greeting',
  imports: [FormsModule],
  template: \`
    <input [(ngModel)]="name" />
    <p>Hello, {{ name() || 'stranger' }}</p>
    <button [disabled]="!name()" (click)="name.set('')">Clear</button>
  \`,
})
export class Greeting {
  protected readonly name = signal('');
}`, notes: [{ line: 6, text: 'ngModel lives in FormsModule.' }, { line: 8, text: 'Two-way binding works directly with a signal. Do not call it here: write name, not name().' }, { line: 9, text: 'Shows the fallback while the box is empty.' }, { line: 10, text: 'Disabled while there is nothing to clear.' }] },
    { t: 'diagram', kind: 'seq', title: 'Typing the letter A', actors: ['User', 'input element', 'name signal', 'Screen'], messages: [{ from: 0, to: 1, text: 'types A' }, { from: 1, to: 2, text: 'event: set("A")' }, { from: 2, to: 3, text: 'value changed, redraw', dashed: true }, { from: 3, to: 3, text: 'paragraph and button updated' }] },
    { t: 'table', title: 'Binding classes and styles', head: ['Write', 'Effect'], rows: [['`[class.active]="isOn()"`', 'add or remove one class'], ['`[class]="cssClasses()"`', 'add the classes from a string, array or object'], ['`[style.width.px]="size()"`', 'set one style with a unit'], ['`[style.color]="isLate() ? \'red\' : null"`', '`null` removes the style']] },
    { t: 'h', text: 'Built-in control flow' },
    { t: 'p', text: "Templates have their own blocks, starting with `@`, for decisions and loops. Together they are called **control flow**. You do not import anything for them." },
    { t: 'code', lang: 'html', title: 'order-list.html', code: `@if (orders.length > 10) {
  <p>Busy day</p>
} @else if (orders.length > 0) {
  <p>{{ orders.length }} orders</p>
} @else {
  <p>No orders yet</p>
}

<ul>
  @for (order of orders; track order.id) {
    <li>{{ $index + 1 }}. {{ order.customer }}
      @switch (order.status) {
        @case ('paid') { <span>Ready to ship</span> }
        @case ('pending') { <span>Waiting for payment</span> }
        @default { <span>Check manually</span> }
      }
    </li>
  } @empty {
    <li>Nothing to show</li>
  }
</ul>`, notes: [{ line: 1, text: "Elements inside a false branch are not in the DOM at all" }, { line: 10, text: "track is required. It names what makes each item unique." }, { line: 11, text: "$index is built in, along with $first, $last, $even, $odd and $count" }, { line: 12, text: "No break statements. Only the matching case is drawn." }, { line: 18, text: "@empty shows when the list has no items" }] },

    { t: 'h3', text: 'Reading an element without two-way binding' },
    { t: 'code', lang: 'html', title: 'template reference', code: `<input #qty type="number" value="1" />
<button (click)="addToCart(qty.valueAsNumber)">Add</button>

<form (keydown.control.enter)="send()">
  <textarea></textarea>
</form>`, notes: [{ line: 1, text: '#qty names this element for use elsewhere in the same template.' }, { line: 2, text: 'Pass the value straight to the method. No $event casting needed.' }, { line: 4, text: 'Key events can name combinations. This one means Ctrl + Enter.' }] },
    { t: 'h', text: 'Why track matters' },
    { t: 'p', text: "When the list changes, Angular must decide which existing elements belong to which items. With a stable id it moves and keeps them. Tracking by position makes rows look new whenever something is inserted at the top." },
    { t: 'diagram', kind: 'cells', title: 'Insert Asha at the start of the list', rows: [{ label: 'before', cells: ['Ravi', 'Meena'] }, { label: 'after', cells: ['Asha', 'Ravi', 'Meena'], highlight: [0] }] },
    { t: 'analogy', title: 'In real life', text: "A teacher who tracks students by roll number does not care when someone changes seats. A teacher who tracks by seat number thinks everyone changed." },
    { t: 'table', title: 'Choosing a track value', head: ['Data', 'Use', 'Why'], rows: [['Records from a database', '`track item.id`', 'Stable and unique'], ['A fixed list of unique strings', '`track item`', 'The value is the identity'], ['A static list that never reorders', '`track $index`', 'Position is good enough']] },
    { t: 'callout', kind: 'mistake', title: 'Duplicate keys', text: "If two items give the same `track` value, Angular reports an error in development and updates can go wrong. Pick a value that is truly unique." },

    { t: 'h', text: 'Local template values with @let' },
    { t: 'code', lang: 'html', title: 'total.html', code: `@let total = price * quantity;

<p>Total: {{ total }}</p>
@if (total > 5000) {
  <p>You get free delivery</p>
}`, notes: [{ line: 1, text: "@let names a value inside the template, so the sum is written once" }, { line: 4, text: "Read it like any variable. You cannot assign to it from an event." }] },
    { t: 'hand', text: "Keep template expressions short. When you need three operators and a ternary, move it into the class and give it a name." },
    { t: 'callout', kind: 'info', title: 'Older syntax', text: "Existing codebases use `*ngIf`, `*ngFor` and `*ngSwitch`. They do the same jobs. New code should use `@if`, `@for` and `@switch`, and `ng generate @angular/core:control-flow` can convert a project." },
    {"t":"h","text":"Template mistakes to avoid"},
    {"t":"p","text":"Templates look like HTML, so it is easy to forget that they are checked and compiled like code. The compiler catches many errors, but the ones below build fine and then behave oddly. Check this list when the screen does not match what you expected."},
    {"t":"table","title":"Looks fine, behaves wrong","head":["You wrote","What happens","Write instead"],"rows":[["`disabled=\"false\"`","The button is disabled, because the attribute exists","`[disabled]=\"false\"`"],["`value=\"{{ qty }}\"` expecting typing to save","The box shows the value but nothing flows back","Add an `(input)` handler or use two-way binding"],["`(click)=\"save\"`","The method is named but never called","`(click)=\"save()\"`"],["`{{ user.name }}` before data arrives","An error if `user` is undefined","`{{ user?.name }}` or wrap it in `@if`"],["Changing data inside a template expression","Unpredictable repeated updates","Change data only in event handlers"]]},
    {"t":"p","text":"The `?.` form is called the **safe navigation operator**. It stops reading as soon as a value is missing. Inside `@if (user)`, you do not need it, because the compiler already knows the user exists."},
    { t: 'quiz', q: "In an Angular template, which syntax sets a button's disabled property from a class field named `isSaving`?", options: ['`[disabled]="isSaving"`', '`(disabled)="isSaving"`', '`disabled="isSaving"`', '`#disabled="isSaving"`'], answer: 0, why: "Square brackets bind a property to an expression. Without them the text `isSaving` is a plain string, which still disables the button." },
    { t: 'quiz', q: "Why does Angular's `@for` block require a `track` expression?", options: ['To sort the list before drawing it', 'To limit how many items are drawn', 'To identify items so existing DOM elements can be reused when the list changes', 'To make the list read-only'], answer: 2, why: "The track value is the identity of each row. It lets Angular move, keep or remove the right elements." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a to-do list: an input with two-way binding, an Add button, `@for` with `track`, a Delete button per row and `@empty` text. Store the list in a signal and add with `update((list) => [...list, item])`. It is correct when Add is disabled for an empty box, deleting the middle item removes that item only, and the empty message returns after the last delete.' },
    { t: 'qa', items: [
      { q: "What are the main kinds of data binding in Angular?", a: "Interpolation `{{ }}` and property binding `[x]` move data from class to view. Event binding `(x)` moves events from view to class. Two-way binding `[(x)]` combines a property binding with an event binding." },
      { q: "What is the difference between an attribute and a property binding?", a: "A property belongs to the DOM object in memory, such as `input.value`. An attribute is written in the HTML. `[x]` sets properties. For things that have no property, such as many `aria-` values or `colspan`, use `[attr.x]`." },
      { q: "Why prefer the built-in control flow over `*ngIf` and `*ngFor`?", a: "It needs no imports, reads like ordinary code, has `@else if` and `@empty`, narrows TypeScript types inside blocks, and `@for` requires `track`, which prevents a common performance problem." },
    ] },
    { t: 'keypoints', items: ['`[ ]` goes into the element, `( )` comes out of it, `[( )]` does both.', 'Use `@if`, `@for` with `track`, `@switch` and `@let` in templates.', 'Track by a stable unique id.', 'Plain field changes from timers or server replies need signals to show up.'] },
  ],
},
{
  id: 'component-communication', title: 'Component Communication', minutes: 15, part: 'Part 2 · Components',
  summary: 'Pass data down with inputs, send events up with outputs, project content, and reach a child element.',
  blocks: [
    { t: 'h', text: 'Data down, events up' },
    { t: 'p', text: "Real screens are many components, so they must talk. The component that uses another in its template is the **parent**, and the one being used is the **child**. The usual rule is simple: the parent passes data down, and the child reports what happened." },
    { t: 'diagram', kind: 'seq', title: 'Adding a product to the cart', actors: ['ProductList (parent)', 'ProductCard (child)', 'User'], messages: [{ from: 0, to: 1, text: 'input: product' }, { from: 2, to: 1, text: 'clicks Add' }, { from: 1, to: 0, text: 'output: added(product)', dashed: true }, { from: 0, to: 0, text: 'update the cart' }] },
    { t: 'p', text: "One new word first. A **signal** is a box holding a value that Angular can watch. You read it by calling it like a function: `product()`. Inputs are signals, so that is all you need for now. The next lecture covers signals properly." },

    { t: 'h', text: 'input() and output()' },
    { t: 'p', text: "An **input** is a value the parent sets on the child. An **output** is a custom event the child can fire." },
    { t: 'code', lang: 'ts', title: 'product-card.ts (child)', code: `import { Component, input, output } from '@angular/core';

export interface Product { id: number; name: string; price: number; }

@Component({
  selector: 'app-product-card',
  template: \`
    <h3>{{ product().name }}</h3>
    <p>{{ product().price }} rupees</p>
    <button (click)="added.emit(product())">{{ label() }}</button>
  \`,
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly label = input('Add to cart');
  readonly added = output<Product>();
}`, notes: [{ line: 8, text: "Call the input to read it" }, { line: 10, text: "emit sends the event, with the product as its payload" }, { line: 14, text: "required: the build fails if a parent forgets it" }, { line: 15, text: "An optional input with a default value. Its type is inferred as string." }, { line: 16, text: "A custom event that carries a Product" }] },
    { t: 'code', lang: 'ts', title: 'product-list.ts (parent)', code: `import { Component } from '@angular/core';
import { Product, ProductCard } from './product-card';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  template: \`
    @for (item of products; track item.id) {
      <app-product-card [product]="item" (added)="addToCart($event)" />
    }
    <p>In cart: {{ cartCount }}</p>
  \`,
})
export class ProductList {
  protected products: Product[] = [
    { id: 1, name: 'Mouse', price: 699 },
    { id: 2, name: 'Monitor', price: 11999 },
  ];
  protected cartCount = 0;

  protected addToCart(product: Product) {
    this.cartCount++;
    console.log('Added', product.name);
  }
}`, notes: [{ line: 9, text: "[product] feeds the input, (added) listens to the output. $event is what the child emitted." }, { line: 15, text: "The parent owns the data" }, { line: 21, text: "The parent decides what adding means. The card stays reusable." }] },
    { t: 'hand', text: "A child that edits the cart itself works on one page only. A child that just says it was clicked works on every page." },
    { t: 'callout', kind: 'remember', title: 'Inputs are read-only for the child', text: "A signal input has no `set` method. If the child needs a changed version, it tells the parent through an output, or uses `model()` below." },

    { t: 'h3', text: 'Walkthrough: one click on "Add to cart"' },
    { t: 'steps', items: [{ title: 'The user clicks', text: 'The `(click)` handler in the card runs `added.emit(product())`.' }, { title: 'The card is done', text: 'It does not know who is listening, or whether anyone is.' }, { title: 'The parent receives it', text: '`(added)="addToCart($event)"` calls the parent method. `$event` is the product.' }, { title: 'The parent changes its data', text: '`cartCount` goes from 0 to 1.' }, { title: 'Angular redraws', text: 'The click started in a template, so Angular knows to refresh and shows "In cart: 1".' }] },
    { t: 'code', lang: 'ts', title: 'Converting what the parent passes', code: `import { Component, booleanAttribute, input, numberAttribute } from '@angular/core';

@Component({
  selector: 'app-rating',
  template: \`<p>{{ stars() }} out of 5 {{ compact() ? '' : 'stars' }}</p>\`,
})
export class Rating {
  readonly stars = input(0, { transform: numberAttribute });
  readonly compact = input(false, { transform: booleanAttribute });
}

// parent template:  <app-rating stars="4" compact />`, notes: [{ line: 8, text: 'A plain attribute is a string. numberAttribute turns "4" into 4.' }, { line: 9, text: 'booleanAttribute makes the bare word compact mean true.' }, { line: 12, text: 'No square brackets: these are fixed text values.' }] },
    { t: 'h', text: 'Two-way with model()' },
    { t: 'p', text: "Some controls, such as a quantity stepper, both receive a value and change it. `model()` creates a writable input and a matching output named after it with `Change` added." },
    { t: 'code', lang: 'ts', title: 'stepper.ts', code: `import { Component, model } from '@angular/core';

@Component({
  selector: 'app-stepper',
  template: \`
    <button (click)="step(-1)">-</button>
    <span>{{ value() }}</span>
    <button (click)="step(1)">+</button>
  \`,
})
export class Stepper {
  readonly value = model(1);

  protected step(by: number) {
    this.value.update((current) => Math.max(1, current + by));
  }
}

// parent template:  <app-stepper [(value)]="quantity" />`, notes: [{ line: 12, text: "Parents may bind [value], listen to (valueChange), or use [(value)] for both" }, { line: 15, text: "update computes the new value from the old one and notifies the parent" }, { line: 19, text: "Banana in a box keeps the parent's quantity and the stepper in step" }] },

    { t: 'diagram', kind: 'tree', title: 'Who talks to whom', root: { label: 'ProductList ', sub: ' owns products and cartCount', children: [{ label: 'ProductCard ', sub: ' input down, output up', children: [{ label: 'Stepper ', sub: ' model: both ways' }] }, { label: 'ProductCard ', sub: ' a second, separate instance' }] }, caption: 'Every arrow in this tree is between a parent and its direct child.' },
    { t: 'h', text: 'Content projection' },
    { t: 'p', text: "Sometimes the parent wants to pass **markup**, not a value. The child marks a hole with `<ng-content />`, and whatever sits between the child's tags appears there. This is **content projection**." },
    { t: 'code', lang: 'html', title: 'A reusable card', code: `<!-- card.html (child) -->
<section class="card">
  <header><ng-content select="[card-title]" /></header>
  <ng-content>No details yet.</ng-content>
</section>

<!-- parent template -->
<app-card>
  <h3 card-title>Your order</h3>
  <p>Arrives on Friday.</p>
</app-card>`, notes: [{ line: 3, text: "A named slot: it takes elements that have the card-title attribute" }, { line: 4, text: "The default slot takes the rest. The text inside is a fallback." }, { line: 9, text: "This heading goes into the header slot" }] },
    { t: 'analogy', title: 'In real life', text: "Inputs are filling in blanks on a printed greeting card. Content projection is a photo frame: the frame is fixed, and you decide what picture goes inside." },

    { t: 'h', text: 'Reaching into your own template' },
    { t: 'p', text: "Occasionally you need an actual element, for example to move the cursor into a box. Mark it with `#name`, called a **template reference**, and read it with `viewChild()`." },
    { t: 'code', lang: 'ts', title: 'search-box.ts', code: `import { Component, ElementRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-search-box',
  template: \`
    <input #box placeholder="Search" />
    <button (click)="clear()">Clear</button>
  \`,
})
export class SearchBox {
  private readonly box = viewChild.required<ElementRef<HTMLInputElement>>('box');

  protected clear() {
    const input = this.box().nativeElement;
    input.value = '';
    input.focus();
  }
}`, notes: [{ line: 6, text: "#box names this element inside this template" }, { line: 11, text: "viewChild is a signal too. It can also find a child component by its class." }, { line: 14, text: "ElementRef wraps the real DOM element" }] },
    { t: 'table', title: 'Pick the right tool', head: ['Need', 'Use'], rows: [['Give a child some data', '`input()`'], ['Tell the parent something happened', '`output()`'], ['Value edited on both sides', '`model()`'], ['Pass markup into a child', '`<ng-content>`'], ['Touch an element or child directly', '`viewChild()`'], ['Components far apart', 'A shared service (later lecture)']] },
    { t: 'hand', text: "You will see @Input() and @Output() decorators in older code. Same idea, older spelling. Do not mix both styles inside one component." },
    { t: 'h3', text: 'Siblings talk through the parent' },
    { t: 'diagram', kind: 'seq', title: 'The list tells the details panel what was picked', actors: ['ProductList', 'Page (parent)', 'ProductDetails'], messages: [{ from: 0, to: 1, text: 'output: picked(product)' }, { from: 1, to: 1, text: 'selected.set(product)' }, { from: 1, to: 2, text: 'input: product', dashed: true }], caption: 'Two children never call each other directly. The nearest shared parent holds the value.' },
    { t: 'code', lang: 'html', title: 'page.html', code: `<app-product-list (picked)="selected.set($event)" />

@if (selected(); as product) {
  <app-product-details [product]="product" />
}`, notes: [{ line: 1, text: 'The event updates a signal in the parent.' }, { line: 3, text: '"as product" names the value, and the block runs only when something is selected.' }] },
    {"t":"h","text":"Smart and presentational components"},
    {"t":"p","text":"A pattern you will hear about splits components into two kinds. A **container** (or smart) component fetches data and decides what actions mean. A **presentational** component only receives inputs and emits outputs. The product list and product card in this lecture are exactly that pair."},
    {"t":"table","title":"The two roles","head":["","Container","Presentational"],"rows":[["Knows where data comes from","Yes","No"],["Typical members","Services, handlers","`input()`, `output()`"],["Reused elsewhere","Rarely","Often"],["Testing","Needs fake services","Set inputs, check the screen"]]},
    {"t":"p","text":"This is a guideline, not a law. If you find yourself passing the same value through three levels that do not use it, stop passing it down. That is the moment to move the data into a shared service, which two lectures from now will show you."},
    { t: 'quiz', q: "An Angular child component needs to tell its parent that the user pressed Delete. Which tool fits?", options: ['`input()`', '`viewChild()`', '`<ng-content>`', '`output()`'], answer: 3, why: "Outputs are custom events from child to parent. The parent listens with `(deleted)=\"...\"` and decides what to do." },
    { t: 'quiz', q: "In Angular, a component declares `readonly rating = model(0)`. What can a parent write to keep its own `stars` value and the child in step both ways?", options: ['`[rating]="stars"`', '`[(rating)]="stars"`', '`(rating)="stars"`', '`{{ rating = stars }}`'], answer: 1, why: "`model()` creates the `rating` input and the `ratingChange` output, which is what two-way binding needs." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`Can\'t bind to \'product\' since it isn\'t a known property`', 'child not imported, or no input of that name', 'add to `imports`, check spelling'], ['`NG0950`: a required input has no value yet', 'reading it in the constructor', 'read it in `computed`, the template or `ngOnInit`'], ['The parent never reacts', 'handler bound to the wrong name', '`(added)` must match the output'], ['The child shows a function or `[object]`', 'forgot the brackets when reading: `{{ product.name }}`', '`product().name`'], ['`[(value)]` does nothing', 'the child used `input()`', 'use `model()`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add a `ProductCard` list where each card has a Stepper using `model()`, and the parent shows the total number of items. It is correct when pressing + on any card changes the parent total at once, the count never drops below 1, and the card itself holds no cart logic.' },
    { t: 'qa', items: [
      { q: "How do parent and child components communicate in Angular?", a: "Parent to child through inputs (`input()` or `@Input`). Child to parent through outputs (`output()` or `@Output`). Two-way with `model()`. A parent can also query a child with `viewChild()`. Unrelated components usually share a service." },
      { q: "What are the advantages of signal inputs over the `@Input` decorator?", a: "They are read-only inside the child, can be marked required with correct types, work directly with `computed()` and `effect()`, and update the view without extra code to notice changes." },
      { q: "What is content projection?", a: "A parent places markup between a child component's tags, and the child renders it where it has `<ng-content>`. `select` creates named slots, and content inside `ng-content` is the fallback." },
    ] },
    { t: 'keypoints', items: ['Data goes down through `input()`, events go up through `output()`.', '`model()` is for values both sides change.', '`<ng-content>` lets the parent supply markup.', '`viewChild()` is for the few cases that need the real element.'] },
  ],
},
{
  id: 'signals', title: 'Signals: Angular State', minutes: 15, part: 'Part 3 · State and services',
  summary: 'signal, computed, effect and linkedSignal: how Angular knows exactly what changed.',
  blocks: [
    { t: 'h', text: 'The problem signals solve' },
    { t: 'p', text: "**State** is the data that can change while the app runs and that the screen depends on. When it changes, something must tell Angular to redraw. A plain field gives no notice. A **signal** is a wrapper around a value that records who reads it and tells them when it changes." },
    { t: 'code', lang: 'ts', title: 'counter.ts', code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: \`
    <p>{{ count() }} items, {{ total() }} rupees</p>
    <button (click)="add()">Add</button>
    <button (click)="count.set(0)">Reset</button>
  \`,
})
export class Counter {
  protected readonly count = signal(0);
  protected readonly price = signal(250);
  protected readonly total = computed(() => this.count() * this.price());

  protected add() {
    this.count.update((n) => n + 1);
  }
}`, notes: [{ line: 6, text: "Call a signal to read it, even in the template" }, { line: 8, text: "set replaces the value" }, { line: 12, text: "readonly protects the box itself. The value inside can still change." }, { line: 14, text: "computed derives a value and remembers it until count or price changes" }, { line: 17, text: "update builds the next value from the current one" }] },
    { t: 'diagram', kind: 'graph', title: 'The dependency graph Angular builds', nodes: [{ id: 'c', label: 'count', x: 12, y: 25, tone: 'red' }, { id: 'p', label: 'price', x: 12, y: 75, tone: 'red' }, { id: 't', label: 'total (computed)', x: 52, y: 50, tone: 'amber' }, { id: 'v', label: 'template', x: 90, y: 50, tone: 'green' }], edges: [{ from: 'c', to: 't', directed: true }, { from: 'p', to: 't', directed: true }, { from: 't', to: 'v', directed: true }] },
    { t: 'analogy', title: 'In real life', text: "A spreadsheet. You type into cells A1 and B1, and the total cell updates itself. You never write code that says: now refresh the total. Signals are the cells, computed values are the formulas." },
    { t: 'hand', text: "Forgetting the brackets is the classic slip. count is the box. count() is what is inside it." },

    { t: 'h3', text: 'How an update travels' },
    { t: 'p', text: 'Signals work in two moves. When you `set` a value, only a note travels: "you are out of date". Nothing is calculated yet. Later, when the screen or your code **reads** a computed value, it recalculates then.' },
    { t: 'diagram', kind: 'seq', title: 'count.set(3)', actors: ['count', 'total (computed)', 'Template'], messages: [{ from: 0, to: 1, text: 'you are stale' }, { from: 1, to: 2, text: 'refresh needed' }, { from: 2, to: 1, text: 'read total()' }, { from: 1, to: 0, text: 'read count(), price()' }, { from: 1, to: 2, text: '750', dashed: true }], caption: 'Because work happens on reading, a computed nobody reads costs nothing.' },
    { t: 'code', lang: 'ts', title: 'Watch it happen', code: `const price = signal(100);
const qty = signal(1);
const total = computed(() => {
  console.log('calculating');
  return price() * qty();
});

console.log('A');
console.log(total());
console.log(total());
qty.set(2);
qty.set(3);
console.log('B');
console.log(total());`, notes: [{ line: 3, text: 'Defining a computed runs nothing.' }, { line: 9, text: 'First read: calculates.' }, { line: 10, text: 'Second read: the cached value.' }, { line: 12, text: 'Two changes, still no calculation.' }, { line: 14, text: 'Only now, and only once.' }], output: `A
calculating
100
100
B
calculating
300` },
    { t: 'h', text: 'Objects and arrays: make a new one' },
    { t: 'p', text: "A signal compares old and new values by reference, meaning whether it is the same object in memory. If you change an array in place, it is still the same array, so nobody is told." },
    { t: 'codetabs', tabs: [{ label: 'Broken', lang: 'ts', code: `const items = signal<string[]>(['Pen']);

items().push('Book');
// Same array object: no notification, screen may stay stale`, notes: [{ line: 3, text: "Changes the contents behind the signal's back" }] }, { label: 'Correct', lang: 'ts', code: `const items = signal<string[]>(['Pen']);

items.update((list) => [...list, 'Book']);          // add
items.update((list) => list.filter((x) => x !== 'Pen')); // remove

const user = signal({ name: 'Asha', city: 'Pune' });
user.update((u) => ({ ...u, city: 'Delhi' }));      // change one field`, notes: [{ line: 3, text: "Spread creates a new array, so readers are notified" }, { line: 4, text: "filter already returns a new array" }, { line: 7, text: "Copy the object and override one property" }] }] },

    { t: 'h', text: 'computed is lazy and cached' },
    { t: 'list', items: ['It runs only when someone reads it.', 'It remembers the result until a signal it read changes.', 'It tracks only what it actually read in the latest run.', 'It is read-only. You cannot call `set` on it.'] },
    { t: 'p', text: "Because of this, prefer `computed` over a method called from the template. A method runs again every time Angular checks the component." },

    { t: 'h', text: 'effect: touch the outside world' },
    { t: 'p', text: "An **effect** is a function that runs once and then again whenever a signal it read changes. Such work is called a **side effect**. Use it for jobs outside Angular's template: browser storage, logging, a chart library. Create it in the constructor." },
    { t: 'code', lang: 'ts', title: 'theme-switch.ts', code: `import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-theme-switch',
  template: \`<button (click)="toggle()">Theme: {{ theme() }}</button>\`,
})
export class ThemeSwitch {
  protected readonly theme = signal(localStorage.getItem('theme') ?? 'light');

  constructor() {
    effect(() => {
      localStorage.setItem('theme', this.theme());
      document.body.dataset['theme'] = this.theme();
    });
  }

  protected toggle() {
    this.theme.update((t) => (t === 'light' ? 'dark' : 'light'));
  }
}`, notes: [{ line: 8, text: "Start from the saved choice, or light" }, { line: 11, text: "Angular stops the effect automatically when the component is removed" }, { line: 12, text: "Reading theme() here is what subscribes the effect to it" }, { line: 18, text: "Change the signal. The effect and the template both follow." }] },
    { t: 'callout', kind: 'mistake', title: 'Do not copy state with effect', text: "Writing `effect(() => this.total.set(this.count() * 250))` works, but it adds an extra step and an extra writable value that can drift. If a value can be calculated, use `computed`." },
    { t: 'hand', text: "My rule: computed answers a question, effect does a chore." },

    { t: 'h', text: 'linkedSignal: derived but editable' },
    { t: 'p', text: "Sometimes a value has a sensible default from other state, but the user may override it. `linkedSignal` is writable like `signal` and resets like `computed` when its source changes." },
    { t: 'code', lang: 'ts', title: 'Selected delivery option', code: `const options = signal(['Standard', 'Express']);
const selected = linkedSignal(() => options()[0]);

console.log(selected());          // Standard
selected.set('Express');          // user picks
console.log(selected());          // Express

options.set(['Pickup', 'Courier']);
console.log(selected());          // Pickup`, notes: [{ line: 2, text: "Import linkedSignal from @angular/core, like signal" }, { line: 5, text: "Allowed, unlike a computed" }, { line: 8, text: "The source changed, so the old choice is replaced by a fresh default" }] },
    { t: 'table', title: 'Which one do I need?', head: ['API', 'Writable', 'Recalculates', 'Typical use'], rows: [['`signal`', 'Yes', 'No', 'A value you set'], ['`computed`', 'No', 'When sources change', 'Totals, filtered lists'], ['`linkedSignal`', 'Yes', 'When sources change', 'Selection with a default'], ['`effect`', 'Not a value', 'Runs again on change', 'Storage, logging, external libraries']] },
    { t: 'h3', text: 'A small store in a service' },
    { t: 'code', lang: 'ts', title: 'todo-store.ts', code: `@Service()
export class TodoStore {
  private readonly list = signal<{ id: number; text: string; done: boolean }[]>([]);
  readonly todos = this.list.asReadonly();
  readonly remaining = computed(() => this.list().filter((t) => !t.done).length);

  toggle(id: number) {
    this.list.update((all) =>
      all.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }
}`, notes: [{ line: 1, text: 'Services get their own lecture next. Here it is simply a class many components share.' }, { line: 4, text: 'Others may read, not write.' }, { line: 9, text: 'A new array, and a new object only for the item that changed.' }] },
    {"t":"h","text":"Subtle points that show up in real code"},
    {"t":"p","text":"Signals are small, but a few details cause confusing bugs. A computed value or effect only depends on what it **actually read** during its last run. If a condition skips a read, changes to that signal are ignored until the condition changes. That is correct behaviour, though it surprises people while debugging."},
    {"t":"table","title":"Signal details worth remembering","head":["Situation","What to know"],"rows":[["Setting the same number again","No notification, because the value is equal"],["Reading after `await` inside an effect","Not tracked. Read signals before the `await`."],["Need a value without depending on it","Wrap the read in `untracked(() => ...)`"],["Timers or subscriptions inside an effect","Register cleanup with the `onCleanup` argument"],["Sharing a signal from a service","Expose `asReadonly()` so others cannot write"]]},
    {"t":"code","lang":"ts","title":"Effect with cleanup","code":"effect((onCleanup) => {\n  const seconds = this.refreshSeconds();\n  const id = setInterval(() => this.reload(), seconds * 1000);\n\n  onCleanup(() => clearInterval(id));\n});","notes":[{"line":2,"text":"Reading this makes the effect run again when the setting changes"},{"line":5,"text":"Runs before the next run and when the owner is destroyed, so timers never pile up"}]},
    { t: 'quiz', q: "An Angular signal holds an array. Why might `list().push(x)` fail to update the screen?", options: ['Arrays cannot be stored in signals', '`push` is blocked by TypeScript on signals', 'The array reference is unchanged, so the signal does not notify anyone', 'The template can only read strings from signals'], answer: 2, why: "Signals notify when the value is replaced. Use `update` and return a new array, such as `[...list, x]`." },
    { t: 'quiz', q: "In Angular, which API is the right choice for a cart total that is always calculated from the cart items?", options: ['`computed`', '`effect`', 'A second `signal` updated by hand', '`viewChild`'], answer: 0, why: "A calculated value belongs in `computed`. It cannot drift out of step and is cached until its inputs change." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Screen shows `[Signal: ...]` or code text', 'missing `()`', 'call the signal'], ['List changed but screen did not', 'mutated in place', 'return a new array'], ['Effect runs too often', 'it reads more signals than you meant', 'use `untracked` for those'], ['Effect never reruns', 'the read happens after `await` or inside a skipped branch', 'read at the top'], ['Error `NG0600` about writing to a signal', '`set` inside `computed`', 'computed must only calculate']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a cart component: a signal array of items, a `computed` total and a `computed` count of items over 500, and an effect that saves the array to `localStorage`. It is correct when adding an item updates both numbers, the saved text changes in DevTools under Application, and no code anywhere sets the total by hand.' },
    { t: 'qa', items: [
      { q: "What is a signal in Angular?", a: "A reactive wrapper around a value. You read it by calling it and change it with `set` or `update`. Angular records which templates, computed values and effects read it, and refreshes only those when it changes." },
      { q: "What is the difference between `computed` and `effect`?", a: "`computed` returns a read-only derived signal, is lazy and cached, and should change nothing else. `effect` returns no value, runs in response to changes, and is for side effects such as storage or logging." },
      { q: "When would you use `linkedSignal`?", a: "When state depends on other state but must also be writable: a selected item that resets when the list changes, or a form default that follows the chosen record." },
    ] },
    { t: 'keypoints', items: ['Read with `count()`, write with `set` or `update`.', 'Replace objects and arrays instead of editing them.', '`computed` derives, `linkedSignal` derives but allows edits.', '`effect` is for side effects, not for copying state.'] },
  ],
},
{
  id: 'services-dependency-injection', title: 'Services and Dependency Injection', minutes: 15, part: 'Part 3 · State and services',
  summary: 'Move shared logic out of components, and understand how Angular decides which instance you get.',
  blocks: [
    { t: 'h', text: 'Components should be thin' },
    { t: 'p', text: "A cart badge in the header and an Add button in a product card both need the cart. Passing it through every parent in between is painful. A **service** is a plain class that holds logic or state that several components share." },
    { t: 'code', lang: 'ts', title: 'src/app/cart/cart.ts', code: `import { Service, computed, signal } from '@angular/core';

export interface CartItem { id: number; name: string; price: number; }

@Service()
export class Cart {
  private readonly list = signal<CartItem[]>([]);

  readonly items = this.list.asReadonly();
  readonly total = computed(() =>
    this.list().reduce((sum, item) => sum + item.price, 0));

  add(item: CartItem) {
    this.list.update((items) => [...items, item]);
  }

  remove(id: number) {
    this.list.update((items) => items.filter((i) => i.id !== id));
  }
}`, notes: [{ line: 5, text: "@Service() makes one shared instance for the whole app, created when first needed" }, { line: 7, text: "private: only the service may change the list" }, { line: 9, text: "A read-only view of the signal for everyone else" }, { line: 11, text: "Derived once here, instead of in every component" }] },
    { t: 'p', text: "`@Service` is new in Angular 22. Most existing code writes `@Injectable({ providedIn: 'root' })`, which does the same job. Read both comfortably." },

    { t: 'h', text: 'Dependency injection' },
    { t: 'p', text: "A component does not write `new Cart()`. It asks for a `Cart`, and Angular hands one over. What a class needs is its **dependency**, and supplying it from outside is **dependency injection** (DI). In Angular you ask with the `inject()` function." },
    { t: 'code', lang: 'ts', title: 'cart-badge.ts', code: `import { Component, inject } from '@angular/core';
import { Cart } from './cart';

@Component({
  selector: 'app-cart-badge',
  template: \`<span>{{ cart.items().length }} items, {{ cart.total() }} rupees</span>\`,
})
export class CartBadge {
  protected readonly cart = inject(Cart);
}`, notes: [{ line: 6, text: "The template reads the service's signals, so it updates when anyone adds an item" }, { line: 9, text: "Angular finds or creates the Cart. The class is the lookup key." }] },
    { t: 'diagram', kind: 'flow', title: 'One instance, many users', direction: 'row', steps: [{ label: 'ProductCard', sub: 'cart.add()', tone: 'amber' }, { label: 'Cart', sub: 'one shared instance', tone: 'red' }, { label: 'CartBadge', sub: 'cart.total()', tone: 'green' }], edges: ['writes to', 'read by'] },
    { t: 'analogy', title: 'In real life', text: "In an office you do not build your own printer. You use the one the office provides. If the office swaps the model, your work does not change, as long as it still prints." },
    { t: 'hand', text: "inject() only works while Angular is creating the object: in a field initializer or constructor, not later inside a click handler. That window is called the injection context." },
    { t: 'p', text: "Older code asks through the constructor, as in `constructor(private cart: Cart) {}`. It works with `@Injectable`. A class marked `@Service` must use `inject()`." },

    { t: 'h3', text: 'Walkthrough: what inject(Cart) does' },
    { t: 'diagram', kind: 'flow', title: 'The first and second request', steps: [{ label: 'ProductCard asks', sub: 'inject(Cart)', tone: 'amber' }, { label: 'Look up the injector tree', sub: 'found at root', tone: 'gray' }, { label: 'No instance yet', sub: 'create Cart, store it', tone: 'red' }, { label: 'CartBadge asks', sub: 'same instance returned', tone: 'green' }], caption: 'An instance is created on first use, then reused by everyone who reaches the same injector.' },
    { t: 'code', lang: 'ts', title: 'Services can use services', code: `import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Cart } from './cart';

@Service()
export class Checkout {
  private readonly cart = inject(Cart);
  private readonly http = inject(HttpClient);

  placeOrder() {
    return this.http.post('/api/orders', { items: this.cart.items() });
  }
}`, notes: [{ line: 7, text: 'The same shared cart the components use.' }, { line: 8, text: 'HttpClient is covered in the HTTP lecture.' }, { line: 11, text: 'The component only calls placeOrder and subscribes. The rule lives here.' }] },
    { t: 'code', lang: 'ts', title: 'Optional dependencies and factories', code: `// in a component or service
private readonly tracker = inject(Analytics, { optional: true });

// in app.config.ts providers
{
  provide: Logger,
  useFactory: () => {
    const url = inject(API_URL);
    return url === '/api' ? new ConsoleLogger() : new SilentLogger();
  },
}`, notes: [{ line: 2, text: 'null instead of an error when nothing provides Analytics. Call it as this.tracker?.track().' }, { line: 7, text: 'The function decides at runtime what to supply. inject works inside it.' }] },
    { t: 'h', text: 'Providers and the injector tree' },
    { t: 'p', text: "An **injector** is the object that creates and stores instances. A **provider** is the instruction that tells it how. Injectors form a tree. When a component asks for something, Angular looks nearby first and then upwards." },
    { t: 'diagram', kind: 'layers', title: 'Lookup order, from nearest to farthest', layers: [{ label: "The component's own providers", sub: 'then each parent element', tone: 'green' }, { label: "The route's providers", sub: 'for a section of pages', tone: 'amber' }, { label: 'Root', sub: '@Service, app.config.ts', tone: 'red' }, { label: 'Nothing found', sub: 'error NG0201: no provider', tone: 'gray' }] },
    { t: 'code', lang: 'ts', title: 'A private instance per component', code: `@Service({ autoProvided: false })
export class WizardState {
  readonly step = signal(1);
}

@Component({
  selector: 'app-signup-wizard',
  providers: [WizardState],
  template: \`<p>Step {{ state.step() }}</p>\`,
})
export class SignupWizard {
  protected readonly state = inject(WizardState);
}`, notes: [{ line: 1, text: "autoProvided: false means there is no app-wide instance. Someone must provide it." }, { line: 8, text: "Each wizard on screen gets its own WizardState, shared with its children" }, { line: 12, text: "The nearest provider wins" }] },
    { t: 'table', title: 'Where to provide', head: ['Where', 'Instances', 'Lives'], rows: [['`@Service()`', 'One for the app', 'As long as the app'], ['Route `providers`', 'One for that section', 'With the route injector'], ['Component `providers`', 'One per component', 'With the component']] },
    { t: 'callout', kind: 'mistake', title: 'Two carts by accident', text: "Adding `providers: [Cart]` on a component gives it a **new, empty** cart. If the badge never updates, search for a stray `providers` entry." },

    { t: 'h', text: 'Swap implementations and inject values' },
    { t: 'p', text: "The key does not have to build itself. You can tell the injector to supply something else. For things that are not classes, such as a URL, create an `InjectionToken`, which is a unique key object." },
    { t: 'code', lang: 'ts', title: 'tokens and providers', code: `import { InjectionToken } from '@angular/core';

export const API_URL = new InjectionToken<string>('API_URL');

export abstract class Logger {
  abstract log(message: string): void;
}

export class ConsoleLogger extends Logger {
  log(message: string) { console.log(message); }
}

// in app.config.ts
export const sharedProviders = [
  { provide: API_URL, useValue: '/api' },
  { provide: Logger, useClass: ConsoleLogger },
];

// in any component or service
// private readonly apiUrl = inject(API_URL);`, notes: [{ line: 3, text: "The type argument tells TypeScript what inject will return" }, { line: 5, text: "An abstract class can serve as both the contract and the key" }, { line: 15, text: "useValue supplies a ready value" }, { line: 16, text: "Whoever asks for Logger receives a ConsoleLogger" }] },
    { t: 'table', title: 'Provider recipes', head: ['Recipe', 'Means'], rows: [['`useClass`', 'Create this class instead'], ['`useValue`', 'Hand over this exact value'], ['`useFactory`', 'Call this function to build it'], ['`useExisting`', 'Same instance as another key']] },
    { t: 'hand', text: "The payoff shows up in tests. Provide a fake Cart or a fake API and the component never knows the difference." },
    { t: 'h3', text: 'Choosing a recipe' },
    { t: 'diagram', kind: 'flow', title: 'Which provider do I need?', direction: 'col', steps: [{ label: 'A class of your own, one for the app?', sub: '@Service()', tone: 'green' }, { label: 'A fixed value or settings object?', sub: 'useValue', tone: 'cyan' }, { label: 'A different class for the same job?', sub: 'useClass', tone: 'amber' }, { label: 'Must be decided at runtime?', sub: 'useFactory', tone: 'violet' }], caption: 'Go down the questions and stop at the first yes.' },
    {"t":"h","text":"What belongs in a service"},
    {"t":"p","text":"A useful test: would this code still make sense if the screen were redesigned? Rules about prices, calls to the server and the signed-in user survive a redesign, so they belong in services. Which tab is open or whether a dropdown is expanded belongs to the component."},
    {"t":"table","title":"Component or service?","head":["Code","Home"],"rows":[["Calculating tax on an order","Service"],["Requests to the server","Service"],["Whether a menu is open","Component"],["The current user and their role","Service"],["Moving focus to an input","Component"]]},
    {"t":"p","text":"Keep services focused. A class called `DataService` that handles users, orders and themes soon becomes a dumping ground. Prefer `OrderApi`, `Session` and `Theme`. Services may inject other services, but two that inject each other cause a **circular dependency** error. Move the shared part into a third one."},
    { t: 'quiz', q: "An Angular service is marked `@Service()` with no options, and no component lists it in `providers`. How many instances will a running app normally have?", options: ['One per component that injects it', 'One per template file', 'One for the whole application', 'None, because it must be listed in `providers`'], answer: 2, why: "It is provided at the root automatically, so every `inject` call receives the same instance." },
    { t: 'quiz', q: "A component adds `providers: [Cart]`, although Cart is already an app-wide Angular service. What happens?", options: ['The component and its children get a separate new Cart instance', 'The build fails because of a duplicate provider', 'The app-wide Cart is deleted', 'Nothing changes'], answer: 0, why: "Angular resolves from the nearest injector. A component-level provider hides the root instance for that part of the tree." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a `Cart` service, an Add button in one component and a badge in another that is not its parent or child. Then add `providers: [Cart]` to the button component and watch the badge stop updating. It is correct when removing that line makes them share again and you can explain why in one sentence: the nearest provider wins.' },
    { t: 'qa', items: [
      { q: "What is dependency injection and why does Angular use it?", a: "A class declares what it needs and an injector supplies it, instead of the class constructing it. This shares instances, decouples code from concrete implementations and makes testing easy because fakes can be provided." },
      { q: "How does Angular resolve a dependency?", a: "It starts at the element injector of the requesting component, walks up the parent elements, then checks the wider injectors for the route and the root. The first provider found wins. If none is found it throws, unless the injection is marked `optional`." },
      { q: "What is the difference between `@Service` and `@Injectable`?", a: "`@Service` (Angular 22) is a shorthand for a root-provided class that uses `inject()` only. `@Injectable` is the long-standing decorator that also supports constructor injection, `providedIn` scopes and provider recipes in the decorator." },
    ] },
    { t: 'keypoints', items: ['Services hold shared logic and state. Components show it.', 'Ask with `inject()` during construction.', 'The nearest provider wins. Root means one instance.', '`InjectionToken` and provider recipes let you swap values and classes.'] },
  ],
},
{
  id: 'routing-guards-lazy-loading', title: 'Routing, Guards and Lazy Loading', minutes: 16, part: 'Part 4 · Pages and input',
  summary: 'Give each screen a URL, read values from it, protect pages and load code only when needed.',
  blocks: [
    { t: 'h', text: 'Routes map URLs to components' },
    { t: 'p', text: "The **router** watches the browser's address and draws the matching component, without reloading the page. One entry in its list, saying which path shows what, is a **route**." },
    { t: 'code', lang: 'ts', title: 'src/app/app.routes.ts', code: `import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Shop' },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./products/product-detail').then((m) => m.ProductDetail),
  },
  { path: 'old-home', redirectTo: '' },
  { path: '**', component: NotFound },
];`, notes: [{ line: 6, text: "The empty path is the home page. title sets the browser tab text." }, { line: 8, text: ":id is a placeholder, so /products/7 gives id = 7" }, { line: 10, text: "The component's code is downloaded only when someone visits. This is lazy loading." }, { line: 13, text: "** matches anything else. Keep it last, because the first match wins." }] },
    { t: 'code', lang: 'ts', title: 'src/app/app.ts', code: `import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: \`
    <nav>
      <a routerLink="/" routerLinkActive="active"
         [routerLinkActiveOptions]="{ exact: true }">Home</a>
      <a [routerLink]="['/products', 7]">Featured</a>
    </nav>
    <router-outlet />
  \`,
})
export class App {}`, notes: [{ line: 9, text: "Use routerLink, not href. A plain href reloads the whole app and loses state." }, { line: 10, text: "Without exact, the root link would look active on every page" }, { line: 11, text: "Build a URL from parts: /products/7" }, { line: 13, text: "The matched component is drawn right after this tag" }] },
    { t: 'diagram', kind: 'flow', title: 'What happens on navigation', direction: 'row', steps: [{ label: 'URL changes', tone: 'gray' }, { label: 'Match route', tone: 'amber' }, { label: 'Run guards', sub: 'allowed?', tone: 'red' }, { label: 'Load code', sub: 'if lazy', tone: 'cyan' }, { label: 'Render', sub: 'in outlet', tone: 'green' }] },
    { t: 'hand', text: "The outlet is just a marked spot. Everything around it, like the menu, stays put while pages change underneath." },

    { t: 'h3', text: 'Walkthrough: how a URL finds its route' },
    { t: 'table', title: 'Matching against the routes above, top to bottom', head: ['Address', 'Tried', 'Result'], rows: [['`/`', '`\'\'` matches', 'Home'], ['`/products/7`', '`\'\'` no, `products/:id` yes', 'ProductDetail with id "7"'], ['`/old-home`', 'third entry', 'redirected to `/`, Home'], ['`/products`', 'no entry has just `products`', '`**`: NotFound']] },
    { t: 'code', lang: 'ts', title: 'Moving from code', code: `private readonly router = inject(Router);

protected openProduct(id: number) {
  this.router.navigate(['/products', id]);
}

protected finishLogin(returnUrl = '/') {
  this.router.navigateByUrl(returnUrl);
}`, notes: [{ line: 4, text: 'navigate takes the path as an array of parts.' }, { line: 8, text: 'navigateByUrl takes a whole address string, which suits a saved returnUrl.' }] },
    { t: 'h', text: 'Reading values from the URL' },
    { t: 'p', text: "The `:id` part is a **route parameter**. What follows `?` is the **query string**, such as `?tab=reviews`. Turn on component input binding, and both arrive as ordinary inputs with matching names." },
    { t: 'code', lang: 'ts', title: 'app.config.ts and product-detail.ts', code: `// app.config.ts
provideRouter(routes, withComponentInputBinding());

// product-detail.ts
@Component({
  selector: 'app-product-detail',
  template: \`
    <h2>Product {{ id() }}</h2>
    <p>Tab: {{ tab() ?? 'details' }}</p>
    <button (click)="showReviews()">Reviews</button>
  \`,
})
export class ProductDetail {
  private readonly router = inject(Router);

  readonly id = input.required<string>();
  readonly tab = input<string>();

  protected showReviews() {
    this.router.navigate([], {
      queryParams: { tab: 'reviews' },
      queryParamsHandling: 'merge',
    });
  }
}`, notes: [{ line: 2, text: "Add this feature once for the whole app" }, { line: 16, text: "Same name as :id. URL values are always strings." }, { line: 17, text: "Filled from ?tab=..., and undefined when it is missing" }, { line: 20, text: "Navigate from code. An empty array means stay on this path." }, { line: 22, text: "Keep other query values already in the URL" }] },
    { t: 'callout', kind: 'info', title: 'The other way', text: "Much existing code injects `ActivatedRoute` and reads `snapshot.paramMap.get('id')`. The snapshot does not change if you move from `/products/7` to `/products/8` while the same component stays on screen. Inputs do." },

    { t: 'h', text: 'Guards: who may enter' },
    { t: 'p', text: "A **guard** is a function the router calls before navigating. It returns `true`, `false`, or another address to go to instead." },
    { t: 'code', lang: 'ts', title: 'auth-guard.ts', code: `import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) return true;

  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};

// in routes:
// { path: 'orders', component: Orders, canActivate: [authGuard] }`, notes: [{ line: 3, text: "Auth is your own service that knows who is signed in" }, { line: 6, text: "inject works inside guards" }, { line: 11, text: "A UrlTree is a parsed address. Returning one redirects." }, { line: 12, text: "Remember where the user was going, so login can send them back" }] },
    { t: 'table', title: 'Guard types', head: ['Guard', 'Question it answers', 'Typical use'], rows: [['`canActivate`', 'May I open this page?', 'Login required'], ['`canActivateChild`', 'May I open its child pages?', 'Protect a whole section'], ['`canMatch`', 'Should this route count at all?', 'Roles, features switched on or off'], ['`canDeactivate`', 'May I leave?', 'Unsaved changes warning']] },
    { t: 'callout', kind: 'warn', title: 'Guards are not security', text: "All Angular code runs in the user's browser, where it can be changed. A guard only improves the experience. The **server** must check permissions on every request." },
    { t: 'analogy', title: 'In real life', text: "A guard is the receptionist who says you need a visitor pass. Polite and useful, but the locked server room door is what really protects things, and that door is your API." },

    { t: 'h', text: 'Lazy loading a whole feature' },
    { t: 'p', text: "The JavaScript the browser downloads at the start is the **main bundle**. A separate piece fetched later is a **chunk**. Child routes can live in their own file. With `loadChildren`, the admin area is a separate download that most visitors never fetch." },
    { t: 'code', lang: 'ts', title: 'A lazy admin section', code: `// app.routes.ts
{
  path: 'admin',
  canMatch: [() => inject(Auth).isAdmin()],
  loadChildren: () =>
    import('./admin/admin.routes').then((m) => m.adminRoutes),
}

// admin/admin.routes.ts
export const adminRoutes: Routes = [
  { path: '', component: Dashboard },
  { path: 'users', component: UserList },
];`, notes: [{ line: 4, text: "If this returns false, the router skips the route and does not even download it" }, { line: 6, text: "import() creates a separate JavaScript file at build time" }, { line: 11, text: "Matches /admin" }, { line: 12, text: "Matches /admin/users" }] },
    { t: 'diagram', kind: 'tree', title: 'What gets downloaded when', root: { label: 'main bundle', sub: 'on first visit', tone: 'red', children: [{ label: 'App, Home', tone: 'gray' }, { label: 'product-detail chunk', sub: 'on /products/:id', tone: 'amber' }, { label: 'admin chunk', sub: 'on /admin', tone: 'amber', children: [{ label: 'Dashboard' }, { label: 'UserList' }] }] } },
    { t: 'hand', text: "A lazy import is undone if the same file is also imported normally somewhere else. Check the build output to confirm the chunk really exists." },
    { t: 'h3', text: 'Nested outlets, pictured' },
    { t: 'diagram', kind: 'tree', title: 'What is on screen at /account/profile', root: { label: 'App', sub: 'nav and the first router-outlet', children: [{ label: 'AccountLayout', sub: 'side menu and a second router-outlet', children: [{ label: 'Profile', sub: 'the page itself' }] }] }, caption: 'Moving to another account page replaces only the innermost component.' },
    {"t":"h","text":"Child routes and stopping people from leaving"},
    {"t":"p","text":"A section often has a shared frame, such as account settings with a side menu. Give the parent route a component with its own `<router-outlet />`, and list the inner pages under `children`. A guard on leaving can protect a half-filled form."},
    {"t":"table","title":"Router tools at a glance","head":["Need","Tool"],"rows":[["Shared frame around several pages","`children` with a nested outlet"],["Warn about unsaved work","`canDeactivate`"],["Fetch data before showing a page","`resolve`"],["Keep search or page number on refresh","Query parameters"],["Scroll to the top on new pages","`withInMemoryScrolling`"]]},
    {"t":"code","lang":"ts","title":"Nested route with a leave guard","code":"{\n  path: 'account',\n  component: AccountLayout,\n  children: [\n    {\n      path: 'profile',\n      component: Profile,\n      canDeactivate: [(page: Profile) =>\n        !page.hasChanges() || confirm('Leave without saving?')],\n    },\n  ],\n}","notes":[{"line":3,"text":"The frame: its template contains another router-outlet"},{"line":6,"text":"The full address is /account/profile"},{"line":8,"text":"The guard receives the component being left, so it can ask it"}]},
    { t: 'quiz', q: "An Angular app has the route `{ path: '**', component: NotFound }`. Where should it go in the routes array?", options: ['At the start, so errors are caught early', 'At the end, because the router uses the first route that matches', 'Anywhere, since order is ignored', 'Only inside a lazy-loaded file'], answer: 1, why: "`**` matches every URL. Placed earlier, it would swallow the routes after it." },
    { t: 'quiz', q: "An Angular route guard blocks non-admins from `/admin`. Is the admin data now secure?", options: ['Yes, the browser can never reach the page', 'Yes, if the route is also lazy loaded', 'No, the server must still check permissions on every request', 'No, unless `canDeactivate` is added'], answer: 2, why: "Browser code can be inspected and changed, and the API can be called directly. Real authorization lives on the server." },
    { t: 'h3', text: 'Loading data before the page appears' },
    { t: 'code', lang: 'ts', title: 'A resolver', code: `export const productResolver: ResolveFn<Product> = (route) =>
  inject(HttpClient).get<Product>('/api/products/' + route.paramMap.get('id'));

// route:     { path: 'products/:id', component: ProductDetail,
//              resolve: { product: productResolver } }
// component: readonly product = input.required<Product>();`, notes: [{ line: 1, text: 'The router waits for the result before showing the page.' }, { line: 6, text: 'With component input binding, resolved data arrives as an input of the same name.' }] },
    { t: 'callout', kind: 'info', title: 'Resolve or load inside the page?', text: 'A resolver delays navigation, so a slow server feels like a dead click. Showing the page at once with a loading state is usually friendlier. Use a resolver when the page makes no sense without the data.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Blank area where the page should be', 'no `<router-outlet />`', 'add it and import `RouterOutlet`'], ['Link reloads the whole app', '`href` used', '`routerLink` and import `RouterLink`'], ['Every address shows NotFound', '`**` placed first', 'move it last'], ['Input for `:id` stays empty', '`withComponentInputBinding()` missing', 'add it']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create Home, ProductDetail, Login and NotFound pages, protect an Orders page with a guard that checks a boolean signal in an `Auth` service, and lazy load ProductDetail. It is correct when visiting `/orders` signed out lands on `/login?returnUrl=%2Forders`, a nonsense address shows NotFound, and the Network tab fetches a new file the first time you open a product.' },
    { t: 'qa', items: [
      { q: "How does lazy loading work in Angular routing?", a: "A route uses `loadComponent` or `loadChildren` with a dynamic `import()`. The build tool puts that code in a separate file, called a chunk, which is downloaded when the route is first matched. It reduces the initial bundle and speeds up the first load." },
      { q: "What is the difference between `canActivate` and `canMatch`?", a: "`canActivate` runs after a route has matched and decides whether to enter it. `canMatch` decides whether the route is a match at all. If it returns false, the router tries later routes, and lazy code for that route is not loaded." },
      { q: "How do you read a route parameter?", a: "With `withComponentInputBinding()`, declare an input with the parameter's name. Alternatively inject `ActivatedRoute` and use `snapshot.paramMap` for a one-time read or subscribe to its `paramMap` to follow changes." },
    ] },
    { t: 'keypoints', items: ['Routes map paths to components, drawn at `<router-outlet>`.', 'Navigate with `routerLink` or `router.navigate`.', 'Component input binding turns URL values into inputs.', 'Guards shape the experience, the server enforces security.', '`loadComponent` and `loadChildren` shrink the first download.'] },
  ],
},
{
  id: 'forms', title: 'Forms: Template-driven, Reactive and Signal', minutes: 17, part: 'Part 4 · Pages and input',
  summary: 'Collect input, validate it, and know which of Angular three form styles to use.',
  blocks: [
    { t: 'h', text: 'What a form library does for you' },
    { t: 'p', text: "A form needs the current values, rules that say what is acceptable (**validation**), and knowledge of what the user has done. Angular tracks that for each field, so you do not write it by hand." },
    { t: 'table', title: 'Field state words', head: ['State', 'True when', 'Used for'], rows: [['`valid` / `invalid`', 'Rules pass or fail', 'Enable submit, show errors'], ['`touched`', 'The user has focused and left the field', 'Show errors at a polite moment'], ['`dirty`', 'The user changed the value', 'Unsaved changes warning'], ['`pending`', 'A server check is still running', 'Show a spinner']] },

    { t: 'analogy', title: 'In real life', text: 'A form library is a careful clerk. For every box on the paper the clerk notes what is written, whether it passes the rules, whether you have visited it and whether you changed it, so you only ask questions instead of keeping notes.' },
    { t: 'h', text: 'Template-driven forms' },
    { t: 'p', text: "In a **template-driven** form, the HTML describes the form: `ngModel` binds each field and ordinary attributes set the rules. It suits small forms." },
    { t: 'code', lang: 'ts', title: 'subscribe-form.ts', code: `import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-subscribe-form',
  imports: [FormsModule],
  template: \`
    <form #f="ngForm" (ngSubmit)="submit(f)">
      <input name="email" type="email" [(ngModel)]="email"
             required email #emailField="ngModel" />
      @if (emailField.touched && emailField.invalid) {
        <p class="error">Enter a valid email address.</p>
      }
      <button [disabled]="f.invalid">Subscribe</button>
    </form>
  \`,
})
export class SubscribeForm {
  protected email = '';

  protected submit(form: NgForm) {
    console.log(form.value);
    form.resetForm();
  }
}`, notes: [{ line: 8, text: "f refers to the whole form. ngSubmit fires on submit without reloading the page." }, { line: 9, text: "Every ngModel field inside a form needs a name" }, { line: 10, text: "HTML-style rules. #emailField exposes this field's state." }, { line: 11, text: "touched stops the error from shouting before the user has typed" }, { line: 23, text: "Clears values and touched flags together" }] },
    { t: 'hand', text: "Showing red errors on an empty form the moment it opens is a classic beginner move. Wait for touched." },

    { t: 'h', text: 'Reactive forms' },
    { t: 'p', text: "In a **reactive** form, you build the form as objects in TypeScript and the template only connects inputs to them. A `FormControl` is one field, a `FormGroup` is a named set, and a `FormArray` is a list. A `FormBuilder` is a helper that creates them with less typing." },
    { t: 'diagram', kind: 'tree', title: 'The model of an order form', root: { label: 'FormGroup', tone: 'red', children: [{ label: 'customer', sub: 'FormControl', tone: 'amber' }, { label: 'email', sub: 'FormControl', tone: 'amber' }, { label: 'lines', sub: 'FormArray', tone: 'cyan', children: [{ label: 'FormGroup', sub: 'product, qty' }, { label: 'FormGroup', sub: 'product, qty' }] }] } },
    { t: 'code', lang: 'ts', title: 'order-form.ts', code: `import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-order-form',
  imports: [ReactiveFormsModule],
  templateUrl: './order-form.html',
})
export class OrderForm {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    customer: ['', [Validators.required, Validators.minLength(3)]],
    lines: this.fb.array([this.createLine()]),
  });

  private createLine() {
    return this.fb.group({
      product: ['', Validators.required],
      qty: [1, Validators.min(1)],
    });
  }

  protected addLine() {
    this.form.controls.lines.push(this.createLine());
  }

  protected submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.getRawValue());
  }
}`, notes: [{ line: 10, text: "NonNullable: reset returns fields to their start values instead of null" }, { line: 13, text: "Start value, then the validators" }, { line: 14, text: "A growing list of line items" }, { line: 25, text: "Add a row at runtime, which is awkward in template-driven forms" }, { line: 30, text: "Marks every field touched so all error messages appear" }, { line: 33, text: "A fully typed object of values, including disabled fields" }] },
    { t: 'code', lang: 'html', title: 'order-form.html', code: `<form [formGroup]="form" (ngSubmit)="submit()">
  <input formControlName="customer" placeholder="Customer" />
  @if (form.controls.customer.touched && form.controls.customer.invalid) {
    <p class="error">At least 3 characters.</p>
  }

  <div formArrayName="lines">
    @for (line of form.controls.lines.controls; track line) {
      <div [formGroupName]="$index">
        <input formControlName="product" placeholder="Product" />
        <input formControlName="qty" type="number" />
      </div>
    }
  </div>

  <button type="button" (click)="addLine()">Add line</button>
  <button>Place order</button>
</form>`, notes: [{ line: 1, text: "Connect the form element to the group in the class" }, { line: 2, text: "Match the key used in the group" }, { line: 8, text: "Track by the control object itself" }, { line: 9, text: "Each row is a group, addressed by its position" }, { line: 16, text: "type=button, or this would submit the form" }] },

    { t: 'h3', text: 'Walkthrough: the state of one field while you type' },
    { t: 'table', title: '`customer` with `required` and `minLength(3)`', head: ['Action', 'value', 'errors', 'touched', 'dirty'], rows: [['page opens', '""', 'required', 'false', 'false'], ['click into the box', '""', 'required', 'false', 'false'], ['type "Al"', '"Al"', 'minlength', 'false', 'true'], ['tab away', '"Al"', 'minlength', 'true', 'true'], ['type "i"', '"Ali"', 'none', 'true', 'true']] },
    { t: 'diagram', kind: 'flow', title: 'Where a keystroke goes', steps: [{ label: 'Input element', sub: 'gray' }, { label: 'FormControl', sub: 'value updated', tone: 'amber' }, { label: 'Validators run', sub: 'errors set', tone: 'red' }, { label: 'valueChanges emits', sub: 'for your own code', tone: 'cyan' }, { label: 'Template shows state', sub: 'green' }] },
    { t: 'code', lang: 'ts', title: 'Reading and writing the model from code', code: `this.form.controls.customer.setValue('Asha');
this.form.patchValue({ customer: 'Ravi' });
this.form.reset();
this.form.controls.customer.disable();

this.form.value;         // leaves out disabled controls
this.form.getRawValue(); // includes them`, notes: [{ line: 1, text: 'setValue on one control. On a whole group, setValue demands every key.' }, { line: 2, text: 'patchValue updates only the keys you give.' }, { line: 3, text: 'Back to the start values, and clears touched and dirty.' }] },
    { t: 'h', text: 'Your own validators' },
    { t: 'p', text: "A validator is a function that receives a control and returns `null` when fine, or an object describing the problem. Put it on a group to compare two fields." },
    { t: 'code', lang: 'ts', title: 'password-match.ts', code: `import { ValidatorFn } from '@angular/forms';

export const passwordsMatch: ValidatorFn = (group) => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirm')?.value;
  return password === confirm ? null : { mismatch: true };
};

// this.fb.group({ password: [''], confirm: [''] },
//               { validators: passwordsMatch });`, notes: [{ line: 3, text: "group is the whole FormGroup, so both fields are visible" }, { line: 6, text: "null means valid. The key mismatch is what you check with hasError." }, { line: 10, text: "Attach it to the group, not to one field" }] },
    { t: 'callout', kind: 'warn', title: 'Filling a form from the server', text: "`patchValue` updates the inputs, but form state is not made of signals. After filling a form from a late reply, other template parts that read `form.invalid` may not redraw until something else triggers it. Keep the loaded data in a signal, or mark the component for checking (see the change detection lecture)." },

    { t: 'h3', text: 'Rules that need the server' },
    { t: 'p', text: '"Is this username taken?" cannot be answered in the browser. An **async validator** returns an Observable (or Promise) instead of an answer, and the control is `pending` while it waits.' },
    { t: 'code', lang: 'ts', title: 'username-taken.ts', code: `export function usernameFree(api: UserApi): AsyncValidatorFn {
  return (control) =>
    timer(400).pipe(
      switchMap(() => api.exists(control.value)),
      map((taken) => (taken ? { taken: true } : null)),
      catchError(() => of(null)),
    );
}

// username: ['', { validators: Validators.required,
//                  asyncValidators: usernameFree(this.api),
//                  updateOn: 'blur' }]`, notes: [{ line: 3, text: 'A short wait. A newer value cancels this check before the request goes out.' }, { line: 5, text: 'null means valid, as with ordinary validators.' }, { line: 6, text: 'If the check itself fails, do not block the user. The server checks again on submit.' }, { line: 12, text: 'Check when the user leaves the field, not on every key.' }] },
    { t: 'h', text: 'Signal forms' },
    { t: 'p', text: "Angular 22 made **signal forms** stable. Your data lives in a signal, `form()` wraps it, and rules are declared in one function. They fit new code well. Most existing jobs still use reactive forms, so learn those too." },
    { t: 'code', lang: 'ts', title: 'login-form.ts', code: `import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-login-form',
  imports: [FormField],
  template: \`
    <form (submit)="submit($event)">
      <input type="email" [formField]="loginForm.email" />
      @if (loginForm.email().touched()) {
        @for (error of loginForm.email().errors(); track error.kind) {
          <p>{{ error.message }}</p>
        }
      }
      <button>Log in</button>
    </form>
  \`,
})
export class LoginForm {
  protected readonly model = signal({ email: '' });

  protected readonly loginForm = form(this.model, (path) => {
    required(path.email, { message: 'Email is required' });
    email(path.email, { message: 'That does not look like an email' });
  });

  protected submit(event: Event) {
    event.preventDefault();
    if (this.loginForm().valid()) console.log(this.model());
  }
}`, notes: [{ line: 9, text: "formField connects the input to one field both ways" }, { line: 11, text: "Calling the field gives its state, and errors is a list" }, { line: 20, text: "The signal is the single source of truth" }, { line: 22, text: "All rules for this form in one place" }, { line: 28, text: "Stop the browser's normal page reload" }] },
    { t: 'table', title: 'Choosing a style', head: ['', 'Template-driven', 'Reactive', 'Signal forms'], rows: [['Model lives in', 'Template', 'Form objects in TS', 'A signal'], ['Best for', 'Tiny forms', 'Large or dynamic forms', 'New code on Angular 22'], ['Typing', 'Weak', 'Strong', 'Strong'], ['In existing jobs', 'Common', 'Very common', 'Still new']] },
    { t: 'hand', text: "Client validation is a courtesy to the user. Validate again on the server, every time." },
    {"t":"h","text":"Submitting like a professional"},
    {"t":"p","text":"A form is not finished when validation works. Think about the moment after the user presses the button. The request takes time, it can fail, and the server can reject values that looked fine in the browser, such as an email that is already taken."},
    {"t":"table","title":"The submit checklist","head":["Risk","Handle it by"],"rows":[["Double clicking sends two orders","Disable the button while saving"],["Server rejects a field","Show its message next to that field"],["Request fails","Keep the typed values and offer retry"],["User leaves with unsaved input","Check `dirty` in a leave guard"],["Screen reader users miss errors","Give every input a `<label>` and link the message to it"]]},
    {"t":"code","lang":"ts","title":"Showing a server error on a reactive field","code":"this.api.register(this.form.getRawValue()).subscribe({\n  error: () => {\n    this.form.controls.email.setErrors({ taken: true });\n    this.cdr.markForCheck();\n  },\n});","notes":[{"line":1,"text":"subscribe starts the request. The HTTP lecture explains it."},{"line":3,"text":"Marks the control invalid with your own error key"},{"line":4,"text":"cdr is inject(ChangeDetectorRef). It asks Angular to redraw after this late change."}]},
    { t: 'quiz', q: "In an Angular reactive form, where is the structure of the form defined?", options: ['In the TypeScript class, using form groups and controls', 'Only in HTML attributes', 'In `angular.json`', 'In the route configuration'], answer: 0, why: "Reactive forms are built in code. The template connects inputs to that model with `formGroup` and `formControlName`." },
    { t: 'quiz', q: "What should a custom Angular reactive-form validator return when the value is acceptable?", options: ['`true`', '`false`', 'An empty string', '`null`'], answer: 3, why: "`null` means no error. Any error object, such as `{ mismatch: true }`, marks the control invalid." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`Can\'t bind to \'formGroup\'`', '`ReactiveFormsModule` not imported', 'add it to `imports`'], ['`ngModel` error about a missing name', 'field inside a form without `name`', 'add `name`'], ['`Cannot find control with name`', 'template name differs from the group key', 'make them match'], ['Page reloads on submit', 'no form directive handling submit', 'use `(ngSubmit)` with the module imported'], ['Number field gives a string', 'input type is not `number`', 'set `type="number"`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a signup form with name, email, password and confirm, using the `passwordsMatch` validator. It is correct when no error shows on first load, pressing submit on an empty form shows all of them, mismatched passwords block submission, and the logged object contains your four values.' },
    { t: 'qa', items: [
      { q: "Compare template-driven and reactive forms in Angular.", a: "Template-driven forms declare the model through `ngModel` in HTML and suit simple cases. Reactive forms build an explicit, typed model in TypeScript, which makes dynamic fields, cross-field validation and unit testing easier." },
      { q: "How do you validate two fields against each other?", a: "Write a validator for the parent `FormGroup` that reads both controls and returns an error object or `null`. Attach it through the group's `validators` option and show the message with `form.hasError('key')`." },
      { q: "What are signal forms?", a: "The signal-based forms API in `@angular/forms/signals`, stable since Angular 22. A signal holds the data, `form()` creates a field tree with validation rules, and the `formField` directive binds inputs." },
    ] },
    { t: 'keypoints', items: ['Show errors after `touched`, and mark all as touched on a bad submit.', 'Template-driven for tiny forms, reactive for serious ones.', 'Validators return `null` or an error object.', 'Signal forms are the new option. The server still validates.'] },
  ],
},
{
  id: 'httpclient-interceptors', title: 'HttpClient, Interceptors and Your API', minutes: 17, part: 'Part 5 · Talking to the server',
  summary: 'Call a Node or Spring backend, show loading and errors, and add a token to every request in one place.',
  blocks: [
    { t: 'h', text: 'The two sides' },
    { t: 'p', text: "Your Angular app runs in the browser. Data lives on a server, which offers an **API**: a set of URLs that accept requests and answer with data, usually JSON. The server can be Node with Express (the MEAN stack) or Java with Spring Boot. Angular does not care which." },
    { t: 'codetabs', tabs: [{ label: 'Express', lang: 'js', code: `import express from 'express';

const app = express();
app.use(express.json());

const products = [{ id: 1, name: 'Mouse', price: 699 }];

app.get('/api/products', (req, res) => res.json(products));

app.post('/api/products', (req, res) => {
  const product = { id: products.length + 1, ...req.body };
  products.push(product);
  res.status(201).json(product);
});

app.listen(3000);`, notes: [{ line: 4, text: "Reads JSON request bodies into req.body" }, { line: 8, text: "GET returns the list. A real app reads it from MongoDB." }, { line: 11, text: "Kept short here. Validate the body before saving it in real code." }] }, { label: 'Spring Boot', lang: 'java', code: `@RestController
@RequestMapping("/api/products")
public class ProductController {
  private final List<Product> products =
      new CopyOnWriteArrayList<>(List.of(new Product(1, "Mouse", 699)));

  @GetMapping
  public List<Product> all() {
    return products;
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Product add(@RequestBody Product body) {
    var saved = new Product(products.size() + 1, body.name(), body.price());
    products.add(saved);
    return saved;
  }
}

record Product(int id, String name, int price) {}`, notes: [{ line: 2, text: "The same /api/products address as the Express version" }, { line: 4, text: "A thread-safe list standing in for a database" }, { line: 14, text: "Spring turns the JSON body into a Product" }] }] },
    { t: 'p', text: "In development, Angular runs on port 4200 and the API on another. Browsers block pages from reading another origin unless the server allows it, a rule called **CORS**. The easy fix while developing is a **proxy**: the Angular dev server forwards `/api` calls for you." },
    { t: 'code', lang: 'json', title: 'src/proxy.conf.json', code: `{
  "/api/**": {
    "target": "http://localhost:3000",
    "secure": false
  }
}`, notes: [{ line: 2, text: "Forward every address under /api" }, { line: 3, text: "Use port 8080 for a default Spring Boot app" }, { line: 4, text: "Do not demand a valid HTTPS certificate from the local target" }] },
    { t: 'p', text: "Point to this file in `angular.json` with `\"proxyConfig\": \"src/proxy.conf.json\"` under `serve` then `options`, and restart `ng serve`." },

    { t: 'analogy', title: 'In real life', text: 'An interceptor is the mail room of a company. Every outgoing letter passes through and gets a stamp (the token), and every returned letter is checked there first, so no employee has to remember either job.' },
    { t: 'diagram', kind: 'flow', title: 'Where your request goes in development', steps: [{ label: 'Angular in the browser', sub: 'localhost:4200', tone: 'amber' }, { label: 'Dev server proxy', sub: 'sees /api', tone: 'gray' }, { label: 'Express or Spring', sub: 'localhost:3000 or 8080', tone: 'red' }, { label: 'JSON reply', sub: 'back the same way', tone: 'green' }], caption: 'To the browser it all comes from port 4200, so CORS never applies.' },
    { t: 'h', text: 'Calling the API' },
    { t: 'p', text: "`HttpClient` is Angular's service for requests. Its methods return an **Observable**: a description of a value that will arrive later. Nothing is sent until you **subscribe**, which means: start, and call my function when the result comes." },
    { t: 'code', lang: 'ts', title: 'product-api.ts', code: `import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';

export interface Product { id: number; name: string; price: number; }

@Service()
export class ProductApi {
  private readonly http = inject(HttpClient);

  list(search = '') {
    const params = new HttpParams().set('q', search);
    return this.http.get<Product[]>('/api/products', { params });
  }

  create(product: Omit<Product, 'id'>) {
    return this.http.post<Product>('/api/products', product);
  }
}`, notes: [{ line: 8, text: "HttpClient is injectable by default in current Angular" }, { line: 11, text: "HttpParams encodes the query string safely" }, { line: 12, text: "The type argument is your promise about the shape. It is not checked at runtime." }, { line: 16, text: "The object is sent as JSON automatically" }] },
    { t: 'code', lang: 'ts', title: 'add-product.ts', code: `export class AddProduct {
  private readonly api = inject(ProductApi);
  protected readonly message = signal('');
  protected readonly saving = signal(false);

  protected save() {
    this.saving.set(true);
    this.api.create({ name: 'Webcam', price: 1899 }).subscribe({
      next: (saved) => {
        this.message.set('Saved ' + saved.name);
        this.saving.set(false);
      },
      error: () => {
        this.message.set('Could not save. Try again.');
        this.saving.set(false);
      },
    });
  }
}`, notes: [{ line: 8, text: "Without subscribe, no request leaves the browser" }, { line: 9, text: "next receives the response body" }, { line: 10, text: "Signals, so the screen redraws when the late reply arrives" }, { line: 13, text: "error runs for network failures and error status codes" }] },
    { t: 'hand', text: "If the Network tab shows no request at all, check for a missing subscribe before you blame the server." },

    { t: 'h3', text: 'Update, delete and retry' },
    { t: 'code', lang: 'ts', title: 'More methods on ProductApi', code: `update(id: number, changes: Partial<Product>) {
  return this.http.patch<Product>('/api/products/' + id, changes);
}

remove(id: number) {
  return this.http.delete<void>('/api/products/' + id);
}

listWithRetry() {
  return this.http.get<Product[]>('/api/products').pipe(
    retry({ count: 2, delay: 1000 }),
  );
}`, notes: [{ line: 1, text: 'Partial means any subset of the fields.' }, { line: 2, text: 'PATCH changes some fields. PUT replaces the whole record.' }, { line: 11, text: 'retry comes from rxjs. Retry reads, not payments or orders: repeating a write can do it twice.' }] },
    { t: 'table', title: 'Methods and what they mean', head: ['Method', 'Used to', 'Has a body', 'Safe to repeat?'], rows: [['GET', 'read', 'no', 'yes'], ['POST', 'create', 'yes', 'no'], ['PUT', 'replace', 'yes', 'yes'], ['PATCH', 'change part', 'yes', 'depends on the change'], ['DELETE', 'remove', 'usually no', 'yes']] },
    { t: 'h', text: 'Loading data with httpResource' },
    { t: 'p', text: "For reading data, `httpResource` is simpler. You give it a function that returns the address. It sends the request, exposes the result as signals, and sends again when a signal used in the address changes." },
    { t: 'code', lang: 'ts', title: 'product-search.ts', code: `import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-product-search',
  template: \`
    <input #box (change)="query.set(box.value)" />
    @if (products.isLoading()) {
      <p>Loading...</p>
    } @else if (products.error()) {
      <button (click)="products.reload()">Retry</button>
    } @else if (products.hasValue()) {
      @for (p of products.value(); track p.id) { <p>{{ p.name }}</p> }
    }
  \`,
})
export class ProductSearch {
  protected readonly query = signal('');
  protected readonly products = httpResource<{ id: number; name: string }[]>(
    () => ({ url: '/api/products', params: { q: this.query() } }),
  );
}`, notes: [{ line: 7, text: "change fires when the user presses Enter or leaves the box" }, { line: 8, text: "Handle all three states: loading, error and data" }, { line: 12, text: "hasValue guards the read. Reading value after an error throws." }, { line: 20, text: "Reading query() here means a new query sends a new request" }] },
    { t: 'callout', kind: 'tip', title: 'Read with resource, write with HttpClient', text: "Use `httpResource` to fetch. Use `HttpClient` methods to create, update and delete, because those should happen only when you ask." },

    { t: 'h3', text: 'Walkthrough: typing "mo" in the search box' },
    { t: 'steps', items: [{ title: 'The page opens', text: '`query` is empty, so one request goes to `/api/products?q=` and `isLoading()` is true.' }, { title: 'The reply arrives', text: '`value()` holds the list, `isLoading()` becomes false and the template switches to the `@for`.' }, { title: 'The user types mo and presses Enter', text: '`query.set("mo")` runs.' }, { title: 'The resource notices', text: 'It read `query()`, so it cancels anything still pending and requests `?q=mo`.' }, { title: 'It fails', text: '`error()` is set and the Retry button appears. `reload()` sends the same request again.' }] },
    { t: 'h', text: 'Interceptors' },
    { t: 'p', text: "An **interceptor** is a function every request passes through on the way out, and every response on the way back. It is the one place for tokens, logging and shared error handling. A **token** is the text the server gives at login to prove who you are." },
    { t: 'diagram', kind: 'seq', title: 'A request with two interceptors', actors: ['Component', 'authInterceptor', 'errorInterceptor', 'API'], messages: [{ from: 0, to: 1, text: 'GET /api/orders' }, { from: 1, to: 2, text: 'with Authorization header' }, { from: 2, to: 3, text: 'sent' }, { from: 3, to: 2, text: '401 Unauthorized', dashed: true }, { from: 2, to: 0, text: 'go to login, pass error on', dashed: true }] },
    { t: 'p', text: "Below, `pipe` attaches processing steps to an Observable, `catchError` is the step that runs on failure, and `throwError` passes the failure onward. The RxJS lecture covers these properly." },
    { t: 'code', lang: 'ts', title: 'interceptors.ts', code: `import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Auth } from './auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).token();
  if (!token || !req.url.startsWith('/api/')) return next(req);

  return next(req.clone({
    setHeaders: { Authorization: \`Bearer \${token}\` },
  }));
};

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) router.navigate(['/login']);
      return throwError(() => error);
    }),
  );
};`, notes: [{ line: 9, text: "Never send your token to other websites" }, { line: 11, text: "Requests cannot be edited, so make a changed copy" }, { line: 12, text: "The usual header format for a token" }, { line: 20, text: "401 means not logged in or the login expired" }, { line: 21, text: "Pass the error on so the caller can still react" }] },
    { t: 'code', lang: 'ts', title: 'app.config.ts', code: `providers: [
  provideRouter(routes),
  provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
]`, notes: [{ line: 3, text: "They run in this order on the way out, and in reverse on the way back" }] },
    { t: 'table', title: 'Status codes to handle', head: ['Code', 'Meaning', 'What the screen should do'], rows: [['0', 'No answer: offline or CORS', 'Say the server cannot be reached'], ['400 / 422', 'Bad input', 'Show field messages'], ['401', 'Not signed in', 'Go to login'], ['403', 'Not allowed', 'Explain, do not retry'], ['404', 'Not found', 'Show a not found state'], ['500 and up', 'Server failed', 'Apologise and offer retry']] },
    { t: 'hand', text: "Design the loading and error screens with the data screen. Users meet them more often than you expect." },
    { t: 'quiz', q: "In Angular, `http.post('/api/orders', order)` is called but nothing is subscribed to the result. What happens?", options: ['The request is sent and the reply is ignored', 'The request is sent twice', 'No request is sent', 'Angular throws a compile error'], answer: 2, why: "HttpClient Observables are lazy. The request starts only on subscription." },
    { t: 'quiz', q: "What is the best place in an Angular app to attach an authorization header to every API request?", options: ['An HTTP interceptor', 'Each component that makes a request', 'A route guard', 'The `index.html` file'], answer: 0, why: "An interceptor sees every HttpClient request, so the rule lives in one place." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['404 from `localhost:4200/api/...`', 'proxy not configured or server not restarted', 'check `proxyConfig`, restart `ng serve`'], ['CORS error in the console', 'calling `http://localhost:3000` directly', 'call `/api/...` through the proxy'], ['Response is HTML instead of JSON', 'wrong URL reached `index.html`', 'fix the path'], ['Interceptor never runs', 'not listed in `withInterceptors`, or the call uses `fetch`', 'register it, use `HttpClient`'], ['Two identical requests', 'two subscriptions to one Observable', 'subscribe once']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run the Express server above and an Angular page that lists products with `httpResource` and adds one with a button. It is correct when the Network tab shows a GET on load and a POST with status 201 on click, calling `reload()` afterwards shows the new row, and stopping the server shows your error state instead of a blank page.' },
    { t: 'qa', items: [
      { q: "What is an HTTP interceptor in Angular?", a: "A function in the HttpClient request chain that can inspect or change requests and responses. Typical uses are authentication headers, logging, retries, loading indicators and global error handling. Register with `provideHttpClient(withInterceptors([...]))`." },
      { q: "What is CORS and how do you handle it in Angular development?", a: "Browsers block a page from reading responses of another origin unless that server sends permitting headers. In development, proxy `/api` through `ng serve`. In production, serve both from one origin or configure CORS on the server. Angular code cannot switch it off." },
      { q: "What is `httpResource`?", a: "A signal-based way to fetch data. It takes a reactive request function and exposes `value`, `isLoading`, `error` and `reload`. It re-requests when the signals it reads change. It is meant for reads, not for writes." },
    ] },
    { t: 'keypoints', items: ['HttpClient sends nothing until you subscribe.', '`httpResource` is a neat way to read data with loading and error states.', 'Interceptors handle tokens and errors in one place.', 'Use the dev proxy for Express or Spring Boot during development.'] },
  ],
},
{
  id: 'rxjs-essentials', title: 'RxJS Essentials', minutes: 16, part: 'Part 5 · Talking to the server',
  summary: 'Observables, the handful of operators Angular teams use, and how streams meet signals.',
  blocks: [
    { t: 'h', text: 'Streams of values over time' },
    { t: 'p', text: "**RxJS** is a library for values that arrive over time. Its main type, the **Observable**, can deliver many values, then finish or fail. A Promise delivers exactly one. A sequence of values like this is often called a **stream**." },
    { t: 'diagram', kind: 'cells', title: 'A stream of search box text over time', rows: [{ label: 'typed', cells: ['l', 'la', 'lap', '(pause)', 'lapt'] }, { label: 'after debounce', cells: ['', '', '', 'lap', ''], highlight: [3] }] },
    { t: 'table', title: 'Promise vs Observable', head: ['', 'Promise', 'Observable'], rows: [['Values', 'One', 'Zero to many'], ['Starts', 'Immediately', 'On subscribe'], ['Cancel', 'No built-in way', 'Unsubscribe'], ['Operators', '`then`, `catch`', 'Large toolbox']] },
    { t: 'code', lang: 'ts', title: 'The three notifications', code: `import { Observable } from 'rxjs';

const countdown$ = new Observable<number>((subscriber) => {
  let n = 3;
  const id = setInterval(() => {
    subscriber.next(n--);
    if (n === 0) subscriber.complete();
  }, 1000);

  return () => clearInterval(id);
});

const subscription = countdown$.subscribe({
  next: (value) => console.log(value),
  error: (err) => console.error(err),
  complete: () => console.log('Go'),
});`, notes: [{ line: 3, text: "The $ suffix is a common habit that marks an Observable" }, { line: 6, text: "next pushes a value to the subscriber" }, { line: 10, text: "Cleanup, run on complete, error or unsubscribe" }, { line: 13, text: "Keep the Subscription if you may need to stop early" }], output: "3\n2\n1\nGo" },

    { t: 'analogy', title: 'In real life', text: 'An Observable is a water pipe. Nothing flows until a tap is opened (subscribe). Operators are fittings along the pipe: a filter, a valve that waits, a junction. Closing the tap (unsubscribe) stops the flow.' },
    { t: 'h', text: 'Operators' },
    { t: 'p', text: "An **operator** is a function that takes an Observable and returns a new one. You chain them inside `pipe`." },
    { t: 'table', title: 'The ones worth knowing first', head: ['Operator', 'Does'], rows: [['`map`', 'Transform each value'], ['`filter`', 'Let through only some values'], ['`tap`', 'Look without changing, for logging'], ['`debounceTime`', 'Wait for a quiet gap'], ['`distinctUntilChanged`', 'Skip repeats of the previous value'], ['`catchError`', 'Replace a failure with something else'], ['`combineLatest`', 'Combine the latest value of several streams'], ['`forkJoin`', 'Wait for all to complete, like Promise.all']] },

    { t: 'h', text: 'Flattening: when a value starts a request' },
    { t: 'p', text: "Often each value should start another Observable, such as a request per search term. The four flattening operators differ in what they do when a new value arrives while earlier work is still running." },
    { t: 'table', title: 'The interview favourite', head: ['Operator', 'On a new value', 'Use for'], rows: [['`switchMap`', 'Cancel the old, start the new', 'Search, changing filters'], ['`mergeMap`', 'Run them all together', 'Independent uploads'], ['`concatMap`', 'Queue, one after another', 'Saves that must stay in order'], ['`exhaustMap`', 'Ignore the new while busy', 'Login or pay buttons']] },
    { t: 'analogy', title: 'In real life', text: "At a tea stall: switchMap throws away your old order when you change your mind. mergeMap makes all orders at once. concatMap serves a strict queue. exhaustMap says: I am busy, ask later, and does not write it down." },
    { t: 'hand', text: "switchMap on a save button can cancel a save you wanted. Cancelling is great for reading, risky for writing." },
    { t: 'code', lang: 'ts', title: 'Type-ahead search', code: `export class Search {
  private readonly api = inject(ProductApi);
  protected readonly term = new FormControl('', { nonNullable: true });

  protected readonly results$ = this.term.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    filter((text) => text.length > 1),
    switchMap((text) =>
      this.api.list(text).pipe(
        catchError(() => of([] as Product[])),
      ),
    ),
  );
}`, notes: [{ line: 5, text: "valueChanges is a stream of the input's value from reactive forms" }, { line: 6, text: "Wait until typing pauses for 300 milliseconds" }, { line: 9, text: "A newer term cancels the older request, so stale results never overwrite fresh ones" }, { line: 11, text: "of() makes an Observable of one value. Catch here, inside switchMap, so one failure does not end the search." }] },
    { t: 'diagram', kind: 'flow', title: 'The search pipeline', direction: 'row', steps: [{ label: 'valueChanges', tone: 'gray' }, { label: 'debounceTime', sub: '300 ms', tone: 'amber' }, { label: 'distinct, filter', tone: 'amber' }, { label: 'switchMap', sub: 'request', tone: 'red' }, { label: 'results', tone: 'green' }] },
    { t: 'p', text: "To show a stream in a template, use the `async` pipe. It subscribes, gives you the latest value, redraws the component, and unsubscribes when the component goes away." },
    { t: 'code', lang: 'html', title: 'search.html (import AsyncPipe and ReactiveFormsModule)', code: `<input [formControl]="term" />

@for (product of results$ | async; track product.id) {
  <p>{{ product.name }}</p>
}`, notes: [{ line: 1, text: "Binds the input to the single control" }, { line: 3, text: "async handles subscribe and unsubscribe for you" }] },

    { t: 'h3', text: 'Walkthrough: switchMap against mergeMap' },
    { t: 'p', text: 'A user searches "a", then "ab" 100 ms later. The server is slow for "a" (500 ms) and fast for "ab" (200 ms).' },
    { t: 'diagram', kind: 'cells', title: 'Time in steps of 100 ms', rows: [{ label: 'typed', cells: ['a', 'ab', '', '', '', ''] }, { label: 'mergeMap shows', cells: ['', '', '', 'ab', '', 'a'], highlight: [5] }, { label: 'switchMap shows', cells: ['', '', '', 'ab', '', ''], highlight: [3] }], caption: 'mergeMap ends up showing the old results for "a" under the text "ab". switchMap cancelled that request.' },
    { t: 'code', lang: 'ts', title: 'Try it without a server', code: `import { delay, mergeMap, of, switchMap, concatMap, from } from 'rxjs';

const fake = (term: string) =>
  of('results for ' + term).pipe(delay(term === 'a' ? 500 : 200));

from(['a', 'ab']).pipe(switchMap(fake)).subscribe((x) => console.log('switch:', x));
from(['a', 'ab']).pipe(mergeMap(fake)).subscribe((x) => console.log('merge:', x));
from(['a', 'ab']).pipe(concatMap(fake)).subscribe((x) => console.log('concat:', x));`, notes: [{ line: 4, text: 'delay makes the shorter term the slower one.' }, { line: 6, text: 'from emits both terms immediately, one after the other.' }, { line: 8, text: 'concatMap keeps the original order, even though it takes longest.' }], output: `switch: results for ab        (200 ms)
merge: results for ab         (200 ms)
merge: results for a          (500 ms)
concat: results for a         (500 ms)
concat: results for ab        (700 ms)` },
    { t: 'h3', text: 'Subject and BehaviorSubject side by side' },
    { t: 'code', lang: 'ts', title: 'subjects.ts', code: `const plain = new Subject<number>();
plain.next(1);
plain.subscribe((v) => console.log('plain got', v));
plain.next(2);

const current = new BehaviorSubject<number>(1);
current.subscribe((v) => console.log('behavior got', v));
current.next(2);`, notes: [{ line: 2, text: 'Nobody is listening yet, so this value is lost.' }, { line: 6, text: 'It must start with a value.' }, { line: 7, text: 'A new subscriber receives the current value at once.' }], output: `plain got 2
behavior got 1
behavior got 2` },
    { t: 'h', text: 'Subjects and leaks' },
    { t: 'p', text: "A **Subject** is an Observable you can push values into yourself with `next`. A **BehaviorSubject** also remembers the latest value and gives it to new subscribers. Older codebases keep shared state in BehaviorSubjects, where new code often uses signals." },
    { t: 'p', text: "A subscription to a stream that never completes keeps running after the component is gone. That is a **memory leak**." },
    { t: 'code', lang: 'ts', title: 'Stop with the component', code: `export class Clock {
  protected readonly now = signal(new Date());

  constructor() {
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.now.set(new Date()));
  }
}`, notes: [{ line: 5, text: "interval emits forever" }, { line: 6, text: "From @angular/core/rxjs-interop. Unsubscribes when the component is destroyed." }, { line: 7, text: "Writing a signal redraws the screen" }] },

    { t: 'h', text: 'Streams and signals together' },
    { t: 'p', text: "Signals are best for **state** you read now. Observables are best for **events** over time that need timing and cancellation. Two functions bridge them." },
    { t: 'code', lang: 'ts', title: 'Bridging both worlds', code: `export class Catalog {
  private readonly api = inject(ProductApi);
  readonly query = signal('');

  private readonly results$ = toObservable(this.query).pipe(
    debounceTime(300),
    switchMap((q) => this.api.list(q)),
  );

  readonly results = toSignal(this.results$, { initialValue: [] });
}`, notes: [{ line: 5, text: "Signal to Observable, so you can use operators" }, { line: 10, text: "Observable back to signal. It subscribes now and unsubscribes with the component." }] },
    { t: 'hand', text: "You do not need two hundred operators. The ten on this page cover most of the Angular work you will see." },
    {"t":"h","text":"Common RxJS mistakes"},
    {"t":"p","text":"RxJS errors are rarely loud. The code runs and the screen is just slightly wrong, or a request fires twice. These are the ones reviewers look for."},
    {"t":"table","title":"Review checklist","head":["Mistake","Result","Fix"],"rows":[["`subscribe` inside another `subscribe`","Requests overlap and cannot be cancelled","Use a flattening operator"],["`catchError` on the outer stream","The whole stream ends after one failure","Catch on the inner request"],["Using `async` twice on one request","Two requests are sent","Read it once with `@let` or use `toSignal`"],["No cleanup on an endless stream","Memory leak","`takeUntilDestroyed`"],["`combineLatest` with a silent source","Nothing is emitted","Give it a start value with `startWith`"]]},
    {"t":"p","text":"When a pipeline misbehaves, add `tap((value) => console.log(value))` between two operators. You will see exactly where values stop, which is much faster than staring at the chain."},
    { t: 'quiz', q: "An Angular search box sends a request per term, and only the answer for the newest term matters. Which operator fits?", options: ['`mergeMap`', '`concatMap`', '`exhaustMap`', '`switchMap`'], answer: 3, why: "`switchMap` unsubscribes from the previous request when a new term arrives, so late old results cannot appear." },
    { t: 'quiz', q: "Why use the `async` pipe in an Angular template instead of subscribing by hand?", options: ['It subscribes and also unsubscribes automatically when the view is destroyed', 'It makes the server respond faster', 'It turns an Observable into a Promise permanently', 'It caches the data across page reloads'], answer: 0, why: "The pipe manages the subscription and marks the component for checking when values arrive." },
    { t: 'callout', kind: 'info', title: 'Sharing one request', text: 'Each subscription to an HTTP Observable sends its own request. To let several readers share one result, add `shareReplay({ bufferSize: 1, refCount: true })` to the pipe: it keeps the latest value and gives it to late subscribers.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a search box using the pipeline above against a fake function with `delay`, and add `tap` before and after `debounceTime`. It is correct when typing five letters quickly logs five values before the debounce and only one after it.' },
    { t: 'qa', items: [
      { q: "Explain `switchMap`, `mergeMap`, `concatMap` and `exhaustMap`.", a: "All map a value to an inner Observable. `switchMap` cancels the previous one, `mergeMap` runs them concurrently, `concatMap` queues them in order, and `exhaustMap` ignores new values while one is active." },
      { q: "How do you avoid memory leaks from subscriptions in Angular?", a: "Use the `async` pipe or `toSignal`, which clean up automatically, or add `takeUntilDestroyed()` to manual subscriptions. Streams that complete on their own, like a single HTTP request, are less of a risk, though cancelling on destroy still avoids late work." },
      { q: "When do you use signals and when RxJS?", a: "Signals for synchronous state and derived values shown in templates. RxJS for event streams needing debouncing, cancellation, retries or combining over time. `toSignal` and `toObservable` connect them." },
    ] },
    { t: 'keypoints', items: ['An Observable can emit many values and starts on subscribe.', '`switchMap` for latest only, `exhaustMap` for no double submit.', 'Clean up with `async`, `toSignal` or `takeUntilDestroyed`.', 'Signals hold state, streams handle timing.'] },
  ],
},
{
  id: 'lifecycle-change-detection-performance', title: 'Lifecycle, Change Detection and Performance', minutes: 15, part: 'Part 6 · Production ready',
  summary: 'When your code runs, how Angular decides what to redraw, and how to keep screens fast.',
  blocks: [
    { t: 'h', text: 'The life of a component' },
    { t: 'p', text: "Angular creates a component, keeps it up to date, and destroys it when it leaves the screen. That is its **lifecycle**. Methods with special names that Angular calls at those moments are **lifecycle hooks**." },
    { t: 'diagram', kind: 'flow', title: 'Order of events', direction: 'col', steps: [{ label: 'constructor', sub: 'object created, inputs not set yet', tone: 'gray' }, { label: 'ngOnChanges', sub: 'inputs received or changed', tone: 'amber' }, { label: 'ngOnInit', sub: 'once, inputs ready', tone: 'amber' }, { label: 'ngAfterContentInit', sub: 'projected content ready', tone: 'cyan' }, { label: 'ngAfterViewInit', sub: 'own template ready', tone: 'green' }, { label: 'ngOnDestroy', sub: 'cleanup', tone: 'red' }] },
    { t: 'table', title: 'What goes where', head: ['Place', 'Good for', 'Avoid'], rows: [['`constructor`', '`inject`, creating `effect`', 'Reading inputs'], ['`ngOnInit`', 'Setup that needs inputs', 'Touching elements'], ['`afterNextRender`', 'Measuring or focusing elements, starting a chart', 'Server rendering work: it runs in the browser only'], ['`DestroyRef`', 'Stopping timers and listeners', 'Forgetting it']] },
    { t: 'code', lang: 'ts', title: 'sales-chart.ts', code: `export class SalesChart {
  readonly region = input.required<string>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const element = this.canvas().nativeElement;
      const observer = new ResizeObserver(() => this.draw(element));
      observer.observe(element);

      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private draw(element: HTMLCanvasElement) {
    console.log('Draw', this.region(), element.clientWidth);
  }
}`, notes: [{ line: 3, text: "The template has <canvas #canvas>" }, { line: 6, text: "DestroyRef lets you register cleanup next to the setup" }, { line: 8, text: "Runs once, after the elements really exist in the page" }, { line: 13, text: "Without this the observer keeps the dead component alive" }, { line: 18, text: "Reading a required input here is safe, after setup" }] },
    { t: 'p', text: "With signal inputs you rarely need `ngOnChanges`. A `computed` that reads the input updates by itself." },
    { t: 'hand', text: "Whenever you write something that starts, write the line that stops it before moving on." },

    { t: 'h3', text: 'Walkthrough: watch the order yourself' },
    { t: 'code', lang: 'ts', title: 'life.ts', code: `import { Component, DestroyRef, OnInit, inject, input } from '@angular/core';

@Component({ selector: 'app-life', template: \`<p>{{ name() }}</p>\` })
export class Life implements OnInit {
  readonly name = input('guest');

  constructor() {
    console.log('constructor sees', this.name());
    inject(DestroyRef).onDestroy(() => console.log('destroyed'));
  }

  ngOnInit() {
    console.log('ngOnInit sees', this.name());
  }
}

// parent template:
// @if (show()) { <app-life name="Asha" /> }`, notes: [{ line: 8, text: 'The parent value has not arrived yet, so this shows the default. (A required input would throw here.)' }, { line: 9, text: 'Register cleanup where you set things up.' }, { line: 13, text: 'Inputs are set by now.' }, { line: 18, text: 'Turning show off removes the component and fires onDestroy.' }], output: `constructor sees guest
ngOnInit sees Asha
destroyed                  (after show becomes false)` },
    { t: 'h', text: 'Change detection' },
    { t: 'p', text: "**Change detection** is Angular's pass that compares template values with what is on screen and updates the DOM. Two questions matter: what **starts** a pass, and which components get **checked** in it." },
    { t: 'p', text: "Older Angular used a library called **Zone.js** that noticed every timer, click and network reply, and started a pass just in case. Since Angular 21, new apps are **zoneless**: Angular starts a pass only when it is told something changed." },
    { t: 'table', title: 'What tells a zoneless app to redraw', head: ['Trigger', 'Example'], rows: [['A signal read by a template changes', '`count.set(5)`'], ['A template event fires', '`(click)="save()"`'], ['An input gets a new value', 'Parent binding changes'], ['The `async` pipe receives a value', '`items$ | async`'], ['You ask for it', '`ChangeDetectorRef.markForCheck()`']] },
    { t: 'p', text: "Since Angular 22, components use the **OnPush** strategy by default: a component is checked only when one of those reasons applies to it or below it. The old check-every-time behaviour is now called **Eager**, and the upgrade tool adds it to existing components that relied on it." },
    { t: 'diagram', kind: 'tree', title: 'A signal changes in CartBadge only', root: { label: 'App', sub: 'passed through', tone: 'gray', children: [{ label: 'Header', sub: 'passed through', tone: 'gray', children: [{ label: 'CartBadge', sub: 'refreshed', tone: 'green' }] }, { label: 'ProductList', sub: 'skipped', tone: 'gray' }, { label: 'Footer', sub: 'skipped', tone: 'gray' }] } },
    { t: 'codetabs', tabs: [{ label: 'Stays stale', lang: 'ts', code: `export class Greeting {
  protected message = 'Loading';

  constructor() {
    setTimeout(() => {
      this.message = 'Hello';   // nobody is told
    }, 1000);
  }
}`, notes: [{ line: 6, text: "A plain field changed by a timer sends no notification" }] }, { label: 'Updates', lang: 'ts', code: `export class Greeting {
  protected readonly message = signal('Loading');

  constructor() {
    setTimeout(() => {
      this.message.set('Hello'); // template redraws
    }, 1000);
  }
}`, notes: [{ line: 6, text: "Setting a signal both stores the value and schedules the redraw" }] }] },
    { t: 'callout', kind: 'interview', title: 'NG0100', text: "`ExpressionChangedAfterItHasBeenCheckedError` means a value used by the template changed during the same pass that had just read it. Fix the data flow: derive with `computed`, or set the value earlier. Do not hide it with `setTimeout`." },
    { t: 'analogy', title: 'In real life', text: "Eager checking is a security guard walking every floor whenever any door anywhere opens. OnPush with signals is a sensor that says exactly which room changed." },

    { t: 'h', text: 'Performance that pays off' },
    { t: 'p', text: "Remember that the **bundle** is the JavaScript the browser downloads. Smaller first bundles and less repeated work make the biggest difference. `@defer` delays a part of a template, and its code, until a trigger happens." },
    { t: 'code', lang: 'html', title: 'dashboard.html', code: `<app-summary />

@defer (on viewport) {
  <app-sales-chart region="South" />
} @placeholder {
  <div class="chart-box">Chart appears when you scroll</div>
} @loading (minimum 300ms) {
  <p>Loading chart...</p>
} @error {
  <p>Could not load the chart.</p>
}`, notes: [{ line: 3, text: "Load when the area scrolls into view. Other triggers: idle (default), interaction, hover, timer, when." }, { line: 5, text: "Shown before loading starts. It is part of the main bundle." }, { line: 7, text: "minimum avoids a quick flash of the spinner" }] },
    { t: 'code', lang: 'html', title: 'Images with NgOptimizedImage', code: `<img ngSrc="hero.jpg" width="1200" height="500" priority alt="Sale banner" />
<img ngSrc="mouse.jpg" width="300" height="300" alt="Mouse" />`, notes: [{ line: 1, text: "Add NgOptimizedImage to imports. priority is for the biggest image visible at once." }, { line: 2, text: "Lazy loaded by default. width and height stop the page from jumping." }] },
    { t: 'table', title: 'Performance checklist', head: ['Symptom', 'Try'], rows: [['Slow first load', 'Lazy routes, `@defer`, check bundle size'], ['List flickers or lags', 'Correct `track`, paginate, virtual scrolling (draw only visible rows)'], ['Typing feels slow', 'Replace template method calls with `computed`'], ['Images load late or jump', '`ngSrc` with sizes'], ['Memory grows', 'Clean up timers and subscriptions']] },
    { t: 'hand', text: "Measure first. The Angular DevTools browser extension shows which components take time. Guessing usually optimises the wrong thing." },
    { t: 'table', title: '@defer triggers', head: ['Trigger', 'Loads when', 'Good for'], rows: [['`on idle` (default)', 'the browser is free', 'widgets needed soon'], ['`on viewport`', 'the placeholder scrolls into view', 'charts further down'], ['`on interaction`', 'the user clicks or types on it', 'comment boxes'], ['`on hover`', 'the pointer is over it', 'rich previews'], ['`on timer(2s)`', 'after the delay', 'low priority extras'], ['`when ready()`', 'your condition becomes true', 'feature switches']] },
    {"t":"h","text":"Older hooks you will still read"},
    {"t":"p","text":"Existing projects lean heavily on hooks, so you should be able to read them even if new code uses signals more. A class declares them by writing the method, usually with a matching interface such as `implements OnInit` so TypeScript checks the spelling."},
    {"t":"table","title":"Old habit, newer option","head":["Existing code","Newer option"],"rows":[["`ngOnChanges` to recalculate","`computed` from the input"],["`ngOnInit` to fetch by id","`httpResource` reading the input"],["`ngOnDestroy` to unsubscribe","`takeUntilDestroyed` or `DestroyRef`"],["`ngAfterViewInit` to use an element","`afterNextRender`"],["`markForCheck` after async work","Keep the value in a signal"]]},
    {"t":"p","text":"Do not rewrite working code just to look modern. Convert a component when you are already changing it, and run its tests before and after."},
    { t: 'quiz', q: "In a zoneless Angular app, a plain class field is changed inside `setTimeout`. What is the usual result?", options: ['The screen updates immediately', 'The screen may not update, because nothing notified Angular', 'Angular throws a compile error', 'The whole page reloads'], answer: 1, why: "Zoneless Angular redraws on notifications such as signal changes and template events. Use a signal." },
    { t: 'quiz', q: "What does an Angular `@defer (on viewport)` block do?", options: ['Hides content on small screens', 'Runs the block on the server only', 'Delays drawing all the page until scrolling stops', 'Loads and renders its content when the area scrolls into view'], answer: 3, why: "The deferred component's code is split out and fetched only when the trigger fires, with a placeholder until then." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add the `Life` component behind a toggle button, then add a `setInterval` that logs every second without clearing it. Toggle three times and watch the logs multiply. It is correct when, after you register `clearInterval` with `DestroyRef`, only one timer logs while visible and none while hidden.' },
    { t: 'qa', items: [
      { q: "What is the difference between OnPush and Eager change detection?", a: "Eager components are checked on every change detection pass. OnPush components are checked only when an input reference changes, an event fires in their subtree, a signal read by the template changes, `async` receives a value, or they are marked for check. OnPush is the default from Angular 22." },
      { q: "What is zoneless change detection?", a: "Angular schedules change detection from its own notifications, mainly signals and template events, instead of using Zone.js to patch browser APIs. It gives smaller bundles, clearer stack traces and fewer unnecessary passes. It is the default since Angular 21." },
      { q: "Where should you load data or touch the DOM in the lifecycle?", a: "Setup needing inputs belongs in `ngOnInit`, or better in reactive primitives such as `computed` and `httpResource`. DOM work belongs in `afterNextRender` or `ngAfterViewInit`. Cleanup belongs in `DestroyRef` or `ngOnDestroy`." },
    ] },
    { t: 'keypoints', items: ['Inputs are not ready in the constructor.', 'Zoneless plus OnPush means: tell Angular through signals.', 'Use `@defer`, lazy routes and `ngSrc` for speed.', 'Clean up what you start, and measure before optimising.'] },
  ],
},
{
  id: 'testing', title: 'Testing Angular Apps', minutes: 15, part: 'Part 6 · Production ready',
  summary: 'Unit test services, components and HTTP calls with Vitest and TestBed.',
  blocks: [
    { t: 'h', text: 'What to test, and with what' },
    { t: 'p', text: "A **unit test** is code that checks one small piece of your app automatically. New Angular projects run tests with **Vitest**, a test runner, using **jsdom**, an imitation of the browser DOM that runs in Node. Older projects use Karma and Jasmine, which look very similar." },
    { t: 'diagram', kind: 'layers', title: 'Levels of testing', layers: [{ label: 'End to end', sub: 'real browser, few, slow (Playwright, Cypress)', tone: 'red' }, { label: 'Component', sub: 'template and class together', tone: 'amber' }, { label: 'Service and function', sub: 'many, fast', tone: 'green' }] },
    { t: 'table', title: 'Test vocabulary', head: ['Word', 'Meaning'], rows: [['`describe`', 'A group of tests'], ['`it`', 'One test case'], ['`expect`', 'A claim that must be true'], ['`TestBed`', 'Angular tool that builds a small app for the test'], ['`fixture`', 'The wrapper around the created component'], ['fake / mock', 'A stand-in for a real dependency'], ['`vi.fn()`', 'A fake function that records its calls']] },

    { t: 'h3', text: 'What TestBed does for one test' },
    { t: 'diagram', kind: 'flow', title: 'One test, start to finish', steps: [{ label: 'Fresh TestBed', sub: 'empty injector', tone: 'gray' }, { label: 'Add fakes', sub: 'providers', tone: 'amber' }, { label: 'Create or inject', sub: 'component or service', tone: 'violet' }, { label: 'Act and expect', sub: 'red' }, { label: 'Tear down', sub: 'everything destroyed', tone: 'green' }], caption: 'Nothing carries over to the next test, so tests can run in any order.' },
    { t: 'h', text: 'Testing a service' },
    { t: 'code', lang: 'ts', title: 'cart.spec.ts', code: `import { TestBed } from '@angular/core/testing';
import { Cart } from './cart';

describe('Cart', () => {
  let cart: Cart;

  beforeEach(() => {
    cart = TestBed.inject(Cart);
  });

  it('starts empty', () => {
    expect(cart.items()).toEqual([]);
    expect(cart.total()).toBe(0);
  });

  it('adds up prices', () => {
    cart.add({ id: 1, name: 'Mouse', price: 699 });
    cart.add({ id: 2, name: 'Pad', price: 301 });

    expect(cart.total()).toBe(1000);
  });
});`, notes: [{ line: 8, text: "Each test gets a fresh TestBed, so a fresh Cart" }, { line: 12, text: "Signals are read by calling them, in tests too" }, { line: 17, text: "Arrange and act through the public methods" }, { line: 20, text: "Assert on the result, not on private fields" }] },
    { t: 'p', text: "Run `ng test`. It watches files and reruns on save. In a build pipeline use `ng test --no-watch`." },
    { t: 'hand', text: "A good test name reads like a sentence about behaviour: Cart adds up prices. Not: test add method." },

    { t: 'h', text: 'Testing a component' },
    { t: 'p', text: "Test what a user would notice: text on screen and what happens on a click." },
    { t: 'code', lang: 'ts', title: 'product-card.spec.ts', code: `import { TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  it('shows the name and reports a click', async () => {
    const fixture = TestBed.createComponent(ProductCard);
    const product = { id: 1, name: 'Mouse', price: 699 };
    fixture.componentRef.setInput('product', product);

    const added = vi.fn();
    fixture.componentInstance.added.subscribe(added);
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('h3')?.textContent).toContain('Mouse');

    page.querySelector('button')!.click();
    expect(added).toHaveBeenCalledWith(product);
  });
});`, notes: [{ line: 8, text: "Set inputs the way Angular would" }, { line: 11, text: "Listen to the output with a fake function" }, { line: 12, text: "Wait until Angular has finished rendering" }, { line: 15, text: "Check what is visible" }, { line: 18, text: "The child's contract: emit this product" }] },
    { t: 'diagram', kind: 'flow', title: 'Shape of a component test', direction: 'row', steps: [{ label: 'Arrange', sub: 'create, set inputs', tone: 'gray' }, { label: 'Wait', sub: 'whenStable', tone: 'amber' }, { label: 'Act', sub: 'click, type', tone: 'red' }, { label: 'Assert', sub: 'expect', tone: 'green' }] },
    { t: 'callout', kind: 'tip', title: 'Prefer whenStable', text: "Older tests call `fixture.detectChanges()` to force a redraw. `await fixture.whenStable()` lets Angular behave as in the real app, so a missing signal shows up as a failing test." },

    { t: 'h3', text: 'Typing into a field' },
    { t: 'code', lang: 'ts', title: 'greeting.spec.ts', code: `it('greets what you type', async () => {
  const fixture = TestBed.createComponent(Greeting);
  await fixture.whenStable();
  const page: HTMLElement = fixture.nativeElement;

  const box = page.querySelector('input')!;
  box.value = 'Asha';
  box.dispatchEvent(new Event('input'));
  await fixture.whenStable();

  expect(page.querySelector('p')?.textContent).toContain('Hello, Asha');
});`, notes: [{ line: 7, text: 'Setting value from code fires no event.' }, { line: 8, text: 'So send the input event yourself, as a real keystroke would.' }, { line: 9, text: 'Let Angular redraw before checking.' }] },
    { t: 'h', text: 'Faking dependencies and HTTP' },
    { t: 'p', text: "Tests should not call a real server. Provide a fake service, or use Angular's testing backend, which catches requests and lets you answer them." },
    { t: 'code', lang: 'ts', title: 'product-api.spec.ts', code: `import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProductApi } from './product-api';

describe('ProductApi', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
  });

  it('sends the search term', () => {
    const api = TestBed.inject(ProductApi);
    const http = TestBed.inject(HttpTestingController);
    let names: string[] = [];

    api.list('mo').subscribe((list) => (names = list.map((p) => p.name)));

    const request = http.expectOne('/api/products?q=mo');
    expect(request.request.method).toBe('GET');
    request.flush([{ id: 1, name: 'Mouse', price: 699 }]);

    expect(names).toEqual(['Mouse']);
    http.verify();
  });
});`, notes: [{ line: 8, text: "Replaces the network with a controllable fake" }, { line: 17, text: "Subscribe, or no request is made" }, { line: 19, text: "Fails unless exactly one request matches this address" }, { line: 21, text: "Answer it with test data" }, { line: 24, text: "Fails if any unexpected request is left over" }] },
    { t: 'code', lang: 'ts', title: 'A fake service and a guard', code: `const fakeAuth = { isLoggedIn: () => false };

TestBed.configureTestingModule({
  providers: [{ provide: Auth, useValue: fakeAuth }, provideRouter([])],
});

const result = TestBed.runInInjectionContext(() =>
  authGuard({} as ActivatedRouteSnapshot, { url: '/orders' } as RouterStateSnapshot),
);

expect(String(result)).toBe('/login?returnUrl=%2Forders');`, notes: [{ line: 4, text: "Whoever injects Auth gets the fake" }, { line: 7, text: "Lets inject() work while you call the guard like a function" }, { line: 11, text: "The returned UrlTree prints as the redirect address" }] },
    { t: 'analogy', title: 'In real life', text: "A pilot practises engine failure in a simulator, not in a real plane. A fake server lets you practise the 500 error whenever you like." },
    { t: 'hand', text: "Always write the failure case too. Flush an error status and check the user sees a message." },
    { t: 'h3', text: 'A component with a fake service' },
    { t: 'code', lang: 'ts', title: 'cart-badge.spec.ts', code: `import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Cart } from './cart';
import { CartBadge } from './cart-badge';

it('shows the count and total from the cart', async () => {
  const fakeCart = {
    items: signal([{ id: 1, name: 'Mouse', price: 699 }]),
    total: signal(699),
  };
  TestBed.configureTestingModule({
    providers: [{ provide: Cart, useValue: fakeCart }],
  });

  const fixture = TestBed.createComponent(CartBadge);
  await fixture.whenStable();
  expect(fixture.nativeElement.textContent).toContain('1 items, 699 rupees');

  fakeCart.total.set(1000);
  await fixture.whenStable();
  expect(fixture.nativeElement.textContent).toContain('1000 rupees');
});`, notes: [{ line: 7, text: 'The fake offers only what the template reads.' }, { line: 12, text: 'Whoever injects Cart now gets the fake.' }, { line: 19, text: 'Changing a signal in the test proves the screen follows it.' }] },
    {"t":"h","text":"Writing tests that stay useful"},
    {"t":"p","text":"A test should fail when behaviour breaks and stay green when you only reorganise code. Tests that check private fields or exact HTML structure fail after harmless edits, and teams soon stop trusting them. Look for what a user or a caller can observe."},
    {"t":"table","title":"Brittle and sturdy","head":["Brittle","Sturdy"],"rows":[["Checks that a private method was called","Checks the result on screen"],["Selects `div > div:nth-child(2)`","Selects a `data-testid` attribute or a button"],["Waits with a fixed `setTimeout`","Awaits `whenStable` or uses fake timers"],["One huge test for the whole page","One behaviour per test"],["Shares data between tests","Builds fresh data each time"]]},
    {"t":"code","lang":"ts","title":"Controlling time with fake timers","code":"it('hides the toast after 3 seconds', () => {\n  vi.useFakeTimers();\n  const toast = TestBed.inject(Toast);\n\n  toast.show('Saved');\n  vi.advanceTimersByTime(3000);\n\n  expect(toast.message()).toBe('');\n  vi.useRealTimers();\n});","notes":[{"line":2,"text":"Replaces the real clock for this test"},{"line":6,"text":"Jumps forward instantly, so the test stays fast"},{"line":9,"text":"Put the real clock back for other tests"}]},
    { t: 'quiz', q: "In an Angular test, what is `HttpTestingController` used for?", options: ['Starting a real backend server', 'Measuring request speed', 'Catching requests made by HttpClient and answering them with test data', 'Testing route navigation'], answer: 2, why: "With `provideHttpClientTesting()`, no real network is used. You expect a request and `flush` a response." },
    { t: 'quiz', q: "How do you give a value to a signal input of a component created with `TestBed.createComponent`?", options: ["`fixture.componentRef.setInput('name', value)`", 'Assign `fixture.componentInstance.name = value`', 'Add it to `angular.json`', "Call `TestBed.inject('name')`"], answer: 0, why: "Signal inputs are read-only from outside through assignment. `setInput` sets them the way a parent binding would." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`NG0201: No provider for ...`', 'a dependency was not provided', 'add it or a fake to `providers`'], ['Text is empty in the assertion', 'checked before rendering', '`await fixture.whenStable()`'], ['`Expected one matching request, found none`', 'never subscribed, or URL differs', 'subscribe; include the query string'], ['A test passes but should fail', '`expect` inside a callback that never ran', 'assert after, on a captured value'], ['`NG0950` in a component test', 'required input not set', '`setInput` before waiting']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write tests for `Cart.remove`: removing an existing id lowers the total, removing an unknown id changes nothing. Then break `remove` on purpose. It is correct when both pass with the right code and at least one fails with the broken code. A test you have never seen fail has proved nothing.' },
    { t: 'qa', items: [
      { q: "What is TestBed?", a: "Angular's testing utility that creates a small test application, where you can configure providers and imports, create components and inject services." },
      { q: "How do you test a component that depends on a service?", a: "Provide a fake in the test with `{ provide: RealService, useValue: fake }`, create the component, wait for stability, then assert on the rendered DOM and on the calls the fake received." },
      { q: "What is the difference between unit and end-to-end tests?", a: "Unit tests check small pieces in isolation, run fast and pinpoint failures. End-to-end tests drive the whole app in a real browser, give confidence in real user journeys, but are slower and more fragile. Keep many of the former and a few of the latter." },
    ] },
    { t: 'keypoints', items: ['New projects test with Vitest through `ng test`.', '`TestBed` creates services and components.', 'Use `setInput`, `await whenStable`, then check the DOM.', 'Fake dependencies and HTTP. Test failures too.'] },
  ],
},
{
  id: 'build-and-deploy', title: 'Building and Deploying', minutes: 16, part: 'Part 6 · Production ready',
  summary: 'Produce release files, configure environments, serve routes correctly and keep Angular up to date.',
  blocks: [
    { t: 'h', text: 'ng build' },
    { t: 'p', text: "Browsers cannot run your TypeScript and templates as written. `ng build` compiles them into plain JavaScript, removes unused code and shrinks the files. Angular's compiler turns templates into code ahead of time, called **AOT** compilation, so many template mistakes fail the build instead of failing for users." },
    { t: 'diagram', kind: 'flow', title: 'From source to users', direction: 'row', steps: [{ label: 'src/', sub: 'TS, HTML, CSS', tone: 'gray' }, { label: 'ng build', sub: 'compile, shrink', tone: 'red' }, { label: 'dist/shop-app/browser', sub: 'static files', tone: 'amber' }, { label: 'Web server', sub: 'or CDN', tone: 'green' }] },
    { t: 'p', text: "The output is **static files**: files a server sends as they are. A **CDN** is a network of servers that keeps copies close to users. File names contain a short code from their contents, so browsers can cache them for a long time and still pick up a new release." },
    { t: 'code', lang: 'bash', title: 'terminal', code: `ng build
ls dist/shop-app/browser
ng build --configuration development`, notes: [{ line: 1, text: "Uses the production configuration by default" }, { line: 2, text: "index.html, main-*.js, styles-*.css and one chunk per lazy part" }, { line: 3, text: "Readable output for debugging a build problem" }] },
    { t: 'p', text: "The build also checks **budgets**: size limits set in `angular.json`. It warns or fails when the first download grows too large. Treat a warning as a question, not as a number to raise." },

    { t: 'h3', text: 'Finding what makes the bundle big' },
    { t: 'steps', items: [{ title: 'Read the build output', text: '`ng build` lists each file with its raw and estimated transfer size, split into initial and lazy.' }, { title: 'Ask for details', text: '`ng build --stats-json` writes a description of what went into each file.' }, { title: 'Look inside', text: 'Load that file into an analyser such as the esbuild bundle analyzer. Large libraries stand out.' }, { title: 'Move or replace', text: 'Lazy load the page that needs the library, wrap the part in `@defer`, or use something smaller.' }] },
    { t: 'h', text: 'Environments' },
    { t: 'p', text: "Development and production often need different settings, such as the API address. Run `ng generate environments` to create the files and the replacement rules." },
    { t: 'code', lang: 'ts', title: 'src/environments/', code: `// environment.ts  (used by production builds)
export const environment = {
  apiUrl: 'https://api.example.com',
};

// environment.development.ts  (swapped in during development)
export const environment = {
  apiUrl: '/api',
};

// anywhere in the app
// import { environment } from '../environments/environment';`, notes: [{ line: 3, text: "The production value" }, { line: 8, text: "Goes through the dev proxy" }, { line: 12, text: "Always import the base file. The build swaps it for you." }] },
    { t: 'callout', kind: 'warn', title: 'Nothing in the browser is secret', text: "Everything in these files ships to every visitor. Never put database passwords or private API keys there. Keep secrets on the server." },
    { t: 'hand', text: "Open the built files and search for your API key once. If you can find it, so can anyone." },

    { t: 'h3', text: 'Why the file names have codes in them' },
    { t: 'diagram', kind: 'seq', title: 'A returning visitor after a new release', actors: ['Browser', 'Web server'], messages: [{ from: 0, to: 1, text: 'GET /index.html (always ask)' }, { from: 1, to: 0, text: 'new index.html naming main-B7.js', dashed: true }, { from: 0, to: 0, text: 'main-A3.js is cached but no longer named' }, { from: 0, to: 1, text: 'GET /main-B7.js' }, { from: 1, to: 0, text: 'new code, cache for a year', dashed: true }], caption: 'The file names here are shortened. Unchanged chunks keep their names and are not downloaded again.' },
    { t: 'table', title: 'Caching rules for the output', head: ['File', 'Cache-Control', 'Why'], rows: [['`index.html`', '`no-cache`', 'it must be checked each time, because it names the other files'], ['`main-*.js`, `chunk-*.js`, `styles-*.css`', '`max-age=31536000, immutable`', 'a changed file gets a new name'], ['images in `public/` without a code', 'a short time', 'the name stays the same when the content changes']] },
    { t: 'h', text: 'The refresh problem' },
    { t: 'p', text: "Clicking to `/orders` works, but refreshing there gives 404. The server looks for a file called `orders`, which does not exist. It must send `index.html` for unknown paths and let the Angular router take over. This is the **SPA fallback**." },
    { t: 'diagram', kind: 'seq', title: 'Refreshing a deep link', actors: ['Browser', 'Web server', 'Angular router'], messages: [{ from: 0, to: 1, text: 'GET /orders' }, { from: 1, to: 0, text: 'no such file, send index.html', dashed: true }, { from: 0, to: 2, text: 'app starts' }, { from: 2, to: 0, text: 'draws Orders page', dashed: true }] },
    { t: 'codetabs', tabs: [{ label: 'nginx', lang: 'nginx', code: `server {
  listen 80;
  root /usr/share/nginx/html;

  location /api/ {
    proxy_pass http://api:3000;
  }

  location / {
    try_files $uri $uri/ /index.html;
  }
}`, notes: [{ line: 6, text: "Forward API calls to the backend, so the browser sees one origin" }, { line: 10, text: "Serve the file if it exists, otherwise index.html" }] }, { label: 'Express 5', lang: 'js', code: `import express from 'express';
import path from 'node:path';

const app = express();
const dist = path.resolve('dist/shop-app/browser');

// register your /api routes here, before the lines below

app.use(express.static(dist));
app.get('/{*splat}', (req, res) => res.sendFile(path.join(dist, 'index.html')));

app.listen(3000);`, notes: [{ line: 9, text: "Serves real files" }, { line: 10, text: "Everything else gets index.html. API routes must be registered earlier." }] }, { label: 'Spring Boot', lang: 'java', code: `@Controller
public class SpaController {

  @GetMapping({ "/orders", "/products/{id}", "/login" })
  public String forward() {
    return "forward:/index.html";
  }
}`, notes: [{ line: 4, text: "List your Angular paths. Copy the build output into src/main/resources/static." }, { line: 6, text: "Serve the app while keeping the same address in the browser" }] }] },

    { t: 'h', text: 'A container image' },
    { t: 'p', text: "A **container image** packages an app with what it needs to run. A common Angular image builds with Node, then keeps only the output in a small nginx image." },
    { t: 'code', lang: 'dockerfile', title: 'Dockerfile', code: `FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/shop-app/browser /usr/share/nginx/html`, notes: [{ line: 4, text: "Installs exactly what the lock file says" }, { line: 8, text: "A fresh small image: Node and source code are left behind" }, { line: 10, text: "Copy only the built files" }] },
    { t: 'p', text: "Static hosts such as Firebase, Netlify or Vercel also work, with the same fallback rule. `ng deploy` can publish through a plugin added with `ng add`." },

    { t: 'h', text: 'SSR and staying current' },
    { t: 'table', title: 'Rendering choices', head: ['Mode', 'HTML is made', 'Good for'], rows: [['Client side', 'In the browser', 'Dashboards behind a login'], ['Server-side rendering (SSR)', 'On the server per request', 'Pages that need search visibility and fresh data'], ['Prerendering (SSG)', 'At build time', 'Docs, marketing pages']] },
    { t: 'p', text: "`ng add @angular/ssr` adds server rendering. The browser then **hydrates** the page: it attaches behaviour to the HTML already there instead of drawing it again. With SSR, code that uses `window` or `localStorage` must run only in the browser, for example inside `afterNextRender`." },
    { t: 'analogy', title: 'In real life', text: "Client rendering delivers flat-pack furniture to assemble at home. Server rendering delivers it assembled, and hydration is plugging in the lamp that was built into it." },
    { t: 'code', lang: 'bash', title: 'Upgrading', code: `ng update
ng update @angular/core@22 @angular/cli@22`, notes: [{ line: 1, text: "Lists what can be updated" }, { line: 2, text: "Runs code migrations too. Move one major version at a time." }] },
    { t: 'hand', text: "Angular releases a new major version about every six months. Upgrading often is boring. Upgrading four versions at once is a project." },
    {"t":"h","text":"Before you press release"},
    {"t":"p","text":"A build that works on your laptop can still fail for users. Run the production output once, not only `ng serve`, and walk through the main journeys. A short written checklist saves you from the same mistake twice."},
    {"t":"table","title":"Release checklist","head":["Check","Why"],"rows":[["`ng test --no-watch` passes","Catch broken behaviour early"],["`ng build` has no budget warnings","The first load stays fast"],["Refresh a deep link","Confirms the SPA fallback"],["API address is the production one","Avoids calls to `localhost`"],["`index.html` is not cached for long","Users get the new release"],["A way to return to the previous version","A bad release is undone quickly"]]},
    {"t":"p","text":"A **CI pipeline** is a script that a server runs on every change: install with `npm ci`, test, build, then publish. Let it run these steps, so releases do not depend on one person remembering them."},
    { t: 'quiz', q: "A deployed Angular app works when you click to `/profile`, but refreshing that page shows 404. What is the fix?", options: ['Rebuild with the development configuration', 'Configure the server to return `index.html` for unknown paths', 'Remove the Angular router', 'Add a route guard'], answer: 1, why: "The server has no file named `profile`. With the fallback, the app loads and the router handles the path." },
    { t: 'quiz', q: "Is it safe to put a private payment secret key in an Angular environment file?", options: ['Yes, the build encrypts it', 'Yes, if the build is minified', 'Yes, in the production file only', 'No, everything in it is shipped to the browser'], answer: 3, why: "Anyone can read the downloaded JavaScript. Secrets must stay on the server." },
    { t: 'h3', text: 'Settings that change without rebuilding' },
    { t: 'p', text: 'Environment files are baked into the build. If one build must run in testing and then in production, load a small JSON file at startup instead.' },
    { t: 'code', lang: 'ts', title: 'app.config.ts', code: `export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideAppInitializer(() => inject(AppSettings).load()),
  ],
};

@Service()
export class AppSettings {
  private readonly http = inject(HttpClient);
  apiUrl = '';

  load() {
    return this.http.get<{ apiUrl: string }>('/config.json')
      .pipe(tap((c) => (this.apiUrl = c.apiUrl)));
  }
}`, notes: [{ line: 4, text: 'Angular waits for this to finish before drawing the app. It accepts an Observable or a Promise.' }, { line: 14, text: 'config.json sits in public/ and each server can have its own copy. It is public, so no secrets.' }] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Blank page, 404 for `main-*.js`', 'app served from a sub-folder', 'build with `--base-href /shop/`'], ['nginx shows its welcome page', 'copied the wrong folder', 'copy `dist/<name>/browser`'], ['API calls return HTML', 'the fallback caught `/api`', 'define the `/api` rule'], ['Users still see the old app', '`index.html` cached', '`Cache-Control: no-cache` on it'], ['`window is not defined`', 'browser API used during server rendering', 'move into `afterNextRender`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run `ng build`, serve the output folder with any static server, then open a deep link and refresh. It is correct when you first see a 404 without the fallback, and the page loads once the fallback is configured.' },
    { t: 'qa', items: [
      { q: "What is AOT compilation?", a: "Ahead-of-time compilation turns Angular templates into JavaScript during the build. The browser does less work, bundles are smaller since the compiler is not shipped, and template errors are caught early." },
      { q: "How do you manage different settings per environment?", a: "Use environment files with `fileReplacements` in `angular.json`, created by `ng generate environments`. For settings that must change without rebuilding, load a config file at startup. Never store secrets in either." },
      { q: "What is the difference between SSR and client-side rendering?", a: "With client rendering the server sends a nearly empty page and the browser builds it. With SSR the server sends ready HTML, which shows content sooner and helps search indexing, then the app hydrates it. SSR needs a server runtime and care with browser-only APIs." },
    ] },
    { t: 'keypoints', items: ['`ng build` writes static files to `dist/<name>/browser`.', 'Environment files configure builds and are public.', 'Always set up the SPA fallback.', 'Update one major version at a time with `ng update`.'] },
  ],
},
{
  id: 'interview-round', title: 'The Angular Interview Round', minutes: 15, part: 'Part 7 · Interview',
  summary: 'How to answer the common questions, spot bugs on the spot, and design a feature out loud.',
  blocks: [
    { t: 'h', text: 'What interviewers are checking' },
    { t: 'p', text: "Interviewers rarely want a recited definition. They want to hear what a thing is, why it exists, and when you would pick something else. Use that three part shape and your answers will sound like experience." },
    { t: 'diagram', kind: 'flow', title: 'A strong answer', direction: 'row', steps: [{ label: 'What', sub: 'one sentence', tone: 'gray' }, { label: 'Why', sub: 'problem it solves', tone: 'amber' }, { label: 'Example', sub: 'from your project', tone: 'green' }, { label: 'Trade-off', sub: 'when not to', tone: 'red' }] },
    { t: 'table', title: 'Old and new: be ready for both', head: ['Older codebases', 'Current Angular'], rows: [['NgModules', 'Standalone components'], ['`*ngIf`, `*ngFor`', '`@if`, `@for`'], ['`@Input`, `@Output`', '`input()`, `output()`'], ['Constructor injection', '`inject()`'], ['`@Injectable({ providedIn: \'root\' })`', '`@Service()`'], ['`BehaviorSubject` for state', 'Signals'], ['Zone.js, check everything', 'Zoneless, OnPush by default'], ['Class guards and interceptors', 'Functions'], ['Karma and Jasmine', 'Vitest']] },
    { t: 'hand', text: "Never sneer at the old style in an interview. The team asking may be maintaining it, and they want someone who can." },
    { t: 'callout', kind: 'info', title: 'NgModule in one minute', text: "An `NgModule` is a class that groups components: `declarations` lists what it owns, `imports` what it uses, `exports` what others may use, and `providers` its services. Standalone components made it optional." },

    { t: 'h', text: 'Find the bug' },
    { t: 'p', text: "Many rounds show you a short component and ask what is wrong. Try this one before reading the notes." },
    { t: 'code', lang: 'ts', title: 'orders.ts (has problems)', code: `export class Orders {
  private readonly http = inject(HttpClient);
  orders: Order[] = [];

  constructor() {
    this.http.get<Order[]>('/api/orders')
      .subscribe((list) => (this.orders = list));

    setInterval(() => this.refresh(), 5000);
  }

  total() {
    return this.orders.reduce((sum, o) => sum + o.amount, 0);
  }

  refresh() {
    this.http.get<Order[]>('/api/orders');
  }
}`, notes: [{ line: 3, text: "A plain field set from a late reply will not redraw in a zoneless app" }, { line: 9, text: "The timer is never cleared, so it outlives the component" }, { line: 12, text: "Called from a template, this repeats the sum on every check. Use computed." }, { line: 17, text: "No subscribe, so this request is never sent" }] },
    { t: 'code', lang: 'ts', title: 'orders.ts (fixed)', code: `export class Orders {
  protected readonly orders = httpResource<Order[]>(
    () => '/api/orders',
    { defaultValue: [] },
  );

  protected readonly total = computed(() =>
    this.orders.hasValue()
      ? this.orders.value().reduce((sum, o) => sum + o.amount, 0)
      : 0,
  );

  constructor() {
    const timer = setInterval(() => this.orders.reload(), 5000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}`, notes: [{ line: 2, text: "Signals for data, loading and error, with no manual subscribe" }, { line: 7, text: "Cached until the orders change" }, { line: 8, text: "Safe even when the request failed" }, { line: 15, text: "Start and stop written together" }] },

    { t: 'table', title: 'Spot-the-bug patterns', head: ['Clue in the code', 'Likely problem'], rows: [['`.subscribe(` with no cleanup on `interval` or `valueChanges`', 'memory leak'], ['A method call in `{{ }}` that loops', 'repeated work: use `computed`'], ['`.push(` on a signal value', 'screen does not update'], ['`providers: [SomeService]` on a component', 'a second, separate instance'], ['Plain field set in a `setTimeout` or HTTP reply', 'no redraw in zoneless apps'], ['`@for` with `track $index` on a sortable list', 'rows lose their state']] },
    { t: 'h', text: 'Design a feature out loud' },
    { t: 'p', text: "A typical task: build a product admin page with search, edit and role based access. Walk through the layers in order and name your choices." },
    { t: 'steps', items: [{ title: 'Routes', text: 'A lazy `admin` section with `canMatch` for the role. State clearly that the API checks the role too.' }, { title: 'Components', text: 'A page component that loads data, and small presentational ones (table, row, edit form) that only take inputs and emit outputs.' }, { title: 'Data', text: 'An API service for HTTP. `httpResource` for reads, `HttpClient` for writes.' }, { title: 'Search', text: 'Debounce the typing and cancel stale requests with `switchMap`. Keep the term in the URL.' }, { title: 'Form', text: 'A reactive form with validators, and server errors shown next to fields.' }, { title: 'Cross-cutting', text: 'Interceptors for the token and for 401. Loading, empty and error states.' }, { title: 'Tests', text: 'Service with the HTTP testing backend, components through the DOM.' }] },
    { t: 'diagram', kind: 'layers', title: 'The architecture you just described', layers: [{ label: 'Routes and guards', tone: 'gray' }, { label: 'Page components', sub: 'load and coordinate', tone: 'red' }, { label: 'Presentational components', sub: 'inputs and outputs', tone: 'amber' }, { label: 'Services', sub: 'state and HTTP', tone: 'cyan' }, { label: 'Express or Spring API', sub: 'real security and data', tone: 'green' }] },
    { t: 'analogy', title: 'In real life', text: "An architect explaining a house starts with the rooms and how you move between them, then the wiring. Start with routes and components, then details. Starting with the wiring loses the listener." },
    { t: 'hand', text: "Say what you do not know. Then say how you would find out. That answer beats a confident guess every time." },

    { t: 'h', text: 'Quick fire' },
    { t: 'table', title: 'One line answers to rehearse', head: ['Question', 'Short answer'], rows: [['Component vs directive', 'A component has a template. A directive adds behaviour to an existing element.'], ['`ng-template` vs `ng-container`', 'A stored fragment drawn on demand, vs a grouping element that adds nothing to the DOM.'], ['Pure vs impure pipe', 'Pure runs when inputs change. Impure runs on every check.'], ['`constructor` vs `ngOnInit`', 'Construction and injection, vs setup once inputs are set.'], ['`Subject` vs `BehaviorSubject`', 'The second holds a current value for new subscribers.']] },
    { t: 'p', text: "A **directive**, from that table, is a class that adds behaviour to an element already in a template. `routerLink` and `ngModel` are directives." },
    { t: 'code', lang: 'ts', title: 'A small directive, often asked', code: `@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
    '[style.background]': "active() ? color() : ''",
  },
})
export class Highlight {
  readonly color = input('#fde68a', { alias: 'appHighlight' });
  protected readonly active = signal(false);
}

// usage: <p appHighlight="#bbf7d0">Hover me</p>`, notes: [{ line: 2, text: "Square brackets: applies to any element with this attribute" }, { line: 3, text: "host wires events and bindings on that element" }, { line: 10, text: "alias lets the attribute itself carry the value" }] },
    { t: 'qa', items: [{ q: 'What happens between clicking a button and the screen changing?', a: 'The template listener runs your method, the method sets a signal, the signal notifies the views that read it, Angular schedules change detection, and only the changed text or attributes in the DOM are updated.' }, { q: 'Why must `@for` have `track`?', a: 'It tells Angular which element belongs to which item, so it can move and keep elements instead of rebuilding them, which preserves focus and typed values.' }, { q: 'A component needs data by route id. How would you load it?', a: 'Take the id as an input through component input binding and pass it to `httpResource`, so a change of id loads again without manual subscriptions.' }] },
    {"t":"h","text":"The coding task"},
    {"t":"p","text":"Some companies give a small live task: a todo list, a searchable table or a form with validation. They watch how you work more than how fast you type. Say your plan first, build the smallest working version, then improve it."},
    {"t":"table","title":"What reviewers notice","head":["Good sign","Warning sign"],"rows":[["Types for the data","`any` everywhere"],["`track` by id","Tracking position on a list that changes"],["Loading, empty and error states","Only the happy path"],["State in signals or services","Direct DOM edits with `document`"],["Small components with clear names","One giant component"]]},
    {"t":"p","text":"Practise one task end to end before the interview, from `ng new` to a passing test, without looking things up. The gaps you find that evening are the ones that would have cost you the round."},
    { t: 'quiz', q: "In Angular, what is the main difference between a component and a directive?", options: ['A directive cannot use dependency injection', 'A component has its own template, a directive adds behaviour to an existing element', 'A component cannot have inputs', 'A directive only works inside forms'], answer: 1, why: "A component is a directive with a template. Plain directives attach behaviour or styling to elements." },
    { t: 'quiz', q: "An Angular template calls `{{ expensiveTotal() }}`, where this is an ordinary method that loops over thousands of rows. What is the best improvement?", options: ['Make it a `computed` signal based on signal data', 'Call the method twice and compare', 'Move the loop into `index.html`', 'Switch the component to the Eager strategy'], answer: 0, why: "`computed` caches the result until its source signals change, while a method runs again on every check of the component." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Set a 45 minute timer and build a searchable product table from `ng new`: a service, `httpResource` or a fake list, a search signal, a `computed` filtered list, loading and empty states, and one test. Explain each choice aloud as you go. It is correct when the app runs, `ng test --no-watch` passes, and you can give the trade-off for at least three decisions.' },
    { t: 'qa', title: 'Mixed round', items: [
      { q: "How would you improve a slow Angular application?", a: "Measure first with browser and Angular DevTools. Then lazy load routes and `@defer` heavy parts, fix `track`, replace template method calls with `computed`, use signals with OnPush, paginate or virtualise long lists, optimise images and check bundle budgets." },
      { q: "How do you share state between unrelated components?", a: "A service holding private signals with read-only views and methods that update them. For very large apps a state library such as NgRx may help with structure and tooling, but a service is enough for most cases." },
      { q: "How would you handle authentication in an Angular app?", a: "An auth service holds the signed-in state, an interceptor attaches credentials and handles 401, and guards control navigation. The server enforces every permission. For token storage, prefer HttpOnly cookies (which page scripts cannot read) where possible, because scripts can read local storage. Cookies are sent automatically, so add protection against cross-site request forgery: another site triggering requests as the user." },
      { q: "How does Angular protect against cross-site scripting (attackers getting their script to run in your page)?", a: "It treats bound values as untrusted and escapes or sanitises them. Risk returns when you call `bypassSecurityTrust` methods or manipulate the DOM directly with user input, so avoid both." },
      { q: "What changed in recent Angular versions that you care about?", a: "Standalone components by default, built-in control flow, signals with signal inputs, zoneless by default from 21, Vitest for new projects, and in 22 OnPush by default, stable signal forms and resource APIs, and `@Service`." },
    ] },
    { t: 'keypoints', items: ['Answer with what, why, example and trade-off.', 'Know the old and new spelling of each feature.', 'Check bug questions for missing subscribe, leaks and unnotified state.', 'Design from routes down to the API, and say where security really lives.'] },
  ],
},
  ],
};
