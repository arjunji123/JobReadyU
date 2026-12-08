// Java & Spring Boot. Code targets Spring Boot 4.2 (Spring Framework 7.1, Spring Security 7.2) on Java 25.
const h = (text) => ({ t: 'h', text });
const h3 = (text) => ({ t: 'h3', text });
const p = (text) => ({ t: 'p', text });
const list = (...items) => ({ t: 'list', items });
const hand = (text) => ({ t: 'hand', text });
const note = (kind, title, text) => ({ t: 'callout', kind, title, text });
const analogy = (title, text) => ({ t: 'analogy', title, text });
// Each note names a piece of text; the arrow goes to the first line that contains it.
const block = (lang) => (title, source, notes = [], output) => {
  const lines = source.split('\n');
  return {
    t: 'code', lang, title, code: source,
    notes: notes.map(([find, text]) => {
      const at = lines.findIndex((l) => l.includes(find));
      if (at < 0) throw new Error(`Note target "${find}" not found in "${title}"`);
      return { line: at + 1, text };
    }),
    ...(output ? { output } : {}),
  };
};
const java = block('java');
const shell = block('bash');
const yaml = block('yaml');
const xml = block('xml');
const sql = block('sql');
const http = block('http');
const docker = block('dockerfile');
const table = (title, head, rows) => ({ t: 'table', title, head, rows });
const steps = (...items) => ({ t: 'steps', items: items.map(([title, text]) => ({ title, text })) });
const flow = (title, items, caption, direction) => ({ t: 'diagram', kind: 'flow', title, caption, ...(direction ? { direction } : {}), steps: items.map(([label, sub, tone]) => ({ label, sub, tone })) });
const layers = (title, rows, caption) => ({ t: 'diagram', kind: 'layers', title, caption, layers: rows.map(([label, sub, tone]) => ({ label, sub, tone })) });
const seq = (title, actors, messages, caption) => ({ t: 'diagram', kind: 'seq', title, caption, actors, messages: messages.map(([from, to, text, dashed]) => ({ from, to, text, ...(dashed ? { dashed: true } : {}) })) });
const tree = (title, root, caption) => ({ t: 'diagram', kind: 'tree', title, caption, root });
const cells = (title, rows, caption) => ({ t: 'diagram', kind: 'cells', title, caption, rows });
const node = (label, sub, ...children) => ({ label, sub, ...(children.length ? { children } : {}) });
const graph = (title, nodes, edges, caption) => ({ t: 'diagram', kind: 'graph', title, caption, nodes: nodes.map(([id, label, x, y, tone]) => ({ id, label, x, y, tone })), edges: edges.map(([from, to, label]) => ({ from, to, label, directed: true })) });
// Moves the right option to a different position in each quiz, so the answer cannot be guessed by place.
let quizCount = 0;
const quiz = (q, options, answer, why) => {
  const at = (quizCount++ * 3 + 1) % options.length;
  const shuffled = options.filter((_, i) => i !== answer);
  shuffled.splice(at, 0, options[answer]);
  return { t: 'quiz', q, options: shuffled, answer: at, why };
};
const qa = (...items) => ({ t: 'qa', title: 'Interview questions', items: items.map(([q, a]) => ({ q, a })) });
const keys = (...items) => ({ t: 'keypoints', items });

const PART1 = 'Part 1 · Foundations';
const PART2 = 'Part 2 · Building the API';
const PART3 = 'Part 3 · Data';
const PART4 = 'Part 4 · Secure and test';
const PART5 = 'Part 5 · Production and beyond';

const lectures = [];

// ---------------------------------------------------------------- 1
lectures.push({
  id: 'web-and-http', title: 'How Web Applications and HTTP Work', minutes: 21, part: PART1,
  summary: 'Servers, ports, requests, responses and status codes, with a tiny web server in plain Java.',
  blocks: [
    h('From a program that ends to a program that waits'),
    p("Every Java program you have written so far starts at `main`, does its work and stops. A **web application** is different. It starts, then **waits**. Other programs send it questions over a network, it answers each one, and it keeps waiting until you shut it down."),
    p("The program that asks is the **client**: a browser, a mobile app or another service. The program that waits and answers is the **server**. The word server is also used for the computer it runs on, so listen for which one is meant."),
    seq('One visit to a bookshop', ['Phone app', 'Bookstore server', 'Database'], [
      [0, 1, 'Give me book 7'],
      [1, 2, 'find the row with id 7'],
      [2, 1, 'one row', true],
      [1, 0, 'the book as text', true],
    ], 'A database is a separate program whose job is to store data safely. The client never talks to it directly.'),
    analogy('A shop counter', "A shopkeeper opens in the morning and waits. A customer asks for something, gets an answer and leaves. The shopkeeper does not close the shop after one sale. Your server is the shopkeeper."),
    h('Addresses: IP, port and URL'),
    p("To reach a server you need to know where it is. An **IP address** is the number of a computer on a network. A **port** is a number that picks one program on that computer, because many programs can wait at once. Your own computer is always reachable as `localhost`."),
    p("A **URL** puts the address together in one line. In `http://localhost:8080/books?author=Martin`, the parts are the scheme, the host, the port, the path and the query."),
    table('Reading a URL', ['Part', 'In the example', 'What it answers'], [
      ['Scheme', '`http`', 'Which rules do we speak?'],
      ['Host', '`localhost`', 'Which computer?'],
      ['Port', '`8080`', 'Which program on it?'],
      ['Path', '`/books`', 'Which thing do you want?'],
      ['Query', '`author=Martin`', 'Any extra filters or options?'],
    ]),
    h('HTTP: the rules of the conversation'),
    p("**HTTP** (HyperText Transfer Protocol) is the agreed format for the question, called a **request**, and the answer, called a **response**. Both are plain text with the same shape: a first line, then **headers** (name and value pairs that describe the message), a blank line, and an optional **body** that carries the data."),
    http('A request and its response', String.raw`POST /books HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{"title": "Clean Code", "price": 499}

HTTP/1.1 201 Created
Location: /books/7
Content-Type: application/json

{"id": 7, "title": "Clean Code", "price": 499}`, [
      ['POST /books', 'The method says what you want to do. The path says to which thing.'],
      ['Content-Type', 'A header telling the other side how to read the body.'],
      ['{"title"', 'The body, written in JSON.'],
      ['201 Created', 'The status code: the short verdict of the response.'],
      ['Location', 'Where the new book now lives.'],
    ]),
    p("**JSON** is a text format for data: objects in curly braces, lists in square brackets, and keys in double quotes. It is popular because every language can read and write it. A server that answers other programs with data like this is called a **web API**."),
    hand("An HTTP request is only text. Once that clicks, a web framework stops looking like magic. It reads text, calls your method, and writes text back."),
        h3('What travels before the request does'),
        p("Several things happen between pressing Enter and your server seeing the request. You do not write code for them, but each can fail with its own error message."),
        seq('Opening a connection for https://shop.example/books', ['Client', 'DNS', 'Server'], [
          [0, 1, 'where is shop.example?'], [1, 0, 'an IP address', true], [0, 2, 'open a TCP connection on port 443'], [0, 2, 'agree encryption (TLS) and check the certificate'], [0, 2, 'GET /books'], [2, 0, '200 and the data', true],
        ], 'DNS is the phone book of the internet. TCP delivers bytes reliably and in order. TLS encrypts them, and HTTP over TLS is called HTTPS.'),
        table('Which step failed?', ['Error you see', 'Failing step', 'Check'], [
          ['`Could not resolve host`', 'DNS', 'Spelling of the host name'],
          ['`Connection refused`', 'TCP', 'Is the server running, and on that port?'],
          ['`Connection timed out`', 'TCP', 'Firewall or wrong address'],
          ['Certificate warning', 'TLS', 'Expired or wrong certificate'],
          ['A status code such as 404 or 500', 'None, HTTP worked', 'Your application'],
        ]),
        h3('Reading and writing JSON'),
        http('JSON building blocks', String.raw`{
  "id": 7,
  "title": "Clean Code",
  "available": true,
  "discount": null,
  "tags": ["java", "design"],
  "author": { "name": "Robert Martin" }
}`, [['"id": 7', 'Numbers have no quotes.'], ['"discount": null', 'null means no value.'], ['"tags"', 'Square brackets hold a list.'], ['"author"', 'An object can sit inside another object.']]),
    h('Methods and status codes'),
    table('The five methods you will use', ['Method', 'Meaning', 'Has a body?', 'Safe to repeat?'], [
      ['`GET`', 'Read something', 'No', 'Yes, and it changes nothing'],
      ['`POST`', 'Create something, or run an action', 'Yes', '**No**, twice may create two'],
      ['`PUT`', 'Replace something completely', 'Yes', 'Yes, same result'],
      ['`PATCH`', 'Change part of something', 'Yes', 'Not guaranteed'],
      ['`DELETE`', 'Remove something', 'Usually no', 'Yes, it stays removed'],
    ]),
    p("The word for \"doing it twice has the same effect as doing it once\" is **idempotent**. It matters when a network drops and a client wonders whether to try again."),
    table('Status codes worth knowing by heart', ['Code', 'Name', 'Use it when'], [
      ['200', 'OK', 'A read or update worked'],
      ['201', 'Created', 'Something new was created'],
      ['204', 'No Content', 'It worked and there is nothing to send back'],
      ['400', 'Bad Request', 'The client sent data you cannot accept'],
      ['401', 'Unauthorized', 'You do not know who the caller is'],
      ['403', 'Forbidden', 'You know who they are, and they may not do this'],
      ['404', 'Not Found', 'No such thing'],
      ['409', 'Conflict', 'It clashes with what already exists'],
      ['500', 'Internal Server Error', 'Your code failed'],
    ]),
    p("Remember the families: **2xx** means it worked, **4xx** means the client got something wrong, and **5xx** means the server did."),
    quiz('A client asks for `/books/999` and no such book exists. Which status code fits best?', ['200 with an empty body', '404 Not Found', '500 Internal Server Error', '401 Unauthorized'], 1, 'The request was fine, but the thing does not exist. A 500 would wrongly claim that your server broke.'),
    h('A web server in plain Java'),
    p("The JDK ships with a small HTTP server. You will not use it at work, but writing one by hand shows exactly what a framework saves you from."),
    java('MiniShop.java', String.raw`import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class MiniShop {
    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

        server.createContext("/books", exchange -> {
            if (!exchange.getRequestMethod().equals("GET")) {
                exchange.sendResponseHeaders(405, -1);
                exchange.close();
                return;
            }
            byte[] body = "[{\"id\":1,\"title\":\"Clean Code\"}]"
                    .getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, body.length);
            try (var out = exchange.getResponseBody()) {
                out.write(body);
            }
        });

        server.start();
        System.out.println("Listening on http://localhost:8080");
    }
}`, [
      ['HttpServer.create', 'Claim port 8080. Only one program can hold a port at a time.'],
      ['createContext', 'A lambda that runs for each request whose path starts with /books.'],
      ['getRequestMethod', 'You must check the method yourself. 405 means method not allowed.'],
      ['byte[] body', 'You build the JSON by hand and turn it into bytes.'],
      ['set("Content-Type"', 'You set headers yourself.'],
      ['server.start()', 'The program now stays alive, waiting.'],
    ], 'Listening on http://localhost:8080'),
    shell('Call it from a second terminal', String.raw`java MiniShop.java
curl -i http://localhost:8080/books`, [
      ['java MiniShop', 'Runs the single file directly.'],
      ['curl -i', 'curl is a command line HTTP client. -i also prints the status and headers.'],
    ]),
    p("Now imagine fifty endpoints (an **endpoint** is one method plus one path). You would need to read path values, convert JSON to objects, check input, report errors, open database connections and check logins, in every single handler. That repeated work is what a framework takes over."),
    hand("Do this exercise for real: change the path, break the Content-Type, and watch what curl shows. Ten minutes here saves hours of guessing later."),
        h('One request, traced through MiniShop'),
        steps(
          ['curl connects', "It opens a connection to `localhost` on port 8080, which your program claimed."],
          ['curl sends text', "`GET /books HTTP/1.1`, a `Host` header and a blank line."],
          ['The server matches', "The path starts with `/books`, so your lambda is called with an `exchange` object that holds this one request and its response."],
          ['Your code answers', "It checks the method, builds the bytes, sets `Content-Type`, sends status 200 and writes the body."],
          ['The server goes back to waiting', "The program has not ended. Press Ctrl+C to stop it."],
        ),
        table('curl options you will use daily', ['Option', 'Meaning'], [
          ['`-i`', 'Show status line and headers with the body'],
          ['`-v`', 'Show everything sent and received'],
          ['`-X POST`', 'Choose the method'],
          ['`-H "Name: value"`', 'Add a header'],
          ['`-d \'{...}\'`', 'Send a body'],
        ]),
    h('Headers and remembering who is calling'),
    p("Headers carry information **about** a message. HTTP also forgets everything between two requests, which is called being **stateless**. If the server must know who you are, the request has to say so every single time, usually in a header."),
    table('Headers you will meet again', ['Header', 'Sent by', 'Says'], [
      ['`Content-Type`', 'Both', 'The format of the body I am sending'],
      ['`Accept`', 'Client', 'The format I would like back'],
      ['`Authorization`', 'Client', 'My proof of identity'],
      ['`Location`', 'Server', 'Where the new or moved thing is'],
      ['`Cache-Control`', 'Both', 'Whether this answer may be stored and reused'],
    ]),
    h('Many callers at once'),
    p("A real shop has many customers at the same moment. A Java web server typically hands each incoming request to its own **thread**, which you met in the Java topic. Several threads then run your handler code side by side."),
    flow('One server, several requests', [
      ['Requests arrive', 'at the same port', 'cyan'],
      ['Server picks threads', 'one per request, from a pool', 'violet'],
      ['Handlers run together', 'shared objects need care', 'amber'],
      ['Responses go back', 'each to its own caller', 'green'],
    ]),
    p("Keep this picture. It explains why an ordinary `HashMap` shared by handlers is unsafe, and why web applications avoid storing one caller's data in shared fields."),
        table('Common beginner mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`Address already in use`', 'An earlier run still holds the port', 'Stop it, or choose another port'],
          ['The browser can only send GET', 'The address bar has no other method', 'Use curl or an API client for POST and DELETE'],
          ['A `&` in a curl URL cuts the command', 'The shell reads it as its own symbol', 'Put the URL in quotes'],
          ['Errors returned with status 200', 'Only the body says it failed', 'Choose the status code that tells the truth'],
        ]),
        note('tip', 'Try it yourself', "Add a second path `/health` to MiniShop that answers `ok` as `text/plain`. A correct result: `curl -i http://localhost:8080/health` shows status 200, your content type and the word ok, while `/nothing` shows 404 without you writing any code for it."),
    quiz('Which HTTP method is NOT idempotent, so that blindly retrying it can create duplicates?', ['GET', 'PUT', 'DELETE', 'POST'], 3, 'Two identical POST requests can create two records. GET, PUT and DELETE leave the server in the same state however many times you send them.'),
    qa(
      ['What happens when you type a URL and press Enter?', 'The host name is turned into an IP address (DNS), a connection is opened to that address and port, encryption is set up for `https`, an HTTP request is sent, the server processes it and returns a response, and the browser renders it.'],
      ['What does it mean that HTTP is stateless?', 'Each request is handled on its own. The protocol does not remember earlier requests, so the client must send whatever identifies it every time: a cookie (a small value the browser stores and sends back automatically) or a token (a text pass the client attaches itself).'],
      ['What is the difference between 401 and 403?', '401 means the server does not know who you are (missing or invalid credentials). 403 means it knows who you are and you are not allowed.'],
    ),
    keys('A server is a program that waits for requests and answers them', 'IP picks the computer, port picks the program, path picks the thing', 'A request and a response are text: first line, headers, blank line, body', '4xx is the client\'s mistake, 5xx is the server\'s', 'A framework exists to remove the repetitive work around your real logic'),
  ],
});

// ---------------------------------------------------------------- 2
lectures.push({
  id: 'spring-boot-setup', title: 'Why Spring Boot, and Your First Project', minutes: 18, part: PART1,
  summary: 'What Spring and Spring Boot are, how a project is laid out, and your first endpoint.',
  blocks: [
    h('What Spring is'),
    p("A **library** is code you call. A **framework** is code that calls you: it runs the program and invokes your classes at the right moments. **Spring** is the most widely used framework for Java backends. It creates your objects, connects them, handles web requests, manages database work and more. Its parts have their own names: **Spring MVC** for web requests, **Spring Data** for databases and **Spring Security** for logins."),
    p("Classic Spring was powerful but needed a lot of setup: long configuration, a separately installed web server and careful version matching. **Spring Boot** is a layer on top of Spring that does that setup for you with sensible defaults."),
    layers('What sits on what', [
      ['Your code', 'controllers, services, entities', 'green'],
      ['Spring Boot', 'starters, auto-configuration, running as one program', 'cyan'],
      ['Spring Framework and its projects', 'Spring MVC, Spring Data, Spring Security', 'violet'],
      ['Embedded web server (Tomcat)', 'accepts HTTP connections', 'amber'],
      ['JVM', 'runs everything', 'gray'],
    ]),
    analogy('A furnished flat', "Spring is a bare flat with excellent wiring and plumbing. Spring Boot is the same flat, furnished. You can move in tonight, and you can still replace any piece of furniture you do not like."),
    table('Plain Java server, Spring, Spring Boot', ['Task', 'By hand', 'Spring alone', 'Spring Boot'], [
      ['Start a web server', 'You write it', 'Install and configure one', 'Built into your app'],
      ['Turn objects into JSON', 'Build strings', 'Configure a converter', 'Automatic'],
      ['Pick library versions', 'You', 'You', 'A tested set is managed for you'],
      ['Connect to a database', 'Low level code everywhere', 'Declare several objects', 'Add a starter and a URL'],
    ]),
    h('Versions used in these notes'),
    p("Everything here uses **Spring Boot 4.2** (released November 2026), which runs on **Spring Framework 7.1**. Boot 4 needs at least Java 17. We use **Java 25**, the current long-term support release from the Java topic."),
    note('warn', 'Old tutorials online', "Many articles show Spring Boot 2 or 3. In Boot 2 the standard packages started with `javax.`, and from Boot 3 they start with `jakarta.`. Boot 4 also renamed some dependencies, for example `spring-boot-starter-web` became `spring-boot-starter-webmvc`. When copied code does not compile, check which version it was written for."),
        h3('Words used from here on'),
        table('The vocabulary of a Spring project', ['Word', 'Plain meaning'], [
          ['Dependency', 'A library your project needs, listed in `pom.xml`'],
          ['Starter', 'One dependency that pulls in a group for one job'],
          ['Annotation', 'A label starting with `@` that Spring reads'],
          ['Application context', 'The object that creates and holds your objects'],
          ['Controller', 'A class whose methods answer web requests'],
          ['Endpoint', 'One method plus one path, such as `GET /hello`'],
        ]),
        p("Do not memorise these now. Each one appears in the code below, and the next lecture explains how the application context works."),
    h('Generate the project'),
    p("Open **start.spring.io**, a small site that builds an empty project for you. Choose Maven, Java, Spring Boot 4.2, Java 25, group `com.jobreadyu`, artifact `bookstore`, and add **Spring Web**. Download, unzip and open it in your editor."),
    p("We will grow this one project, a **Bookstore API**, through the whole topic. Maven is the build tool you met earlier: it downloads libraries, compiles, tests and packages."),
    tree('The project on disk', node('bookstore', 'project root',
      node('pom.xml', 'dependencies and build settings'),
      node('mvnw', 'Maven wrapper, no install needed'),
      node('src/main/java', 'your code', node('com/jobreadyu/bookstore', 'base package', node('BookstoreApplication.java', 'the starting point'))),
      node('src/main/resources', 'not code', node('application.yaml', 'settings (may be created as application.properties)')),
      node('src/test/java', 'tests'),
    )),
    xml('pom.xml (the parts that matter)', String.raw`<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version>
</parent>

<properties>
    <java.version>25</java.version>
</properties>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-webmvc-test</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>`, [
      ['<parent>', 'Inherit Boot\'s build settings and its list of compatible library versions.'],
      ['<version>4.2.0', 'The one Boot version number you choose.'],
      ['spring-boot-starter-webmvc</artifactId>', 'A starter: one dependency that pulls in everything for web APIs. No version needed.'],
      ['<scope>test</scope>', 'Used only while testing, never shipped.'],
    ]),
    hand("Do not type version numbers on Spring Boot's own dependencies. The parent already picked versions that work together, and overriding them is how strange errors are born."),
    h('The starting class'),
    p("An **annotation** is a label starting with `@` that you put on a class or method. It does nothing by itself. Spring reads these labels and acts on them."),
    java('BookstoreApplication.java', String.raw`package com.jobreadyu.bookstore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BookstoreApplication {

    public static void main(String[] args) {
        SpringApplication.run(BookstoreApplication.class, args);
    }
}`, [
      ['@SpringBootApplication', 'Marks the main class: turn on Boot\'s automatic setup and look for your classes in this package and below.'],
      ['SpringApplication.run', 'Starts Spring, which creates objects and starts the web server.'],
    ]),
        h3('What run actually does'),
        steps(
          ['Read settings', "Command line arguments, environment variables and `application.yaml` are collected."],
          ['Create the container', "Spring builds the object that will hold your application's objects, called the **application context**."],
          ['Find your classes', "It searches the main class package and below for annotated classes."],
          ['Apply auto-configuration', "Because the web starter is present, it prepares a web server and JSON support."],
          ['Create the objects', "Your `HelloController` is constructed once and its paths are registered."],
          ['Start listening', "Tomcat opens port 8080. `main` has returned from nothing: the server threads keep the program alive."],
        ),
        tree('What one web starter brings in', node('spring-boot-starter-webmvc', 'the one line you wrote', node('Spring MVC', 'request handling'), node('Embedded Tomcat', 'web server'), node('Jackson', 'JSON'), node('Logging', 'log output')), '`./mvnw dependency:tree` prints the full list.'),
    h('Your first endpoint'),
    java('HelloController.java', String.raw`package com.jobreadyu.bookstore;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Welcome to the bookstore");
    }
}`, [
      ['@RestController', 'This class handles web requests, and what its methods return becomes the response body.'],
      ['@GetMapping', 'Run this method for GET requests to /hello.'],
      ['Map.of', 'You return a normal Java object. Spring converts it to JSON.'],
    ]),
    shell('Run and call it', String.raw`./mvnw spring-boot:run
curl -i http://localhost:8080/hello`, [
      ['./mvnw', 'On Windows use mvnw.cmd. The first run downloads the libraries.'],
      ['curl', 'Run this in a second terminal. Port 8080 is the default.'],
    ], 'HTTP/1.1 200\nContent-Type: application/json\n\n{"message":"Welcome to the bookstore"}'),
        seq('What happens for GET /hello', ['curl', 'Tomcat', 'Spring MVC', 'HelloController'], [
          [0, 1, 'GET /hello'], [1, 2, 'pass the request on'], [2, 3, 'call hello()'], [3, 2, 'a Map', true], [2, 1, 'converted to JSON', true], [1, 0, '200 and the body', true],
        ], 'Your method is a few lines in the middle. Everything around it came with the starter.'),
    p("Compare this with the hand-written server of the previous lecture. No port setup, no method check, no byte arrays and no headers. You wrote the part that is specific to your bookshop."),
    note('mistake', 'The 404 that wastes an afternoon', "Spring searches only the package of the main class and the packages **below** it. A controller placed in `com.jobreadyu.web` is never found when the main class is in `com.jobreadyu.bookstore`. There is no error, only 404."),
    hand("Keep the main class at the top of your package tree and everything else underneath. Then you never think about this again."),
    quiz('What is a Spring Boot starter?', ['The class with the main method', 'A single dependency that brings in a matched group of libraries for one job', 'A script that installs Java', 'A special web server you run separately'], 1, 'A starter such as `spring-boot-starter-webmvc` pulls in the web framework, JSON support and an embedded server together.'),
        h3('A second endpoint with input'),
        java('Add to HelloController', String.raw`@GetMapping("/greet/{name}")
public Map<String, String> greet(@PathVariable String name) {
    return Map.of("message", "Hello, " + name);
}`, [['{name}', 'A placeholder in the path.'], ['@PathVariable', 'Copies that part of the path into the parameter. It needs one more import.']]),
        shell('Call it after restarting', String.raw`curl http://localhost:8080/greet/Asha`, [['curl', 'Restart the app first: running code does not change when you save a file.']], '{"message":"Hello, Asha"}'),
    h('Reading the startup output'),
    p("When the app starts, it prints **log** lines, which are messages about what it is doing. Read them once properly. They tell you most of what can go wrong on day one."),
    { t: 'code', lang: 'text', title: 'Startup lines (shortened)', code: String.raw`:: Spring Boot ::                (v4.2.0)
Starting BookstoreApplication using Java 25
No active profile set, falling back to 1 default profile: "default"
Tomcat started on port 8080 (http) with context path '/'
Started BookstoreApplication in 1.4 seconds`, notes: [
      { line: 1, text: 'Check the version. It saves arguments about which documentation to read.' },
      { line: 3, text: 'Profiles are named sets of settings. You will meet them soon.' },
      { line: 4, text: 'The web server is up and this is the port to call.' },
      { line: 5, text: 'No stack trace before this line means a clean start.' },
    ] },
    table('First-day failures', ['You see', 'Meaning', 'Fix'], [
      ['`Port 8080 was already in use`', 'Another program, often an old run of yours, holds the port', 'Stop it, or set `server.port` to another number'],
      ['`release version 25 not supported`', 'Maven is using an older JDK', 'Point `JAVA_HOME` at JDK 25'],
      ['Whitelabel Error Page, status 404', 'The app runs, but no method matches that path', 'Check the path and the package'],
    ]),
        note('tip', 'Try it yourself', "Change the port to 8081 by adding `server.port=8081` to `application.properties` (or the YAML form), restart, and add a `/time` endpoint returning the current time. Correct result: the startup log says port 8081 and `curl http://localhost:8081/time` returns JSON."),
    p("A stack trace from Spring is long. Scroll to the **last** line that begins with `Caused by`, and also look for a block titled `APPLICATION FAILED TO START`, which describes the problem and often suggests the fix."),
    quiz('A new controller returns 404 although the code compiles. The main class is in `com.shop.app` and the controller is in `com.shop.api`. Why?', ['The controller is outside the packages Spring scans', 'GET is disabled by default', 'JSON support is missing', 'The port must be declared in the controller'], 0, 'Scanning starts at the main class package and goes downwards. `com.shop.api` is a sibling, not a child.'),
    qa(
      ['What is the difference between Spring and Spring Boot?', 'Spring is the framework: object management, web, data, security. Spring Boot makes it quick to use through starters, automatic configuration, an embedded server and production features. Boot does not replace Spring.'],
      ['What does `@SpringBootApplication` combine?', '`@SpringBootConfiguration` (this class holds configuration), `@EnableAutoConfiguration` (set things up based on what is on the classpath) and `@ComponentScan` (find my classes from this package downwards). The **classpath** is the set of classes and libraries available to the running program.'],
      ['What is an embedded server?', 'The web server is a library inside your application. You run one jar file with `java -jar`, instead of copying your app into a separately installed server.'],
    ),
    keys('Spring is the framework, Spring Boot removes its setup work', 'These notes use Spring Boot 4.2 on Java 25', 'start.spring.io generates a project, `./mvnw spring-boot:run` starts it', 'A starter is one dependency for one capability', 'Keep the main class in the top package so your classes are found'),
  ],
});

// ---------------------------------------------------------------- 3
lectures.push({
  id: 'ioc-and-di', title: 'Inversion of Control, Beans and Dependency Injection', minutes: 20, part: PART1,
  summary: 'The one idea the whole of Spring is built on: stop writing new and let the container connect your objects.',
  blocks: [
    h('The problem with new'),
    p("Our bookshop needs a class that holds the business rules and another that stores books. A **dependency** is an object that another object needs in order to work. The obvious approach is to create it yourself."),
    { t: 'compare',
      left: { title: 'The class builds its own dependency', tone: 'bad', lang: 'java', code: String.raw`class BookService {
    private final BookRepository repo =
        new InMemoryBookRepository();
}` },
      right: { title: 'The class asks for it', tone: 'good', lang: 'java', code: String.raw`class BookService {
    private final BookRepository repo;

    BookService(BookRepository repo) {
        this.repo = repo;
    }
}` },
    },
    p("The left version is welded to one storage class. You cannot switch to a database or pass a fake one in a test without editing `BookService`. The right version only knows the **interface**. Handing an object its dependencies from outside is **dependency injection** (DI)."),
    h('Who does the injecting?'),
    p("You could write the wiring yourself in `main`. With hundreds of classes that gets painful. Spring has an object called the **container** (in code, the `ApplicationContext`) that does it. It creates your objects, passes them to each other and keeps them. An object created and managed by the container is called a **bean**."),
    p("Because the framework now decides when objects are created, instead of your code, this is called **inversion of control** (IoC). DI is the way Spring achieves it."),
    analogy('A restaurant kitchen', "A chef does not grow vegetables or build the stove before cooking. The kitchen manager makes sure everything is on the counter. The chef only states what is needed. The container is your kitchen manager."),
    flow('What happens at startup', [
      ['Scan', 'find classes marked as components', 'cyan'],
      ['Plan', 'read each constructor to learn its needs', 'violet'],
      ['Create', 'build beans, dependencies first', 'amber'],
      ['Inject', 'pass each bean into the ones that need it', 'pink'],
      ['Ready', 'web server accepts requests', 'green'],
    ]),
    h('The bookshop, wired by Spring'),
    java('The data and the storage contract', String.raw`public record Book(Long id, String isbn, String title,
                   BigDecimal price, int stock) {}

public interface BookRepository {
    List<Book> findAll();
    Optional<Book> findById(Long id);
    Book save(Book book);
}`, [
      ['public record Book', 'A record from the Java topic. ISBN is the standard identification number of a book.'],
      ['interface BookRepository', 'A repository is a class whose only job is storing and fetching data. In real files, each public type has its own file.'],
    ]),
    java('InMemoryBookRepository.java', String.raw`import org.springframework.stereotype.Repository;

@Repository
public class InMemoryBookRepository implements BookRepository {

    private final Map<Long, Book> books = new ConcurrentHashMap<>();
    private final AtomicLong ids = new AtomicLong();

    public List<Book> findAll() {
        return List.copyOf(books.values());
    }

    public Optional<Book> findById(Long id) {
        return Optional.ofNullable(books.get(id));
    }

    public Book save(Book book) {
        Long id = book.id() != null ? book.id() : ids.incrementAndGet();
        Book stored = new Book(id, book.isbn(), book.title(),
                book.price(), book.stock());
        books.put(id, stored);
        return stored;
    }
}`, [
      ['@Repository', 'Make a bean of this class. The name says it deals with data.'],
      ['ConcurrentHashMap', 'Many requests run at once on different threads, so plain HashMap is unsafe here.'],
      ['AtomicLong', 'Hands out ids safely across threads.'],
    ]),
    java('BookService.java', String.raw`import org.springframework.stereotype.Service;

@Service
public class BookService {

    private final BookRepository repository;

    public BookService(BookRepository repository) {
        this.repository = repository;
    }

    public List<Book> findAvailable() {
        return repository.findAll().stream()
                .filter(book -> book.stock() > 0)
                .toList();
    }
}`, [
      ['@Service', 'Make a bean. A service holds business rules.'],
      ['private final BookRepository', 'final means it is set once and can never be missing.'],
      ['public BookService(', 'Constructor injection. With a single constructor you need no extra annotation.'],
    ]),
    hand("Read a constructor and you know everything a class depends on. If it takes nine things, that class is doing too much."),
        h3('How the container decides what to pass'),
        steps(
          ['Look at the constructor', "`BookService(BookRepository repository)` asks for one thing of type `BookRepository`."],
          ['Search by type', "Which beans are a `BookRepository`? Only `InMemoryBookRepository`."],
          ['Create that first', "A bean is built before anything that needs it."],
          ['Call the constructor', "Spring passes the repository in, and stores the finished service."],
          ['Fail loudly if it cannot', "No match gives `NoSuchBeanDefinitionException` at startup."],
        ),
        graph('The wiring Spring builds', [['c', 'BookController', 10, 50, 'cyan'], ['s', 'BookService', 40, 50, 'green'], ['i', 'BookRepository (interface)', 70, 20, 'gray'], ['m', 'InMemoryBookRepository', 70, 80, 'violet']], [['c', 's', 'needs'], ['s', 'i', 'needs'], ['m', 'i', 'implements']], 'The controller comes in a later lecture. Arrows show who asks for whom, so creation runs from right to left.'),
        java('The same wiring done by hand', String.raw`BookRepository repository = new InMemoryBookRepository();
BookService service = new BookService(repository);`, [['new InMemoryBookRepository', 'Dependencies first.'], ['new BookService', 'This is all the container does, repeated for every bean. It is also how a unit test builds the service.']]),
    h('The annotations that create beans'),
    table('Ways to make a bean', ['Annotation', 'Put it on', 'Meaning'], [
      ['`@Component`', 'A class', 'A general bean'],
      ['`@Service`', 'A class', 'A component holding business rules'],
      ['`@Repository`', 'A class', 'A component for data access; database errors get translated into Spring exceptions'],
      ['`@RestController`', 'A class', 'A component that handles web requests'],
      ['`@Configuration`', 'A class', 'Holds methods that build beans'],
      ['`@Bean`', 'A method inside configuration', 'The returned object becomes a bean'],
    ]),
    p("You cannot add `@Service` to a class from someone else's library. For those, write a method that builds the object and mark it `@Bean`."),
    java('A bean for a class you did not write', String.raw`@Configuration
public class TimeConfig {

    @Bean
    Clock clock() {
        return Clock.systemUTC();
    }
}`, [
      ['@Configuration', 'Spring looks inside this class for bean methods.'],
      ['@Bean', 'Anyone who asks for a Clock now receives this one. A test can supply a fixed clock instead.'],
    ]),
    h('When two beans fit'),
    p("From here on, most listings leave out the `import` lines to stay short. Your editor adds them for you, usually with Alt+Enter or a quick fix."),
    p("If two classes implement `BookRepository`, Spring cannot guess which to inject and refuses to start with `NoUniqueBeanDefinitionException`. That is good: it fails at startup, not in front of a customer."),
    java('Choosing between two implementations', String.raw`@Repository
@Primary
public class DatabaseBookRepository implements BookRepository { }

@Repository("memoryBooks")
public class InMemoryBookRepository implements BookRepository { }

@Service
public class ReportService {
    public ReportService(@Qualifier("memoryBooks") BookRepository repo) { }
}`, [
      ['@Primary', 'The default choice when nobody says otherwise.'],
      ['"memoryBooks"', 'Gives the bean a name.'],
      ['@Qualifier', 'Ask for one specific bean. This wins over @Primary.'],
    ]),
    note('info', 'These class bodies are shortened', "The two repository classes are shown empty to keep the focus on the annotations. Real ones must implement all three methods."),
        h3('Asking for all of them'),
        p("Sometimes you want every implementation. Ask for a `List` of the interface and Spring fills it with all matching beans. Adding a new discount rule then needs only a new class."),
        java('Collecting every rule', String.raw`public interface DiscountRule {
    BigDecimal apply(BigDecimal price);
}

@Service
public class PriceService {
    private final List<DiscountRule> rules;

    public PriceService(List<DiscountRule> rules) {
        this.rules = rules;
    }

    public BigDecimal finalPrice(BigDecimal price) {
        for (DiscountRule rule : rules) {
            price = rule.apply(price);
        }
        return price;
    }
}`, [['List<DiscountRule> rules', 'Every bean that implements the interface. Use @Order on the rules if their order matters.'], ['price = rule.apply', 'Each rule works on the result of the one before.']]),
    h('Scope: how many copies?'),
    p("By default a bean is a **singleton**: the container creates one object and everybody shares it. A web server handles many requests at the same time on many threads, so they all call that one object together."),
    graph('Three requests, one shared service', [
      ['r1', 'Request from Asha', 10, 15, 'cyan'],
      ['r2', 'Request from Ravi', 10, 50, 'cyan'],
      ['r3', 'Request from Meena', 10, 85, 'cyan'],
      ['s', 'one BookService', 55, 50, 'green'],
      ['d', 'one repository', 90, 50, 'violet'],
    ], [['r1', 's', 'thread 1'], ['r2', 's', 'thread 2'], ['r3', 's', 'thread 3'], ['s', 'd']], 'The objects are shared. The local variables of each method call are not.'),
    note('mistake', 'State in a singleton', "A field such as `private String currentCustomer;` in a service is shared by every user. Under load, one customer sees another's data. Keep per-request data in method parameters and local variables."),
    hand("This bug never shows up on your laptop, where you are the only user. Look for non-final fields in services during every code review."),
    table('Injection styles', ['Style', 'Looks like', 'Verdict'], [
      ['Constructor', 'Parameters of the constructor', 'Use this: fields can be `final`, testing is easy'],
      ['Setter', '`@Autowired` on a set method', 'Rare, for truly optional dependencies'],
      ['Field', '`@Autowired` on a field', 'Avoid in application code: hidden needs, hard to test'],
    ]),
    p("`@Autowired` is the annotation that says \"inject here\". You will mostly see it in tests."),
    quiz('How many `BookService` objects does Spring create by default when 100 requests arrive together?', ['One per request', 'One per thread', 'One in total, shared by all requests', 'Two, a main and a backup'], 2, 'The default scope is singleton. That is why services should not keep per-request data in fields.'),
    h('Running code at the start and end of a bean'),
    p("Sometimes a bean must prepare something after it has received its dependencies, or tidy up before the application stops. Two standard annotations mark methods for these moments."),
    java('Lifecycle callbacks', String.raw`@Component
public class CatalogueCache {

    private final BookRepository repository;
    private List<Book> featured = List.of();

    public CatalogueCache(BookRepository repository) {
        this.repository = repository;
    }

    @PostConstruct
    void warmUp() {
        featured = repository.findAll().stream().limit(10).toList();
    }

    @PreDestroy
    void shutDown() {
        featured = List.of();
    }
}`, [
      ['@PostConstruct', 'Runs once, after the constructor and injection are done.'],
      ['featured = repository', 'Safe place to use dependencies for first-time loading.'],
      ['@PreDestroy', 'Runs when the application shuts down normally. Use it to close or flush things.'],
    ]),
    p("This field changes only at startup and shutdown, never per request, so sharing it between threads during normal work is fine."),
    flow('Life of a singleton bean', [
      ['Construct', 'dependencies arrive', 'cyan'],
      ['@PostConstruct', 'prepare', 'violet'],
      ['In use', 'for the whole run', 'green'],
      ['@PreDestroy', 'tidy up', 'amber'],
    ]),
        table('Startup errors about beans', ['Message', 'Cause', 'Fix'], [
          ['`NoSuchBeanDefinitionException`', 'No annotation, or the class is outside the scanned packages', 'Annotate it and check the package'],
          ['`NoUniqueBeanDefinitionException`', 'Two beans of the same type', '`@Primary` or `@Qualifier`'],
          ['`BeanCurrentlyInCreationException`', 'Two beans need each other', 'Move the shared part into a third class'],
          ['`NullPointerException` on a dependency', 'You created the object with `new` yourself, so nothing was injected into its fields', 'Inject it, and use constructor injection'],
        ]),
        note('tip', 'Try it yourself', "Create an interface `Greeter` with an English and a formal implementation, both beans, and inject `Greeter` into a service. Correct result: the app refuses to start and names both classes. Add `@Primary` to one and it starts."),
    quiz('Why is constructor injection preferred over field injection?', ['It makes requests faster', 'Dependencies are visible, can be final, and tests can pass them with plain new', 'Field injection does not work in Spring Boot 4', 'It avoids the need for interfaces'], 1, 'Field injection still works, but it hides dependencies and forces tests to use reflection or a container.'),
    qa(
      ['Explain inversion of control and dependency injection.', 'IoC means the framework controls object creation and lifecycle instead of your code. DI is the technique: an object receives its dependencies from outside, usually through its constructor.'],
      ['What is the bean lifecycle in short?', 'The container creates the object, injects dependencies, runs initialisation callbacks such as `@PostConstruct`, lets the bean serve requests, and runs `@PreDestroy` callbacks on shutdown.'],
      ['What happens with a circular dependency?', 'If A needs B and B needs A through constructors, neither can be created and the application fails to start. Spring Boot forbids such cycles by default. Fix the design, often by moving the shared logic into a third class.'],
    ),
    keys('A bean is an object created and managed by the Spring container', 'Ask for dependencies in the constructor and depend on interfaces', '`@Component`, `@Service`, `@Repository` and `@Bean` register beans', 'Beans are singletons by default, so keep them stateless', 'Use `@Primary` or `@Qualifier` when several beans fit'),
  ],
});

// ---------------------------------------------------------------- 4
lectures.push({
  id: 'autoconfig-and-profiles', title: 'Auto-configuration, Properties and Profiles', minutes: 18, part: PART1,
  summary: 'How Boot sets things up for you, and how one jar behaves differently on your laptop and in production.',
  blocks: [
    h('How does it know?'),
    p("You added one starter and got a running web server and JSON conversion without writing any setup. This is **auto-configuration**: at startup Boot looks at what is available and creates the beans you would most likely have written yourself."),
    p("It is not guesswork. Boot's libraries contain many ordinary configuration classes, each guarded by **conditions**. A condition says \"only apply this if something is true\"."),
    flow('The decision for one piece of setup', [
      ['Is the library present?', 'for example, a JSON library on the classpath', 'cyan'],
      ['Is it a web app?', 'or a command line job', 'violet'],
      ['Did you define your own bean?', 'if yes, Boot steps back', 'amber'],
      ['Create the default bean', 'using your property values', 'green'],
    ], 'Your own beans always take priority over the defaults.', 'col'),
    java('What an auto-configuration looks like (simplified, invented example)', String.raw`@AutoConfiguration
@ConditionalOnClass(MailSender.class)
public class MailAutoSetup {

    @Bean
    @ConditionalOnMissingBean
    MailSender mailSender(MailSettings settings) {
        return new SmtpMailSender(settings.host());
    }
}`, [
      ['@AutoConfiguration', 'A configuration class that Boot picks up from a list inside a library jar.'],
      ['@ConditionalOnClass', 'Skip everything here unless the mail library is on the classpath.'],
      ['@ConditionalOnMissingBean', 'Create this only if you did not define a MailSender yourself.'],
    ]),
    table('Common conditions', ['Annotation', 'Applies when'], [
      ['`@ConditionalOnClass`', 'A class is on the classpath'],
      ['`@ConditionalOnMissingBean`', 'No bean of that type exists yet'],
      ['`@ConditionalOnBean`', 'A particular bean exists'],
      ['`@ConditionalOnProperty`', 'A setting has a certain value'],
      ['`@ConditionalOnWebApplication`', 'The app serves web requests'],
    ]),
    shell('Ask Boot to explain itself', String.raw`java -jar target/bookstore-0.0.1-SNAPSHOT.jar --debug`, [
      ['--debug', 'Prints a report of which auto-configurations matched, which did not, and why.'],
    ]),
    analogy('A hotel room', "You walk in and the lights, towels and water are ready, because most guests want them. Bring your own pillow and the hotel does not argue. It simply uses yours."),
    hand("When something appears \"by magic\", do not guess. Run with `--debug` and read the report. The answer is written there."),
    quiz('You define your own bean of a type that Boot would normally auto-configure. What usually happens?', ['Startup fails with two beans', 'Boot backs off and your bean is used', 'Boot silently replaces yours', 'Both are used in turn'], 1, 'Auto-configured beans are normally guarded by `@ConditionalOnMissingBean`, so yours wins.'),
        h3('Overriding a default: a worked case'),
        p("Suppose you want JSON dates, and every other JSON rule, to behave your way. There are three levels of change, from smallest to largest. Always take the smallest one that works."),
        table('Three ways to change what Boot set up', ['Level', 'How', 'Example'], [
          ['Property', 'A line in `application.yaml`', '`server.port: 9000`'],
          ['Customiser bean', 'A small bean that adjusts the default object', 'A JSON builder customiser'],
          ['Replace the bean', 'Define your own bean of that type', 'Your own `PasswordEncoder` or `Clock`'],
          ['Switch it off', '`@SpringBootApplication(exclude = SomeAutoConfiguration.class)`', 'Rarely needed'],
        ]),
        yaml('A property switching your own bean on', String.raw`bookstore:
  email:
    enabled: true`, [['enabled', 'Read by the condition in the class below.']]),
        java('Your own conditional bean', String.raw`@Configuration
public class EmailConfig {

    @Bean
    @ConditionalOnProperty(name = "bookstore.email.enabled", havingValue = "true")
    CommandLineRunner announceEmail() {
        return args -> System.out.println("Email sending is on");
    }
}`, [['@ConditionalOnProperty', 'The same tool Boot uses. If the property is missing or false, the bean does not exist.']]),
    h('Settings live outside the code'),
    p("A port number or a database password must not be hard coded. Boot reads settings, called **properties**, from `src/main/resources/application.yaml`. **YAML** is a text format where indentation shows nesting. The same setting can also be written as one dotted line in `application.properties`."),
    yaml('application.yaml', String.raw`server:
  port: 8080

spring:
  application:
    name: bookstore

bookstore:
  currency: INR
  low-stock-threshold: 3
  support-email: help@example.com`, [
      ['port: 8080', 'In properties form this is server.port=8080.'],
      ['name: bookstore', 'Names the application in logs and monitoring.'],
      ['bookstore:', 'Your own settings. Pick a prefix that Boot does not use.'],
    ]),
    p("Use spaces, never tabs, in YAML. One wrong indent moves a setting under the wrong parent, and Boot simply never finds it."),
    h('Read your own settings safely'),
    p("You can inject one value with `@Value(\"${bookstore.currency}\")`. For a group of settings, a typed record is better: one place, correct types, and a clear failure at startup if something is wrong."),
    java('ShopProperties.java', String.raw`@ConfigurationProperties(prefix = "bookstore")
public record ShopProperties(
        String currency,
        int lowStockThreshold,
        String supportEmail) {}`, [
      ['@ConfigurationProperties', 'Fill this record from all settings that start with bookstore.'],
      ['int lowStockThreshold', 'low-stock-threshold in YAML matches this name. This is called relaxed binding.'],
    ]),
    java('Register it and use it', String.raw`@SpringBootApplication
@ConfigurationPropertiesScan
public class BookstoreApplication { /* main as before */ }

@Service
public class StockAlertService {

    private final ShopProperties shop;

    public StockAlertService(ShopProperties shop) {
        this.shop = shop;
    }

    public boolean isLow(Book book) {
        return book.stock() <= shop.lowStockThreshold();
    }
}`, [
      ['@ConfigurationPropertiesScan', 'Find the properties records and make them beans.'],
      ['public StockAlertService(', 'Settings are injected like any other bean.'],
    ]),
        java('Injecting one value', String.raw`@Service
public class ReceiptService {
    private final String currency;

    public ReceiptService(@Value("${'$'}{bookstore.currency:INR}") String currency) {
        this.currency = currency;
    }
}`, [['@Value', 'The text after the colon is the default used when the key is missing.']]),
        java('Refusing to start with bad settings', String.raw`@Validated
@ConfigurationProperties(prefix = "bookstore")
public record ShopProperties(
        @NotBlank String currency,
        @Min(0) int lowStockThreshold,
        @Email String supportEmail) {}`, [['@Validated', 'Check the rules when the settings are bound. Needs the validation starter, added in a later lecture.'], ['@Min(0)', 'A negative threshold now stops startup with a clear message, instead of misbehaving at night.']]),
    h('Where values come from'),
    p("The same key can be set in several places. The one with higher priority wins. This is how you change behaviour without rebuilding."),
    layers('Priority, strongest at the top', [
      ['Command line argument', '--server.port=9000', 'red'],
      ['Environment variable', 'SERVER_PORT=9000', 'amber'],
      ['Profile file', 'application-prod.yaml', 'violet'],
      ['application.yaml', 'your normal defaults', 'green'],
    ], 'A simplified view. Files placed outside the jar also override the same files inside it.'),
    p("An **environment variable** is a named value given to a program by the operating system or hosting platform. Because names there cannot contain dots, `spring.datasource.password` becomes `SPRING_DATASOURCE_PASSWORD`."),
    note('mistake', 'Secrets in Git', "Never commit passwords or keys in `application.yaml`. Write a placeholder such as `password: ${DB_PASSWORD}` and supply the real value through the environment. A secret pushed to a repository must be treated as leaked, even after you delete it."),
    h('Profiles: one app, several environments'),
    p("A **profile** is a named group of settings and beans that you switch on. Your laptop might use `dev` and the live server `prod`."),
    yaml('application-dev.yaml and application-prod.yaml', String.raw`# file: application-dev.yaml
logging:
  level:
    com.jobreadyu: DEBUG
bookstore:
  low-stock-threshold: 1
---
# file: application-prod.yaml
server:
  port: ${'$'}{PORT:8080}
logging:
  level:
    com.jobreadyu: INFO`, [
      ['application-dev.yaml', 'Loaded only when the dev profile is active. These are two separate files, shown together.'],
      ['com.jobreadyu: DEBUG', 'More detailed log messages for your own packages while developing.'],
      ['PORT:8080', 'Use the PORT environment variable, or 8080 if it is not set.'],
    ]),
    shell('Activate a profile', String.raw`./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
SPRING_PROFILES_ACTIVE=prod java -jar app.jar`, [
      ['spring-boot.run.profiles', 'While developing with Maven.'],
      ['SPRING_PROFILES_ACTIVE', 'The usual way on a server.'],
    ]),
    java('A bean that exists only in dev', String.raw`@Configuration
public class DemoDataConfig {

    @Bean
    @Profile("dev")
    CommandLineRunner demoBooks(BookRepository books) {
        return args -> books.save(new Book(null, "9780132350884",
                "Clean Code", new BigDecimal("499.00"), 5));
    }
}`, [
      ['@Profile("dev")', 'This bean is created only when dev is active.'],
      ['CommandLineRunner', 'A bean whose code runs once, right after startup.'],
    ]),
    hand("Keep the differences between environments in settings, not in `if (isProduction)` checks. The code you tested should be the code you ship."),
        h3('Walkthrough: which value wins?'),
        table('The key `server.port` with the prod profile active', ['Source', 'Says', 'Result'], [
          ['`application.yaml`', '8080', 'Overridden by the next row'],
          ['`application-prod.yaml`', '`${PORT:8080}` with `PORT=7000`', '7000, unless something stronger exists'],
          ['Environment variable `SERVER_PORT`', '9000', '9000 beats both files'],
          ['`--server.port=9100`', '9100', '**9100 is used**'],
        ]),
        p("Priority works key by key. A profile file does not replace `application.yaml`; it only overrides the keys it mentions, and everything else still comes from the base file."),
        flow('How a setting reaches your code', [['Sources', 'files, environment, arguments', 'gray'], ['Environment object', 'merged by priority', 'cyan'], ['Binding', 'text to Duration, int, List', 'violet'], ['Your record', 'injected like a bean', 'green']]),
    h('Richer setting types'),
    p("Settings are text in the file, but Boot converts them to the type you declare. Durations, sizes and lists work without any parsing code from you."),
    yaml('More settings', String.raw`bookstore:
  cart-timeout: 30m
  max-cover-image: 2MB
  currencies:
    - INR
    - USD`, [
      ['30m', 'Thirty minutes. You can also write 45s, 2h or 1d.'],
      ['2MB', 'A data size.'],
      ['- INR', 'Each dash is one item of a list.'],
    ]),
    java('The matching record', String.raw`@ConfigurationProperties(prefix = "bookstore")
public record CartProperties(
        Duration cartTimeout,
        DataSize maxCoverImage,
        List<String> currencies) {}`, [
      ['Duration cartTimeout', 'The java.time type. No more guessing whether 30 means seconds or minutes.'],
      ['DataSize', 'A Spring type for sizes such as 2MB.'],
    ]),
    table('Seeing what was applied', ['Question', 'How to answer it'], [
      ['Which profiles are on?', 'Read the startup log line about active profiles'],
      ['Why was this bean created?', 'Run with `--debug`'],
      ['Why is my value ignored?', 'Check spelling, YAML indentation and any higher priority source'],
    ]),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`@ConfigurationProperties` bean not found', 'Nothing registered it', 'Add `@ConfigurationPropertiesScan`'],
          ['A value is `null` or 0', 'Wrong prefix or indentation', 'Compare the full dotted name with the record'],
          ['Profile file ignored', 'Profile not active, or file name misspelt', 'Check the startup line about active profiles'],
          ['`Could not resolve placeholder`', 'A `${NAME}` with no value and no default', 'Set the variable or add `:default`'],
        ]),
        note('tip', 'Try it yourself', "Add `bookstore.greeting` to `application.yaml` and a different value to `application-dev.yaml`, and return it from `/hello`. Correct result: the base value without a profile, the dev value with `-Dspring-boot.run.profiles=dev`, and your own value when you set the environment variable `BOOKSTORE_GREETING`."),
    quiz('`application.yaml` says port 8080, and the environment has `SERVER_PORT=9090`. Which port is used?', ['8080', '9090', 'Both ports', 'Startup fails'], 1, 'Environment variables have higher priority than files packaged with the application.'),
    qa(
      ['How does auto-configuration work internally?', '`@EnableAutoConfiguration` loads the class names listed in `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` files inside the jars. Each class has conditions, and only those that pass create beans.'],
      ['`@Value` or `@ConfigurationProperties`?', '`@Value` is fine for a single value. `@ConfigurationProperties` groups related settings into a typed object, supports relaxed binding and validation, and is easier to test.'],
      ['How would you give production a different database from development?', 'Keep the same property keys, and supply different values through environment variables or a profile file. Secrets come from the environment or a secret manager, never from the repository.'],
    ),
    keys('Auto-configuration is conditional configuration that backs off when you define your own bean', 'Run with `--debug` to see why something was or was not configured', 'Group your own settings with `@ConfigurationProperties`', 'Command line beats environment variables, which beat files', 'Profiles switch settings and beans per environment'),
  ],
});

// ---------------------------------------------------------------- 5
lectures.push({
  id: 'rest-controllers', title: 'REST Controllers', minutes: 16, part: PART2,
  summary: 'Design clean URLs, read input from requests and send the right status codes back.',
  blocks: [
    h('What REST asks of you'),
    p("**REST** is a common style for designing web APIs. The idea is simple: your URLs name **things** (called resources), and the HTTP method says what to do with them."),
    table('The book endpoints we will build', ['Method and path', 'Meaning', 'Success status'], [
      ['`GET /api/books`', 'List books', '200'],
      ['`GET /api/books/{id}`', 'One book', '200'],
      ['`POST /api/books`', 'Add a book', '201'],
      ['`PUT /api/books/{id}`', 'Replace a book', '200'],
      ['`DELETE /api/books/{id}`', 'Remove a book', '204'],
    ]),
    { t: 'compare',
      left: { title: 'Verbs in the URL', tone: 'bad', items: ['`GET /getAllBooks`', '`POST /createBook`', '`GET /deleteBook?id=7`', 'Every action invents a new name'] },
      right: { title: 'Nouns in the URL, verbs in the method', tone: 'good', items: ['`GET /api/books`', '`POST /api/books`', '`DELETE /api/books/7`', 'Anyone can guess the next one'] },
    },
    hand("A GET must never change data. Browsers, caches and crawlers feel free to call GET links on their own."),
    h('Where a request goes'),
    p("A single Spring object called the **DispatcherServlet** receives every request. It finds the controller method that matches the method and path, prepares the arguments, calls it and writes the result."),
    flow('Life of one request', [
      ['Tomcat', 'accepts the connection and picks a thread', 'gray'],
      ['Filters', 'code that runs before and after, such as security', 'amber'],
      ['DispatcherServlet', 'matches method and path', 'violet'],
      ['Your controller', 'receives ready Java arguments', 'green'],
      ['Message converter', 'turns the returned object into JSON', 'cyan'],
    ]),
    analogy('A hotel reception', "Guests do not wander the building looking for the right person. Reception listens, sends each request to the right desk and hands back the reply. The DispatcherServlet is that reception."),
    h('The controller'),
    java('BookController.java', String.raw`@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService service;

    public BookController(BookService service) {
        this.service = service;
    }

    @GetMapping
    public List<Book> list(@RequestParam(defaultValue = "") String search) {
        return service.search(search);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Book> one(@PathVariable Long id) {
        return service.find(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Book> create(@RequestBody Book request) {
        Book saved = service.add(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(saved.id()).toUri();
        return ResponseEntity.created(location).body(saved);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}`, [
      ['@RequestMapping', 'A common path prefix for every method in the class.'],
      ['@RequestParam', 'Reads ?search=java from the query string. With a default it is optional.'],
      ['@PathVariable', 'Reads the {id} part of the path and converts the text to a Long.'],
      ['return service.find(id)', 'ResponseEntity lets you choose status, headers and body.'],
      ['@RequestBody', 'Converts the JSON body into a Java object.'],
      ['ResponseEntity.created', 'Status 201 with a Location header pointing to the new book.'],
      ['@ResponseStatus', 'A fixed status for this method: 204, nothing to return.'],
    ]),
    java('The service methods the controller calls', String.raw`public List<Book> search(String text) {
    String needle = text.toLowerCase(Locale.ROOT);
    return repository.findAll().stream()
            .filter(b -> b.title().toLowerCase(Locale.ROOT).contains(needle))
            .toList();
}

public Optional<Book> find(Long id) {
    return repository.findById(id);
}

public Book add(Book book) {
    return repository.save(new Book(null, book.isbn(), book.title(),
            book.price(), book.stock()));
}

public void delete(Long id) {
    repository.deleteById(id);
}`, [
      ['Locale.ROOT', 'Lower-casing the same way on every machine.'],
      ['new Book(null', 'Ignore any id the client sent. The server decides ids.'],
      ['deleteById', 'Add this method to the repository interface and call books.remove(id) in the in-memory class.'],
    ]),
    p("Notice what the controller does **not** do. It holds no business rules. It translates between HTTP and Java, and passes the work to the service."),
        h3('Walkthrough: one POST from bytes to bytes'),
        seq('POST /api/books', ['Client', 'DispatcherServlet', 'Jackson', 'BookController', 'BookService'], [
          [0, 1, 'POST with a JSON body'], [1, 2, 'read the body as Book'], [2, 1, 'a Java object', true], [1, 3, 'create(request)'], [3, 4, 'add(request)'], [4, 3, 'saved Book with id', true], [3, 1, 'ResponseEntity 201', true], [1, 2, 'write the Book as JSON'], [1, 0, '201, Location, body', true],
        ]),
        table('What the object holds at each step', ['Step', 'id', 'title'], [
          ['JSON sent by the client', 'not sent', '"Clean Code"'],
          ['`request` in the controller', '`null`', '"Clean Code"'],
          ['`saved` returned by the service', '1', '"Clean Code"'],
          ['`Location` header', '`.../api/books/1`', '-'],
        ]),
    h('Choosing where input goes'),
    table('Four places a client can put data', ['Source', 'Annotation', 'Example', 'Good for'], [
      ['Path', '`@PathVariable`', '`/books/7`', 'Identifying one thing'],
      ['Query', '`@RequestParam`', '`?search=java&page=2`', 'Filtering, sorting, paging'],
      ['Body', '`@RequestBody`', 'JSON document', 'Creating and updating'],
      ['Header', '`@RequestHeader`', '`Accept-Language: en`', 'Information about the request itself'],
    ]),
    note('warn', 'Never put secrets in the URL', "Paths and query strings end up in server logs and browser history. Passwords and tokens belong in the body or a header."),
        h3('Building responses'),
        table('ResponseEntity shortcuts', ['Code', 'Status', 'Use it for'], [
          ['`ResponseEntity.ok(body)`', '200', 'A successful read or update'],
          ['`ResponseEntity.created(uri).body(x)`', '201', 'A new resource'],
          ['`ResponseEntity.noContent().build()`', '204', 'Success with nothing to say'],
          ['`ResponseEntity.notFound().build()`', '404', 'No such resource'],
          ['`ResponseEntity.status(HttpStatus.CONFLICT).body(x)`', '409', 'Any other status'],
        ]),
        java('Reading a header and setting one', String.raw`@GetMapping("/count")
public ResponseEntity<Map<String, Integer>> count(
        @RequestHeader(name = "X-Client", defaultValue = "unknown") String client) {
    int total = service.search("").size();
    return ResponseEntity.ok()
            .header("Cache-Control", "max-age=30")
            .body(Map.of("total", total));
}`, [['@RequestHeader', 'Reads a request header. The default makes it optional; the value is available for logging.'], ['.header(', 'Tells clients they may reuse this answer for 30 seconds.']]),
        p("`/count` and `/{id}` can both match the same shape of URL. Spring prefers the more specific literal path, so `/api/books/count` calls this method and `/api/books/7` still reaches `one`."),
    shell('Try the endpoints', String.raw`curl -i -X POST http://localhost:8080/api/books \
  -H "Content-Type: application/json" \
  -d '{"isbn":"9780132350884","title":"Clean Code","price":499,"stock":5}'

curl "http://localhost:8080/api/books?search=clean"
curl -i http://localhost:8080/api/books/99`, [
      ['-X POST', 'Choose the HTTP method.'],
      ['-H "Content-Type', 'Without this header you get 415 Unsupported Media Type.'],
      ['books/99', 'No such book, so the answer is 404.'],
    ]),
    p("The JSON conversion is done by **Jackson**, a library that comes with the web starter. Spring Boot 4 uses Jackson 3. It matches JSON keys to record component names and ignores keys it does not know."),
        h3('How JSON becomes your object'),
        steps(
          ['Check the header', "`Content-Type: application/json` tells Spring which converter to use."],
          ['Parse the text', "Jackson reads the braces, keys and values. Broken text stops here with 400."],
          ['Match names', "The key `title` fills the record component `title`. Unknown keys are ignored by default."],
          ['Convert types', "`499` becomes a `BigDecimal`. Text such as `\"abc\"` for a number is a 400."],
          ['Call your method', "It receives a ready object. A key that was not sent usually arrives as `null`, or as 0 for a primitive, so validate it (next lecture)."],
        ),
    quiz('Which annotation reads the `42` from the path `/api/books/42`?', ['@RequestParam', '@RequestBody', '@PathVariable', '@RequestHeader'], 2, '`@PathVariable` binds a part of the path. `@RequestParam` reads values after the question mark.'),
    h('Errors you will meet'),
    table('What the status is telling you', ['You see', 'Likely cause'], [
      ['404 on a path you wrote', 'Typo in the mapping, or the controller is not scanned'],
      ['405 Method Not Allowed', 'The path exists, but not for that method'],
      ['400 Bad Request', 'Broken JSON, or text where a number was expected'],
      ['415 Unsupported Media Type', 'Missing `Content-Type: application/json`'],
      ['An empty object `{}` or a 500 while writing JSON', 'The returned class has no getters (a record avoids this)'],
    ]),
    hand("For one request, 80 percent of debugging is reading the status code properly. Check it before you open the debugger."),
        h3('Choosing resource paths'),
        table('Designing URLs', ['Need', 'Good path', 'Avoid'], [
          ['All books of one author', '`GET /api/authors/3/books`', '`/api/getBooksByAuthor?a=3`'],
          ['Filter a list', '`GET /api/books?search=java`', '`/api/books/search/java`'],
          ['One order of a user', '`GET /api/orders/57`', '`/api/users/9/orders/57/details`'],
          ['An action that is not plain CRUD', '`POST /api/orders/57/cancel`', '`GET /api/cancelOrder?id=57`'],
        ]),
        p("**CRUD** means create, read, update and delete, the four basic things done to data. Use plural nouns, keep nesting to one level where you can, and be consistent. A client developer should be able to guess your next URL."),
    note('tip', 'Version your API', "Starting paths with `/api` keeps your API apart from web pages. When a breaking change is unavoidable, publish it as a new version, for example `/api/v2/books`, so old apps keep working. Spring Framework 7 also has built-in API versioning if you need it."),
    h('Updating a book'),
    p("One endpoint from our table is still missing. A `PUT` takes the id from the path and the complete new version from the body."),
    java('Replace a book', String.raw`// in BookController
@PutMapping("/{id}")
public ResponseEntity<Book> replace(@PathVariable Long id, @RequestBody Book request) {
    return service.replace(id, request)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
}

// in BookService
public Optional<Book> replace(Long id, Book changes) {
    return repository.findById(id).map(existing -> repository.save(
            new Book(id, existing.isbn(), changes.title(),
                    changes.price(), changes.stock())));
}`, [
      ['@PutMapping', 'Handles PUT on /api/books/{id}.'],
      ['ResponseEntity::ok', '200 with the updated book, or 404 if the id is unknown.'],
      ['new Book(id', 'The id comes from the URL, never from the body. The ISBN is fixed for life, so the old one is kept.'],
    ]),
    seq('The same PUT sent twice', ['Client', 'Server'], [
      [0, 1, 'PUT /api/books/1 price 450'],
      [1, 0, '200, price is 450', true],
      [0, 1, 'PUT /api/books/1 price 450 (retry)'],
      [1, 0, '200, price is still 450', true],
    ], 'This is idempotency in practice.'),
        note('tip', 'Try it yourself', "Add `GET /api/books/priciest` that returns the book with the highest price. Correct result: 200 with one book when books exist, and 404 when the list is empty. Check both with `curl -i`."),
    quiz('A client creates a new book successfully. Which response is the most correct?', ['200 with no headers', '201 with a Location header for the new book', '204 with the book in the body', '202 with an error list'], 1, '201 Created says something new exists, and Location says where. A 204 response has no body.'),
    qa(
      ['What is the difference between `@Controller` and `@RestController`?', '`@RestController` is `@Controller` plus `@ResponseBody`. Return values are written directly into the response body. A plain `@Controller` normally returns the name of an HTML view.'],
      ['What does the DispatcherServlet do?', 'It is the front controller of Spring MVC. It receives each request, finds the handler method, resolves its arguments, invokes it, and uses a message converter or view to build the response.'],
      ['PUT or PATCH?', 'PUT replaces the whole resource and is idempotent. PATCH changes only the given fields. If you accept PUT, treat missing fields as intentionally empty or reject the request.'],
    ),
    keys('URLs name resources, HTTP methods name actions', '`@PathVariable`, `@RequestParam`, `@RequestBody` and `@RequestHeader` read input', '`ResponseEntity` controls status and headers', 'Controllers translate HTTP; business rules live in services', 'GET must never change data'),
  ],
});

// ---------------------------------------------------------------- 6
lectures.push({
  id: 'validation-and-errors', title: 'Request Validation and Error Handling', minutes: 18, part: PART2,
  summary: 'Reject bad input early and answer every failure with a clear, consistent message.',
  blocks: [
    h('Never trust the client'),
    p("Right now anyone can add a book with an empty title and a negative price. Your mobile app may check the form, but anyone can call your API directly with curl. **Validation** on the server is the only check that counts."),
    p("Java has a standard for this called **Jakarta Bean Validation**: you write the rules as annotations on the data. Add the starter that provides it."),
    xml('Add to pom.xml', String.raw`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>`, [['spring-boot-starter-validation', 'Without this the annotations compile in some setups but nothing is checked.']]),
    h('Rules on a request object'),
    java('CreateBookRequest.java', String.raw`import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record CreateBookRequest(
        @NotBlank @Pattern(regexp = "\\d{13}", message = "must be 13 digits")
        String isbn,

        @NotBlank @Size(max = 200)
        String title,

        @NotNull @Positive @Digits(integer = 8, fraction = 2)
        BigDecimal price,

        @NotNull @PositiveOrZero
        Integer stock) {}`, [
      ['@Pattern', 'The text must match this regular expression, a mini language for text shapes.'],
      ['@NotBlank @Size', 'Not null, not only spaces, and at most 200 characters.'],
      ['@Positive @Digits', 'Greater than zero, with at most two decimal places.'],
      ['Integer stock', 'Integer, not int, so a missing value is caught by @NotNull with a clear message.'],
    ]),
    table('Constraint cheat sheet', ['Annotation', 'Passes when', 'Note'], [
      ['`@NotNull`', 'Value is not null', 'An empty string passes'],
      ['`@NotEmpty`', 'Not null and not empty', 'For text and collections'],
      ['`@NotBlank`', 'Has a non-space character', 'Text only'],
      ['`@Size(min, max)`', 'Length or size in range', 'null passes'],
      ['`@Min`, `@Max`, `@Positive`', 'Number in range', 'null passes'],
      ['`@Email`', 'Looks like an email address', 'Cannot prove the mailbox exists'],
      ['`@Valid`', 'The nested object passes its own rules', 'Needed for nested validation'],
    ]),
    hand("Most constraints accept null as valid. If a field is required, add `@NotNull` or `@NotBlank` too. People discover this in production."),
    java('Switch the check on in the controller', String.raw`@PostMapping
public ResponseEntity<Book> create(@Valid @RequestBody CreateBookRequest request) {
    Book saved = service.add(request);
    return ResponseEntity.created(URI.create("/api/books/" + saved.id())).body(saved);
}`, [['@Valid', 'Check the rules before the method runs. If any fail, the method is never called and the client gets 400.']]),
    java('The service now takes the request type', String.raw`public Book add(CreateBookRequest request) {
    if (repository.existsByIsbn(request.isbn())) {
        throw new DuplicateIsbnException(request.isbn());
    }
    return repository.save(new Book(null, request.isbn(), request.title(),
            request.price(), request.stock()));
}`, [
      ['existsByIsbn', 'Add this to the interface. In memory it is a stream anyMatch over the values.'],
      ['throw new', 'A rule that needs stored data cannot be an annotation, so the service checks it.'],
    ]),
    quiz('A field is annotated only with `@Size(max = 50)` and the client sends no value. What happens?', ['Validation fails', 'It passes, because null is considered valid by this constraint', 'The application crashes at startup', 'Spring inserts an empty string'], 1, '`@Size` ignores null. Add `@NotNull` or `@NotBlank` when the value is required.'),
        h3('Nested objects and lists'),
        p("Validation does not walk into other objects unless you ask. Put `@Valid` on the field, or inside the angle brackets for the elements of a list."),
        java('Checking the inside too', String.raw`public record AddressRequest(@NotBlank String city, @NotBlank String pin) {}

public record ShipmentRequest(
        @NotNull @Valid AddressRequest address,
        @NotEmpty List<@NotBlank String> notes) {}`, [['@Valid AddressRequest', 'Without it, an address with a blank city would pass.'], ['List<@NotBlank String>', 'The rule applies to every item; @NotEmpty applies to the list itself.']]),
        h3('Writing your own rule'),
        p("When no built-in annotation fits, make one. It has two parts: the annotation itself, and a validator class that answers yes or no. Here an ISBN-13 check digit is verified, which a regular expression cannot do."),
        java('ValidIsbn.java and IsbnValidator.java (two files)', String.raw`@Target({ ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT })
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = IsbnValidator.class)
public @interface ValidIsbn {
    String message() default "is not a valid ISBN-13";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

public class IsbnValidator implements ConstraintValidator<ValidIsbn, String> {

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) return true;
        if (!value.matches("\\d{13}")) return false;
        int sum = 0;
        for (int i = 0; i < 13; i++) {
            int digit = value.charAt(i) - '0';
            sum += (i % 2 == 0) ? digit : digit * 3;
        }
        return sum % 10 == 0;
    }
}`, [['@Constraint', 'Links the annotation to the class that does the check.'], ['groups()', 'groups and payload are required by the standard even when unused.'], ['value == null', 'Follow the convention: let @NotNull handle missing values.'], ['sum % 10', 'The ISBN-13 rule: weights 1 and 3 alternate and the total must divide by 10.']]),
        p("Use it like any other: `@NotBlank @ValidIsbn String isbn`."),
    h('One place for all errors'),
    p("Without help, each controller would need its own try and catch blocks, and clients would get differently shaped errors. Instead, **throw** an exception where the problem is found, and translate it into a response in one class."),
    java('Your own exceptions', String.raw`public class BookNotFoundException extends RuntimeException {
    public BookNotFoundException(Long id) {
        super("Book " + id + " does not exist");
    }
}

public class DuplicateIsbnException extends RuntimeException {
    public DuplicateIsbnException(String isbn) {
        super("A book with ISBN " + isbn + " already exists");
    }
}`, [['extends RuntimeException', 'Unchecked, so methods in between do not need throws clauses.']]),
    p("For the shape of the error, there is an internet standard called **Problem Details** (RFC 9457): a small JSON object with `title`, `status`, `detail` and any extra fields you need. Spring has a class for it, `ProblemDetail`."),
    java('ApiExceptionHandler.java', String.raw`@RestControllerAdvice
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {

    @ExceptionHandler(BookNotFoundException.class)
    ProblemDetail notFound(BookNotFoundException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(DuplicateIsbnException.class)
    ProblemDetail conflict(DuplicateIsbnException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
    }

    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex, HttpHeaders headers,
            HttpStatusCode status, WebRequest request) {
        Map<String, String> errors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors()
          .forEach(e -> errors.putIfAbsent(e.getField(), e.getDefaultMessage()));

        ProblemDetail body = ex.getBody();
        body.setProperty("errors", errors);
        return handleExceptionInternal(ex, body, headers, status, request);
    }
}`, [
      ['@RestControllerAdvice', 'This class applies to all controllers.'],
      ['extends ResponseEntityExceptionHandler', 'Spring\'s base class already turns its own web exceptions into Problem Details.'],
      ['@ExceptionHandler(BookNotFoundException', 'Run this method when that exception escapes a controller.'],
      ['handleMethodArgumentNotValid', 'Called when @Valid fails. We add a list of field messages.'],
      ['setProperty', 'Adds an extra field to the JSON.'],
    ]),
    seq('A rejected request', ['Client', 'Spring MVC', 'Validator', 'Advice'], [
      [0, 1, 'POST with price -5'],
      [1, 2, 'check CreateBookRequest'],
      [2, 1, 'price must be greater than 0', true],
      [1, 3, 'MethodArgumentNotValidException'],
      [3, 0, '400 problem details', true],
    ], 'Your controller method is never called.'),
    http('What the client receives', String.raw`HTTP/1.1 400 Bad Request
Content-Type: application/problem+json

{
  "title": "Bad Request",
  "status": 400,
  "detail": "Invalid request content.",
  "instance": "/api/books",
  "errors": { "price": "must be greater than 0" }
}`, [['problem+json', 'The standard media type for this error shape.'], ['"errors"', 'Your extra property, handy for highlighting form fields.']]),
    analogy('A bank form', "A good clerk reads your whole form and circles every wrong box at once. A bad one sends you home after the first mistake, five times. Return all field errors together."),
    note('mistake', 'Leaking the inside', "Never send stack traces, SQL text or class names to clients. They help attackers. Log the details on the server and return a short, safe message."),
    hand("If you add a catch-all handler for `Exception`, log the exception inside it. A handler that swallows errors quietly is worse than none."),
    table('Which exception, which status', ['Situation', 'Status'], [
      ['Input breaks a rule', '400'],
      ['Thing does not exist', '404'],
      ['Duplicate, or the data changed under you', '409'],
      ['Unexpected bug', '500, with a generic message'],
    ]),
        flow('Where each failure is turned into a response', [['Read JSON', 'broken JSON: 400', 'cyan'], ['@Valid', 'rule broken: 400', 'violet'], ['Controller and service', 'your exceptions: 404, 409', 'green'], ['Anything else', 'catch-all: 500', 'red']], 'Each stage runs only if the one before it succeeded.'),
    h('Rules on path and query values, and a safety net'),
    p("Constraints can go directly on method parameters too. Spring then reports a `HandlerMethodValidationException`, which your base class already turns into a 400."),
    java('Parameter rules and a last-resort handler', String.raw`// in a controller
@GetMapping("/cheapest")
public List<Book> cheapest(@RequestParam @Min(1) @Max(50) int count) {
    return service.cheapest(count);
}

// inside ApiExceptionHandler
private static final Logger log = LoggerFactory.getLogger(ApiExceptionHandler.class);

@ExceptionHandler(Exception.class)
ProblemDetail unexpected(Exception ex) {
    log.error("Unhandled error", ex);
    return ProblemDetail.forStatusAndDetail(
            HttpStatus.INTERNAL_SERVER_ERROR, "Something went wrong on our side");
}`, [
      ['@Min(1) @Max(50)', 'Without a limit, a client could ask for a million rows.'],
      ['service.cheapest', 'A small service method that sorts by price and takes the first count books.'],
      ['LoggerFactory', 'A logger writes messages to the application log. More on this later in the topic.'],
      ['ExceptionHandler(Exception.class)', 'Catches whatever nothing more specific handled.'],
      ['"Something went wrong', 'Safe for strangers. The details are in your log.'],
    ]),
    p("Spring always picks the most specific handler first, so this one does not steal the 404 or 409 cases."),
    quiz('Where should the rule "ISBN must be unique" be checked?', ['Only in the mobile app', 'In the service, backed by a unique constraint in the database', 'With @NotBlank', 'In the main method'], 1, 'It depends on stored data. The service gives a friendly message, and the database guarantees it even when two requests arrive together.'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['Invalid data is accepted', '`@Valid` missing, or no validation starter', 'Add both'],
          ['400 with no useful detail', 'The default handler gives only a general message', 'Add your `errors` property as above'],
          ['`UnexpectedTypeException`', 'A constraint on the wrong type, such as `@NotBlank` on a number', 'Use `@NotNull` or `@Positive`'],
          ['`stock` silently becomes 0', 'A primitive `int` with a missing value, depending on JSON settings', 'Use `Integer` with `@NotNull`'],
          ['Your 404 turns into 500', 'The exception is thrown outside a controller call, or the advice is not scanned', 'Check the package of the advice class'],
        ]),
        note('tip', 'Try it yourself', "Send a book with a blank title and price 0 in one request. A correct result is a single 400 whose `errors` object names both `title` and `price`. Then send the same ISBN twice and expect 409 the second time."),
    qa(
      ['How do you handle exceptions globally in Spring Boot?', 'A `@RestControllerAdvice` class with `@ExceptionHandler` methods, usually extending `ResponseEntityExceptionHandler`, and returning `ProblemDetail`.'],
      ['`@Valid` or `@Validated`?', '`@Valid` is the Jakarta standard and triggers validation, including of nested objects. `@Validated` is Spring\'s variant that also supports validation groups and can be put on a class.'],
      ['Why validate on the server when the front end already validates?', 'Front end checks are for user comfort and can be bypassed. The server is the only place you control.'],
    ),
    keys('Declare rules with Jakarta annotations and switch them on with `@Valid`', 'Most constraints ignore null', 'Throw meaningful exceptions and translate them in one `@RestControllerAdvice`', 'Use `ProblemDetail` for one consistent error shape', 'Never expose internals in error messages'),
  ],
});

// ---------------------------------------------------------------- 7
lectures.push({
  id: 'layers-and-dtos', title: 'Layered Design and DTOs', minutes: 16, part: PART2,
  summary: 'Give every class one job, and never let your storage model leak into your public API.',
  blocks: [
    h('Three layers'),
    p("You already have a controller, a service and a repository. This is the **layered architecture** used by most Spring applications. Each layer talks only to the one directly below it."),
    layers('The layers and their one job', [
      ['Controller', 'HTTP: paths, status codes, input shape', 'cyan'],
      ['Service', 'business rules and transactions', 'green'],
      ['Repository', 'storing and fetching', 'violet'],
      ['Database', 'keeps the data safe', 'gray'],
    ], 'Calls go down, results come up. A repository never calls a controller.'),
    table('Where does this code go?', ['Code', 'Layer', 'Why'], [
      ['Return 201 with a Location header', 'Controller', 'It is about HTTP'],
      ['"Cannot order more than is in stock"', 'Service', 'A business rule'],
      ['"Find books by title"', 'Repository', 'A data query'],
      ['"Price must be positive"', 'Request object', 'Shape of input'],
      ['Send a confirmation email after an order', 'Service', 'Part of the use case'],
    ]),
    analogy('A restaurant', "The waiter takes the order and serves the plate. The cook decides how the dish is made. The store keeper fetches ingredients. A waiter who cooks at the table makes the restaurant hard to run."),
    h('What a DTO is and why you need it'),
    p("A **DTO** (data transfer object) is a class that exists only to carry data in or out of your API. `CreateBookRequest` is one. We also need one for responses."),
    p("Why not just return `Book`? Because `Book` describes how you **store** a book. Tomorrow it may get a `costPrice` field showing what you paid the supplier. If you return it directly, that secret is published the same day."),
    { t: 'compare',
      left: { title: 'Returning the storage object', tone: 'bad', items: ['New internal fields leak automatically', 'Renaming a column breaks mobile apps', 'Clients can set `id` or `stock` when you did not mean it', 'Related objects may drag half the database along'] },
      right: { title: 'Request and response DTOs', tone: 'good', items: ['You publish only what you list', 'Storage can change freely', 'Clients can send only allowed fields', 'Each response is exactly as big as needed'] },
    },
    note('info', 'Mass assignment', "Accepting your storage object as input lets a clever client send extra fields, such as `\"role\":\"ADMIN\"` or `\"price\":0`, and have them saved. Request DTOs close this door."),
    java('BookResponse.java', String.raw`public record BookResponse(
        Long id, String isbn, String title,
        BigDecimal price, boolean inStock) {

    public static BookResponse from(Book book) {
        return new BookResponse(
                book.id(), book.isbn(), book.title(),
                book.price(), book.stock() > 0);
    }
}`, [
      ['boolean inStock', 'Customers learn whether they can buy, not how many you hold.'],
      ['static BookResponse from', 'One place that converts storage form to public form.'],
    ]),
    hand("Records are perfect DTOs: short, immutable and clear. One line per field, and you can see your public contract at a glance."),
        h3('Walkthrough: where each check happens'),
        table('One bad request after another', ['The client sends', 'Stopped by', 'Layer', 'Status'], [
          ['A title of spaces', '`@NotBlank` on the request DTO', 'Controller boundary', '400'],
          ['An ISBN that already exists', '`existsByIsbn` check', 'Service', '409'],
          ['An id that does not exist', '`orElseThrow`', 'Service', '404'],
          ['An extra field `"id": 99`', 'The DTO has no such field, so it is ignored', 'Controller boundary', 'No error, no effect'],
        ]),
        p("Each kind of problem has exactly one home. When a bug report arrives, the status code already tells you which file to open."),
    h('The service with a clear contract'),
    java('BookService.java', String.raw`@Service
public class BookService {

    private final BookRepository repository;

    public BookService(BookRepository repository) {
        this.repository = repository;
    }

    public BookResponse findById(Long id) {
        return repository.findById(id)
                .map(BookResponse::from)
                .orElseThrow(() -> new BookNotFoundException(id));
    }

    public BookResponse create(CreateBookRequest request) {
        if (repository.existsByIsbn(request.isbn())) {
            throw new DuplicateIsbnException(request.isbn());
        }
        Book saved = repository.save(new Book(null, request.isbn(),
                request.title(), request.price(), request.stock()));
        return BookResponse.from(saved);
    }
}`, [
      ['.map(BookResponse::from)', 'Convert before the data leaves the service.'],
      ['orElseThrow', 'The advice class turns this into a 404.'],
      ['CreateBookRequest request', 'The service receives the input DTO and returns the output DTO.'],
    ]),
    java('The controller becomes very thin', String.raw`@GetMapping("/{id}")
public BookResponse one(@PathVariable Long id) {
    return service.findById(id);
}

@PostMapping
public ResponseEntity<BookResponse> create(@Valid @RequestBody CreateBookRequest request) {
    BookResponse created = service.create(request);
    return ResponseEntity.created(URI.create("/api/books/" + created.id()))
            .body(created);
}`, [
      ['return service.findById', 'No ifs, no try blocks. The not-found case is handled by the exception handler.'],
      ['ResponseEntity.created', 'Only HTTP decisions remain here.'],
    ]),
        h3('Updating through its own DTO'),
        java('UpdateBookRequest and the service method', String.raw`public record UpdateBookRequest(
        @NotBlank @Size(max = 200) String title,
        @NotNull @Positive BigDecimal price,
        @NotNull @PositiveOrZero Integer stock) {}

// in BookService
public BookResponse update(Long id, UpdateBookRequest request) {
    Book existing = repository.findById(id)
            .orElseThrow(() -> new BookNotFoundException(id));
    Book changed = new Book(id, existing.isbn(), request.title(),
            request.price(), request.stock());
    return BookResponse.from(repository.save(changed));
}`, [['record UpdateBookRequest', 'No id and no isbn: those can never be changed, so the client cannot even send them.'], ['existing.isbn()', 'Taken from storage, not from the client.']]),
        p("This version works with the `Book` record we have now. When `Book` becomes a database entity in the next lecture, an update changes the loaded object instead of building a new one."),
        h3('One book, three shapes'),
        table('Follow one book through the layers', ['Where', 'Fields present'], [
          ['Request JSON', 'isbn, title, price, stock'],
          ['Stored `Book`', 'id, isbn, title, price, stock'],
          ['Response JSON', 'id, isbn, title, price, inStock'],
        ]),
        http('In and out', String.raw`POST /api/books
{"isbn":"9780132350884","title":"Clean Code","price":499,"stock":5}

201 Created
{"id":1,"isbn":"9780132350884","title":"Clean Code","price":499,"inStock":true}`, [['"stock":5', 'The client supplies the count.'], ['"inStock":true', 'Only a yes or no comes back.']]),
    quiz('Why should an API usually not return its database object directly?', ['Java cannot convert it to JSON', 'It ties the public contract to storage and can expose private fields', 'It makes the database slower', 'Records are not allowed in controllers'], 1, 'A DTO lets storage and the public API change independently, and publishes only what you choose.'),
    h('The path of one request, layer by layer'),
    seq('Adding a book', ['Client', 'Controller', 'Service', 'Repository'], [
      [0, 1, 'POST JSON'],
      [1, 2, 'create(CreateBookRequest)'],
      [2, 3, 'existsByIsbn'],
      [3, 2, 'false', true],
      [2, 3, 'save(Book)'],
      [3, 2, 'Book with id', true],
      [2, 1, 'BookResponse', true],
      [1, 0, '201 and JSON', true],
    ]),
    h('Organise packages by feature'),
    p("As the project grows, group files by **what they are about**, not by what kind of class they are. Everything about books sits together."),
    tree('Package by feature', node('com.jobreadyu.bookstore', 'base package',
      node('book', 'everything about books',
        node('BookController', 'web'), node('BookService', 'rules'), node('BookRepository', 'data'), node('Book', 'stored form'), node('CreateBookRequest, BookResponse', 'DTOs')),
      node('order', 'everything about orders'),
      node('common', 'error handling and shared setup'),
    ), 'Compare with folders named controllers, services and repositories, where one change touches all three.'),
    p("A bonus: classes used only inside a feature can drop the `public` keyword, so other features cannot reach them by accident."),
    hand("Do not build five layers of interfaces for a three field table. Add an abstraction when you have a second case or a real testing need, not before."),
    table('Mapping options', ['Approach', 'Good', 'Watch out'], [
      ['Static `from` method', 'Obvious, no extra tool', 'Some typing for large objects'],
      ['Mapper class', 'Keeps DTOs free of storage types', 'One more class per feature'],
      ['MapStruct library', 'Generates mapping code while compiling', 'Another tool for the team to learn'],
    ]),
    h('Different readers, different shapes'),
    p("One stored object can have several public views. A shop assistant needs the exact stock count. A customer does not. Make two small DTOs instead of one large object with fields that are sometimes empty."),
    java('A second view for staff', String.raw`public record StockReportRow(Long id, String title, int stock, boolean reorder) {

    public static StockReportRow from(Book book, int threshold) {
        return new StockReportRow(book.id(), book.title(),
                book.stock(), book.stock() <= threshold);
    }
}`, [
      ['int stock', 'Visible here because only staff endpoints return this type.'],
      ['threshold', 'The caller passes in the configured low-stock limit, so the DTO needs no beans.'],
    ]),
    table('Naming that tells the reader the direction', ['Name', 'Direction', 'Typical content'], [
      ['`CreateBookRequest`', 'In', 'Required fields with validation rules'],
      ['`UpdateBookRequest`', 'In', 'Only fields that may change'],
      ['`BookResponse`', 'Out', 'What customers may see'],
      ['`StockReportRow`', 'Out', 'What staff may see'],
    ]),
    flow('Objects change shape at the borders', [
      ['JSON in', 'text from the client', 'gray'],
      ['Request DTO', 'validated', 'cyan'],
      ['Book', 'rules and storage', 'green'],
      ['Response DTO', 'only public fields', 'violet'],
      ['JSON out', 'text to the client', 'gray'],
    ]),
    quiz('The rule "a customer cannot order more copies than are in stock" belongs in which layer?', ['Controller', 'Service', 'Repository', 'DTO'], 1, 'It is a business rule. It must apply whether the order arrives through HTTP, a scheduled job or a message queue.'),
        h3('Why the layers pay off'),
        p("The service never mentions HTTP, so a scheduled job or a message listener can call it and get the same rules. And because it receives its repository in the constructor, you can test every rule with a fake repository and no web server."),
        table('Smells that show a layer is wrong', ['You see', 'Problem', 'Move it to'], [
          ['`ResponseEntity` in a service', 'HTTP leaked downwards', 'Controller'],
          ['An `if` about stock in a controller', 'A rule other callers will skip', 'Service'],
          ['A repository returning DTOs full of formatting', 'Presentation in the data layer', 'Service or DTO'],
          ['A service that only forwards calls', 'Fine for now, do not invent work', 'Leave it'],
        ]),
        note('tip', 'Try it yourself', "Add a hidden field `costPrice` to `Book` and set it when saving. A correct result: `GET /api/books/1` shows exactly the same JSON as before, because the response DTO never listed it."),
    qa(
      ['Explain the controller, service and repository layers.', 'Controllers handle HTTP and delegate. Services hold business logic and transaction boundaries. Repositories handle persistence. The separation makes each part testable and replaceable.'],
      ['What is the difference between an entity and a DTO?', 'An entity represents a stored record and is tied to the database mapping. A DTO is shaped for one request or response and has no persistence behaviour.'],
      ['Should a controller call a repository directly?', 'For anything beyond a trivial read, no. Rules and transactions would end up scattered in controllers and be skipped by other callers.'],
    ),
    keys('Controller for HTTP, service for rules, repository for data', 'Dependencies point downwards only', 'Use request and response DTOs, never expose storage objects', 'Records make good DTOs', 'Group packages by feature'),
  ],
});

// ---------------------------------------------------------------- 8
lectures.push({
  id: 'jpa-entities-repositories', title: 'Spring Data JPA: Entities and Repositories', minutes: 19, part: PART3,
  summary: 'Move the bookshop into PostgreSQL and get most data access code for free.',
  blocks: [
    h('Why a database'),
    p("Our books live in a `Map` in memory. Restart the app and they are gone. A **relational database** such as PostgreSQL stores data in **tables** of rows and columns, keeps it safe on disk, and is queried with a language called **SQL**."),
    p("Java's low level way to talk to a database is **JDBC**: you write SQL text, set parameters and copy each column into an object by hand. **ORM** (object relational mapping) automates the copying. **JPA** (Jakarta Persistence) is the Java standard for ORM, **Hibernate** is the library that implements it, and **Spring Data JPA** sits on top and writes your repositories for you."),
    layers('Who does what', [
      ['Your BookRepository interface', 'you declare what you need', 'green'],
      ['Spring Data JPA', 'implements the interface at runtime', 'cyan'],
      ['Hibernate (a JPA implementation)', 'turns objects into SQL and back', 'violet'],
      ['JDBC driver and connection pool', 'sends SQL over reused connections', 'amber'],
      ['PostgreSQL', 'stores the rows', 'gray'],
    ]),
    p("A **connection pool** keeps a few database connections open and lends them out, because opening a new one for every request is slow. Boot sets up one called HikariCP."),
    h('Add the pieces'),
    xml('Add to pom.xml', String.raw`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>`, [['starter-data-jpa', 'Spring Data JPA, Hibernate and the pool.'], ['<scope>runtime', 'The driver is needed to run, not to compile.']]),
    shell('Start a local PostgreSQL with Docker', String.raw`docker run --name bookstore-db -d -p 5432:5432 \
  -e POSTGRES_DB=bookstore \
  -e POSTGRES_PASSWORD=devpassword \
  postgres:18`, [
      ['docker run', 'Docker runs ready-made software in an isolated box called a container. Install it first, or install PostgreSQL directly. -p makes the database port reachable from your computer.'],
      ['POSTGRES_PASSWORD', 'A throwaway password for local practice only.'],
    ]),
    note('info', 'Two meanings of container', "The **Spring container** is the object that manages your beans. A **Docker container** is a packaged, isolated process. They have nothing to do with each other."),
    yaml('application.yaml', String.raw`spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/bookstore
    username: postgres
    password: ${'$'}{DB_PASSWORD:devpassword}
  jpa:
    hibernate:
      ddl-auto: update
    open-in-view: false
    properties:
      hibernate.format_sql: true
logging:
  level:
    org.hibernate.SQL: DEBUG`, [
      ['url:', 'Where the database is and which one to use.'],
      ['DB_PASSWORD', 'From the environment, with a local-only fallback.'],
      ['ddl-auto', 'Lets Hibernate create tables while you learn. We replace this with migrations soon.'],
      ['open-in-view', 'Turn off a default that keeps database access open during the whole web request.'],
      ['org.hibernate.SQL', 'Print every SQL statement. Always do this while developing.'],
    ]),
    hand("Watch the SQL log from day one. ORM hides the SQL, and what you cannot see you cannot fix."),
    h('Turning a class into an entity'),
    p("An **entity** is a class whose objects are stored as rows. The `Book` record cannot be one, because Hibernate needs to create an empty object, fill it, and notice later changes. So it becomes a normal class."),
        h3('What ORM saves you from writing'),
        java('Finding one book with plain JDBC', String.raw`String text = "select id, isbn, title, price, stock from books where id = ?";
try (Connection db = dataSource.getConnection();
     PreparedStatement query = db.prepareStatement(text)) {
    query.setLong(1, id);
    try (ResultSet row = query.executeQuery()) {
        if (row.next()) {
            String title = row.getString("title");
            BigDecimal price = row.getBigDecimal("price");
        }
    }
}`, [['select', 'SQL written by hand.'], ['setLong', 'Each parameter set by position.'], ['getString', 'Each column copied one at a time. JPA does all of this from one findById call.']]),
        table('The mapping at a glance', ['Java', 'Database'], [
          ['Class `Book`', 'Table `books`'],
          ['One object', 'One row'],
          ['Field `title`', 'Column `title`'],
          ['`@Id Long id`', 'Primary key'],
          ['`int` / `Long`', '`integer` / `bigint`'],
          ['`BigDecimal`', '`numeric(10,2)`'],
        ]),
    java('Book.java', String.raw`import jakarta.persistence.*;

@Entity
@Table(name = "books")
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 13)
    private String isbn;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    private int stock;

    protected Book() {}

    public Book(String isbn, String title, BigDecimal price, int stock) {
        this.isbn = isbn;
        this.title = title;
        this.price = price;
        this.stock = stock;
    }

    public void changePrice(BigDecimal newPrice) { this.price = newPrice; }

    public Long getId() { return id; }
    public String getIsbn() { return isbn; }
    public String getTitle() { return title; }
    public BigDecimal getPrice() { return price; }
    public int getStock() { return stock; }
}`, [
      ['@Entity', 'Objects of this class map to database rows.'],
      ['@Id', 'The primary key: the column that uniquely identifies a row.'],
      ['@GeneratedValue', 'The database assigns the number.'],
      ['unique = true', 'The database itself refuses duplicate ISBNs.'],
      ['protected Book()', 'JPA requires a constructor without arguments.'],
      ['changePrice', 'A named change is clearer than a setter for every field.'],
    ]),
    p("Because the record is now a class, `BookResponse.from` calls `getId()` and `getTitle()` instead of `id()` and `title()`. The same applies to `StockAlertService`, the demo data bean and the service, which now calls the constructor without an id. Your public API stays the same, which is exactly why we made the DTO."),
    note('warn', 'Avoid Lombok @Data on entities', "Lombok is a library that generates getters and other methods. Its `@Data` annotation builds `equals`, `hashCode` and `toString` from all fields, which can load related data unexpectedly or recurse forever."),
    quiz('Why does a JPA entity need a constructor with no arguments?', ['For JSON output', 'The JPA provider creates the object first and then fills its fields', 'Java requires it for every class', 'To generate the primary key'], 1, 'Hibernate instantiates entities when loading rows. The constructor may be protected so your own code does not use it.'),
    h('The repository, without writing it'),
    java('BookRepository.java', String.raw`public interface BookRepository extends JpaRepository<Book, Long> {

    boolean existsByIsbn(String isbn);

    Page<Book> findByTitleContainingIgnoreCase(String text, Pageable pageable);

    @Query("select b from Book b where b.stock <= :limit order by b.stock")
    List<Book> findLowStock(@Param("limit") int limit);
}`, [
      ['extends JpaRepository', 'You get save, findById, findAll, deleteById, count and more. Book is the entity, Long the id type.'],
      ['existsByIsbn', 'Spring reads the method name and builds the query.'],
      ['Pageable pageable', 'Which page, how many rows, and the sort order.'],
      ['@Query', 'Write the query yourself in JPQL, which uses class and field names instead of table and column names.'],
    ]),
    p("Delete `InMemoryBookRepository`. Spring Data creates the implementation of this interface at startup. This is the payoff of depending on an interface."),
    table('Method names Spring Data understands', ['Method name', 'Roughly the SQL'], [
      ['`findByTitle(t)`', '`where title = ?`'],
      ['`findByPriceLessThan(p)`', '`where price < ?`'],
      ['`findByStockGreaterThanOrderByTitleAsc(n)`', '`where stock > ? order by title`'],
      ['`countByStock(n)`', '`select count(*) ... where stock = ?`'],
      ['`findTop5ByOrderByPriceDesc()`', '`order by price desc limit 5`'],
    ]),
    hand("When a method name grows into a sentence nobody can read, switch to `@Query`."),
    h('Paging'),
    java('Never return the whole table', String.raw`// in BookController
@GetMapping
public PagedModel<BookResponse> list(
        @RequestParam(defaultValue = "") String search,
        @PageableDefault(size = 20, sort = "title") Pageable pageable) {
    return new PagedModel<>(service.search(search, pageable));
}

// in BookService
public Page<BookResponse> search(String text, Pageable pageable) {
    return repository.findByTitleContainingIgnoreCase(text, pageable)
            .map(BookResponse::from);
}`, [
      ['@PageableDefault', 'Reads ?page=0&size=20&sort=title, with these defaults.'],
      ['return new PagedModel', 'A stable JSON shape for a page of results.'],
      ['.map(BookResponse::from)', 'Convert every row on the page to the public form.'],
    ]),
    analogy('A library catalogue', "A librarian does not carry every book to your table when you ask what is available. You get one shelf at a time. Paging does the same for your server and your user's phone."),
    h('What save really does'),
    flow('The states of an entity', [
      ['New', 'created with new, unknown to the database', 'gray'],
      ['Managed', 'tracked; changes are written automatically', 'green'],
      ['Detached', 'the session ended; changes are ignored', 'amber'],
      ['Removed', 'will be deleted', 'red'],
    ], 'The area where entities are tracked is called the persistence context.'),
    p("Inside a **transaction** (a group of database operations that succeed or fail together, covered next), changing a managed entity is enough. Hibernate notices and sends an `update` at the end. This is called **dirty checking**."),
    h('Updating without calling save'),
    p("Dirty checking changes how an update looks. You load the entity, change it, and let the transaction finish. The annotation `@Transactional` marks a method whose database work forms one transaction."),
    java('Change a price', String.raw`@Transactional
public BookResponse changePrice(Long id, BigDecimal newPrice) {
    Book book = repository.findById(id)
            .orElseThrow(() -> new BookNotFoundException(id));
    book.changePrice(newPrice);
    return BookResponse.from(book);
}`, [
      ['@Transactional', 'Keeps the entity managed until the method ends.'],
      ['findById', 'The returned object is tracked.'],
      ['book.changePrice', 'No save call. The update statement is sent at commit.'],
    ]),
    { t: 'code', lang: 'sql', title: 'What appears in the log', code: String.raw`select * from books where id = ?;
update books set price = ?, stock = ?, title = ?, isbn = ? where id = ?;`, notes: [
      { line: 1, text: 'Simplified. Hibernate lists every column by name.' },
      { line: 2, text: 'By default all columns are written, not only the changed one.' },
    ] },
    note('mistake', 'The surprise update', "Changing a managed entity just for display, for example upper-casing a title before returning it, will be **saved**. Change the DTO, not the entity."),
    quiz('What does the method name `findByTitleContainingIgnoreCase` give you?', ['Nothing until you write the SQL', 'A query Spring Data derives from the name, matching part of the title regardless of case', 'An exact match on title', 'A full text search engine'], 1, 'Spring Data parses the method name into a query. No implementation code is needed.'),
        h3('Walkthrough: save, then read'),
        seq('repository.save(book) then findById(1)', ['Service', 'Repository', 'Hibernate', 'PostgreSQL'], [
          [0, 1, 'save(new Book(...))'], [1, 2, 'persist'], [2, 3, 'insert into books ...'], [3, 2, 'generated id 1', true], [2, 0, 'same object, id now set', true], [0, 1, 'findById(1)'], [2, 3, 'select ... where id = 1'], [3, 2, 'one row', true], [2, 0, 'Optional with a Book', true],
        ], 'This shows two separate transactions. Inside a single one, the second read is answered from memory and no select is sent.'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`No default constructor for entity`', 'The protected no-argument constructor is missing', 'Add it'],
          ['`No property \'titel\' found for type \'Book\'`', 'Typo in a derived method name', 'Match the field name exactly'],
          ['Startup cannot connect', 'Database not running, or wrong URL or password', 'Check `docker ps` and the datasource settings'],
          ['`duplicate key value violates unique constraint`', 'The same ISBN saved twice', 'Check first and answer 409'],
          ['The `price` change is lost', 'The entity was detached', 'Change it inside a `@Transactional` method'],
        ]),
        note('tip', 'Try it yourself', "Add `findByPriceBetween(BigDecimal low, BigDecimal high)` to the repository and call it from a temporary endpoint. Correct result: the SQL log shows `price between ? and ?` and you wrote no SQL."),
    qa(
      ['What is the difference between JPA, Hibernate and Spring Data JPA?', 'JPA is a specification. Hibernate is an implementation of it. Spring Data JPA is a layer that generates repository implementations and queries on top of JPA.'],
      ['What is the persistence context?', 'A per-transaction set of managed entities. It guarantees one object per row within that context, acts as a first level cache, and tracks changes for dirty checking.'],
      ['`save` versus `saveAndFlush`?', '`save` registers the entity and the SQL may be sent later, at flush or commit. `saveAndFlush` sends it immediately, which surfaces constraint errors right away.'],
    ),
    keys('An entity maps a class to a table, with an `@Id`', 'Extending `JpaRepository` gives you common operations for free', 'Queries come from method names or `@Query`', 'Always page lists, and always read the SQL log', 'Managed entities are updated automatically at commit'),
  ],
});

// ---------------------------------------------------------------- 9
lectures.push({
  id: 'relationships-transactions-n-plus-one', title: 'Relationships, Transactions and the N+1 Problem', minutes: 20, part: PART3,
  summary: 'Connect tables, keep money and stock consistent, and fix the most common performance bug in JPA.',
  blocks: [
    h('Tables point at each other'),
    p("A book has an author, and an order contains several books. In a database one row refers to another by storing its id in a **foreign key** column."),
    graph('The bookshop data model', [
      ['a', 'authors', 8, 20, 'violet'],
      ['b', 'books', 38, 20, 'green'],
      ['i', 'order_items', 68, 60, 'amber'],
      ['o', 'orders', 92, 20, 'cyan'],
    ], [['b', 'a', 'author_id'], ['i', 'b', 'book_id'], ['i', 'o', 'order_id']], 'Arrows point from the table that holds the foreign key.'),
    table('JPA relationship annotations', ['Annotation', 'Meaning', 'Default loading', 'Advice'], [
      ['`@ManyToOne`', 'Many books, one author', 'Eager', 'Set it to LAZY'],
      ['`@OneToMany`', 'One order, many items', 'Lazy', 'Keep it lazy'],
      ['`@OneToOne`', 'One user, one profile', 'Eager', 'Set it to LAZY'],
      ['`@ManyToMany`', 'Books and categories', 'Lazy', 'Often better as a join entity'],
    ]),
    p("**Eager** means the related data is loaded together with the object. **Lazy** means it is loaded only when you touch it."),
    java('Book gets an author and a way to sell copies', String.raw`// Author is an @Entity with id and name.
// New fields and method inside Book:

@ManyToOne(fetch = FetchType.LAZY, optional = false)
@JoinColumn(name = "author_id")
private Author author;

@Version
private long version;

public void removeStock(int quantity) {
    if (quantity > stock) {
        throw new OutOfStockException(title, stock);
    }
    stock -= quantity;
}`, [
      ['FetchType.LAZY', 'Do not load the author until someone asks.'],
      ['@JoinColumn', 'The foreign key column in the books table.'],
      ['@Version', 'A counter that protects against two people updating the same row. Explained below.'],
      ['removeStock', 'The rule lives with the data it protects, so it cannot be skipped.'],
    ]),
    p("`Author` has a constructor that takes the name, and `OutOfStockException` is a new unchecked exception shown further below. The constructor now also takes the author, `new Book(isbn, title, author, price, stock)`, and `CreateBookRequest` gains an `authorId` that the service uses to look the author up."),
    java('Order and its items', String.raw`@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String customerEmail;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    protected Order() {}
    public Order(String customerEmail) { this.customerEmail = customerEmail; }

    public void addItem(Book book, int quantity) {
        items.add(new OrderItem(this, book, quantity, book.getPrice()));
    }
    // getters
}

@Entity
@Table(name = "order_items")
public class OrderItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Book book;

    private int quantity;
    private BigDecimal unitPrice;
    // protected no-argument constructor, a full constructor and getters
}`, [
      ['name = "orders"', 'order is a reserved word in SQL, so the table needs another name.'],
      ['mappedBy', 'OrderItem owns the foreign key. cascade means saving or deleting an order does the same to its items.'],
      ['book.getPrice()', 'Copy the price at the time of sale. Old orders must not change when prices do.'],
    ]),
    hand("Copying the price into the order item looks like duplication. It is history. Without it, a price change rewrites every old invoice."),
        h3('Who owns the relationship'),
        p("A link can be navigable from both sides: `order.getItems()` and `item.getOrder()`. Only one side is stored, the one with the foreign key column, called the **owning side**. `mappedBy = \"order\"` on the list says \"I am the mirror; look at the field named order\". That is why `addItem` passes `this` to the new item. Add to the list without setting the item's `order` and the row has no parent."),
        graph('Two Java fields, one database column', [['o', 'Order.items', 12, 30, 'cyan'], ['i', 'OrderItem.order', 55, 30, 'green'], ['c', 'order_items.order_id', 90, 70, 'amber']], [['o', 'i', 'mappedBy: mirror'], ['i', 'c', 'owner: written']]),
    h('Transactions: all or nothing'),
    p("Placing an order changes several rows: stock goes down for each book and a new order appears. If the second book is out of stock, the first change must be undone. A **transaction** guarantees that: either everything is **committed** (made permanent) or everything is **rolled back** (undone)."),
    java('OrderService.java', String.raw`public record OrderLine(@NotNull Long bookId, @Positive int quantity) {}

@Service
public class OrderService {
    private final BookRepository books;
    private final OrderRepository orders;

    public OrderService(BookRepository books, OrderRepository orders) {
        this.books = books;
        this.orders = orders;
    }

    @Transactional
    public Long placeOrder(String customerEmail, List<OrderLine> lines) {
        Order order = new Order(customerEmail);
        for (OrderLine line : lines) {
            Book book = books.findById(line.bookId())
                    .orElseThrow(() -> new BookNotFoundException(line.bookId()));
            book.removeStock(line.quantity());
            order.addItem(book, line.quantity());
        }
        return orders.save(order).getId();
    }
}`, [
      ['@Transactional', 'Begin before the method, commit if it returns, roll back if an unchecked exception escapes.'],
      ['book.removeStock', 'No save call needed for the book: it is managed, so dirty checking writes the change.'],
      ['orders.save', 'The new order and its items are inserted. OrderRepository extends JpaRepository<Order, Long>.'],
    ]),
    seq('A failed order leaves no trace', ['OrderService', 'Transaction', 'Database'], [
      [0, 1, 'begin'],
      [0, 2, 'read book 1, reduce stock'],
      [0, 2, 'read book 2'],
      [0, 0, 'OutOfStockException'],
      [1, 2, 'ROLLBACK', true],
    ]),
        h3('Walkthrough: the SQL behind one order'),
        table('placeOrder with one line for book 1, quantity 2, stock 5', ['Moment', 'Statement', 'Stock in the database'], [
          ['Method starts', 'begin', '5'],
          ['`findById`', 'select the book', '5'],
          ['`removeStock(2)`', 'nothing yet, only the object changes to 3', '5'],
          ['`orders.save(order)`', 'insert into orders, insert into order_items', '5'],
          ['Method returns', 'update books set stock=3, version=version+1, then commit', '3'],
        ]),
        p("The exact order of statements can vary. With identity ids the inserts are sent early, while changes to existing rows wait for the **flush**, the moment Hibernate sends pending SQL, which happens before commit. Nothing is visible to other transactions until the commit."),
    analogy('A bank transfer', "Money leaves your account and enters your friend's. Nobody accepts a system that does the first half and then loses power. Both happen, or neither does."),
    table('Traps with @Transactional', ['Trap', 'What happens', 'Fix'], [
      ['Calling a transactional method from the same class', 'The annotation is ignored', 'Put it on the method called from outside, or move it to another bean'],
      ['Throwing a checked exception', 'The transaction commits by default', 'Add `rollbackFor = Exception.class`'],
      ['Catching the exception inside the method', 'No rollback, because nothing escapes', 'Rethrow it'],
      ['Slow remote call inside the transaction', 'Database connection is held while waiting', 'Call outside the transaction'],
    ]),
    p("Why the first trap? Spring wraps your bean in a **proxy**, a stand-in object that starts the transaction and then calls your method. A call from inside the same object uses `this` and never passes through the proxy."),
    h('Two buyers, one last copy'),
    p("Two requests can read `stock = 1` at the same moment, and both subtract it. With `@Version`, Hibernate updates a row only if the version is still the one it read. The second buyer gets an `ObjectOptimisticLockingFailureException`, which you map to 409 so the client can try again. This is **optimistic locking**."),
    quiz('A `@Transactional` method is called from another method of the same class, which has no annotation. What happens?', ['A new transaction starts as usual', 'No transaction starts, because the call does not go through the Spring proxy', 'The application fails at startup', 'The transaction starts twice'], 1, 'The annotation works through a proxy around the bean. Internal calls bypass it.'),
    h('The N+1 problem'),
    p("Suppose the list page must now show each author's name. Take 20 books. With lazy loading, one query fetches the books, and then **each** `book.getAuthor().getName()` fires another query. That is 1 + N queries."),
    java('The slow way and two fixes', String.raw`// Slow: 1 query for books, then 1 per book for its author
List<Book> all = books.findAll();
all.forEach(b -> System.out.println(b.getAuthor().getName()));

// Fix 1: ask for both in one query
@Query("select b from Book b join fetch b.author")
List<Book> findAllWithAuthor();

// Fix 2: declare what to load with the result
@EntityGraph(attributePaths = "author")
Page<Book> findByTitleContainingIgnoreCase(String text, Pageable pageable);`, [
      ['b.getAuthor().getName()', 'Each new author touched sends another select. Run this inside a transaction, or it fails with LazyInitializationException.'],
      ['join fetch', 'One SQL join that fills the books and their authors.'],
      ['@EntityGraph', 'Works with derived queries and paging for a many-to-one link.'],
    ]),
    { t: 'diagram', kind: 'cells', title: 'Queries sent for 5 books by 5 authors', rows: [
      { label: 'N+1', cells: ['books', 'author 1', 'author 2', 'author 3', 'author 4', 'author 5'] },
      { label: 'join fetch', cells: ['books + authors'], highlight: [0] },
    ] },
    note('warn', 'Paging and collections', "Join fetching a **collection** such as `order.items` together with paging forces Hibernate to page in memory. Fetch the page first, then load the collections in batches with `spring.jpa.properties.hibernate.default_batch_fetch_size: 50`."),
    hand("`LazyInitializationException` means you touched lazy data after the transaction ended. Load what you need inside the service and return DTOs. Do not switch everything to eager."),
        h3('Settings on @Transactional'),
        table('Options worth knowing', ['Option', 'Meaning'], [
          ['`readOnly = true`', 'A hint for read methods: Hibernate skips change detection'],
          ['`rollbackFor = Exception.class`', 'Roll back for checked exceptions too'],
          ['`propagation = REQUIRES_NEW`', 'Always use a separate transaction'],
          ['`isolation = Isolation.SERIALIZABLE`', 'Behave as if transactions ran one at a time, at a cost'],
          ['`timeout = 5`', 'Give up after 5 seconds'],
        ]),
        p("**Isolation** says how much one running transaction can see of another. PostgreSQL defaults to **read committed**: you never see uncommitted changes, but reading the same row twice may give two answers if someone committed in between. `@Version` is what protects your read-then-write."),
        note('tip', 'Try it yourself', "Order two books in one request where the second line asks for more than the stock. A correct result: 409, no new row in `orders`, and the stock of the first book unchanged. Remove `@Transactional`, repeat, and watch what is left behind."),
    h('Telling the client what went wrong'),
    p("A rollback protects the data, but the buyer still needs a clear answer. Define the exception and map both failure cases in your handler class."),
    java('Order failures as 409 responses', String.raw`public class OutOfStockException extends RuntimeException {
    public OutOfStockException(String title, int left) {
        super("Only " + left + " copies of " + title + " are left");
    }
}

// inside ApiExceptionHandler
@ExceptionHandler(OutOfStockException.class)
ProblemDetail outOfStock(OutOfStockException ex) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
}

@ExceptionHandler(ObjectOptimisticLockingFailureException.class)
ProblemDetail changedMeanwhile(ObjectOptimisticLockingFailureException ex) {
    return ProblemDetail.forStatusAndDetail(
            HttpStatus.CONFLICT, "Stock changed while you were ordering. Try again.");
}`, [
      ['extends RuntimeException', 'Unchecked, so it triggers a rollback.'],
      ['HttpStatus.CONFLICT', '409: the request is fine, but it clashes with the current state.'],
      ['ObjectOptimisticLockingFailureException', 'Thrown when the version check finds that somebody else updated first.'],
    ]),
    quiz('What is the N+1 problem?', ['A loop that runs one time too many', 'One query for a list, followed by one extra query for each item in it', 'A database with too many tables', 'Using N+1 threads in the pool'], 1, 'It is invisible with 3 rows and painful with 3000. Use join fetch, an entity graph or batch fetching.'),
    qa(
      ['How does `@Transactional` work?', 'Spring creates a proxy around the bean. The proxy opens a transaction, invokes the method, then commits, or rolls back on unchecked exceptions and errors.'],
      ['What are propagation levels?', 'They say what happens when a transactional method calls another. `REQUIRED`, the default, joins the existing transaction. `REQUIRES_NEW` suspends it and starts an independent one, useful for audit records that must survive a rollback.'],
      ['Optimistic versus pessimistic locking?', 'Optimistic checks a version at write time and fails on conflict, good when conflicts are rare. Pessimistic locks rows with `select ... for update`, good when conflicts are frequent.'],
    ),
    keys('Make `@ManyToOne` and `@OneToOne` lazy', 'Put `@Transactional` on service methods that change several things', 'Rollback happens for unchecked exceptions, and only through the proxy', '`@Version` stops lost updates', 'Spot N+1 in the SQL log and fix it with join fetch, entity graphs or batching'),
  ],
});

// ---------------------------------------------------------------- 10
lectures.push({
  id: 'database-migrations', title: 'Database Migrations with Flyway', minutes: 18, part: PART3,
  summary: 'Change your tables safely, in the same order on every machine, with the history in Git.',
  blocks: [
    h('The problem with ddl-auto'),
    p("Until now Hibernate created tables for us. **DDL** is the part of SQL that defines structure, such as `create table`. Automatic DDL is fine for a first experiment and dangerous with real data."),
    table('Values of `spring.jpa.hibernate.ddl-auto`', ['Value', 'What it does', 'Use in production?'], [
      ['`none`', 'Nothing', 'Fine'],
      ['`validate`', 'Checks that tables match your entities, changes nothing', '**Yes**, recommended'],
      ['`update`', 'Adds what is missing, never renames or cleans up', 'No'],
      ['`create`', 'Drops and recreates tables at startup', 'Never, it destroys data'],
      ['`create-drop`', 'Creates at startup, drops at shutdown', 'Tests only'],
    ]),
    p("With `update`, renaming a field adds a new empty column and leaves the old data behind. Nobody reviewed that change, and nobody knows when it happened."),
    h('Migrations'),
    p("A **migration** is a small SQL script that moves the database from one version to the next. The scripts are numbered, committed to Git with your code, and applied in order. **Flyway** is the tool that runs them."),
    analogy('Git for your tables', "Each migration is like a commit. Anyone can start from an empty database, replay them in order and arrive at exactly the same structure as everyone else."),
    flow('What Flyway does at startup', [
      ['Read history', 'table flyway_schema_history', 'cyan'],
      ['Compare', 'which scripts are not yet applied?', 'violet'],
      ['Verify', 'have old scripts been edited?', 'amber'],
      ['Apply new ones', 'in version order', 'green'],
      ['Start the app', 'Hibernate validates', 'gray'],
    ]),
    xml('Add to pom.xml', String.raw`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-flyway</artifactId>
</dependency>
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-database-postgresql</artifactId>
</dependency>`, [
      ['spring-boot-starter-flyway', 'In Boot 4 you need this starter. The plain Flyway library alone is no longer picked up.'],
      ['flyway-database-postgresql', 'Flyway keeps support for each database in its own module.'],
    ]),
    yaml('application.yaml', String.raw`spring:
  jpa:
    hibernate:
      ddl-auto: validate`, [['validate', 'Flyway owns the structure now. Hibernate only checks that the entities agree.']]),
    note('info', 'Start from an empty database', "Your local database still holds the tables Hibernate created, and Flyway refuses to run on a schema it does not know. Remove it with `docker rm -f bookstore-db` and run the `docker run` command again. This throws away the local data, so only do it with practice data."),
    h('Naming the files'),
    p("Scripts live in `src/main/resources/db/migration`. The name carries the version: a capital `V`, the number, **two** underscores, then a description."),
    tree('Migration folder', node('db/migration', 'under src/main/resources',
      node('V1__create_authors_and_books.sql', 'first version'),
      node('V2__create_orders.sql', 'second'),
      node('V3__add_book_description.sql', 'third'),
    )),
    sql('V1__create_authors_and_books.sql', String.raw`create table authors (
    id   bigint generated always as identity primary key,
    name varchar(120) not null
);

create table books (
    id        bigint generated always as identity primary key,
    isbn      varchar(13)   not null unique,
    title     varchar(200)  not null,
    price     numeric(10,2) not null check (price > 0),
    stock     integer       not null check (stock >= 0),
    author_id bigint        not null references authors(id),
    version   bigint        not null default 0
);

create index idx_books_author on books(author_id);`, [
      ['generated always as identity', 'The database numbers the rows, matching GenerationType.IDENTITY.'],
      ['check (stock >= 0)', 'A last line of defence even if the Java rule is bypassed.'],
      ['references authors', 'The foreign key: no book may point at a missing author.'],
      ['create index', 'An index speeds up lookups. PostgreSQL does not create one for a foreign key by itself.'],
    ]),
    sql('V2__create_orders.sql', String.raw`create table orders (
    id             bigint generated always as identity primary key,
    customer_email varchar(254) not null
);

create table order_items (
    id         bigint generated always as identity primary key,
    order_id   bigint        not null references orders(id) on delete cascade,
    book_id    bigint        not null references books(id),
    quantity   integer       not null check (quantity > 0),
    unit_price numeric(10,2) not null
);

create index idx_items_order on order_items(order_id);`, [
      ['customer_email', 'Boot maps the Java name customerEmail to customer_email.'],
      ['on delete cascade', 'Removing an order removes its items.'],
    ]),
    hand("Delete your local database once and start the app. If it builds itself cleanly from the scripts, your teammate's first day will go well too."),
    quiz('Which file name will Flyway treat as version 4 of the schema?', ['V4_add_rating.sql', 'V4__add_rating.sql', 'add_rating_v4.sql', '4-add-rating.sql'], 1, 'The pattern is V, version, two underscores, description, then .sql.'),
        h3('The history table'),
        table('`flyway_schema_history` after two scripts (main columns)', ['installed_rank', 'version', 'description', 'success'], [
          ['1', '1', 'create authors and books', 'true'],
          ['2', '2', 'create orders', 'true'],
        ]),
        p("On the next start Flyway sees both versions recorded and runs nothing. Add `V3__...` and only that file runs. Each row also stores the checksum and the time it was applied."),
        sql('Look for yourself', String.raw`select version, description, success
from   flyway_schema_history
order  by installed_rank;`, [['flyway_schema_history', 'An ordinary table that you can read. Do not edit it by hand.']]),
        shell('Open a SQL prompt in the Docker database', String.raw`docker exec -it bookstore-db psql -U postgres -d bookstore`, [['psql', 'The PostgreSQL command line client. Type \\dt to list tables and \\q to leave.']]),
    h('The golden rule'),
    p("Once a migration has run anywhere beyond your own machine, **never edit it**. Flyway stores a **checksum** (a fingerprint of the file contents) and refuses to start if it changes. To fix a mistake, write a new migration."),
    block('text')('The startup failure you will see', String.raw`Migration checksum mismatch for migration version 1
-> Applied to database : 1183442901
-> Resolved locally    : -902355120`, [['checksum mismatch', 'Someone edited a script that was already applied. Restore the file and add a new version instead.']]),
    note('mistake', 'Two developers, same number', "Two branches both add `V3__...`. After merging, Flyway reports a duplicate version. Many teams use timestamps such as `V20261207_1015__add_rating.sql` to avoid the clash."),
        h3('What happens on a failed script'),
        p("PostgreSQL can run table changes inside a transaction, so when a script fails there, its statements are rolled back and the application refuses to start. Fix the file (it never succeeded, so editing it is fine) and start again. Some databases, MySQL among them, commit each structure change at once. There a half-applied script must be cleaned up by hand and Flyway's `repair` command used to remove the failed record."),
        seq('A start with one bad script', ['App', 'Flyway', 'PostgreSQL'], [
          [0, 1, 'starting'], [1, 2, 'which versions are applied?'], [2, 1, '1 and 2', true], [1, 2, 'run V3 in a transaction'], [2, 1, 'syntax error', true], [1, 2, 'rollback'], [1, 0, 'stop the startup', true],
        ]),
    h('Changing a live system without downtime'),
    p("During a release, old and new copies of your app often run **at the same time** against one database. A migration that renames a column breaks the old copy immediately. Split such changes into steps. This is called **expand and contract**."),
    steps(
      ['Expand', 'Add the new column, allowing nulls. Old code ignores it.'],
      ['Write both', 'Release code that fills the old and new columns.'],
      ['Backfill', 'Copy existing data into the new column, in small batches for big tables.'],
      ['Switch reads', 'Release code that reads only the new column.'],
      ['Contract', 'In a later release, drop the old column.'],
    ),
    sql('V3__add_book_description.sql', String.raw`alter table books add column description text;

update books
set    description = ''
where  description is null;`, [
      ['add column', 'Nullable, so running copies of the old app keep working.'],
      ['update books', 'A backfill. On millions of rows, do this in batches outside the startup path.'],
    ]),
    table('Flyway or Liquibase', ['', 'Flyway', 'Liquibase'], [
      ['You write', 'Plain SQL (Java also possible)', 'XML, YAML, JSON or SQL change sets'],
      ['Strength', 'Simple, you see exactly what runs', 'Database independent descriptions'],
      ['Boot starter', '`spring-boot-starter-flyway`', '`spring-boot-starter-liquibase`'],
    ]),
    hand("A migration can lock a big table and freeze your shop. Test it against a copy with realistic data before you trust it."),
        h3('Walkthrough: adding one field to the app'),
        steps(
          ['Write the script', "`V3__add_book_description.sql` adds the column."],
          ['Update the entity', "Add `private String description;` with a getter. With `validate`, a type that disagrees with the column stops startup."],
          ['Update the DTOs', "Only if clients should send or see it."],
          ['Start the app', "Flyway applies V3, then Hibernate validates."],
          ['Commit together', "Script and code travel in the same commit, so any checkout of the code has a matching schema."],
        ),
    h('Reference data and existing databases'),
    p("Some rows belong to the application itself, such as a list of categories. Put them in a versioned migration, so every environment gets them. Demo books for your laptop do **not** belong there."),
    sql('V4__add_categories.sql', String.raw`create table categories (
    code varchar(20) primary key,
    name varchar(80) not null
);

insert into categories (code, name) values
    ('TECH', 'Technology'),
    ('FICT', 'Fiction');`, [
      ['code varchar(20) primary key', 'A short readable key suits a small fixed list.'],
      ['insert into', 'Data that the code relies on, shipped with the structure.'],
    ]),
    table('Kinds of Flyway scripts and settings', ['Name', 'When it runs', 'Typical use'], [
      ['`V__` versioned', 'Once, in order', 'Tables, columns, data changes'],
      ['`R__` repeatable', 'Again whenever its content changes, after versioned ones', 'Views and functions'],
      ['`spring.flyway.baseline-on-migrate`', 'First run on a non-empty database', 'Adopting Flyway on an existing system'],
    ]),
    note('warn', 'Baseline with care', "Turning on baselining tells Flyway to trust that the existing tables are already correct. Check that they really match before you do it, and turn the setting off afterwards."),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['Script never runs', 'Wrong folder, or one underscore', '`db/migration` and `V3__name.sql`'],
          ['`Schema-validation: missing column`', 'Entity field with no migration', 'Add the script'],
          ['`column ... contains null values`', 'Added a `not null` column to a table with rows', 'Give a default, or add nullable, backfill, then constrain'],
          ['Tables exist but history is empty', 'Created earlier by `ddl-auto`', 'Start from an empty database, or baseline deliberately'],
        ]),
        note('tip', 'Try it yourself', "Write a migration adding a `published_year` integer to `books` with a check that it is above 1400. Correct result: the app starts, the history table shows your version, and an insert with year 100 is refused by the database."),
    quiz('You find a typo in a migration that already ran in production. What should you do?', ['Edit the file and redeploy', 'Add a new migration that corrects it', 'Delete the history table', 'Set ddl-auto to create'], 1, 'Applied migrations are history. Editing one breaks the checksum, and the other options risk your data.'),
    qa(
      ['Why use a migration tool instead of Hibernate auto DDL?', 'Changes are explicit, reviewed, versioned, repeatable across environments and able to move data. Auto DDL is unpredictable and cannot rename or transform safely.'],
      ['How does Flyway know what has been applied?', 'It records each applied version with its checksum in the `flyway_schema_history` table.'],
      ['How do you rename a column with zero downtime?', 'Expand and contract: add the new column, write to both, backfill, move reads over, and drop the old column in a later release.'],
    ),
    keys('Flyway applies numbered SQL scripts in order and records them', 'Use `ddl-auto: validate` once migrations own the schema', 'Never edit an applied migration', 'Plan for old and new app versions running together', 'Constraints in the database protect you from bugs in code'),
  ],
});

// ---------------------------------------------------------------- 11
lectures.push({
  id: 'spring-security-jwt', title: 'Spring Security, Password Hashing and JWT', minutes: 23, part: PART4,
  summary: 'Register users safely, issue signed tokens and allow each person only what they should do.',
  blocks: [
    h('Two different questions'),
    p("**Authentication** asks \"who are you?\". **Authorization** asks \"are you allowed to do this?\". In the bookshop, anyone may browse, a logged in customer may order, and only an admin may add books."),
    table('The access rules we will enforce', ['Request', 'Who may call it'], [
      ['`GET /api/books/**`', 'Everyone'],
      ['`POST /api/auth/register`, `/login`', 'Everyone'],
      ['`POST /api/orders`', 'Any logged in user'],
      ['`POST /api/books`', 'Role `ADMIN` only'],
    ]),
    p("**Spring Security** is the Spring project for this. It works as a chain of **filters**: pieces of code that see each request before your controller and can stop it."),
    flow('The security filter chain', [
      ['Request', 'with or without a token', 'gray'],
      ['Read the token', 'is the signature valid and not expired?', 'cyan'],
      ['Build the identity', 'user name and roles', 'violet'],
      ['Check the rules', '401 or 403 if not allowed', 'amber'],
      ['Controller', 'only allowed requests arrive', 'green'],
    ]),
    xml('Add to pom.xml', String.raw`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId>
</dependency>`, [
      ['starter-security', 'The moment you add this, every endpoint requires login.'],
      ['resource-server', 'Spring\'s built-in support for checking tokens. No hand-written token filter needed.'],
    ]),
    h('Never store passwords'),
    p("Store a **hash**: the result of a one way function. You can compute it from a password but cannot turn it back. At login you hash the attempt and compare. A random **salt** is mixed in, so two people with the same password get different hashes."),
    p("Fast hash functions such as SHA-256 are the wrong tool, because attackers can try billions of guesses a second. Password hashes such as **bcrypt** and **Argon2** are deliberately slow."),
    java('A password encoder bean (place it in SecurityConfig) and registration', String.raw`@Bean
PasswordEncoder passwordEncoder() {
    return PasswordEncoderFactories.createDelegatingPasswordEncoder();
}

// in AuthService
public void register(RegisterRequest request) {
    if (users.existsByEmail(request.email())) {
        throw new EmailTakenException();
    }
    String hash = passwordEncoder.encode(request.password());
    users.save(new AppUser(request.email(), hash, "CUSTOMER"));
}`, [
      ['createDelegatingPasswordEncoder', 'Uses bcrypt today and records the algorithm in front of the hash, like {bcrypt}..., so you can upgrade later.'],
      ['passwordEncoder.encode', 'Salting is automatic. The plain password is never saved or logged.'],
      ['"CUSTOMER"', 'The server decides the role. Never accept it from the request.'],
    ]),
    p("`AppUser` is an entity with `id`, a unique `email`, `passwordHash` and `role`, plus a migration `V5__create_users.sql`. `RegisterRequest` validates the email and requires a password of reasonable length. Bcrypt cannot use more than 72 bytes, and current Spring Security rejects longer input, so also set a maximum."),
    hand("If a system can email you your old password, it is storing it. Run away, and never build one."),
        h3('What a stored hash looks like'),
        cells('The parts of a bcrypt value', [{ label: 'piece', cells: ['{bcrypt}', '$2a$', '10$', '22 characters', '31 characters'] }, { label: 'meaning', cells: ['algorithm id', 'bcrypt version', 'cost', 'salt', 'hash'] }], 'Cost 10 means 2 to the power 10 rounds. Raising it by one doubles the work for you and for an attacker.'),
        p("The salt is stored in the open next to the hash. It does not need to be secret: its job is to make every hash unique, so an attacker cannot crack all accounts with one precomputed list."),
    h('What a JWT is'),
    p("After login the client must prove who it is on each request, because HTTP remembers nothing. A **JWT** (JSON Web Token) is a signed piece of text with three parts separated by dots: a header, a payload of **claims** (facts such as the user and expiry time) and a signature."),
    { t: 'diagram', kind: 'cells', title: 'The three parts of a JWT', rows: [{ cells: ['header: HS256', 'claims: sub, roles, exp', 'signature'], highlight: [2] }], caption: 'The first two parts are only encoded, not encrypted. Anyone can read them.' },
    p("The signature is computed with a **secret key** that only the server knows. Change one character of the claims and the signature no longer matches. The client sends the token in a header: `Authorization: Bearer <token>`."),
    seq('Login, then a protected call', ['Client', 'AuthController', 'Security filter', 'OrderController'], [
      [0, 1, 'email + password'],
      [1, 0, 'signed JWT', true],
      [0, 2, 'POST /api/orders with Bearer token'],
      [2, 2, 'verify signature and expiry'],
      [2, 3, 'identity attached'],
      [3, 0, '201 Created', true],
    ]),
    note('warn', 'Claims are public', "Never put passwords, card numbers or other secrets into a token. Signing stops changes, not reading."),
    h('The configuration'),
    yaml('application.yaml', String.raw`app:
  jwt:
    secret: ${'$'}{JWT_SECRET}
    ttl: 15m
    issuer: bookstore`, [
      ['JWT_SECRET', 'At least 32 random bytes for HS256. There is no default, and the check in JwtProperties stops startup if it is missing or short.'],
      ['ttl: 15m', 'Time to live. Boot converts this to a Duration of 15 minutes.'],
    ]),
    java('JwtProperties.java and SecurityConfig.java (two files)', String.raw`@ConfigurationProperties(prefix = "app.jwt")
public record JwtProperties(String secret, Duration ttl, String issuer) {
    public JwtProperties {
        if (secret == null || secret.getBytes(StandardCharsets.UTF_8).length < 32) {
            throw new IllegalArgumentException("JWT secret must be at least 32 bytes");
        }
    }

    SecretKey key() {
        return new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
    }
}

@Configuration
@EnableWebSecurity
@EnableConfigurationProperties(JwtProperties.class)
public class SecurityConfig {

    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**", "/error").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/books/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/books").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
            .build();
    }

    @Bean
    JwtEncoder jwtEncoder(JwtProperties props) {
        return NimbusJwtEncoder.withSecretKey(props.key()).build();
    }

    @Bean
    JwtDecoder jwtDecoder(JwtProperties props) {
        NimbusJwtDecoder decoder = NimbusJwtDecoder.withSecretKey(props.key())
                .macAlgorithm(MacAlgorithm.HS256).build();
        decoder.setJwtValidator(JwtValidators.createDefaultWithIssuer(props.issuer()));
        return decoder;
    }

    @Bean
    JwtAuthenticationConverter jwtAuthenticationConverter() {
        var roles = new JwtGrantedAuthoritiesConverter();
        roles.setAuthoritiesClaimName("roles");
        roles.setAuthorityPrefix("ROLE_");
        var converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(roles);
        return converter;
    }
}`, [
      ['public JwtProperties {', 'A compact record constructor: refuse to start with a weak or missing key.'],
      ['csrf.disable', 'CSRF is an attack that abuses cookies the browser sends automatically. A token sent by your code in a header is not exposed to it.'],
      ['STATELESS', 'Keep no login session on the server. The token carries the identity.'],
      ['permitAll()', 'No login needed. /error is the path Spring uses to render failures.'],
      ['hasRole("ADMIN")', 'Looks for the authority ROLE_ADMIN.'],
      ['anyRequest().authenticated', 'Deny by default. Rules are checked from top to bottom, so this goes last.'],
      ['createDefaultWithIssuer', 'Reject expired tokens and tokens issued by someone else.'],
      ['setAuthoritiesClaimName', 'Read the roles claim and turn each value into ROLE_something.'],
    ]),
        h3('401 or 403: how the chain decides'),
        tree('For each request', node('Is the path permitAll?', 'rules checked top to bottom', node('Yes', 'goes to the controller'), node('No', 'is there a valid token?', node('No token or bad token', '401'), node('Valid token', 'has the role?', node('No', '403'), node('Yes', 'controller'))))),
        p("A bad or expired token is rejected with 401 even on a public path, because the resource server tries to verify any bearer token it is given. A client holding a stale token should drop it and not send it."),
    quiz('Why is bcrypt preferred over SHA-256 for storing passwords?', ['Its output is shorter', 'It is deliberately slow and salted, which makes guessing very expensive', 'It can be decrypted by admins', 'SHA-256 cannot hash text'], 1, 'Speed helps attackers. Password hashing functions let you set how costly each guess is.'),
    h('Login and using the identity'),
    java('AuthService login', String.raw`public String login(LoginRequest request) {
    AppUser user = users.findByEmail(request.email())
            .filter(u -> passwordEncoder.matches(request.password(), u.getPasswordHash()))
            .orElseThrow(InvalidCredentialsException::new);

    Instant now = Instant.now();
    JwtClaimsSet claims = JwtClaimsSet.builder()
            .issuer(props.issuer())
            .subject(user.getEmail())
            .claim("roles", List.of(user.getRole()))
            .issuedAt(now)
            .expiresAt(now.plus(props.ttl()))
            .build();
    JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
    return jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
}`, [
      ['passwordEncoder.matches', 'Hashes the attempt with the stored salt and compares.'],
      ['InvalidCredentialsException', 'Same message for unknown email and wrong password, so nobody can discover who has an account. Map it to 401.'],
      ['.subject(', 'Who the token is about.'],
      ['expiresAt', 'Short lived tokens limit the damage if one is stolen.'],
    ]),
    java('The order endpoint takes the user from the token', String.raw`public record PlaceOrderRequest(@NotEmpty List<@Valid OrderLine> lines) {}

@PostMapping("/api/orders")
public ResponseEntity<Map<String, Long>> place(
        @AuthenticationPrincipal Jwt jwt,
        @Valid @RequestBody PlaceOrderRequest request) {
    Long id = orderService.placeOrder(jwt.getSubject(), request.lines());
    return ResponseEntity.created(URI.create("/api/orders/" + id))
            .body(Map.of("id", id));
}`, [
      ['@AuthenticationPrincipal', 'Gives you the verified token of the current caller.'],
      ['jwt.getSubject()', 'Never take the customer email from the body. Anyone could write somebody else\'s.'],
    ]),
    hand("The most common real hole is not broken crypto. It is `GET /orders/57` returning someone else's order. Always check that the record belongs to the caller."),
    analogy('A festival wristband', "You show your ticket once at the gate and get a wristband. Every stall just looks at the band. It is hard to forge, and it stops working after the day ends. If someone steals it, they get in until then."),
    table('JWT or server session', ['', 'JWT', 'Server session'], [
      ['Server stores', 'Nothing per user', 'The session data'],
      ['Log out immediately', 'Hard, wait for expiry or keep a block list', 'Easy, delete it'],
      ['Scaling', 'Any instance can verify', 'Needs a shared session store'],
      ['Good fit', 'APIs and mobile apps', 'Classic web apps'],
    ]),
    note('tip', 'In larger systems', "Teams often let a dedicated identity provider (Keycloak, Auth0, a cloud service) handle login with the OAuth2 and OpenID Connect standards. Your API then only verifies tokens, using the provider's public key. Refresh tokens, covered in the REST APIs and Auth topic, keep users logged in."),
    note('info', 'CORS', "If a web page on another address calls your API, the browser blocks it unless your server allows that origin. This is **CORS**. Allow the exact origins you own in the filter chain with `.cors(...)`, never every origin together with credentials."),
        h3('Ownership and method rules'),
        p("URL rules say which **kind** of user may call a path. They cannot say \"only your own order\". That check belongs in the query."),
        java('Only the owner sees an order', String.raw`// in OrderRepository
Optional<Order> findByIdAndCustomerEmail(Long id, String customerEmail);

// in the order controller
@GetMapping("/api/orders/{id}")
public ResponseEntity<Map<String, Object>> one(
        @PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
    return orders.findByIdAndCustomerEmail(id, jwt.getSubject())
            .map(o -> ResponseEntity.ok(Map.<String, Object>of("id", o.getId())))
            .orElse(ResponseEntity.notFound().build());
}`, [['findByIdAndCustomerEmail', 'The owner is part of the question, so another person\'s order is simply not found.'], ['jwt.getSubject()', 'The identity comes from the verified token.'], ['notFound', '404 rather than 403, so ids that exist are not revealed.']]),
        java('A rule on a service method', String.raw`@Configuration
@EnableMethodSecurity
class MethodSecurityConfig {}

@Service
class CatalogueAdmin {

    @PreAuthorize("hasRole('ADMIN')")
    public void removeBook(Long id) {
        // delete the book
    }
}`, [['@EnableMethodSecurity', 'Without it the annotation below is silently ignored.'], ['@PreAuthorize', 'Checked by a proxy before the method runs, however the call arrived. Like @Transactional, a call from inside the same class skips it.']]),
        p("The first admin has to come from somewhere other than the public register endpoint, which always creates a CUSTOMER. A common way is to change the role of one account directly in the database, or to create it with a one-off migration or startup task whose password comes from the environment."),
    h('The two auth endpoints'),
    java('AuthController.java', String.raw`@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService auth;

    public AuthController(AuthService auth) {
        this.auth = auth;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@Valid @RequestBody RegisterRequest request) {
        auth.register(request);
    }

    @PostMapping("/login")
    public Map<String, String> login(@Valid @RequestBody LoginRequest request) {
        return Map.of("token", auth.login(request));
    }
}`, [
      ['/api/auth', 'Open to everyone in the filter chain, since you cannot log in before logging in.'],
      ['HttpStatus.CREATED', '201: a new account now exists.'],
      ['Map.of("token"', 'The client stores this and sends it with later requests.'],
    ]),
    shell('Use the token', String.raw`curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"asha@example.com","password":"correct-horse-battery"}'

curl -i -X POST http://localhost:8080/api/orders \
  -H "Authorization: Bearer PASTE_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"lines":[{"bookId":1,"quantity":1}]}'`, [
      ['auth/login', 'Returns the token.'],
      ['Authorization: Bearer', 'Bearer means whoever holds this token is treated as the user. Guard it.'],
    ]),
    note('warn', 'Slow down guessing', "Limit repeated login failures per account and per address, at the gateway or in your app. A strong hash protects a stolen database, but not a login form that accepts unlimited attempts."),
    quiz('A logged in customer calls an endpoint that requires the ADMIN role. Which status is returned?', ['401', '403', '404', '500'], 1, 'The identity is known, so it is not 401. The caller lacks permission, which is 403.'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['Everything returns 401', 'No token, or header not written as `Bearer <token>`', 'Check the header and expiry'],
          ['Admin gets 403', 'Roles claim not mapped, or `ROLE_` prefix missing', 'Check the authentication converter'],
          ['A public path returns 401 on failure', '`/error` not permitted', 'Permit `/error`'],
          ['Tokens stop working after restart', 'The secret was generated randomly at startup', 'Supply a fixed secret from the environment'],
        ]),
        note('tip', 'Try it yourself', "With curl, call `POST /api/books` three ways: no token, a customer token, an admin token. Correct results are 401, 403 and 201. Then paste a token into a JWT decoder on your own machine, or Base64 decode the middle part, and read your claims."),
    qa(
      ['What is the SecurityFilterChain?', 'A bean that defines which security filters apply and the access rules. Requests pass through it before reaching the DispatcherServlet.'],
      ['How do you secure individual methods?', 'Add `@EnableMethodSecurity`, then use `@PreAuthorize("hasRole(\'ADMIN\')")` on service methods. It protects the operation however it is reached.'],
      ['How do you log out with JWT?', 'The client discards the token. For immediate revocation keep short lifetimes, revoke refresh tokens, or maintain a block list of token ids until they expire.'],
    ),
    keys('Authentication identifies, authorization permits', 'Store only slow, salted password hashes', 'A JWT is signed, not secret, and should be short lived', 'Deny by default and list what is open', 'Take identity from the verified token and check ownership'),
  ],
});

// ---------------------------------------------------------------- 12
lectures.push({
  id: 'testing-spring', title: 'Testing: Unit, MockMvc and Integration', minutes: 16, part: PART4,
  summary: 'Prove the shop works, from one rule in milliseconds to the whole app with a real database.',
  blocks: [
    h('Three levels of tests'),
    p("An automated **test** is code that runs your code and checks the result. A **unit test** checks one class alone. A **slice test** starts only one layer of Spring. An **integration test** starts the whole application."),
    layers('The test pyramid', [
      ['Integration tests', 'few: whole app and real database, slowest', 'red'],
      ['Slice tests', 'some: one layer, such as web or data', 'amber'],
      ['Unit tests', 'many: plain Java, milliseconds', 'green'],
    ], 'The wider the base, the faster your feedback.'),
    table('Which tool for which question', ['Question', 'Tool', 'Starts Spring?'], [
      ['Is this business rule right?', 'JUnit and Mockito', 'No'],
      ['Are paths, status codes, validation and security right?', '`@WebMvcTest` with MockMvc', 'Web layer only'],
      ['Do my queries work?', '`@DataJpaTest`', 'Data layer only'],
      ['Does everything work together?', '`@SpringBootTest`', 'Yes, all of it'],
    ]),
    p("**JUnit** runs tests (Boot 4 ships JUnit 6, with the same Jupiter style you already saw). **AssertJ** writes readable checks with `assertThat`. **Mockito** creates **mocks**: fake objects whose answers you decide."),
        table('What each level can and cannot catch', ['Bug', 'Unit', 'Web slice', 'Integration'], [
          ['Wrong stock arithmetic', 'Yes', 'No, the service is a mock', 'Yes'],
          ['Typo in a path', 'No', 'Yes', 'Yes'],
          ['Query that is wrong in SQL', 'No', 'No', 'Yes'],
          ['Bean that cannot be created', 'No', 'Only in its slice', 'Yes'],
        ]),
    h('Unit test: no Spring at all'),
    java('OrderServiceTest.java', String.raw`@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock BookRepository books;
    @Mock OrderRepository orders;
    @InjectMocks OrderService service;

    @Test
    void refusesToSellMoreThanInStock() {
        Book book = new Book("9780132350884", "Clean Code",
                new Author("Robert Martin"), new BigDecimal("499.00"), 1);
        when(books.findById(1L)).thenReturn(Optional.of(book));

        assertThatThrownBy(() ->
                service.placeOrder("asha@example.com", List.of(new OrderLine(1L, 2))))
            .isInstanceOf(OutOfStockException.class);

        verify(orders, never()).save(any());
        assertThat(book.getStock()).isEqualTo(1);
    }
}`, [
      ['@ExtendWith', 'Switch Mockito on for this test class.'],
      ['@Mock BookRepository', 'A fake repository. No database is involved.'],
      ['@InjectMocks', 'Build the service and pass the mocks to its constructor.'],
      ['when(books.findById', 'Script the fake: when asked for book 1, answer this.'],
      ['assertThatThrownBy', 'The rule we care about.'],
      ['never()).save', 'Also prove that nothing was saved.'],
    ]),
        h3('The shape of every test'),
        flow('Arrange, act, assert', [['Arrange', 'build objects and script mocks', 'cyan'], ['Act', 'call the one thing', 'violet'], ['Assert', 'check result and side effects', 'green']]),
        table('Mockito calls you will use', ['Call', 'Meaning'], [
          ['`when(x.find(1L)).thenReturn(v)`', 'Answer with v'],
          ['`when(...).thenThrow(new ...)`', 'Simulate a failure'],
          ['`given(...).willReturn(v)`', 'The same thing, in BDD wording'],
          ['`verify(x).save(any())`', 'Was it called once?'],
          ['`verify(x, never()).save(any())`', 'Was it never called?'],
        ]),
        java('The happy path of the same service', String.raw`@Test
void sellingReducesStock() {
    Book book = new Book("9780132350884", "Clean Code",
            new Author("Robert Martin"), new BigDecimal("499.00"), 5);
    when(books.findById(1L)).thenReturn(Optional.of(book));
    when(orders.save(any())).thenAnswer(call -> call.getArgument(0));

    service.placeOrder("asha@example.com", List.of(new OrderLine(1L, 2)));

    assertThat(book.getStock()).isEqualTo(3);
    verify(orders).save(any(Order.class));
}`, [['thenAnswer', 'Hand back the object that was passed in, as a real save would. Its id stays null here.'], ['isEqualTo(3)', 'The decision your code made: 5 minus 2.'], ['verify(orders)', 'The order was actually saved.']]),
        p("Add this method inside `OrderServiceTest`. The static imports come from `org.mockito.Mockito`, `org.mockito.ArgumentMatchers` and `org.assertj.core.api.Assertions`."),
    p("This is the reward for constructor injection. The test needs no framework startup and runs in milliseconds."),
    hand("Name tests after behaviour, such as `refusesToSellMoreThanInStock`. A failing name should tell you what broke without opening the file."),
    h('Web slice: MockMvc'),
    p("**MockMvc** sends fake requests through Spring's real web machinery without opening a network port. **MockMvcTester** is its AssertJ-friendly form. The Boot 4 test starters are separate per technology, so add `spring-boot-starter-security-test` and `spring-boot-starter-data-jpa-test` next to the web one."),
    java('BookControllerTest.java', String.raw`@WebMvcTest(controllers = BookController.class, properties = {
        "app.jwt.secret=test-secret-test-secret-test-secret-1234",
        "app.jwt.ttl=15m", "app.jwt.issuer=bookstore" })
@Import(SecurityConfig.class)
class BookControllerTest {

    @Autowired MockMvcTester mvc;
    @MockitoBean BookService service;

    @Test
    void returnsOneBook() {
        given(service.findById(1L)).willReturn(new BookResponse(
                1L, "9780132350884", "Clean Code", new BigDecimal("499.00"), true));

        assertThat(mvc.get().uri("/api/books/1"))
            .hasStatusOk()
            .bodyJson().extractingPath("$.title").isEqualTo("Clean Code");
    }

    @Test
    void customersCannotAddBooks() {
        assertThat(mvc.post().uri("/api/books")
                .with(jwt().authorities(new SimpleGrantedAuthority("ROLE_CUSTOMER")))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
            .hasStatus(HttpStatus.FORBIDDEN);
    }
}`, [
      ['@WebMvcTest', 'Start only the web layer, for this one controller.'],
      ['@Import(SecurityConfig.class)', 'Include your security rules so they are tested too.'],
      ['@MockitoBean', 'Put a mock into the Spring container in place of the real service. It replaces the removed @MockBean.'],
      ['bodyJson()', '$.title is a JSON path: the title field of the response object.'],
      ['.with(jwt()', 'Pretend to be a user with this role, without creating a real token.'],
      ['FORBIDDEN', 'Test the rules that say no. They matter most.'],
    ]),
    note('info', 'Where the imports come from in Boot 4', "`WebMvcTest` is in `org.springframework.boot.webmvc.test.autoconfigure`, `DataJpaTest` in `org.springframework.boot.data.jpa.test.autoconfigure`, `MockitoBean` in `org.springframework.test.context.bean.override.mockito`, and `jwt()` in `SecurityMockMvcRequestPostProcessors`. Older tutorials show different packages."),
        java('Two more cases for the web slice', String.raw`@Test
void unknownBookIs404() {
    given(service.findById(99L)).willThrow(new BookNotFoundException(99L));

    assertThat(mvc.get().uri("/api/books/99"))
        .hasStatus(HttpStatus.NOT_FOUND);
}

@Test
void invalidBookIs400() {
    assertThat(mvc.post().uri("/api/books")
            .with(jwt().authorities(new SimpleGrantedAuthority("ROLE_ADMIN")))
            .contentType(MediaType.APPLICATION_JSON)
            .content("{}"))
        .hasStatus(HttpStatus.BAD_REQUEST);
}`, [['willThrow', 'Checks that your exception handler turns it into 404.'], ['ROLE_ADMIN', 'Allowed in, so the request reaches validation.'], ['content("{}")', 'An empty object breaks the required rules.']]),
        table('What a request passes in this slice', ['Case', 'Security', 'Validation', 'Service mock', 'Status'], [
          ['Customer posts `{}`', 'refused', 'not reached', 'not reached', '403'],
          ['Admin posts `{}`', 'passes', 'refused', 'not reached', '400'],
          ['Anyone gets id 99', 'public', 'none', 'throws', '404'],
        ]),
    quiz('In a `@WebMvcTest`, how do you replace the real service bean with a fake?', ['@Mock alone', '@MockitoBean', '@InjectMocks', '@Service on the test'], 1, '`@Mock` creates a mock Spring knows nothing about. `@MockitoBean` places it in the application context.'),
    h('Integration test with a real PostgreSQL'),
    p("An in-memory database behaves differently from PostgreSQL. **Testcontainers** is a library that starts a real one in Docker for the test run and throws it away afterwards."),
    xml('Test dependencies', String.raw`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-testcontainers</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.testcontainers</groupId>
    <artifactId>testcontainers-junit-jupiter</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.testcontainers</groupId>
    <artifactId>testcontainers-postgresql</artifactId>
    <scope>test</scope>
</dependency>`, [['testcontainers-postgresql', 'Testcontainers 2 renamed its modules with a testcontainers- prefix.']]),
    java('AuthFlowTest.java', String.raw`@Testcontainers
@SpringBootTest(properties = "app.jwt.secret=test-secret-test-secret-test-secret-1234")
@AutoConfigureMockMvc
class AuthFlowTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18");

    @Autowired MockMvcTester mvc;

    @Test
    void newCustomerCanRegisterAndLogIn() {
        String account = """
            {"email":"asha@example.com","password":"correct-horse-battery"}
            """;

        assertThat(mvc.post().uri("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON).content(account))
            .hasStatus(HttpStatus.CREATED);

        assertThat(mvc.post().uri("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON).content(account))
            .hasStatusOk()
            .bodyJson().hasPath("$.token");
    }
}`, [
      ['@SpringBootTest', 'Start the whole application, including Flyway migrations.'],
      ['@AutoConfigureMockMvc', 'Boot 4 no longer adds MockMvc to @SpringBootTest by itself.'],
      ['@ServiceConnection', 'Point the datasource at this container automatically. No URL or password to write.'],
      ['static PostgreSQLContainer', 'static means one database is shared by all tests in the class.'],
      ['"""', 'A Java text block.'],
    ]),
    seq('What happens when this test runs', ['JUnit', 'Docker', 'Spring app'], [
      [0, 1, 'start postgres'],
      [0, 2, 'start application'],
      [2, 1, 'Flyway migrates the empty database'],
      [0, 2, 'register, then log in'],
      [0, 1, 'remove the container', true],
    ]),
    analogy('Testing a car', "You test the brake pad on a bench (unit), the braking system on a rig (slice), and then drive the finished car on a road (integration). You need all three, but not equally often."),
    h('Testing queries'),
    p("`@DataJpaTest` starts just entities and repositories, and **rolls back** after each test so tests do not disturb each other. Combine it with the same container to check `findLowStock` and your derived queries against real PostgreSQL."),
    hand("A test that passes alone but fails with others is almost always sharing data. Create what each test needs, and do not depend on order."),
    shell('Run them', String.raw`./mvnw test
./mvnw test -Dtest=OrderServiceTest`, [['./mvnw test', 'Runs every test. Docker must be running for Testcontainers.'], ['-Dtest=', 'Run one class while you work on it.']]),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`NoSuchBeanDefinitionException` in `@WebMvcTest`', 'The controller needs a bean the slice does not load', '`@MockitoBean` it, or `@Import` it'],
          ['401 or 403 where you expected 200', 'Your security rules are not imported, or the test has no user', 'Import the config and add `jwt()`'],
          ['`UnnecessaryStubbingException`', 'A scripted answer was never used', 'Delete it, or check why the code did not call it'],
          ['`Could not find a valid Docker environment`', 'Docker is not running', 'Start Docker'],
        ]),
        note('tip', 'Try it yourself', "Write a unit test proving that ordering an unknown book id throws `BookNotFoundException` and saves nothing. Correct result: it passes in well under a second, and it fails if you remove the `orElseThrow` line."),
    note('mistake', 'Testing the mock', "If a test only checks that a mock returned what you told it to return, it proves nothing. Assert on decisions your code made."),
    java('BookRepositoryTest.java', String.raw`@DataJpaTest(properties = "app.jwt.secret=test-secret-test-secret-test-secret-1234")
@Testcontainers
class BookRepositoryTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18");

    @Autowired BookRepository books;
    @Autowired AuthorRepository authors;

    @Test
    void findsOnlyBooksThatAreRunningLow() {
        Author author = authors.save(new Author("Robert Martin"));
        books.save(new Book("9780132350884", "Clean Code", author, new BigDecimal("499.00"), 2));
        books.save(new Book("9780137081073", "The Clean Coder", author, new BigDecimal("450.00"), 40));

        assertThat(books.findLowStock(3))
            .extracting(Book::getTitle)
            .containsExactly("Clean Code");
    }
}`, [
      ['@DataJpaTest', 'Entities, repositories and migrations. No controllers or services.'],
      ['AuthorRepository', 'A repository for Author, declared the same way as the book one.'],
      ['findLowStock(3)', 'Runs your real query on real PostgreSQL.'],
      ['containsExactly', 'Proves that the well stocked book was left out.'],
    ]),
    quiz('Which test is the right first choice for a pricing rule inside a service?', ['A full @SpringBootTest', 'A plain unit test with mocks', 'A manual curl call', '@DataJpaTest'], 1, 'The rule needs no web server or database. A unit test is fast and points straight at the failure.'),
    qa(
      ['`@Mock` versus `@MockitoBean`?', '`@Mock` is pure Mockito for unit tests. `@MockitoBean` is Spring: it replaces a bean in the application context with a mock.'],
      ['Why not test against H2 when production uses PostgreSQL?', 'SQL dialects, types, constraints and locking differ, so tests may pass while production fails. Testcontainers runs the real database.'],
      ['Why are `@SpringBootTest` suites slow, and what helps?', 'Starting a context costs time. Spring caches contexts with identical configuration, so avoid needless variations, and push most checks down to unit and slice tests.'],
    ),
    keys('Many unit tests, some slice tests, a few integration tests', 'MockMvcTester checks HTTP behaviour without a real network', 'Use `@MockitoBean` to replace beans', 'Testcontainers with `@ServiceConnection` gives a real database', 'Always test the cases that should be refused'),
  ],
});

// ---------------------------------------------------------------- 13
lectures.push({
  id: 'production-readiness', title: 'Logging, Actuator and Packaging for Production', minutes: 19, part: PART5,
  summary: 'See what your running app is doing, check its health and ship it as a jar or a container image.',
  blocks: [
    h('Production is a different world'),
    p("**Production** is the environment real users depend on. You cannot attach a debugger or watch the console. The app has to tell you what is happening, and it has to start, stop and recover cleanly."),
    h('Logging'),
    p("A **log** is a time stamped record of events. Do not use `System.out.println`. A logging library records the time, severity and class, and lets you change detail without editing code. Boot includes **SLF4J** (the API you call) with **Logback** (which writes the output)."),
    java('Logging well', String.raw`@Service
public class OrderService {

    private static final Logger log = LoggerFactory.getLogger(OrderService.class);

    public void report(Long orderId, int lines, Exception failure) {
        log.debug("Checking stock for {} lines", lines);
        log.info("Order {} placed with {} lines", orderId, lines);
        log.error("Payment failed for order {}", orderId, failure);
    }
}`, [
      ['getLogger', 'One logger per class, so every line says where it came from.'],
      ['{} lines', 'Placeholders. The text is only built if this level is enabled.'],
      ['log.error(', 'Pass the exception as the last argument to keep the whole stack trace.'],
    ]),
    table('Log levels', ['Level', 'Use for', 'On in production?'], [
      ['ERROR', 'Something failed and needs attention', 'Yes'],
      ['WARN', 'Odd but handled', 'Yes'],
      ['INFO', 'Important business events', 'Yes'],
      ['DEBUG', 'Details for developers', 'Usually off'],
      ['TRACE', 'Everything', 'Off'],
    ]),
    note('mistake', 'What never goes into a log', "Passwords, tokens, card numbers and full personal records. Logs are copied to many places and read by many people."),
    hand("Write the log line you would want to read at 3 in the morning. \"Error occurred\" helps nobody. Say what, for which id, and why."),
        h3('Turning detail up and down'),
        yaml('Levels per package', String.raw`logging:
  level:
    root: INFO
    com.jobreadyu.bookstore: DEBUG
    org.hibernate.SQL: WARN`, [['root', 'The default for every library.'], ['com.jobreadyu.bookstore', 'More detail for your own code only.']]),
        http('One line of normal output', String.raw`2026-12-07T10:15:42.118+05:30  INFO 4120 --- [bookstore] [nio-8080-exec-3] c.j.bookstore.order.OrderService : Order 57 placed with 2 lines`, [['OrderService', 'Reading left to right: time, level, process id, app name, thread, logger and your message.']]),
    p("To follow one request through many lines, a small filter can give it an id and store it in the **MDC** (a per-thread label bag that the logger can print)."),
    java('A request id on every log line', String.raw`@Component
public class RequestIdFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
            HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String id = UUID.randomUUID().toString();
        try (var ignored = MDC.putCloseable("requestId", id)) {
            response.setHeader("X-Request-Id", id);
            chain.doFilter(request, response);
        }
    }
}`, [
      ['OncePerRequestFilter', 'Spring\'s base class for a filter that runs once for each request.'],
      ['MDC.putCloseable', 'Add the label, and remove it automatically when the block ends.'],
      ['chain.doFilter', 'Let the request continue. Forget this and every request hangs with an empty reply.'],
    ]),
    yaml('Structured logs for production', String.raw`# application-prod.yaml
logging:
  structured:
    format:
      console: ecs
  level:
    root: INFO`, [['console: ecs', 'Write each line as JSON, so log tools can search by field, including requestId.']]),
    h('Actuator: a health window into your app'),
    p("**Actuator** adds ready made endpoints that report on the running application. Add `spring-boot-starter-actuator`."),
    yaml('Actuator settings', String.raw`management:
  server:
    port: 9090
  endpoints:
    web:
      exposure:
        include: health,info,metrics
  endpoint:
    health:
      show-details: when-authorized`, [
      ['port: 9090', 'Serve management on a separate port that your network keeps private.'],
      ['include:', 'Expose only what you need. By default only health is exposed over HTTP.'],
      ['show-details', 'Do not describe your infrastructure to strangers.'],
    ]),
    table('Useful Actuator endpoints', ['Endpoint', 'Tells you', 'Risk if public'], [
      ['`/actuator/health`', 'Is the app and its database up?', 'Low without details'],
      ['`/actuator/health/liveness`', 'Should the platform restart me?', 'Low'],
      ['`/actuator/health/readiness`', 'Should the platform send me traffic?', 'Low'],
      ['`/actuator/metrics`', 'Counts and timings', 'Medium'],
      ['`/actuator/env`', 'Configuration values', '**High**, keep closed'],
      ['`/actuator/heapdump`', 'A copy of memory', '**Very high**, keep closed'],
    ]),
    note('warn', 'Actuator and Spring Security', "Your filter chain from the security lecture applies here too. Permit the health paths for your platform's checks, and require an admin for everything else."),
    p("**Metrics** are numbers over time, such as requests per second, response time and memory used. Boot collects them through a library called **Micrometer**, and a monitoring system such as Prometheus can store and graph them."),
        http('What the health endpoint returns', String.raw`GET /actuator/health   ->  503 Service Unavailable
{
  "status": "DOWN",
  "components": {
    "db": { "status": "DOWN" },
    "diskSpace": { "status": "UP" }
  }
}`, [['503', 'The status code lets a platform react without reading the body.'], ['components', 'Shown only to callers allowed to see details.']]),
        yaml('How a platform such as Kubernetes uses the probes', String.raw`livenessProbe:
  httpGet: { path: /actuator/health/liveness, port: 9090 }
  periodSeconds: 10
readinessProbe:
  httpGet: { path: /actuator/health/readiness, port: 9090 }
  periodSeconds: 5`, [['livenessProbe', 'Repeated failures restart the container.'], ['readinessProbe', 'Failures take it out of traffic without restarting.']]),
        p("Keep the database out of the liveness check. If the database is down, restarting every copy of your app will not bring it back, and Boot's liveness group does not include it by default."),
    quiz('What is the difference between liveness and readiness?', ['They are the same', 'Liveness asks whether to restart the app, readiness whether to send it traffic', 'Liveness is for databases only', 'Readiness checks the source code'], 1, 'An app that is starting up or overloaded may be alive but not ready. Restarting it would make things worse.'),
    h('Package it'),
    shell('Build and run one jar', String.raw`./mvnw clean package
java -jar target/bookstore-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod`, [
      ['clean package', 'Compile, test and build. A failing test stops the build.'],
      ['java -jar', 'The jar holds your code, all libraries and the web server.'],
    ]),
    p("Most platforms run **container images**: a package containing your app plus everything it needs, here the Java runtime. A `Dockerfile` is the recipe."),
    docker('Dockerfile', String.raw`FROM eclipse-temurin:25-jre AS builder
WORKDIR /builder
COPY target/*.jar application.jar
RUN java -Djarmode=tools -jar application.jar extract --layers --destination extracted

FROM eclipse-temurin:25-jre
WORKDIR /app
RUN useradd --system spring
USER spring
COPY --from=builder /builder/extracted/dependencies/ ./
COPY --from=builder /builder/extracted/spring-boot-loader/ ./
COPY --from=builder /builder/extracted/snapshot-dependencies/ ./
COPY --from=builder /builder/extracted/application/ ./
ENTRYPOINT ["java", "-jar", "application.jar"]`, [
      ['AS builder', 'A first stage used only to unpack the jar.'],
      ['jarmode=tools', 'Boot splits the jar into layers.'],
      ['USER spring', 'Do not run your app as the administrator user.'],
      ['dependencies/', 'Libraries change rarely, so Docker can reuse this layer.'],
      ['application/', 'Your code changes often, so it comes last.'],
    ]),
    p("Boot can also build an image without any Dockerfile: `./mvnw spring-boot:build-image`."),
        h3('Same build everywhere'),
        shell('Build the image once, configure it per environment', String.raw`docker build -t bookstore:1.4.0 .
docker run -p 8080:8080 \
  -e SPRING_PROFILES_ACTIVE=prod \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/bookstore \
  -e DB_PASSWORD \
  -e JWT_SECRET \
  bookstore:1.4.0`, [['docker build', 'Run ./mvnw clean package first, because the Dockerfile copies the jar from target.'], ['-e DB_PASSWORD', 'With no value, Docker passes the variable from your shell, so the secret is not written in the command.']]),
        p("The host name `db` stands for wherever your database runs. The image that passed testing is the image that goes live; only the environment around it differs."),
    flow('From commit to running service', [
      ['Push to Git', 'your change', 'gray'],
      ['CI build', 'compile and test automatically', 'cyan'],
      ['Image', 'tagged with the commit', 'violet'],
      ['Deploy', 'new copy starts, Flyway migrates', 'amber'],
      ['Readiness passes', 'traffic moves over', 'green'],
    ], 'CI means continuous integration: a server that builds and tests every change.'),
    h('Stop politely and size sensibly'),
    list(
      '**Graceful shutdown** is on by default: the server stops taking new requests and finishes current ones before exiting.',
      'Set connection pool size deliberately with `spring.datasource.hikari.maximum-pool-size`. Ten copies with twenty connections each is 200 connections on one database.',
      '`spring.threads.virtual.enabled: true` runs requests on virtual threads, which helps apps that spend their time waiting. The database pool still limits you.',
      'Give the JVM a memory limit that fits the container, for example `-XX:MaxRAMPercentage=75`.',
    ),
    analogy('A car dashboard', "You do not open the engine while driving. You watch the speed, fuel and warning lamps. Logs, metrics and health checks are the dashboard of your service."),
    hand("Set up health checks and logs before the first release, not after the first outage. Past you is the only one who can help future you."),
    h('Your own business metric'),
    p("Technical numbers tell you the app is alive. A **business metric** tells you it is doing its job. If orders per minute drops to zero while every health check is green, you want to know."),
    java('Counting orders', String.raw`@Component
public class OrderMetrics {

    private final Counter placed;

    public OrderMetrics(MeterRegistry registry) {
        this.placed = Counter.builder("bookstore.orders.placed")
                .description("Orders accepted")
                .register(registry);
    }

    public void recordOrder() {
        placed.increment();
    }
}`, [
      ['MeterRegistry', 'Micrometer\'s collection of all metrics. Actuator provides the bean.'],
      ['Counter.builder', 'A counter only goes up. Monitoring tools turn it into a rate.'],
      ['recordOrder', 'Call this after an order has been saved successfully.'],
    ]),
        seq('A safe release', ['Platform', 'New copy', 'Old copy'], [
          [0, 1, 'start'], [1, 1, 'migrate and warm up'], [0, 1, 'readiness?'], [1, 0, 'UP', true], [0, 2, 'stop, please'], [2, 2, 'finish current requests'], [2, 0, 'exited', true],
        ], 'At no moment are there zero copies able to answer.'),
        table('Symptom, likely cause, first step', ['Symptom', 'Likely cause', 'First step'], [
          ['Container restarts in a loop', 'Startup slower than the liveness probe allows, or a crash', 'Read the logs of the previous run'],
          ['Killed with exit code 137', 'Often out of memory for the container', 'Check the limit and `MaxRAMPercentage`'],
          ['`Connection is not available, request timed out`', 'Database pool exhausted', 'Find slow queries and long transactions'],
          ['Works locally, fails in the image', 'A missing environment variable or file', 'Compare settings, read the startup error'],
        ]),
        note('tip', 'Try it yourself', "Add Actuator, start the app, then stop the database. Correct result: health turns to `DOWN` with status 503 while `/actuator/health/liveness` stays `UP`."),
    table('Three signals', ['Signal', 'Answers', 'Example'], [
      ['Logs', 'What happened in this case?', 'Order 57 failed: card declined'],
      ['Metrics', 'How much and how fast, over time?', 'Error rate rose to 4 percent'],
      ['Traces', 'Where did this request spend its time?', '900 ms of 1 s was in one query'],
    ]),
    quiz('Why should `/actuator/heapdump` never be public?', ['It slows down the build', 'A memory copy can contain passwords, tokens and personal data', 'It deletes the database', 'It only works on Windows'], 1, 'A heap dump is a snapshot of everything in memory, including secrets.'),
    qa(
      ['What is Spring Boot Actuator?', 'A module that adds operational endpoints and metrics: health, info, metrics, loggers and more, with control over what is exposed.'],
      ['What is a fat jar?', 'An executable jar containing your classes, all dependencies and the embedded server, so it runs with `java -jar`.'],
      ['The service is slow in production. Where do you look first?', 'Metrics for latency and error rate, then logs by request id, database query times and pool usage (N+1, missing index), then memory and garbage collection, and calls to other services.'],
    ),
    keys('Log with SLF4J, useful messages and no secrets', 'Actuator gives health, metrics and probes; expose only what you need', 'One executable jar, or a layered container image', 'Run as a non-root user and pass settings from the environment', 'Plan for clean shutdown and limited database connections'),
  ],
});

// ---------------------------------------------------------------- 14
lectures.push({
  id: 'microservices-ideas', title: 'Microservices Ideas', minutes: 18, part: PART5,
  summary: 'When to split an application, how services talk, and what breaks when the network is in between.',
  blocks: [
    h('One application or many'),
    p("Our bookshop is a **monolith**: one program, one deployment, usually one database. A **microservices** design splits it into several small services, each owning one business area and its own data, talking over the network."),
    graph('The bookshop split into services', [
      ['c', 'Client', 5, 50, 'gray'],
      ['g', 'API gateway', 28, 50, 'amber'],
      ['cat', 'Catalogue service', 60, 15, 'green'],
      ['ord', 'Order service', 60, 50, 'cyan'],
      ['inv', 'Inventory service', 60, 85, 'violet'],
      ['q', 'Message broker', 92, 50, 'pink'],
    ], [['c', 'g'], ['g', 'cat'], ['g', 'ord'], ['ord', 'inv', 'reserve stock'], ['ord', 'q', 'order placed']], 'An API gateway is the single front door that forwards requests to the right service.'),
    table('Monolith or microservices', ['', 'Monolith', 'Microservices'], [
      ['Deploy', 'Everything together', 'Each service on its own'],
      ['A call between parts', 'A method call', 'A network call that can fail'],
      ['Data consistency', 'One transaction', 'Needs extra design'],
      ['Debugging', 'One log, one stack trace', 'Tracing across services'],
      ['Best for', 'New products and small teams', 'Large organisations with independent teams'],
    ]),
    p("A good middle path is a **modular monolith**: one deployment with strict boundaries between features, like our package-by-feature layout. If a module later needs to leave, the cut is clean."),
    analogy('Food stalls and one kitchen', "One kitchen is simple: shout across the room and you are heard. A row of separate stalls can grow and close independently, but now every message needs a runner, and runners get lost."),
    hand("Split because teams or scaling needs force you to, not because it looks good on a resume. A badly split system has all the pain of both styles."),
    quiz('What becomes harder when you split a monolith into microservices?', ['Deploying one part alone', 'Keeping data consistent across several operations', 'Assigning teams to areas', 'Scaling a single busy part'], 1, 'One database transaction can no longer cover everything, so you need patterns such as sagas and outboxes.'),
        h3('Deciding where to cut'),
        table('Signs of a good and a bad boundary', ['Good', 'Bad'], [
          ['Named after a business area: orders, inventory', 'Named after a layer: database service, validation service'],
          ['Owns its data', 'Shares tables with another service'],
          ['Most requests finish inside it', 'Every request calls four others'],
          ['One team can change and release it alone', 'Releases must be coordinated'],
        ]),
        p("Each network hop also adds up. If a page needs five services one after another and each takes 50 ms, the user waits a quarter of a second before any other work, and the page fails if **any** of the five is down. Five parts that are each up 99.9 percent of the time give about 99.5 percent together."),
    h('Calling another service'),
    p("Spring lets you describe a remote API as a Java interface, and it writes the HTTP code for you. Add `spring-boot-starter-restclient`."),
    java('A client for the inventory service', String.raw`@HttpExchange("/api/stock")
public interface InventoryClient {

    @GetExchange("/{isbn}")
    StockLevel level(@PathVariable String isbn);

    @PostExchange("/reservations")
    void reserve(@RequestHeader("Idempotency-Key") String key,
                 @RequestBody ReservationRequest request);
}

@Configuration
@ImportHttpServices(group = "inventory", types = InventoryClient.class)
class ClientsConfig {}`, [
      ['@HttpExchange', 'The base path of the remote API.'],
      ['@GetExchange', 'Calling level(isbn) sends a GET and converts the JSON answer.'],
      ['Idempotency-Key', 'A unique value per operation. The receiver ignores a repeat of the same key.'],
      ['@ImportHttpServices', 'Create a bean that implements the interface.'],
    ]),
    p("`StockLevel` and `ReservationRequest` are small records that match the JSON of the other service. Keep your own copies of them, so the two services do not have to share code."),
    yaml('Address and timeouts', String.raw`spring:
  http:
    serviceclient:
      inventory:
        base-url: ${'$'}{INVENTORY_URL:http://localhost:8081}
        connect-timeout: 1s
        read-timeout: 2s`, [
      ['base-url', 'Where this group of clients points. It differs per environment.'],
      ['read-timeout', 'Give up after two seconds. Without a limit, one slow service can freeze all your threads.'],
    ]),
    p("For a one-off call without an interface, inject `RestClient.Builder` and build a `RestClient`. You will see `RestTemplate` in old code. It is being phased out."),
    h('The network will fail'),
    flow('How one slow service sinks the others', [
      ['Inventory slows', 'answers take 30 seconds', 'amber'],
      ['Orders wait', 'every thread is stuck waiting', 'red'],
      ['Gateway waits', 'requests pile up', 'red'],
      ['Whole shop down', 'although only one part was sick', 'red'],
    ], 'This is called a cascading failure.'),
    table('Defences', ['Pattern', 'What it does'], [
      ['Timeout', 'Stop waiting after a limit'],
      ['Retry with backoff', 'Try again after growing pauses, only for safe operations'],
      ['Circuit breaker', 'After many failures, fail immediately for a while (Resilience4j is a common library)'],
      ['Concurrency limit', 'Allow only so many calls at once'],
      ['Fallback', 'Show something reduced, such as "stock unknown"'],
    ]),
        h3('Inside a circuit breaker'),
        graph('Three states', [['c', 'CLOSED: calls pass', 12, 50, 'green'], ['o', 'OPEN: fail at once', 80, 15, 'red'], ['h', 'HALF OPEN: a few trials', 80, 85, 'amber']], [['c', 'o', 'too many failures'], ['o', 'h', 'after a wait'], ['h', 'c', 'trials succeed'], ['h', 'o', 'trials fail']], 'Like the fuse in a house: it cuts the circuit to stop the damage spreading.'),
        table('The same slow inventory service, with and without defences', ['', 'No defences', 'Timeout and breaker'], [
          ['A request thread waits', 'As long as inventory takes', 'At most the timeout, then not at all'],
          ['Order service threads', 'All stuck', 'Free for other work'],
          ['What the user sees', 'A spinner, then an error', 'A quick "stock unknown, try again"'],
          ['Inventory service', 'Keeps receiving load', 'Gets room to recover'],
        ]),
    java('Retries built into Spring Framework 7', String.raw`@Configuration
@EnableResilientMethods
class ResilienceConfig {}

@Service
class StockLookup {
    private final InventoryClient inventory;

    StockLookup(InventoryClient inventory) {
        this.inventory = inventory;
    }

    @Retryable(includes = ResourceAccessException.class,
               maxRetries = 2, delay = 200, multiplier = 2)
    public StockLevel level(String isbn) {
        return inventory.level(isbn);
    }
}`, [
      ['@EnableResilientMethods', 'Without this the annotation does nothing.'],
      ['includes = ResourceAccessException', 'Retry only connection problems and timeouts, not "bad request" answers.'],
      ['maxRetries = 2', 'Up to three attempts in total, waiting 200 ms and then 400 ms.'],
      ['return inventory.level', 'A read, so repeating it is harmless.'],
    ]),
    hand("Retries are medicine with a dose. Retrying at three layers, three times each, turns one failure into 27 calls against a service that is already struggling."),
    h3('The receiving side of an idempotency key'),
    p("A timeout does not tell you whether the other service did the work. The caller will try again with the same key, so the receiver must remember keys it has handled."),
    java('Inventory service: reserve once', String.raw`@Transactional
public void reserve(String key, ReservationRequest request) {
    if (processed.existsById(key)) {
        return;
    }
    processed.saveAndFlush(new ProcessedRequest(key));
    stock.reduce(request.isbn(), request.quantity());
}`, [
      ['existsById', 'The key is the primary key of a small table of handled requests.'],
      ['saveAndFlush', 'Insert now. If two copies race, the unique key makes one of them fail and roll back.'],
      ['stock.reduce', 'Runs in the same transaction, so the key and the effect are saved together or not at all.'],
    ]),
        seq('A lost reply, then a safe retry', ['Order service', 'Inventory service'], [
          [0, 1, 'reserve, key abc'], [1, 1, 'reduce stock, remember abc'], [1, 0, 'reply lost, caller times out', true], [0, 1, 'reserve, key abc (retry)'], [1, 1, 'abc already handled'], [1, 0, 'OK, nothing changed twice', true],
        ]),
    p("`ProcessedRequest` is an entity holding just the key. If it uses a key you assign yourself, make sure saving it performs an insert and not an update, for example by implementing Spring Data's `Persistable` interface."),
    quiz('Which call is safe to retry automatically without extra protection?', ['Charging a card', 'Creating a new order', 'Reading the stock level', 'Sending an email'], 2, 'A read changes nothing. The others could happen twice unless the receiver can recognise a repeat.'),
    h('Messages instead of calls'),
    p("Not everything needs an immediate answer. The order service can publish an event, \"order placed\", to a **message broker** such as Kafka or RabbitMQ. The email service reads it when it is ready. If email is down, the message waits."),
    p("Here is a subtle trap. Saving the order and publishing the message are two separate systems, and one can succeed while the other fails. The **transactional outbox** pattern writes the event into a table in the **same database transaction** as the order. A separate process then publishes it."),
    seq('Transactional outbox', ['Order service', 'Database', 'Publisher', 'Broker'], [
      [0, 1, 'save order + outbox row, one transaction'],
      [2, 1, 'read unsent rows'],
      [2, 3, 'publish OrderPlaced'],
      [2, 1, 'mark as sent'],
    ], 'A message may be sent twice, so consumers must be idempotent.'),
    p("When a business action spans several services, a **saga** performs local steps one by one. If a later step fails, earlier ones are undone by **compensating actions**, such as releasing reserved stock or refunding a payment."),
        h3('A saga, step by step'),
        table('Placing an order across three services', ['Step', 'Local transaction', 'Undo if a later step fails'], [
          ['1', 'Order service: create order as PENDING', 'Mark it CANCELLED'],
          ['2', 'Inventory service: reserve stock', 'Release the stock'],
          ['3', 'Payment service: charge the card', 'Refund'],
          ['4', 'Order service: mark CONFIRMED', '-'],
        ]),
        p("If step 3 fails, run the undo of step 2 and then of step 1. For a moment other users saw reserved stock that was never sold. That temporary disagreement is **eventual consistency**: the system becomes correct, just not instantly."),
    h('Other pieces you will hear about'),
    table('Vocabulary', ['Term', 'Meaning'], [
      ['Service discovery', 'Finding the current address of a service'],
      ['Config server', 'Central settings for many services'],
      ['Distributed tracing', 'One trace id that follows a request across services (OpenTelemetry)'],
      ['Kubernetes', 'A platform that runs, restarts and scales containers'],
      ['Spring Cloud', 'Spring projects for many of these; pick the release train that matches your Boot version'],
    ]),
        note('tip', 'Try it yourself', "Point `INVENTORY_URL` at a port where nothing listens and call a method that uses `StockLookup`. Correct result: the log shows the attempts, the call fails within a couple of seconds, and your service stays responsive for other requests."),
    note('remember', 'Database per service', "If two services read and write the same tables, they are still one system, just harder to change. Each service owns its data and others ask through its API or events."),
    qa(
      ['When would you choose microservices?', 'When independent teams need to deploy separately, or parts need very different scaling or reliability, and the organisation can run the extra infrastructure. Otherwise start with a modular monolith.'],
      ['How do you keep data consistent across services?', 'Avoid distributed transactions. Use local transactions with events, sagas with compensating actions, the outbox pattern and idempotent consumers, accepting eventual consistency.'],
      ['What does a circuit breaker do?', 'It watches failures. When they pass a threshold it opens and rejects calls immediately, then after a pause lets a few test calls through to see whether the service recovered.'],
    ),
    keys('Start with a well structured monolith', 'Every network call needs a timeout', 'Retry only idempotent operations, with backoff', 'Use events for work that can happen later, with an outbox', 'Each service owns its data'),
  ],
});

// ---------------------------------------------------------------- 15
lectures.push({
  id: 'spring-interview-round', title: 'Interview Round: Revise and Practise', minutes: 16, part: PART5,
  summary: 'The whole topic on one page, scenario questions and the traps interviewers love.',
  blocks: [
    h('Explain your project in one minute'),
    p("Most interviews start with \"tell me about a project\". Do not list annotations. Say what it does, how it is built, and one hard problem you solved."),
    note('interview', 'A sample answer', "\"I built a bookshop API with Spring Boot 4 and PostgreSQL. It has controller, service and repository layers, Flyway migrations and JWT security. The interesting part was ordering: I made it transactional and added optimistic locking, so two buyers cannot take the last copy. I also fixed an N+1 query on the book list that I found in the SQL log.\""),
    flow('One request through everything you built', [
      ['Filters', 'request id, JWT check', 'amber'],
      ['Controller', 'binding and validation', 'cyan'],
      ['Service', 'rules in a transaction', 'green'],
      ['Repository', 'JPA to SQL', 'violet'],
      ['PostgreSQL', 'constraints enforced', 'gray'],
    ], 'Be ready to talk about any box, and about what happens when it fails.'),
    hand("Practise saying that story aloud, with a timer. Knowing it and being able to say it calmly are different skills."),
    h('The cheat sheet'),
    table('Annotations you must be able to explain', ['Annotation', 'One line'], [
      ['`@SpringBootApplication`', 'Configuration, auto-configuration and component scanning'],
      ['`@Component` `@Service` `@Repository`', 'Register a bean'],
      ['`@Configuration` `@Bean`', 'Build beans in code'],
      ['`@RestController`', 'Web handler whose return value is the body'],
      ['`@PathVariable` `@RequestParam` `@RequestBody`', 'Read input from path, query, body'],
      ['`@Valid`', 'Run validation rules'],
      ['`@RestControllerAdvice` `@ExceptionHandler`', 'Central error handling'],
      ['`@ConfigurationProperties` `@Profile`', 'Typed settings, per-environment beans'],
      ['`@Entity` `@Id` `@ManyToOne`', 'Database mapping'],
      ['`@Transactional`', 'All or nothing'],
      ['`@WebMvcTest` `@SpringBootTest` `@MockitoBean`', 'Testing'],
    ]),
    table('What changed in recent major versions', ['Topic', 'Older code', 'Spring Boot 4'], [
      ['Standard packages', '`javax.*` (Boot 2)', '`jakarta.*` (since Boot 3)'],
      ['Web starter', '`spring-boot-starter-web`', '`spring-boot-starter-webmvc`'],
      ['Test mocks', '`@MockBean`', '`@MockitoBean`'],
      ['Security config', 'extend `WebSecurityConfigurerAdapter`', 'declare a `SecurityFilterChain` bean'],
      ['HTTP client', '`RestTemplate`', '`RestClient` and HTTP interfaces'],
      ['JSON library', 'Jackson 2', 'Jackson 3'],
    ]),
        h3('Draw the request path from memory'),
        seq('POST /api/orders, end to end', ['Client', 'Filters', 'Controller', 'Service', 'Database'], [
          [0, 1, 'request with token'], [1, 2, 'identity verified'], [2, 2, 'bind and validate'], [2, 3, 'placeOrder'], [3, 4, 'begin, select, insert, update'], [4, 3, 'commit', true], [3, 2, 'order id', true], [2, 0, '201 Created', true],
        ]),
        table('"What can go wrong here?" for each hop', ['Hop', 'Failure', 'Answer sent'], [
          ['Filters', 'Missing or expired token', '401'],
          ['Binding and validation', 'Bad JSON or broken rule', '400'],
          ['Service', 'Unknown book', '404'],
          ['Service', 'Out of stock, or version conflict', '409'],
          ['Database', 'Unreachable', '500, logged with the request id'],
        ]),
    h('Scenario 1: the list page is slow'),
    steps(
      ['Measure', 'Check response time and turn on SQL logging.'],
      ['Count queries', 'Dozens of similar selects means N+1. Fix with an entity graph or join fetch.'],
      ['Check size', 'Is the whole table returned? Add paging.'],
      ['Check the plan', 'Run `explain analyze` on the slow query and add a missing index.'],
      ['Then cache', 'Only after the query is right, consider caching rarely changing data.'],
    ),
    h('Scenario 2: find the bugs'),
    java('A service with four problems', String.raw`@Service
public class CouponService {

    private int usesToday;

    @Autowired
    private CouponRepository coupons;

    public void redeem(String code) {
        apply(code);
    }

    @Transactional
    public void apply(String code) {
        usesToday++;
        System.out.println("Applying " + code);
        coupons.markUsed(code);
    }
}`, [
      ['private int usesToday', 'Mutable state in a singleton: not thread safe, and different on every instance. Store it in the database.'],
      ['@Autowired', 'Field injection hides the dependency. Use a constructor and a final field.'],
      ['apply(code);', 'Self call: the @Transactional below is ignored.'],
      ['System.out', 'Use a logger.'],
    ]),
    java('Corrected', String.raw`@Service
public class CouponService {

    private static final Logger log = LoggerFactory.getLogger(CouponService.class);
    private final CouponRepository coupons;

    public CouponService(CouponRepository coupons) {
        this.coupons = coupons;
    }

    @Transactional
    public void redeem(String code) {
        coupons.markUsed(code);
        log.info("Coupon redeemed");
    }
}`, [
      ['private final CouponRepository', 'Injected once, never changed.'],
      ['@Transactional', 'On the method that callers use, so the proxy applies it.'],
      ['log.info', 'The coupon code itself is not logged, because it has value.'],
    ]),
    hand("When asked to review code, say what could go wrong for a user, not only which rule was broken. That is what a senior sounds like."),
    quiz('A service stores the current user in a field. Under load, users see each other\'s data. Why?', ['The database has no index', 'The service is a singleton shared by all request threads', 'JWT tokens are too short', 'Jackson mixes up objects'], 1, 'One object serves every request, so a field is shared state.'),
    h('Scenario 3: two people buy the last book'),
    seq('Optimistic locking decides', ['Buyer A', 'Database', 'Buyer B'], [
      [0, 1, 'read stock 1, version 4'],
      [2, 1, 'read stock 1, version 4'],
      [0, 1, 'update where version = 4'],
      [1, 0, '1 row, now version 5', true],
      [2, 1, 'update where version = 4'],
      [1, 2, '0 rows: conflict, answer 409', true],
    ]),
    analogy('The last concert ticket', "Two people reach for the same ticket. The counter checks that it is still on the table at the moment of handing it over, not when each person first saw it."),
        h3('Compare pairs out loud'),
        table('Pairs interviewers like', ['Pair', 'The difference in one line'], [
          ['`@Component` or `@Bean`', 'On your own class, or on a method that builds an object'],
          ['`@RequestParam` or `@PathVariable`', 'A filter after `?`, or part of the path'],
          ['Singleton or prototype scope', 'One shared object, or a new one each time it is asked for'],
          ['Lazy or eager loading', 'Fetched when touched, or fetched with its owner'],
          ['`@Mock` or `@MockitoBean`', 'Plain Mockito, or a replacement inside the Spring context'],
          ['`save` or dirty checking', 'Explicit for new objects, automatic for managed ones in a transaction'],
        ]),
        h3('Answer in three parts'),
        flow('A shape that works for almost any question', [['What', 'one sentence definition', 'cyan'], ['How', 'what happens inside', 'violet'], ['Trade-off', 'when it hurts', 'amber'], ['Your example', 'from the bookshop', 'green']], 'For @Transactional: all or nothing; a proxy begins and commits; self calls skip it; I used it when placing orders.'),
    h('Questions from the Java side'),
    p("Spring interviews almost always dip back into core Java. Revise the `HashMap` internals, `equals` and `hashCode`, checked versus unchecked exceptions, streams, records and thread safety from the Java topic."),
    table('How Spring uses core Java ideas', ['Java idea', 'Where Spring uses it'], [
      ['Interfaces', 'Injection and generated repositories'],
      ['Annotations and reflection', 'Scanning and configuration'],
      ['Proxies', '`@Transactional`, method security, retries'],
      ['Threads', 'One shared bean serving many requests'],
      ['Unchecked exceptions', 'Rollback and central error handling'],
    ]),
    hand("If you do not know an answer, say what you do know and how you would find out. Guessing confidently is the one thing interviewers remember badly."),
        h3('A short coding drill'),
        p("A typical live task: add one small endpoint while talking. Practise this one: return how many books are low on stock."),
        java('An answer that shows the layers', String.raw`// repository
long countByStockLessThanEqual(int limit);

// service
public long lowStockCount() {
    return repository.countByStockLessThanEqual(shop.lowStockThreshold());
}

// controller
@GetMapping("/api/books/low-stock/count")
public Map<String, Long> lowStockCount() {
    return Map.of("count", service.lowStockCount());
}`, [['countByStockLessThanEqual', 'A derived query: the database counts, so no rows are loaded.'], ['shop.lowStockThreshold()', 'The limit comes from configuration, not a magic number.']]),
        p("Then raise the point yourself: with the security rule from earlier, every GET under `/api/books/**` is public. If stock levels are private, this path needs its own rule placed **above** that line. Noticing this is worth more than the code."),
    h('Error messages and what they mean'),
    table('Say the cause and the fix', ['Message or symptom', 'Cause', 'Fix'], [
      ['`NoSuchBeanDefinitionException`', 'Nothing of that type is registered or scanned', 'Add the annotation, check the package'],
      ['`NoUniqueBeanDefinitionException`', 'Several beans match', '`@Primary` or `@Qualifier`'],
      ['`LazyInitializationException`', 'Lazy data touched after the transaction ended', 'Fetch it inside the service'],
      ['Every request returns 401', 'Security is on and no valid token is sent', 'Check the header, expiry and open paths'],
      ['POST returns 403 with a valid token', 'Missing role, or CSRF protection still on', 'Check authorities and the CSRF setting'],
      ['Schema validation failure at startup', 'Entity and migration disagree', 'Add a migration or fix the mapping'],
    ]),
    tree('Where to start when the app will not start', node('Startup failed', 'read the last Caused by',
      node('Bean problem', 'missing, duplicate or circular'),
      node('Configuration problem', 'missing property or bad value'),
      node('Database problem', 'unreachable, migration or validation'),
      node('Port problem', 'already in use'),
    )),
    quiz('A method annotated `@Transactional` throws a checked `IOException`. With default settings, what happens to the database changes?', ['They are rolled back', 'They are committed', 'The application stops', 'They are retried'], 1, 'By default only unchecked exceptions and errors trigger rollback. Use `rollbackFor` for checked ones.'),
        note('tip', 'Try it yourself', "Record yourself answering \"what happens when a POST arrives?\" in two minutes. A good answer names the filter chain, binding and validation, the service transaction, the repository and the status code, and mentions at least two failures."),
    qa(
      ['Walk me through what happens when a Spring Boot application starts.', '`SpringApplication.run` prepares the environment from properties and profiles, creates the application context, scans for components, applies auto-configuration, creates and wires singleton beans, starts the embedded server and runs any `CommandLineRunner` beans.'],
      ['Why does Spring use proxies, and what limits do they have?', 'Proxies add behaviour such as transactions or security around method calls without changing your code. They apply only to calls that pass through the proxy, so self calls and private methods are not intercepted.'],
      ['How would you protect an endpoint so users see only their own orders?', 'Require authentication, take the identity from the verified token, and query by both order id and owner. Return 404 when it does not match, so existence is not revealed.'],
      ['How do you make a POST safe to retry?', 'Accept an idempotency key from the client, store it with the result under a unique constraint, and return the stored result when the same key arrives again.'],
      ['What would you improve in your project next?', 'Name something concrete with a reason: refresh tokens, rate limiting on login, metrics and alerts, or integration tests for the order flow.'],
    ),
    keys('Tell your project as a story with one solved problem', 'Know the request path from filter to database', 'Singletons, proxies and lazy loading explain most trick questions', 'Debug by measuring first, then fixing', 'Say clearly which versions your knowledge applies to'),
  ],
});

export default {
  id: 'java-spring',
  title: 'Java & Spring Boot',
  icon: 'spring',
  color: '#5fa878',
  desc: 'The enterprise standard for large-scale services.',
  level: 'Beginner to Advanced',
  lectures,
};
