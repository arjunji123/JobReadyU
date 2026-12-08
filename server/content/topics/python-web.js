// FastAPI & Django: Python backends, from the first HTTP request to a deployed AI service
const py = String.raw;

const httpAndVenv = {
  id: 'http-and-virtual-environments', title: 'HTTP and Virtual Environments', minutes: 18, part: 'Part 1 · Web Foundations',
  summary: "What a web server really does, what travels over the wire, and how to give each project its own packages.",
  blocks: [
    { t: 'h', text: "From script to server" },
    { t: 'p', text: "The Python programs you have written so far start, do their work and exit. A **web server** is different. It starts, then **waits**. When a request arrives over the network, it runs some of your code, sends back an answer and goes back to waiting. It may do this thousands of times a minute for people you will never see." },
    { t: 'p', text: "The program that asks is the **client**: a browser, a mobile app, a React page or another Python script. The program that waits and answers is your **server**. They talk using **HTTP**, a simple set of rules for writing the question and the answer as text." },
    { t: 'analogy', title: "A help desk", text: "A script is a letter you write once. A server is a person at a help desk. They do nothing until someone walks up, handle that one question using a fixed procedure, then wait for the next person. They do not walk around looking for work." },
    { t: 'diagram', kind: 'seq', title: "One request and one response", actors: ['Browser or app', 'Your Python server', 'Database'], messages: [
      { from: 0, to: 1, text: "GET /tickets/7" },
      { from: 1, to: 2, text: "find ticket 7" },
      { from: 2, to: 1, text: "one row", dashed: true },
      { from: 1, to: 0, text: "200 OK + JSON", dashed: true },
    ] },
    { t: 'h', text: "What travels over the wire" },
    { t: 'code', lang: 'http', title: "A raw request, then the response", code: py`POST /tickets?notify=true HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...

{"title": "Printer offline", "priority": 2}

HTTP/1.1 201 Created
Content-Type: application/json

{"id": 7, "title": "Printer offline", "priority": 2}`, notes: [
      { line: 1, text: "Method, path and query string. The method says what you want to do" },
      { line: 3, text: "Headers are Name: value lines about the message. This one says the body is JSON" },
      { line: 4, text: "Proof of who is asking. You will build this in the auth lecture" },
      { line: 6, text: "The body. A blank line separates it from the headers" },
      { line: 8, text: "The status code is the first thing a client checks" },
    ] },
    { t: 'table', title: "Methods you will use", head: ['Method', 'Means', 'Example', 'Safe to repeat?'], rows: [
      ['`GET`', 'Read', '`GET /tickets/7`', 'Yes, it changes nothing'],
      ['`POST`', 'Create or run an action', '`POST /tickets`', 'No, you may create two'],
      ['`PUT`', 'Replace completely', '`PUT /tickets/7`', 'Yes, same final result'],
      ['`PATCH`', 'Change some fields', '`PATCH /tickets/7`', 'Not guaranteed'],
      ['`DELETE`', 'Remove', '`DELETE /tickets/7`', 'Yes, it stays deleted'],
    ] },
    { t: 'table', title: "Status codes worth knowing by heart", head: ['Code', 'Name', 'Use it when'], rows: [
      ['200', 'OK', 'A read or update worked'],
      ['201', 'Created', 'A new thing was created'],
      ['204', 'No Content', 'It worked and there is nothing to send back'],
      ['400', 'Bad Request', 'The request makes no sense'],
      ['401', 'Unauthorized', 'We do not know who you are'],
      ['403', 'Forbidden', 'We know who you are, and you may not do this'],
      ['404', 'Not Found', 'No such thing'],
      ['409', 'Conflict', 'It clashes with existing data, such as a taken email'],
      ['422', 'Unprocessable Content', 'The data has the wrong shape or type'],
      ['429', 'Too Many Requests', 'The client is calling too often'],
      ['500', 'Internal Server Error', 'Your code crashed'],
    ] },
    { t: 'hand', text: "Remember the families and you can guess the rest: **2xx** it worked, **3xx** look somewhere else, **4xx** the caller made a mistake, **5xx** the server did." },
    { t: 'quiz', q: "A logged-in user tries to delete another team's ticket and is not allowed to. Which status code fits best?", options: ['401 Unauthorized', '404 Not Found only if the ticket never existed', '403 Forbidden', '500 Internal Server Error'], answer: 2, why: "The server knows who the user is, so it is not 401. The user simply lacks permission, which is 403." },
    { t: 'h', text: "A server with only the standard library" },
    { t: 'p', text: "Before using a framework, look at the job it does for you. Python ships with a small server module. Here is one endpoint written by hand." },
    { t: 'code', lang: 'python', title: 'raw_server.py', code: py`import json
from http.server import BaseHTTPRequestHandler, HTTPServer


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/health":
            status, data = 200, {"status": "ok"}
        else:
            status, data = 404, {"detail": "Not found"}

        body = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


HTTPServer(("127.0.0.1", 8000), Handler).serve_forever()`, notes: [
      { line: 7, text: "You compare paths yourself. This gets painful after three endpoints" },
      { line: 12, text: "The network carries bytes, so you convert dict to JSON text to bytes" },
      { line: 14, text: "You must remember every header yourself" },
      { line: 20, text: "127.0.0.1 means this machine only. 8000 is the port. serve_forever waits for requests" },
    ] },
    { t: 'p', text: "Run it with `python3 raw_server.py`, then open `http://127.0.0.1:8000/health` in a browser. Stop it with `Ctrl + C`. It works, but routing, input checking, error handling and documentation are all missing. A **web framework** such as FastAPI or Django supplies them." },
    { t: 'diagram', kind: 'layers', title: "The pieces of a Python web app", layers: [
      { label: 'Your code', sub: 'functions that answer requests', tone: 'green' },
      { label: 'Framework', sub: 'FastAPI or Django: routing, validation, errors', tone: 'cyan' },
      { label: 'ASGI or WSGI', sub: 'the agreed interface between server and framework', tone: 'violet' },
      { label: 'Application server', sub: 'Uvicorn or Gunicorn: accepts connections, speaks HTTP', tone: 'amber' },
      { label: 'Operating system', sub: 'network sockets and ports', tone: 'gray' },
    ] },
    { t: 'p', text: "**WSGI** is the older interface and handles one request per worker thread. **ASGI** is the newer one and supports `async` code and long-lived connections. FastAPI is ASGI. Django supports both." },
    { t: 'h3', text: 'Walkthrough: what the server does with one request' },
    { t: 'steps', items: [
      { title: 'The client opens a connection', text: 'The browser looks up the host name to get an IP address and connects to a **port**, a number that picks one program on that machine. Port 8000 here, 443 for HTTPS.' },
      { title: 'It sends text', text: 'The first line is `GET /health HTTP/1.1`, followed by headers and an empty line. A `GET` usually has no body.' },
      { title: 'Your code is picked', text: 'The server reads the method and path. `do_GET` runs, and `self.path` is `"/health"`.' },
      { title: 'You build the answer', text: 'Status 200, a `Content-Type` header saying the body is JSON, and a `Content-Length` header saying how many bytes follow.' },
      { title: 'The client reads it', text: 'It checks the status first, then parses the body according to the content type. The server goes back to waiting.' }
    ] },
    { t: 'table', title: 'The parts of a URL', head: ['Part of `https://api.example.com:443/tickets/7?full=true`', 'Name', 'Used for'], rows: [
      ['`https`', 'scheme', 'Which protocol, and whether it is encrypted'],
      ['`api.example.com`', 'host', 'Which machine'],
      ['`443`', 'port', 'Which program on that machine (usually left out)'],
      ['`/tickets/7`', 'path', 'Which thing you want'],
      ['`full=true`', 'query string', 'Options, as `name=value` pairs joined by `&`']
    ] },
    { t: 'h', text: "Virtual environments" },
    { t: 'p', text: "Frameworks are third-party packages. If you install them all globally, project A and project B end up fighting over versions. A **virtual environment** is a private folder of packages for one project." },
    { t: 'code', lang: 'bash', title: "Option 1: venv and pip, which come with Python", code: py`mkdir helpdesk && cd helpdesk
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install "fastapi[standard]"
pip freeze > requirements.txt
deactivate`, notes: [
      { line: 2, text: "Creates a .venv folder with its own interpreter and package directory" },
      { line: 3, text: "Activation points python and pip at that folder, in this terminal only" },
      { line: 4, text: "The quotes stop your shell from treating the square brackets specially" },
      { line: 5, text: "Records exact versions so another machine can rebuild the same setup" },
    ] },
    { t: 'code', lang: 'bash', title: "Option 2: uv, a fast tool that many teams now use", code: py`uv init helpdesk && cd helpdesk
uv add "fastapi[standard]"
uv run python --version
uv sync`, notes: [
      { line: 1, text: "Creates a project with a pyproject.toml file" },
      { line: 2, text: "Installs the package and records it in pyproject.toml and uv.lock" },
      { line: 3, text: "Runs inside the project environment, with no activation step" },
      { line: 4, text: "On another machine, recreates the exact locked versions" },
    ] },
    { t: 'hand', text: "Never commit `.venv` to Git. It is large and tied to your machine. Commit the **list** (`requirements.txt`, or `pyproject.toml` plus `uv.lock`) and put `.venv` in `.gitignore`." },
    { t: 'callout', kind: 'info', title: "Which Python version?", text: "These notes assume Python **3.12 or newer**, which covers current FastAPI, SQLAlchemy and Django. Check with `python3 --version`. For a new project, pick a recent version that all your libraries support." },
    { t: 'callout', kind: 'mistake', title: "ModuleNotFoundError after installing", text: "The classic cause: you installed into one environment and ran with another. Run `which python` (Windows: `where python`). It should point inside `.venv`." },
    { t: 'h', text: "Calling an API from Python" },
    { t: 'p', text: "Your server will often be a client too, calling a payment service, a CRM or a model. Seeing the client side also makes the server side clearer. With the raw server running in one terminal, run this in another." },
    { t: 'code', lang: 'python', title: 'client.py: standard library only', code: py`import json
from urllib.error import HTTPError
from urllib.request import urlopen

for path in ["/health", "/missing"]:
    try:
        with urlopen("http://127.0.0.1:8000" + path, timeout=5) as response:
            print(response.status, json.load(response))
    except HTTPError as error:
        print(error.code, json.load(error))`, output: py`200 {'status': 'ok'}
404 {'detail': 'Not found'}`, notes: [
      { line: 7, text: "Always set a timeout, or a silent server can hang your program forever" },
      { line: 8, text: "json.load turns the response bytes back into Python data" },
      { line: 9, text: "urllib raises for 4xx and 5xx. Other libraries may not, so always check the status" },
    ] },
    { t: 'p', text: "**JSON** is the usual body format. It looks like Python dicts and lists but it is plain text, with `true`, `false` and `null` in place of `True`, `False` and `None`, and double quotes only. In real projects you will use a friendlier client library such as `httpx2`, `httpx` or `requests`, with the same ideas underneath." },
    { t: 'quiz', q: "Why do Python projects use a virtual environment?", options: ['To keep each project\'s package versions separate from other projects', 'To make Python code run faster', 'To encrypt the source code', 'To run the app without installing Python'], answer: 0, why: "A virtual environment is an isolated package folder, so upgrading a library for one project cannot break another." },
    { t: 'qa', title: "Interview round", items: [
      { q: "What happens when a client calls your API?", a: "The client resolves the host name, opens a connection, usually encrypts it with TLS, and sends an HTTP request. The application server parses it and hands it to the framework, which matches a route, runs your function and sends back a status code, headers and a body." },
      { q: "What does it mean that HTTP is stateless?", a: "The server does not remember earlier requests. Anything it needs, such as who you are, must come with each request, usually as a cookie or a token." },
      { q: "Difference between WSGI and ASGI?", a: "WSGI is a synchronous interface: a worker handles one request at a time per thread. ASGI is asynchronous, so one process can wait on many slow operations together, and it supports streaming and WebSockets." },
      { q: "What does a virtual environment contain?", a: "A link to or copy of a Python interpreter and a separate site-packages directory. Activating it changes your PATH so that `python` and `pip` use it." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add a `GET /time` path to `raw_server.py` that returns `{\"now\": \"...\"}` using `datetime.now().isoformat()`, restart it, and call it with `curl -i http://127.0.0.1:8000/time`. A correct result shows `200 OK`, `Content-Type: application/json` and your JSON. `curl -i .../nope` must still show `404`." },
    { t: 'keypoints', items: [
      "A server waits for requests and answers each one. The client speaks first.",
      "A request has a method, path, headers and optional body. A response has a status code, headers and optional body.",
      "4xx means the caller was wrong. 5xx means your server failed.",
      "A framework handles routing, parsing and validation so you write only the logic.",
      "One virtual environment per project, and commit the dependency list, not the folder.",
    ] },
  ],
};

const firstApp = {
  id: 'first-fastapi-app', title: 'Your First FastAPI App', minutes: 16, part: 'Part 1 · Web Foundations',
  summary: "Install FastAPI, write two endpoints, run the dev server and get interactive docs for free.",
  blocks: [
    { t: 'h', text: "Why FastAPI" },
    { t: 'p', text: "**FastAPI** is a framework for building APIs. You write ordinary Python functions with type hints, and it uses those hints to read the request, check the data, convert the response to JSON and generate documentation. It is popular for AI products because model calls are slow network calls, and FastAPI handles waiting well." },
    { t: 'cards', items: [
      { title: 'Type hints do the work', text: "`ticket_id: int` is enough for conversion and validation." },
      { title: 'Docs for free', text: "An interactive page at `/docs` stays in step with your code." },
      { title: 'Async ready', text: "Write `async def` when you wait on other services." },
      { title: 'Built on solid parts', text: "Starlette handles the web layer. Pydantic handles data." },
    ] },
    { t: 'h', text: "Install and create the app" },
    { t: 'code', lang: 'bash', title: "In your activated environment", code: py`pip install "fastapi[standard]"
# or, in a uv project:
uv add "fastapi[standard]"`, notes: [
      { line: 1, text: "The standard extra brings the Uvicorn server and the fastapi command" },
    ] },
    { t: 'code', lang: 'python', title: 'main.py', code: py`from fastapi import FastAPI

app = FastAPI(title="Helpdesk API", version="0.1.0")

tickets = {
    1: {"id": 1, "title": "Printer offline", "open": True},
    2: {"id": 2, "title": "VPN is slow", "open": False},
}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/tickets")
def list_tickets():
    return list(tickets.values())`, notes: [
      { line: 3, text: "app is the application object. The server looks for it" },
      { line: 5, text: "A dict stands in for a database until the database lecture" },
      { line: 11, text: "A decorator: when GET /health arrives, call the function below" },
      { line: 13, text: "Return a dict or list and FastAPI turns it into JSON" },
    ] },
    { t: 'p', text: "The pair of method and path, such as `GET /tickets`, is called an **endpoint**. FastAPI calls the function a **path operation function**. The function name is free for you to choose; the decorator decides which requests reach it." },
    { t: 'hand', text: "If decorators still feel magical: `@app.get(\"/health\")` just **registers** your function in a lookup table. Nothing runs until a matching request shows up." },
    { t: 'h', text: "Run it" },
    { t: 'code', lang: 'bash', title: "Development server", code: py`fastapi dev main.py

# in a second terminal
curl -i http://127.0.0.1:8000/health`, output: py`HTTP/1.1 200 OK
content-type: application/json
content-length: 15

{"status":"ok"}`, notes: [
      { line: 1, text: "Starts Uvicorn and restarts it whenever you save a file" },
      { line: 4, text: "curl is a command line HTTP client. -i prints status and headers too" },
    ] },
    { t: 'table', title: "Two ways to start the server", head: ['Command', 'Use', 'Reloads on save', 'Listens on'], rows: [
      ['`fastapi dev`', 'Your laptop', 'Yes', '127.0.0.1, this machine only'],
      ['`fastapi run`', 'Production', 'No', '0.0.0.0, all network interfaces'],
      ['`uvicorn main:app --reload`', 'Same idea, without the fastapi command', 'Yes', '127.0.0.1 by default'],
    ] },
    { t: 'p', text: "In `main:app`, the part before the colon is the module (the file `main.py`) and the part after it is the variable inside that module." },
    { t: 'quiz', q: "What does `uvicorn shop.api:application` start?", options: ['A file called application in the folder shop.api', 'The variable `application` inside the module `shop/api.py`', 'A function called shop that returns api', 'Two servers, shop and application'], answer: 1, why: "The text before the colon is an importable module path, and the text after it is the object inside that module." },
    { t: 'analogy', title: 'A reception desk with a directory', text: "Your `app` object is a reception desk. Each decorator adds one line to the directory: \"requests for `GET /tickets` go to `list_tickets`\". Uvicorn is the front door that lets visitors in. The desk looks up the directory and sends each visitor to the right function, or says 404 if nobody is listed." },
    { t: 'code', lang: 'python', title: 'The registration idea, in plain Python', code: py`routes = {}

def get(path):
    def register(function):
        routes[("GET", path)] = function
        return function
    return register

@get("/health")
def health():
    return {"status": "ok"}

def handle(method, path):
    function = routes.get((method, path))
    return (200, function()) if function else (404, {"detail": "Not Found"})

print(handle("GET", "/health"))
print(handle("GET", "/nope"))`, output: "(200, {'status': 'ok'})\n(404, {'detail': 'Not Found'})", notes: [
      { line: 5, text: 'Remember which function answers this method and path' },
      { line: 9, text: 'Runs once, when the file is imported' },
      { line: 13, text: 'Runs for every request' }
    ] },
    { t: 'p', text: "FastAPI does far more (path variables, validation, documentation), but this is the core of what `@app.get` means." },
    { t: 'h', text: "Free interactive documentation" },
    { t: 'p', text: "With the server running, open `http://127.0.0.1:8000/docs`. You get every endpoint, its inputs and its response, with a **Try it out** button. `/redoc` shows a read-only layout, and `/openapi.json` is the machine-readable description behind both." },
    { t: 'diagram', kind: 'flow', title: "Where the docs come from", steps: [
      { label: 'Your functions', sub: 'paths and type hints', tone: 'green' },
      { label: 'OpenAPI schema', sub: '/openapi.json', tone: 'violet' },
      { label: 'Swagger UI', sub: '/docs', tone: 'cyan' },
      { label: 'Other tools', sub: 'client generators, API testers', tone: 'amber' },
    ] },
    { t: 'callout', kind: 'tip', title: "A habit that pays off", text: "Add a one-line docstring to each endpoint and a `tags` list such as `@app.get(\"/tickets\", tags=[\"tickets\"])`. The docs page groups and explains itself, and your teammates stop asking you what each route does." },
    { t: 'h', text: "Split routes into files" },
    { t: 'p', text: "One file is fine for a demo. Real apps group related endpoints with an `APIRouter` and plug each router into the main app." },
    { t: 'diagram', kind: 'tree', title: "A layout that grows well", root: { label: 'helpdesk/', children: [
      { label: 'app/', children: [
        { label: 'main.py', sub: 'creates the app, includes routers' },
        { label: 'routers/tickets.py', sub: 'ticket endpoints' },
        { label: 'schemas.py', sub: 'Pydantic models' },
        { label: 'models.py', sub: 'database tables' },
        { label: 'db.py', sub: 'engine and sessions' },
      ] },
      { label: 'tests/' },
      { label: 'pyproject.toml' },
    ] } },
    { t: 'code', lang: 'python', title: 'app/routers/tickets.py', code: py`from fastapi import APIRouter

router = APIRouter(prefix="/tickets", tags=["tickets"])


@router.get("")
def list_tickets():
    return []


@router.get("/stats")
def ticket_stats():
    return {"open": 1, "closed": 1}`, notes: [
      { line: 3, text: "Every path in this router starts with /tickets" },
      { line: 6, text: "An empty path means exactly /tickets" },
      { line: 11, text: "This becomes /tickets/stats" },
    ] },
    { t: 'code', lang: 'python', title: 'app/main.py', code: py`from fastapi import FastAPI

from app.routers import tickets

app = FastAPI(title="Helpdesk API")
app.include_router(tickets.router)`, notes: [
      { line: 3, text: "An absolute import from the app package" },
      { line: 6, text: "Without this line, the router's endpoints do not exist" },
    ] },
    { t: 'p', text: "Run it from the project root with `fastapi dev app/main.py`. Add an empty `__init__.py` file inside `app` and `app/routers` so Python treats them as packages." },
    { t: 'callout', kind: 'warn', title: "Memory is not storage", text: "The `tickets` dict lives inside one running process. Restart the server and your changes vanish. Run four worker processes and you have four different dicts. Anything that must survive belongs in a database." },
    { t: 'table', title: "First-run problems", head: ['Symptom', 'Likely cause'], rows: [
      ['`command not found: fastapi`', 'Environment not activated, or you installed plain `fastapi` without `[standard]`'],
      ['`Address already in use`', 'Another server holds port 8000. Stop it or pass `--port 8001`'],
      ['404 on a route you wrote', 'Router not included, or the path has a different prefix than you think'],
      ['Changes not showing', 'You started with `fastapi run`, or the file was not saved'],
    ] },
    { t: 'hand', text: "Read the terminal, not just the browser. When the browser says 500, the full Python traceback is waiting in the window where the server runs." },
    { t: 'h', text: "Pin your versions" },
    { t: 'p', text: "FastAPI still uses version numbers starting with `0.`, and it releases often. A new minor version can change behaviour, for example how empty form fields are read. That is normal, and it is easy to manage if you control **when** you upgrade." },
    { t: 'code', lang: 'bash', title: "Check and lock what you have", code: py`pip show fastapi pydantic
pip freeze > requirements.txt
# upgrade on purpose, then run your tests
pip install --upgrade "fastapi[standard]"`, notes: [
      { line: 1, text: "Know your versions before reading blog posts or asking for help" },
      { line: 2, text: "The next install gets exactly these versions" },
      { line: 4, text: "Read the release notes first, in a branch, not on the production server" },
    ] },
    { t: 'p', text: "The same applies to answers you find online. Older examples use `@app.on_event(\"startup\")`, Pydantic's `.dict()` or `orm_mode`. The current forms are a **lifespan** function, `.model_dump()` and `from_attributes=True`. If a snippet looks like the old style, check the official docs." },
    { t: 'table', title: "Old style you may meet, and the current form", head: ['Older code', 'Write now'], rows: [
      ['`.dict()`', '`.model_dump()`'],
      ['`class Config: orm_mode = True`', '`model_config = ConfigDict(from_attributes=True)`'],
      ['`@validator`', '`@field_validator`'],
      ['`@app.on_event(\"startup\")`', '`FastAPI(lifespan=...)`'],
      ['`q: str = Query(None)`', '`q: Annotated[str | None, Query()] = None`'],
    ] },
    { t: 'h', text: "What happens on each request" },
    { t: 'p', text: "It helps to hold the whole trip in your head, because each step is a place where something can go wrong and has its own typical symptom. Uvicorn receives the bytes and builds a request. FastAPI looks for a route with a matching path and method. It reads and checks the inputs, calls your function, then turns the return value into JSON and sends it back." },
    { t: 'table', title: "Reading the response you got", head: ["You see", "It means", "Check"], rows: [
      ["404 Not Found", "No route matches the path", "Spelling, router prefix, `include_router`"],
      ["405 Method Not Allowed", "The path exists, but not for this method", "You sent GET to a POST route, for example"],
      ["422", "The route matched but the input did not pass", "The `detail` list in the body"],
      ["500", "Your function raised an exception", "The traceback in the server terminal"],
      ["307 redirect", "A trailing slash differs from the declared path", "Call the exact path shown in `/docs`"],
      ["Connection refused", "No server is listening there", "Is it running? Right port?"],
    ] },
    { t: 'quiz', q: "You add a new `APIRouter` with three endpoints, but all of them return 404. What is the most likely reason?", options: ['Routers only support POST', 'FastAPI needs a restart of your computer', 'The router was never added with `app.include_router`', 'The functions need to be async'], answer: 2, why: "Defining a router only collects routes. The app serves them after `include_router`." },
    { t: 'qa', title: "Interview round", items: [
      { q: "What is Uvicorn and how does it relate to FastAPI?", a: "Uvicorn is an ASGI server. It accepts network connections and speaks HTTP, then calls the ASGI application. FastAPI is that application: it routes, validates and runs your code." },
      { q: "How does FastAPI generate documentation?", a: "It builds an OpenAPI schema from your routes, parameters, type hints and Pydantic models, then serves Swagger UI and ReDoc that read the schema." },
      { q: "Why use APIRouter?", a: "To split a large app into modules with shared prefixes, tags and dependencies, so each feature stays in one place." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add `GET /tickets/open` to `main.py` that returns only the tickets whose `open` is true. Correct result: `curl http://127.0.0.1:8000/tickets/open` shows a list holding only the printer ticket, and the new route appears in `/docs` without any extra work." },
    { t: 'keypoints', items: [
      "An endpoint is a method plus a path, linked to a function by a decorator.",
      "Use `fastapi dev` while coding and `fastapi run` in production.",
      "`/docs` is generated from your code, so it stays accurate.",
      "Group endpoints with `APIRouter` and include each router in the app.",
      "Data held in Python variables disappears on restart.",
    ] },
  ],
};

const inputs = {
  id: 'path-query-body-pydantic', title: 'Path, Query and Body Data with Pydantic', minutes: 17, part: 'Part 1 · Web Foundations',
  summary: "Three places data arrives from, and how type hints turn untrusted input into safe Python objects.",
  blocks: [
    { t: 'h', text: "Never trust incoming data" },
    { t: 'p', text: "Everything a client sends is text, and anyone can send anything. Someone will post a negative quantity, a 10 MB title or the word `banana` where you expect a number. **Validation** means checking the data at the door so the rest of your code can rely on it." },
    { t: 'diagram', kind: 'flow', title: "Where input comes from", direction: 'col', steps: [
      { label: 'Path', sub: '/tickets/7 : which thing', tone: 'violet' },
      { label: 'Query', sub: '?status=open&limit=20 : filter or adjust', tone: 'cyan' },
      { label: 'Headers', sub: 'Authorization, request IDs : information about the call', tone: 'amber' },
      { label: 'Body', sub: 'JSON : the content being created or changed', tone: 'green' },
    ] },
    { t: 'h', text: "Path parameters" },
    { t: 'code', lang: 'python', title: "A value taken from the URL", code: py`from enum import StrEnum

from fastapi import FastAPI

app = FastAPI()


class Team(StrEnum):
    support = "support"
    billing = "billing"


@app.get("/tickets/{ticket_id}")
def get_ticket(ticket_id: int):
    return {"ticket_id": ticket_id}


@app.get("/teams/{team}/tickets")
def team_tickets(team: Team):
    return {"team": team}`, notes: [
      { line: 8, text: "An enum is a fixed list of allowed values" },
      { line: 13, text: "The name in braces must match the parameter name" },
      { line: 14, text: "int converts the text 7 into the number 7, or rejects the request" },
      { line: 19, text: "Only support or billing are accepted, and /docs shows a dropdown" },
    ] },
    { t: 'p', text: "Call `/tickets/abc` and your function never runs. FastAPI answers **422** with a body that says which value was wrong and why." },
    { t: 'callout', kind: 'warn', title: "Order of routes matters", text: "Routes are checked top to bottom. If `/tickets/{ticket_id}` comes before `/tickets/stats`, a request for `stats` is treated as a ticket ID and fails with 422. Declare fixed paths first." },
    { t: 'h', text: "Query parameters" },
    { t: 'p', text: "Any function parameter that is **not** in the path, and is a simple type, is read from the query string. A default value makes it optional." },
    { t: 'code', lang: 'python', title: "Filtering and paging", code: py`from typing import Annotated

from fastapi import FastAPI, Query

app = FastAPI()


@app.get("/tickets")
def list_tickets(
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
    offset: Annotated[int, Query(ge=0)] = 0,
    search: Annotated[str | None, Query(max_length=50)] = None,
    tag: Annotated[list[str] | None, Query()] = None,
):
    return {"limit": limit, "offset": offset, "search": search, "tag": tag}`, output: py`GET /tickets?limit=2&tag=vpn&tag=urgent

{"limit":2,"offset":0,"search":null,"tag":["vpn","urgent"]}`, notes: [
      { line: 10, text: "Annotated holds the type plus the rules. ge and le mean at least and at most" },
      { line: 12, text: "str or None with a default of None: the client may leave it out" },
      { line: 13, text: "A repeated key becomes a list. Query() is needed so it is not read as a body" },
    ] },
    { t: 'hand', text: "Always cap list endpoints. Without `le=100`, one curious person sends `limit=10000000` and your server spends a minute building a response nobody wanted." },
    { t: 'quiz', q: "In FastAPI, a function parameter `page: int = 1` does not appear in the route path. Where does FastAPI read it from?", options: ['The JSON body', 'A request header', 'A cookie', 'The query string'], answer: 3, why: "Simple types that are not part of the path are query parameters. The default makes it optional." },
    { t: 'h', text: "Request bodies with Pydantic" },
    { t: 'p', text: "For structured data you describe the shape once as a class. **Pydantic** is the library that checks incoming data against it." },
    { t: 'analogy', title: "A form with rules", text: "A Pydantic model is a paper form at a bank counter. Each box has a label, a type and rules. The clerk hands back an incomplete form before it ever reaches the back office." },
    { t: 'code', lang: 'python', title: 'schemas.py and a POST endpoint', code: py`from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict, Field, field_validator

app = FastAPI()


class TicketCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    title: str = Field(min_length=3, max_length=120)
    priority: int = Field(default=3, ge=1, le=5)
    tags: list[str] = Field(default_factory=list, max_length=5)
    due_in_days: int | None = None

    @field_validator("title")
    @classmethod
    def clean_title(cls, value: str) -> str:
        value = value.strip()
        if len(value) < 3:
            raise ValueError("title is too short once spaces are removed")
        return value


@app.post("/tickets", status_code=201)
def create_ticket(ticket: TicketCreate):
    return {"id": 3, **ticket.model_dump()}`, notes: [
      { line: 8, text: "Reject unknown fields, so a typo such as priorty fails loudly" },
      { line: 10, text: "No default means the field is required" },
      { line: 12, text: "default_factory builds a fresh list for each object" },
      { line: 15, text: "Custom rules that types and Field cannot express" },
      { line: 25, text: "A model type tells FastAPI to read the JSON body" },
      { line: 26, text: "model_dump turns the model back into a plain dict" },
    ] },
    { t: 'p', text: "Inside `create_ticket` you get a real object. `ticket.title` is a string, `ticket.priority` is an integer within range, and your editor can autocomplete both." },
    { t: 'code', lang: 'json', title: "What a bad request gets back (shortened)", code: py`{
  "detail": [
    {
      "type": "less_than_equal",
      "loc": ["body", "priority"],
      "msg": "Input should be less than or equal to 5",
      "input": 9
    }
  ]
}`, notes: [
      { line: 4, text: "A stable error type your frontend can check" },
      { line: 5, text: "loc says exactly where the problem is" },
    ] },
    { t: 'table', title: "How FastAPI decides where a parameter comes from", head: ['Your parameter', 'Read from'], rows: [
      ['Name appears in the path, such as `{ticket_id}`', 'Path'],
      ['Simple type (`int`, `str`, `bool`) not in the path', 'Query string'],
      ['A Pydantic model', 'JSON body'],
      ['`Annotated[str, Header()]`', 'Header (`x_request_id` matches `X-Request-Id`)'],
      ['`Annotated[str, Form()]` or `UploadFile`', 'Form data'],
    ] },
    { t: 'h', text: "Updates and the difference between missing and null" },
    { t: 'p', text: "For `PATCH`, every field is optional, and you must apply only what the client actually sent." },
    { t: 'code', lang: 'python', title: "Partial update", code: py`from pydantic import BaseModel


class TicketUpdate(BaseModel):
    title: str | None = None
    due_in_days: int | None = None


saved = {"title": "VPN is slow", "due_in_days": 4}
change = TicketUpdate.model_validate({"due_in_days": None})

print(change.model_dump())
print(change.model_dump(exclude_unset=True))
saved.update(change.model_dump(exclude_unset=True))
print(saved)`, output: py`{'title': None, 'due_in_days': None}
{'due_in_days': None}
{'title': 'VPN is slow', 'due_in_days': None}`, notes: [
      { line: 10, text: "The client sent only due_in_days, and set it to null on purpose" },
      { line: 12, text: "A full dump would wipe the title with None" },
      { line: 13, text: "exclude_unset keeps only the fields that were sent" },
    ] },
    { t: 'callout', kind: 'tip', title: "Strictness", text: "By default Pydantic converts sensible values, so `\"5\"` is accepted for an `int`. If you need exact JSON types, use `ConfigDict(strict=True)` on the model. Also send `Content-Type: application/json`: current FastAPI does not parse a body as JSON without it." },
    { t: 'hand', text: "`title: str | None = None` here means \"you may leave it out\". It also allows an explicit `null`. If null would break your database, check for it or reject it in a validator." },
    { t: 'h', text: "Nested data and headers" },
    { t: 'p', text: "Models can contain other models and lists of models, so a whole tree of JSON is checked in one go. Errors point to the exact spot, such as `body, contacts, 1, email`." },
    { t: 'code', lang: 'python', title: "A nested body plus a header", code: py`from typing import Annotated

from fastapi import FastAPI, Header
from pydantic import BaseModel, Field

app = FastAPI()


class Contact(BaseModel):
    name: str
    email: str


class Company(BaseModel):
    name: str
    contacts: list[Contact] = Field(min_length=1)


@app.post("/companies", status_code=201)
def create_company(
    company: Company,
    x_request_id: Annotated[str | None, Header()] = None,
):
    first = company.contacts[0]
    return {"name": company.name, "main_contact": first.name, "trace": x_request_id}`, notes: [
      { line: 16, text: "A list of models, and at least one is required" },
      { line: 22, text: "Underscores become hyphens: this reads the X-Request-Id header" },
      { line: 24, text: "Nested values are real objects, not dicts" },
    ] },
    { t: 'h3', text: 'Walkthrough: one request, field by field' },
    { t: 'p', text: "Send `POST /tickets` with the body `{\"title\": \"  VPN down  \", \"priority\": \"2\"}` to the model above and follow what happens to each field." },
    { t: 'table', title: 'From raw JSON to a TicketCreate object', head: ['Field', 'Arrives as', 'What Pydantic does', 'Your function sees'], rows: [
      ['`title`', '`"  VPN down  "`', 'Checks length, then your validator strips spaces', '`"VPN down"`'],
      ['`priority`', '`"2"` (text)', 'Converts to int, checks 1 to 5', '`2`'],
      ['`tags`', 'missing', 'Calls `default_factory`', '`[]`'],
      ['`due_in_days`', 'missing', 'Uses the default', '`None`'],
      ['`colour` (if sent)', '`"red"`', 'Rejected because of `extra="forbid"`', 'nothing: reply is 422']
    ] },
    { t: 'diagram', kind: 'tree', title: 'Reading an error location such as body, contacts, 1, email', root: { label: 'body', tone: 'violet', children: [
      { label: 'name' },
      { label: 'contacts', tone: 'cyan', children: [
        { label: '0', children: [{ label: 'name' }, { label: 'email' }] },
        { label: '1', tone: 'amber', children: [{ label: 'name' }, { label: 'email', tone: 'red' }] }
      ] }
    ] }, caption: 'The `loc` list is a path down the JSON tree. Positions in lists count from 0.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['422 with `"loc": ["body"]` and "Field required"', 'No body was sent, or fields are at the wrong level', 'Send JSON matching the model, with `Content-Type: application/json`'],
      ['422 with `"loc": ["query", "ticket"]`', 'A body parameter was typed as a simple type', 'Use a Pydantic model'],
      ['A PATCH wipes other fields', '`model_dump()` included the defaults', '`model_dump(exclude_unset=True)`'],
      ['A list parameter is read as a body', '`list[str]` without `Query()`', '`Annotated[list[str] | None, Query()]`']
    ] },
    { t: 'h', text: "Types that save you work" },
    { t: 'p', text: "Pydantic understands far more than `int` and `str`. Choosing a precise type is the cheapest validation there is: you write no checking code, the docs describe the format, and your function receives a ready-made Python object instead of a string you must parse." },
    { t: 'table', title: "Useful field types", head: ["Type", "Accepts", "You get"], rows: [
      ["`datetime`, `date`", "ISO text such as `2026-12-07T10:30:00Z`", "Real date objects"],
      ["`UUID`", "A UUID string", "`uuid.UUID`"],
      ["`Literal[\"open\", \"closed\"]`", "Only those exact values", "A `str`"],
      ["`Decimal`", "Exact decimal numbers, good for money", "`decimal.Decimal`"],
      ["`HttpUrl`", "A valid http or https address", "A URL object"],
      ["`EmailStr` (install `pydantic[email]`)", "A well formed email address", "A `str`"],
      ["`Annotated[int, Field(gt=0)]`", "Positive integers", "An `int`"],
    ] },
    { t: 'quiz', q: "A PATCH body model has all fields optional. How do you update only what the client sent?", options: ['`model_dump(exclude_unset=True)`', '`model_dump()` and save everything', 'Compare each field with an empty string', 'Use GET instead'], answer: 0, why: "`exclude_unset` drops fields that kept their default because they were not in the request, while keeping an explicit null." },
    { t: 'qa', title: "Interview round", items: [
      { q: "What does Pydantic do in a FastAPI app?", a: "It parses and validates input against typed models, converts values, produces detailed errors, serialises output and supplies the JSON schema used in the docs." },
      { q: "Why does `/users/me` sometimes return a validation error?", a: "A route such as `/users/{user_id}` with an integer type was declared first, so `me` is matched as the ID. Declare the fixed route before the parameterised one." },
      { q: "Why keep separate models for create, update and output?", a: "They have different rules. A client must not set the ID or owner on create, every field is optional on update, and output must not expose internal fields such as a password hash." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Create a `Booking` model with `room` (`Literal[\"small\", \"large\"]`), `start` (`date`) and `nights` (int from 1 to 14), and a `POST /bookings` endpoint. Correct behaviour in `/docs`: a valid body returns 201, while `nights: 0`, `room: \"huge\"` and `start: \"tomorrow\"` each return 422 naming that field." },
    { t: 'keypoints', items: [
      "Path says which thing, query adjusts the request, body carries content.",
      "Type hints convert and validate. Invalid input gets a 422 before your code runs.",
      "Use `Annotated` with `Query`, `Path` or `Field` to add limits.",
      "Pydantic models describe request bodies. Use `extra=\"forbid\"` to catch typos.",
      "For PATCH, use `model_dump(exclude_unset=True)`.",
    ] },
  ],
};

const errors = {
  id: 'errors-and-response-models', title: 'Errors and Response Models', minutes: 16, part: 'Part 1 · Web Foundations',
  summary: "Fail clearly with the right status code, and control exactly which fields leave your server.",
  blocks: [
    { t: 'h', text: "An API is judged by its failures" },
    { t: 'p', text: "The happy path is easy. The person integrating your API spends most of their time on what happens when something goes wrong. A good error has the **right status code**, a **message a human understands** and a **stable shape** that code can read." },
    { t: 'diagram', kind: 'flow', title: "Where a request can fail", steps: [
      { label: 'Routing', sub: '404 or 405', tone: 'gray' },
      { label: 'Validation', sub: '422', tone: 'amber' },
      { label: 'Your checks', sub: '401, 403, 404, 409', tone: 'violet' },
      { label: 'Crash', sub: '500', tone: 'red' },
      { label: 'Success', sub: '200, 201, 204', tone: 'green' },
    ] },
    { t: 'h', text: "Raise HTTPException" },
    { t: 'code', lang: 'python', title: "Not found and conflict", code: py`from fastapi import FastAPI, HTTPException, status

app = FastAPI()
tickets = {1: {"id": 1, "title": "Printer offline", "open": True}}


@app.post("/tickets/{ticket_id}/close")
def close_ticket(ticket_id: int):
    ticket = tickets.get(ticket_id)
    if ticket is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Ticket not found")
    if not ticket["open"]:
        raise HTTPException(status.HTTP_409_CONFLICT, "Ticket is already closed")
    ticket["open"] = False
    return ticket`, output: py`First call:   200 {"id":1,"title":"Printer offline","open":false}
Second call:  409 {"detail":"Ticket is already closed"}`, notes: [
      { line: 11, text: "raise stops the function at once. FastAPI turns it into a response" },
      { line: 13, text: "409: the request is well formed but clashes with the current state" },
    ] },
    { t: 'callout', kind: 'mistake', title: "Returning errors with status 200", text: "`return {\"error\": \"not found\"}` sends **200 OK**. Clients, monitoring tools and retry logic all believe it worked. Raise an exception with a real status code instead." },
    { t: 'h', text: "Your own exceptions, one handler" },
    { t: 'p', text: "Business logic should not know about HTTP. Raise a plain Python exception there and translate it in one place." },
    { t: 'code', lang: 'python', title: "A custom exception handler", code: py`import logging

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

app = FastAPI()
log = logging.getLogger("helpdesk")


class QuotaExceeded(Exception):
    def __init__(self, limit: int):
        self.limit = limit


@app.exception_handler(QuotaExceeded)
def quota_handler(request: Request, exc: QuotaExceeded):
    log.warning("quota hit on %s", request.url.path)
    return JSONResponse(
        status_code=429,
        content={"code": "quota_exceeded", "detail": f"Daily limit is {exc.limit}"},
        headers={"Retry-After": "3600"},
    )


@app.post("/summaries")
def create_summary():
    raise QuotaExceeded(limit=50)`, notes: [
      { line: 10, text: "An ordinary exception. It knows nothing about the web" },
      { line: 15, text: "Any endpoint that raises it ends up here" },
      { line: 20, text: "A short machine-readable code plus a human sentence" },
      { line: 21, text: "Tells a well-behaved client when to try again" },
    ] },
    { t: 'hand', text: "Never send a traceback or a database error message to the client. It helps attackers and confuses users. **Log the detail, return the summary.** FastAPI already hides unexpected exceptions behind a plain 500." },
    { t: 'h', text: "Response models: control what leaves" },
    { t: 'p', text: "Your stored data often contains things the caller must never see. A **response model** is a filter on the way out. FastAPI validates your return value against it and drops every field the model does not declare." },
    { t: 'code', lang: 'python', title: "Input and output are different models", code: py`from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()


class UserCreate(BaseModel):
    email: str
    password: str = Field(min_length=10)


class UserOut(BaseModel):
    id: int
    email: str


@app.post("/users", status_code=201)
def register(user: UserCreate) -> UserOut:
    record = {"id": 1, "email": user.email, "password_hash": "$argon2id$..."}
    return record`, output: py`201 {"id":1,"email":"meera@example.com"}`, notes: [
      { line: 12, text: "The public view of a user: no password fields at all" },
      { line: 18, text: "The return annotation is the response model" },
      { line: 20, text: "The record has a hash, but it is filtered out" },
    ] },
    { t: 'diagram', kind: 'flow', title: "The filter in both directions", steps: [
      { label: 'Client JSON', tone: 'gray' },
      { label: 'UserCreate', sub: 'validate input', tone: 'violet' },
      { label: 'Your function', sub: 'full record', tone: 'cyan' },
      { label: 'UserOut', sub: 'keep only public fields', tone: 'amber' },
      { label: 'Response', tone: 'green' },
    ] },
    { t: 'p', text: "If your function returns something that is not a `UserOut`, such as a dict or a database object, and your editor complains about the annotation, write it as `@app.post(\"/users\", response_model=UserOut)` instead. Both filter the output. If the data **cannot** satisfy the model, for example `id` is missing, the client gets a 500, because that is a bug on your side." },
    { t: 'table', title: "Status codes in FastAPI", head: ['Need', 'How'], rows: [
      ['Default success code for a route', '`@app.post(..., status_code=201)`'],
      ['Success with no body', '`status_code=204` and return nothing'],
      ['Expected failure', '`raise HTTPException(404, \"...\")`'],
      ['Failure needing headers', '`HTTPException(401, \"...\", headers={...})`'],
      ['One of several success codes', 'Take `response: Response` and set `response.status_code`'],
      ['Document extra error codes', '`responses={404: {\"description\": \"Not found\"}}`'],
    ] },
    { t: 'quiz', q: "An endpoint has response model `ProfileOut(name: str)`, and the function returns `{'name': 'Ravi', 'api_key': 'sk-123'}`. What does the client receive?", options: ['Both fields', 'A 500 error because of the extra field', 'Only the name field', 'An empty body'], answer: 2, why: "The response model is an allow-list. Fields that it does not declare are removed from the output." },
    { t: 'h', text: "Lists, pages and a consistent shape" },
    { t: 'p', text: "Return a list inside an object, not as a bare array. Later you can add `total` or `next_offset` without breaking any client." },
    { t: 'code', lang: 'python', title: "A page wrapper", code: py`from pydantic import BaseModel


class TicketOut(BaseModel):
    id: int
    title: str


class TicketPage(BaseModel):
    items: list[TicketOut]
    total: int
    next_offset: int | None = None`, notes: [
      { line: 10, text: "Nested models are validated and documented too" },
      { line: 12, text: "None tells the client there are no more pages" },
    ] },
    { t: 'callout', kind: 'interview', title: "A question you will get", text: "\"How do you stop sensitive fields leaking from an API?\" Answer: separate output models listing only public fields, declared as the response model, plus a test that asserts the secret field is absent. An allow-list is safer than remembering to delete keys." },
    { t: 'analogy', title: "The mail room", text: "A response model is a mail room that only posts the pages on its checklist. Even if someone leaves a salary sheet in the envelope tray, it does not go out." },
    { t: 'h3', text: 'Walkthrough: three calls to the close endpoint' },
    { t: 'table', title: 'POST /tickets/{id}/close, starting with ticket 1 open', head: ['Call', 'Line that decides', 'Status', 'Body'], rows: [
      ['`/tickets/1/close`', 'Both checks pass', '200', '`{"id": 1, "title": "Printer offline", "open": false}`'],
      ['`/tickets/1/close` again', '`not ticket["open"]`', '409', '`{"detail": "Ticket is already closed"}`'],
      ['`/tickets/9/close`', '`ticket is None`', '404', '`{"detail": "Ticket not found"}`']
    ] },
    { t: 'p', text: "Note that `raise` ends the function at once, like `return`, so no `else` is needed after it." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['Client says "it succeeded" but nothing happened', 'The error was returned with status 200', '`raise HTTPException`'],
      ['500 with `ResponseValidationError` in the log', 'Your data does not fit the response model', 'Fix the data or the model'],
      ['A field is missing from the reply', 'It is not declared on the response model', 'Add it, if it is safe to show'],
      ['A custom handler never runs', 'The exception was caught earlier by a broad `except`', 'Let it travel up, or `raise` it again']
    ] },
    { t: 'h', text: "Reshaping validation errors" },
    { t: 'p', text: "FastAPI's 422 body is detailed. If your company has one agreed error format, override the handler for `RequestValidationError` so that validation failures look like all your other errors." },
    { t: 'code', lang: 'python', title: "One error shape everywhere", code: py`from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

app = FastAPI()


@app.exception_handler(RequestValidationError)
def validation_handler(request: Request, exc: RequestValidationError):
    fields = {
        ".".join(str(part) for part in error["loc"][1:]): error["msg"]
        for error in exc.errors()
    }
    return JSONResponse(
        status_code=422,
        content={"code": "invalid_input", "fields": fields},
    )`, notes: [
      { line: 8, text: "Replaces the built-in handler for bad input" },
      { line: 11, text: "Drop the first part (body, query) and join the rest as a field name" },
      { line: 16, text: "A frontend can show each message next to its form field" },
    ] },
    { t: 'hand', text: "Decide the error shape **early**. Changing it after a frontend and two partners depend on it is a slow, painful meeting." },
    { t: 'h', text: "Errors your caller can act on" },
    { t: 'p', text: "Before you ship an endpoint, read each error as the person on the other side. Can they tell whether to fix their request, log in again, wait and retry, or contact you? If the answer is unclear, the status code or message needs work. A request ID in the response also turns a vague complaint into something you can find in your logs." },
    { t: 'table', title: "What the client should do next", head: ["Status", "Client action", "Retry as is?"], rows: [
      ["400, 422", "Fix the data it sent", "No"],
      ["401", "Log in or refresh the token", "After getting a new token"],
      ["403", "Ask for access; retrying will not help", "No"],
      ["404", "Check the ID or address", "No"],
      ["409", "Reload the current state, then decide", "Not without a change"],
      ["429", "Slow down and respect `Retry-After`", "Yes, later"],
      ["500, 502, 503, 504", "Wait and retry if the action is safe to repeat", "With care, using backoff"],
    ] },
    { t: 'quiz', q: "Someone tries to register with an email that already exists. Which response is best?", options: ['200 with `ok: false`', '409 Conflict with a clear message', '500 Internal Server Error', '204 No Content'], answer: 1, why: "The request is valid in shape but clashes with existing data. That is what 409 describes." },
    { t: 'qa', title: "Interview round", items: [
      { q: "Difference between 400, 422 and 409?", a: "400 is a general malformed or unacceptable request. 422 means the syntax is fine but the content fails validation; FastAPI uses it automatically. 409 means the request conflicts with the current state of the resource." },
      { q: "How do you handle errors consistently across many endpoints?", a: "Raise domain exceptions in the business layer and register exception handlers that map each one to a status code and a fixed JSON shape. Log details server side." },
      { q: "What happens if the returned data does not match the response model?", a: "FastAPI raises a server-side validation error and the client gets a 500. It is treated as a bug in the API, not a client mistake." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add `POST /users` that keeps users in a dict and answers **409** when the email is already used. Return a `UserOut`. Correct behaviour: first call 201 with only `id` and `email`; the same email again gives 409; a 5 character password gives 422." },
    { t: 'keypoints', items: [
      "Use real status codes. Never report failure with 200.",
      "`raise HTTPException` for expected errors; custom handlers for domain exceptions.",
      "Log full details on the server and return a short safe message.",
      "Response models filter output, so secrets stay inside.",
      "Wrap lists in an object so the response can grow.",
    ] },
  ],
};

const asyncLecture = {
  id: 'async-in-fastapi', title: 'Async: Waiting Without Blocking', minutes: 16, part: 'Part 2 · Real APIs',
  summary: "What async def really does, when to use plain def, and the one mistake that freezes a whole server.",
  blocks: [
    { t: 'h', text: "Most of a web request is waiting" },
    { t: 'p', text: "A typical endpoint asks a database something, calls another service, perhaps calls a language model. During those calls your CPU does nothing. It is waiting for bytes to arrive. A model reply can take many seconds, which is an eternity for a server." },
    { t: 'p', text: "**Asynchronous** code lets one thread start a slow operation, set it aside and serve someone else until the answer is ready. This is **concurrency**: many tasks in progress at once. It is not **parallelism**, where several CPU cores compute at the same instant." },
    { t: 'analogy', title: "One cook, many pots", text: "A good cook does not stand watching rice boil. They start it, chop vegetables, check the oven and come back when the timer rings. One person, many dishes in progress. But if that cook spends ten minutes hand-kneading dough without looking up, every pot burns." },
    { t: 'h', text: "The words: coroutine, await, event loop" },
    { t: 'code', lang: 'python', title: 'waiting.py: standard library only', code: py`import asyncio
import time


async def call_service(name: str, seconds: float) -> str:
    await asyncio.sleep(seconds)
    return f"{name} done"


async def main():
    start = time.perf_counter()
    first = await call_service("db", 1)
    second = await call_service("model", 1)
    print(first, second, f"{time.perf_counter() - start:.1f}s")

    start = time.perf_counter()
    results = await asyncio.gather(
        call_service("db", 1),
        call_service("model", 1),
    )
    print(results, f"{time.perf_counter() - start:.1f}s")


asyncio.run(main())`, output: py`db done model done 2.0s
['db done', 'model done'] 1.0s`, notes: [
      { line: 5, text: "async def makes a coroutine function. Calling it does not run it yet" },
      { line: 6, text: "await pauses here and hands control back to the event loop" },
      { line: 12, text: "One after the other: the waits add up" },
      { line: 17, text: "gather runs both together: the total is the longest wait" },
      { line: 24, text: "Starts the event loop. FastAPI's server does this for you" },
    ] },
    { t: 'diagram', kind: 'seq', title: "One event loop, two requests", actors: ['Request A', 'Event loop', 'Request B'], messages: [
      { from: 0, to: 1, text: "await model call (pause A)" },
      { from: 2, to: 1, text: "arrives, starts running" },
      { from: 2, to: 1, text: "await database (pause B)" },
      { from: 1, to: 2, text: "database answered, resume B", dashed: true },
      { from: 1, to: 0, text: "model answered, resume A", dashed: true },
    ] },
    { t: 'p', text: "The **event loop** is a scheduler with a simple rule: run one task until it reaches an `await` that has to wait, then pick another task that is ready. A task is never interrupted halfway through ordinary code. It must give up control itself." },
    { t: 'hand', text: "That rule is the whole secret. `await` is where your function says \"I am waiting, someone else can go\". No `await`, no sharing." },
    { t: 'h', text: "async def or def in FastAPI?" },
    { t: 'p', text: "FastAPI accepts both. An `async def` endpoint runs **on the event loop**. A plain `def` endpoint runs in a **thread pool**, a small group of worker threads, so a blocking call there does not freeze the loop." },
    { t: 'code', lang: 'python', title: "Three endpoints, one of them dangerous", code: py`import asyncio
import time

from fastapi import FastAPI

app = FastAPI()


@app.get("/good-async")
async def good_async():
    await asyncio.sleep(2)
    return {"ok": True}


@app.get("/good-sync")
def good_sync():
    time.sleep(2)
    return {"ok": True}


@app.get("/bad")
async def bad():
    time.sleep(2)
    return {"ok": True}`, notes: [
      { line: 11, text: "Awaitable wait: other requests are served meanwhile" },
      { line: 17, text: "Blocking, but in a worker thread, so the loop stays free" },
      { line: 23, text: "Blocking on the event loop. Every other request waits two seconds" },
    ] },
    { t: 'callout', kind: 'mistake', title: "The freeze", text: "`async def` does not make blocking code non-blocking. `time.sleep`, `requests.get`, a synchronous database driver or a heavy loop inside `async def` stops **everything**, including your health check. If a library has no async version, use plain `def`." },
    { t: 'table', title: "Choosing", head: ['Your endpoint does', 'Write', 'Why'], rows: [
      ['Calls an async library (`httpx2`, `httpx`, `AsyncAnthropic`, async SQLAlchemy)', '`async def` and `await`', 'The loop can serve others while waiting'],
      ['Calls a blocking library', '`def`', 'Runs in the thread pool'],
      ['Only quick pure Python', 'Either', 'It finishes almost instantly'],
      ['Heavy CPU work (image processing, local model inference)', 'Move it to a worker process', 'Neither threads nor async add CPU power for pure Python code'],
    ] },
    { t: 'quiz', q: "An `async def` endpoint calls `requests.get()` to a service that takes 10 seconds. What happens to other requests on that worker?", options: ['They wait, because the blocking call holds the event loop', 'They run normally, because the function is async', 'They are automatically moved to another thread', 'They fail with a 404'], answer: 0, why: "Only an `await` gives control back. A blocking call inside a coroutine freezes the loop until it returns." },
    { t: 'h', text: "Calling a blocking function from async code" },
    { t: 'code', lang: 'python', title: "Push it to a thread, and set a time limit", code: py`import asyncio
import time


def read_legacy_report(report_id: int) -> str:
    time.sleep(1)
    return f"report {report_id}"


async def main():
    async with asyncio.timeout(5):
        reports = await asyncio.gather(
            asyncio.to_thread(read_legacy_report, 1),
            asyncio.to_thread(read_legacy_report, 2),
        )
    print(reports)


asyncio.run(main())`, output: py`['report 1', 'report 2']`, notes: [
      { line: 5, text: "An old function you cannot rewrite" },
      { line: 11, text: "If the block takes more than 5 seconds, TimeoutError is raised" },
      { line: 13, text: "to_thread runs it off the loop and gives you something to await" },
    ] },
    { t: 'hand', text: "Put a timeout on every call to something you do not control. Without one, a stuck partner service quietly collects your requests until nothing else gets through." },
    { t: 'h', text: "Fan out, but politely" },
    { t: 'p', text: "Running 500 calls with `gather` at once will hit rate limits and memory. An `asyncio.Semaphore` limits how many are in flight." },
    { t: 'code', lang: 'python', title: "At most five at a time", code: py`import asyncio

limit = asyncio.Semaphore(5)


async def score(ticket_id: int) -> int:
    async with limit:
        await asyncio.sleep(0.2)
        return ticket_id * 10


async def main():
    async with asyncio.TaskGroup() as group:
        tasks = [group.create_task(score(i)) for i in range(20)]
    print(sum(task.result() for task in tasks))


asyncio.run(main())`, output: py`1900`, notes: [
      { line: 3, text: "Five permits shared by all tasks" },
      { line: 7, text: "Take a permit, or wait for one" },
      { line: 13, text: "TaskGroup waits for all tasks and cancels the rest if one fails" },
    ] },
    { t: 'diagram', kind: 'cells', title: "20 jobs, 5 at a time, 0.2 seconds each", rows: [
      { label: 'wave', cells: [1, 2, 3, 4], highlight: [0] },
      { label: 'jobs', cells: ['0-4', '5-9', '10-14', '15-19'] },
      { label: 'time', cells: ['0.2s', '0.4s', '0.6s', '0.8s'] },
    ] },
    { t: 'table', title: "gather or TaskGroup", head: ['', '`asyncio.gather`', '`asyncio.TaskGroup`'], rows: [
      ['Results', 'Returned as a list, in order', 'Read from each task'],
      ['If one fails', 'Error is raised, others keep running', 'Others are cancelled'],
      ['Good for', 'Short independent calls', 'Work that should succeed or stop together'],
    ] },
    { t: 'h', text: "Calling another API without blocking" },
    { t: 'p', text: "The most common real use is calling two or three services for one response. Use an async HTTP client, run the calls together and decide what happens if the optional one fails." },
    { t: 'code', lang: 'python', title: "A dashboard that survives a slow partner", code: py`import asyncio

import httpx2
from fastapi import FastAPI

app = FastAPI()


async def fetch_json(client: httpx2.AsyncClient, url: str):
    try:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()
    except httpx2.HTTPError:
        return None


@app.get("/dashboard")
async def dashboard():
    async with httpx2.AsyncClient(timeout=3) as client:
        orders, news = await asyncio.gather(
            fetch_json(client, "https://api.example.com/orders"),
            fetch_json(client, "https://api.example.com/news"),
        )
    return {"orders": orders, "news": news}`, notes: [
      { line: 12, text: "Turns 4xx and 5xx replies into exceptions" },
      { line: 14, text: "Covers timeouts, connection errors and bad statuses" },
      { line: 20, text: "Three seconds is the longest a partner may hold you up" },
      { line: 25, text: "A missing section is better than a broken page, if the data is optional" },
    ] },
    { t: 'h3', text: 'Walkthrough: two requests that each wait 2 seconds' },
    { t: 'table', title: 'When does the second caller get an answer?', head: ['Endpoint', 'Where it runs', 'What request 2 does meanwhile', 'Request 2 finishes at about'], rows: [
      ['`/good-async` (`await asyncio.sleep`)', 'Event loop', 'Starts at once; request 1 stepped aside', '2 s'],
      ['`/good-sync` (`def`, `time.sleep`)', 'A worker thread each', 'Starts at once on another thread', '2 s'],
      ['`/bad` (`async def`, `time.sleep`)', 'Event loop', 'Waits: the loop is stuck in request 1', '4 s']
    ] },
    { t: 'p', text: "The thread pool is not endless (40 threads by default). If many `def` endpoints are stuck waiting, new ones queue behind them, which is one more reason to set timeouts." },
    { t: 'h', text: "Finding the blocking call" },
    { t: 'p', text: "A blocked event loop has a tell-tale sign: everything gets slow together, even endpoints that do nothing. Test it by calling `/health` while your suspect endpoint is running. If health hangs too, something on the loop is not awaiting. Starting Python with the environment variable `PYTHONASYNCIODEBUG=1` also makes asyncio warn about steps that run for too long." },
    { t: 'table', title: "Blocking calls and their async friends", head: ["Blocks the loop", "Use inside `async def`"], rows: [
      ["`time.sleep(1)`", "`await asyncio.sleep(1)`"],
      ["`requests.get(url)`", "`await client.get(url)` with an async HTTP client"],
      ["A synchronous database session", "`AsyncSession`, or make the endpoint `def`"],
      ["`Anthropic()` client", "`AsyncAnthropic()` client"],
      ["Reading a huge file with `open`", "`await asyncio.to_thread(...)`"],
      ["A long number-crunching loop", "A separate worker process"],
    ] },
    { t: 'quiz', q: "Three independent calls each take 2 seconds. You await them with `asyncio.gather`. Roughly how long does it take?", options: ['6 seconds', '4 seconds', '2 seconds', '0 seconds'], answer: 2, why: "The waits overlap, so the total is about the longest single call." },
    { t: 'qa', title: "Interview round", items: [
      { q: "Concurrency versus parallelism?", a: "Concurrency is making progress on many tasks by switching between them, ideal for waiting on I/O. Parallelism is executing at the same instant on several cores, needed for CPU-heavy work." },
      { q: "How does FastAPI run a `def` endpoint?", a: "In a thread pool, and it awaits the result. That keeps the event loop free, though the pool has a limited size." },
      { q: "When would async not help?", a: "When the work is CPU bound, or the libraries are blocking. Async only helps when there are awaitable waits." },
      { q: "How do you protect a service that calls a slow third party?", a: "Set timeouts, limit concurrency with a semaphore or connection pool, retry only safe operations with backoff, and return a clear error or fallback." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Run the three endpoints, then fire two requests together: `for i in 1 2; do curl -s -w ' %{time_total}s\\n' http://127.0.0.1:8000/bad & done; wait`. A correct experiment shows about 2 s and 4 s for `/bad`, and about 2 s twice for `/good-async`. (Browsers may queue identical requests, so use curl.)" },
    { t: 'keypoints', items: [
      "Async lets one thread wait on many things at once.",
      "`await` is the only point where a task gives up control.",
      "Never run blocking calls inside `async def`. Use `def` or `asyncio.to_thread`.",
      "Use `gather` or `TaskGroup` to overlap independent waits.",
      "Set timeouts and limit how many calls run at once.",
    ] },
  ],
};

const database = {
  id: 'database-sqlalchemy-migrations', title: 'Databases with SQLAlchemy and Alembic', minutes: 20, part: 'Part 2 · Real APIs',
  summary: "Map classes to tables, give each request its own session, and change the schema safely with migrations.",
  blocks: [
    { t: 'h', text: "Data that survives a restart" },
    { t: 'p', text: "A **relational database** stores data in tables of rows and columns, and you query it with SQL. An **ORM** (object relational mapper) lets you work with Python classes and objects while it writes the SQL. **SQLAlchemy** is the most widely used one outside Django." },
    { t: 'p', text: "We start with **SQLite**, a database in a single file that comes with Python. Production apps usually use **PostgreSQL**. With an ORM, most of your code stays the same and the connection URL changes." },
    { t: 'diagram', kind: 'layers', title: "From your endpoint to the disk", layers: [
      { label: 'Endpoint', sub: 'works with Python objects', tone: 'green' },
      { label: 'Session', sub: 'tracks changes, one unit of work', tone: 'cyan' },
      { label: 'Engine and connection pool', sub: 'reuses open connections', tone: 'violet' },
      { label: 'Driver', sub: 'sqlite3, or psycopg for PostgreSQL', tone: 'amber' },
      { label: 'Database', sub: 'tables on disk', tone: 'gray' },
    ] },
    { t: 'code', lang: 'bash', title: "Install", code: py`pip install sqlalchemy alembic
# for PostgreSQL, add the psycopg 3 driver
pip install "psycopg[binary]"`, notes: [
      { line: 3, text: "SQLAlchemy 2.1 uses psycopg 3 by default for postgresql:// URLs" },
    ] },
    { t: 'h', text: "Describe tables as classes" },
    { t: 'code', lang: 'python', title: 'app/db.py', code: py`from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

engine = create_engine(
    "sqlite:///helpdesk.db",
    connect_args={"check_same_thread": False},
)
SessionLocal = sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


def get_session():
    with SessionLocal() as session:
        yield session`, notes: [
      { line: 4, text: "One engine for the whole app. It owns the connection pool" },
      { line: 6, text: "Needed for SQLite only, because requests run on different threads" },
      { line: 8, text: "Objects stay readable after commit" },
      { line: 17, text: "yield hands the session to the request, then the with block closes it" },
    ] },
    { t: 'code', lang: 'python', title: 'app/models.py', code: py`from datetime import datetime

from sqlalchemy import ForeignKey, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(254), unique=True, index=True)
    password_hash: Mapped[str]

    tickets: Mapped[list["Ticket"]] = relationship(back_populates="owner")


class Ticket(Base):
    __tablename__ = "tickets"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(120))
    is_open: Mapped[bool] = mapped_column(default=True)
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)

    owner: Mapped[User] = relationship(back_populates="tickets")`, notes: [
      { line: 13, text: "unique is enforced by the database, which is the only safe place" },
      { line: 14, text: "The type hint alone creates a NOT NULL text column" },
      { line: 16, text: "A Python-side link: user.tickets gives that user's tickets" },
      { line: 25, text: "The database fills in the time" },
      { line: 26, text: "A foreign key: this value must match a real user" },
    ] },
    { t: 'hand', text: "Two kinds of model now live in your project. **SQLAlchemy models** describe tables. **Pydantic schemas** describe what goes in and out of the API. Keeping them apart feels repetitive until the day it stops a password hash from leaking." },
    { t: 'h', text: "Sessions through dependency injection" },
    { t: 'p', text: "A **dependency** is a function FastAPI runs before your endpoint, passing its result in. You declare it with `Depends`. This keeps setup such as opening a session out of every endpoint, and lets tests swap it." },
    { t: 'code', lang: 'python', title: 'app/main.py: create and list', code: py`from typing import Annotated

from fastapi import Depends, FastAPI
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_session
from app.models import Ticket

app = FastAPI()
SessionDep = Annotated[Session, Depends(get_session)]


class TicketIn(BaseModel):
    title: str


class TicketOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    is_open: bool


@app.post("/tickets", status_code=201, response_model=TicketOut)
def create_ticket(data: TicketIn, session: SessionDep):
    ticket = Ticket(title=data.title, owner_id=1)
    session.add(ticket)
    session.commit()
    return ticket


@app.get("/tickets", response_model=list[TicketOut])
def list_tickets(session: SessionDep, limit: int = 20):
    query = select(Ticket).order_by(Ticket.id.desc()).limit(min(limit, 100))
    return session.scalars(query).all()`, notes: [
      { line: 12, text: "A reusable type: any parameter of this type gets a fresh session" },
      { line: 20, text: "Lets Pydantic read attributes from a database object" },
      { line: 28, text: "The owner is fixed for now. The auth lecture uses the logged-in user" },
      { line: 30, text: "Nothing is permanent until commit" },
      { line: 37, text: "select builds the query; values are sent separately from the SQL text" },
    ] },
    { t: 'table', title: "Everyday operations", head: ['Task', 'Code'], rows: [
      ['Get by primary key', '`session.get(Ticket, 7)`, returns `None` if missing'],
      ['Filter', '`select(Ticket).where(Ticket.is_open)`'],
      ['First or nothing', '`session.scalars(query).first()`'],
      ['Update', 'Change an attribute, then `session.commit()`'],
      ['Delete', '`session.delete(ticket)`, then commit'],
      ['Undo after an error', '`session.rollback()`'],
    ] },
    { t: 'callout', kind: 'warn', title: "SQL injection", text: "Never build SQL by gluing user text into a string with f-strings. The ORM sends values as **parameters**. If you write raw SQL, use `text(\"... WHERE email = :email\")` and pass the value separately." },
    { t: 'quiz', q: "Why should each web request get its own SQLAlchemy session?", options: ['A session tracks one unit of work and is not safe to share between concurrent requests', 'Sessions are the same as tables', 'It makes queries run in parallel automatically', 'The database allows only one session per day'], answer: 0, why: "A session holds pending changes and a transaction. Sharing it mixes up different users' work." },
    { t: 'analogy', title: 'A shopping basket', text: "A session is a shopping basket. `add` puts things in the basket. Nothing is paid for yet. `commit` goes through the till: everything is recorded together, or the payment fails and nothing is. `rollback` empties the basket. Closing the session returns the basket to the stack for the next customer." },
    { t: 'h3', text: 'Walkthrough: what happens on session.add and commit' },
    { t: 'diagram', kind: 'flow', title: 'The life of one new Ticket object', steps: [
      { label: 'Ticket(...)', sub: 'plain object, no id', tone: 'gray' },
      { label: 'session.add', sub: 'pending, nothing sent', tone: 'violet' },
      { label: 'flush', sub: 'INSERT runs, id assigned', tone: 'amber' },
      { label: 'commit', sub: 'change made permanent', tone: 'green' }
    ], caption: '`commit` flushes first. A query in the same session also flushes by default, so you can read your own pending rows.' },
    { t: 'code', lang: 'sql', title: 'The SQL SQLAlchemy writes for you (shortened)', code: py`INSERT INTO tickets (title, is_open, owner_id) VALUES (?, ?, ?) RETURNING id, created_at;

SELECT tickets.id, tickets.title, tickets.is_open, tickets.created_at, tickets.owner_id
FROM tickets ORDER BY tickets.id DESC LIMIT ?;`, notes: [
      { line: 1, text: 'The ? marks are parameters: values travel separately from the SQL text' }
    ] },
    { t: 'p', text: "To watch the real statements, pass `echo=True` to `create_engine`. Do this early and often: it is the fastest way to understand an ORM and to catch N+1 queries." },
    { t: 'table', title: 'N+1 in numbers, for 50 tickets with different owners', head: ['Loading style', 'Queries', 'What they fetch'], rows: [
      ['Default (lazy)', '1 + 50', 'The list, then one owner each time you touch `ticket.owner`'],
      ['`selectinload`', '2', 'The list, then all owners with `WHERE id IN (...)`'],
      ['`joinedload`', '1', 'One join returning ticket and owner columns together']
    ] },
    { t: 'h', text: "The N+1 query problem" },
    { t: 'p', text: "Load 50 tickets, then read `ticket.owner.email` for each, and the ORM may run 1 query for the list plus 50 more. It is invisible on your laptop and painful in production. Ask for related rows up front." },
    { t: 'code', lang: 'python', title: "Load owners in one extra query", code: py`from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.models import Ticket

query = select(Ticket).options(selectinload(Ticket.owner)).limit(50)`, notes: [
      { line: 6, text: "Two queries in total, no matter how many tickets" },
    ] },
    { t: 'h', text: "Migrations with Alembic" },
    { t: 'p', text: "Your models will change. `Base.metadata.create_all(engine)` creates missing tables but never alters existing ones. A **migration** is a small versioned script that changes the schema, committed to Git beside your code." },
    { t: 'diagram', kind: 'flow', title: "The migration loop", steps: [
      { label: 'Edit models', tone: 'violet' },
      { label: 'Autogenerate', sub: 'Alembic compares models with the database', tone: 'cyan' },
      { label: 'Review the script', sub: 'you, carefully', tone: 'amber' },
      { label: 'Upgrade', sub: 'apply it', tone: 'green' },
    ] },
    { t: 'code', lang: 'bash', title: "Alembic commands", code: py`alembic init migrations
# in migrations/env.py:  from app.models import Base
#                        target_metadata = Base.metadata
# in alembic.ini:        sqlalchemy.url = sqlite:///helpdesk.db
alembic revision --autogenerate -m "create users and tickets"
alembic upgrade head
alembic downgrade -1`, notes: [
      { line: 2, text: "Without this, autogenerate cannot see your tables" },
      { line: 5, text: "Writes a new script with upgrade and downgrade functions" },
      { line: 6, text: "head means the newest revision" },
      { line: 7, text: "Step back one revision" },
    ] },
    { t: 'hand', text: "Always open the generated file. A **renamed column** looks to Alembic like one column dropped and another added, and running that deletes the data." },
    { t: 'callout', kind: 'tip', title: "Async databases", text: "SQLAlchemy also has `create_async_engine` and `AsyncSession` (install `sqlalchemy[asyncio]` and an async driver). Plain sessions inside `def` endpoints are a perfectly good start. Do not use a blocking session inside `async def`." },
    { t: 'h', text: "Transactions and constraint errors" },
    { t: 'p', text: "A **transaction** is a group of changes that succeed or fail together. A session starts one automatically, and `commit` finishes it. If creating a ticket also writes an audit row, add both and commit **once**, so you never get one without the other." },
    { t: 'code', lang: 'python', title: "Handle a duplicate cleanly", code: py`from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models import User


def create_user(session: Session, email: str, password_hash: str) -> User:
    user = User(email=email.strip().lower(), password_hash=password_hash)
    session.add(user)
    try:
        session.commit()
    except IntegrityError:
        session.rollback()
        raise HTTPException(409, "Email is already registered")
    return user`, notes: [
      { line: 9, text: "Normalise first, or the same address in capitals becomes a second account" },
      { line: 13, text: "The unique constraint is the referee, even under simultaneous requests" },
      { line: 14, text: "A failed transaction must be rolled back before the session is used again" },
    ] },
    { t: 'h', text: "Choosing indexes and column rules" },
    { t: 'p', text: "An **index** is like the index of a book: the database can jump to matching rows instead of reading every one. Add them to columns you often filter or join on. They are not free, since every insert and update must maintain them. Rules such as NOT NULL, unique and foreign keys belong in the database too, because scripts and other services may write to the same tables without going through your API." },
    { t: 'table', title: "Which rule goes where", head: ["You want", "Use"], rows: [
      ["No two users with one email", "`unique=True`"],
      ["Fast lookup of a user's tickets", "`index=True` on `owner_id`"],
      ["A value must always exist", "A non-optional `Mapped[...]` type"],
      ["A value may be empty", "`Mapped[str | None]`"],
      ["No ticket without a real owner", "`ForeignKey` (SQLite needs foreign key checks switched on)"],
      ["Money", "`Numeric`, never a float"],
    ] },
    { t: 'quiz', q: "You rename a column in a model and run Alembic autogenerate. What should you expect to check?", options: ['Nothing, renames are always detected', 'The script may drop the old column and add a new one, losing data', 'Alembic refuses to run', 'The database renames it by itself'], answer: 1, why: "Autogenerate cannot tell a rename from a remove plus add. Edit the script to use a column rename." },
    { t: 'qa', title: "Interview round", items: [
      { q: "What is the difference between the engine and a session?", a: "The engine is created once and manages the connection pool and dialect. A session is short lived, tracks objects and runs one transaction at a time using a pooled connection." },
      { q: "What is the N+1 problem and how do you fix it?", a: "One query fetches N rows and then one extra query runs per row to load a relation. Fix it with eager loading such as `selectinload` or `joinedload`, and watch the SQL log." },
      { q: "Why use migrations instead of editing tables by hand?", a: "They are versioned, reviewable and repeatable, so every environment reaches the same schema in the same order, and deployment can apply them automatically." },
      { q: "Is checking for a duplicate email in Python enough?", a: "No. Two requests can both pass the check at the same moment. Add a unique constraint and handle the integrity error." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add `GET /tickets/{ticket_id}` (404 if missing) and `DELETE /tickets/{ticket_id}` (204). Turn on `echo=True`. Correct result: after creating and deleting a ticket, restart the server and it is still gone, and the terminal shows one `INSERT`, a `SELECT` and one `DELETE`." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`no such table: tickets`', 'Migrations were not applied, or the URL points at another file', '`alembic upgrade head`; check the URL'],
      ['Data is missing after the request', 'No `commit`', 'Commit before returning'],
      ['`PendingRollbackError`', 'A failed flush was not rolled back', '`session.rollback()` in the `except`'],
      ['`DetachedInstanceError`', 'A lazy relation was read after the session closed', 'Load it up front with `selectinload`']
    ] },
    { t: 'keypoints', items: [
      "One engine per app, one session per request.",
      "`Mapped` and `mapped_column` describe tables; Pydantic schemas describe the API.",
      "`Depends` with `yield` opens and reliably closes resources.",
      "Use eager loading to avoid N+1 queries.",
      "Change schemas with Alembic and review every generated script.",
    ] },
  ],
};

const auth = {
  id: 'auth-passwords-jwt', title: 'Authentication: Password Hashing and JWT', minutes: 19, part: 'Part 2 · Real APIs',
  summary: "Store passwords safely, issue signed tokens, protect routes and check that users touch only their own data.",
  blocks: [
    { t: 'h', text: "Two different questions" },
    { t: 'table', title: "Authentication versus authorization", head: ['', 'Authentication', 'Authorization'], rows: [
      ['Question', 'Who are you?', 'What may you do?'],
      ['Example', 'Email and password check', 'May this user delete ticket 7?'],
      ['Failure code', '401', '403'],
    ] },
    { t: 'h', text: "Never store passwords" },
    { t: 'p', text: "If your database leaks, plain passwords hand attackers every account, plus other sites where people reused them. Store a **hash**: a one-way fingerprint. At login you hash what was typed and compare. You can verify a password, but you cannot read it back." },
    { t: 'p', text: "Fast hashes such as SHA-256 are the wrong tool, because attackers can try enormous numbers of guesses per second. Use a deliberately slow **password hashing** algorithm such as **Argon2id**. A random **salt** is added per user, so two people with the same password get different hashes." },
    { t: 'code', lang: 'bash', title: "Install", code: py`pip install pyjwt "pwdlib[argon2]" python-multipart`, notes: [
      { line: 1, text: "The FastAPI tutorial uses PyJWT and pwdlib. Multipart is needed for the login form" },
    ] },
    { t: 'code', lang: 'python', title: 'app/security.py', code: py`import os
from datetime import UTC, datetime, timedelta

import jwt
from pwdlib import PasswordHash

SECRET_KEY = os.environ["SECRET_KEY"]
ALGORITHM = "HS256"
password_hash = PasswordHash.recommended()


def hash_password(password: str) -> str:
    return password_hash.hash(password)


def verify_password(password: str, stored_hash: str) -> bool:
    return password_hash.verify(password, stored_hash)


def create_token(user_id: int) -> str:
    now = datetime.now(UTC)
    claims = {"sub": str(user_id), "iat": now, "exp": now + timedelta(minutes=30)}
    return jwt.encode(claims, SECRET_KEY, algorithm=ALGORITHM)


def read_token(token: str) -> int:
    claims = jwt.decode(
        token,
        SECRET_KEY,
        algorithms=[ALGORITHM],
        options={"require": ["sub", "exp"]},
    )
    return int(claims["sub"])`, notes: [
      { line: 7, text: "Read from the environment. Generate one with: openssl rand -hex 32" },
      { line: 9, text: "Recommended settings use Argon2 with a random salt" },
      { line: 22, text: "sub is who the token is about and must be a string; exp is expiry" },
      { line: 30, text: "Always list the algorithms you accept" },
      { line: 31, text: "Reject a token that has no expiry" },
    ] },
    { t: 'h', text: "What a JWT is" },
    { t: 'p', text: "A **JSON Web Token** is three base64 parts joined by dots: header, claims and signature. The server signs it with the secret key. Later it checks the signature, so any change to the claims is detected without a database lookup." },
    { t: 'diagram', kind: 'cells', title: "The three parts of a token", rows: [
      { label: 'part', cells: ['header', 'claims', 'signature'], highlight: [2] },
      { label: 'holds', cells: ['alg, typ', 'sub, iat, exp', 'proof of no tampering'] },
    ] },
    { t: 'callout', kind: 'warn', title: "Signed, not encrypted", text: "Anyone holding the token can **read** the claims. Never put passwords, personal details or API keys inside. The signature only stops people from **changing** it." },
    { t: 'diagram', kind: 'seq', title: "Login, then a protected call", actors: ['Client', 'API', 'Database'], messages: [
      { from: 0, to: 1, text: "POST /token with email and password" },
      { from: 1, to: 2, text: "find user by email" },
      { from: 2, to: 1, text: "stored hash", dashed: true },
      { from: 1, to: 0, text: "access token (after verifying)", dashed: true },
      { from: 0, to: 1, text: "GET /me with Authorization: Bearer token" },
      { from: 1, to: 0, text: "200 with the user's data", dashed: true },
    ] },
    { t: 'quiz', q: "Which statement about a signed JWT is true?", options: ['Its contents are hidden from everyone except the server', 'It can be revoked instantly with no extra storage', 'It replaces the need for HTTPS', 'Anyone holding it can read the claims, but cannot change them without breaking the signature'], answer: 3, why: "A signature protects integrity, not secrecy. Revocation needs a denylist or short lifetimes." },
    { t: 'analogy', title: 'A wristband at an event', text: "At the gate, staff check your ticket and ID once (login) and give you a wristband (token). Inside, guards only look at the band: is it genuine and still valid for today? They do not check your ID again. Anyone who takes your band gets in, which is why bands expire quickly." },
    { t: 'h3', text: 'See the signature catch a forgery' },
    { t: 'code', lang: 'python', title: 'tamper.py (needs only pyjwt)', code: py`import base64
import json
import jwt

KEY = "demo-secret-key-that-is-at-least-32-bytes"
token = jwt.encode({"sub": "7"}, KEY, algorithm="HS256")

header, claims, signature = token.split(".")
print(base64.urlsafe_b64decode(claims + "=="))

forged = base64.urlsafe_b64encode(json.dumps({"sub": "1"}).encode()).decode().rstrip("=")
try:
    jwt.decode(f"{header}.{forged}.{signature}", KEY, algorithms=["HS256"])
except jwt.InvalidSignatureError:
    print("forged token rejected")`, output: 'b\'{"sub":"7"}\'\nforged token rejected', notes: [
      { line: 9, text: 'No key needed to read the claims: base64 is not encryption' },
      { line: 11, text: 'An attacker rewrites "user 7" as "user 1"' },
      { line: 13, text: 'The old signature no longer matches the new claims' }
    ] },
    { t: 'table', title: 'What the server does on a protected request', head: ['Check', 'If it fails'], rows: [
      ['Is there an `Authorization: Bearer ...` header?', '401'],
      ['Does the signature match our key and allowed algorithm?', '401'],
      ['Is `exp` still in the future?', '401'],
      ['Does the user in `sub` still exist and is active?', '401'],
      ['Does this user own the thing they ask for?', '404 or 403']
    ] },
    { t: 'h', text: "Wire it into FastAPI" },
    { t: 'code', lang: 'python', title: 'app/auth.py', code: py`from typing import Annotated

import jwt
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_session
from app.models import User
from app.security import create_token, hash_password, read_token, verify_password

router = APIRouter(tags=["auth"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")
SessionDep = Annotated[Session, Depends(get_session)]
DUMMY_HASH = hash_password("not-a-real-password")


@router.post("/token")
def login(form: Annotated[OAuth2PasswordRequestForm, Depends()], session: SessionDep):
    user = session.scalars(select(User).where(User.email == form.username)).first()
    stored = user.password_hash if user else DUMMY_HASH
    if not verify_password(form.password, stored) or user is None:
        raise HTTPException(401, "Wrong email or password")
    return {"access_token": create_token(user.id), "token_type": "bearer"}


def current_user(
    token: Annotated[str, Depends(oauth2_scheme)], session: SessionDep
) -> User:
    error = HTTPException(401, "Not authenticated", {"WWW-Authenticate": "Bearer"})
    try:
        user_id = read_token(token)
    except (jwt.InvalidTokenError, ValueError):
        raise error
    user = session.get(User, user_id)
    if user is None:
        raise error
    return user


CurrentUser = Annotated[User, Depends(current_user)]`, notes: [
      { line: 14, text: "Reads the Bearer token from the header and adds a login button to /docs" },
      { line: 20, text: "The standard login form has fields named username and password" },
      { line: 22, text: "Do the slow verification even for unknown emails, so timing reveals nothing" },
      { line: 24, text: "One message for both cases, so nobody can discover which emails exist" },
      { line: 34, text: "Covers bad signature, expired token and malformed values" },
      { line: 42, text: "A short name to put in any protected endpoint" },
    ] },
    { t: 'h', text: "Protect data, not just routes" },
    { t: 'code', lang: 'python', title: "Check ownership", code: py`from fastapi import APIRouter, HTTPException

from app.auth import CurrentUser, SessionDep
from app.models import Ticket

router = APIRouter(prefix="/tickets")


@router.get("/{ticket_id}")
def get_ticket(ticket_id: int, user: CurrentUser, session: SessionDep):
    ticket = session.get(Ticket, ticket_id)
    if ticket is None or ticket.owner_id != user.id:
        raise HTTPException(404, "Ticket not found")
    return {"id": ticket.id, "title": ticket.title}`, notes: [
      { line: 10, text: "Declaring CurrentUser is what makes this route require a login" },
      { line: 12, text: "Being logged in is not enough. Is this ticket yours?" },
      { line: 13, text: "404 avoids confirming that someone else's ticket exists" },
    ] },
    { t: 'callout', kind: 'mistake', title: "The most common API security bug", text: "Checking the login but not the owner. A user changes `/tickets/41` to `/tickets/42` and reads a stranger's data. It is known as **broken object level authorization**. Filter every query by the current user or tenant." },
    { t: 'hand', text: "Write the test where user B asks for user A's ticket. It takes five minutes and catches the bug that ends careers." },
    { t: 'h', text: "Choices to make before shipping" },
    { t: 'table', title: "Token and session trade-offs", head: ['Approach', 'Strength', 'Weakness', 'Typical use'], rows: [
      ['Server session + cookie', 'Easy to revoke at once', 'Needs a session store', 'Web apps like Django sites'],
      ['Short-lived JWT', 'No lookup to verify', 'Valid until it expires', 'APIs and mobile apps'],
      ['JWT + refresh token', 'Short access, long login', 'More moving parts', 'Larger products'],
      ['API key', 'Simple for machines', 'Long lived, must be rotated', 'Server to server'],
      ['External identity provider', 'Social login, MFA handled for you', 'Dependency and cost', 'Company sign-in'],
    ] },
    { t: 'list', items: [
      "Serve everything over **HTTPS**, or tokens travel in plain text.",
      "In a browser, an `HttpOnly`, `Secure`, `SameSite` cookie keeps the token away from page scripts. Cookies then need CSRF protection.",
      "Rate limit the login endpoint to slow down password guessing.",
      "Keep the secret out of Git. Changing it signs everyone out.",
    ] },
    { t: 'hand', text: "Do not invent your own crypto or token format. Boring, well-tested libraries are the whole point of this lecture." },
    { t: 'h', text: "Registration and roles" },
    { t: 'p', text: "Registration is the other half of login: validate, hash, store and answer with a model that has no password in it. For permissions, a second dependency can build on the first." },
    { t: 'code', lang: 'python', title: "Register, and allow only admins", code: py`from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from app.auth import CurrentUser, SessionDep
from app.models import User
from app.security import hash_password

router = APIRouter()
ADMIN_EMAILS = {"admin@example.com"}


class Register(BaseModel):
    email: str = Field(max_length=254)
    password: str = Field(min_length=12, max_length=128)


@router.post("/register", status_code=201)
def register(data: Register, session: SessionDep):
    user = User(email=data.email.lower(), password_hash=hash_password(data.password))
    session.add(user)
    session.commit()
    return {"id": user.id, "email": user.email}


def require_admin(user: CurrentUser) -> User:
    if user.email not in ADMIN_EMAILS:
        raise HTTPException(403, "Admins only")
    return user


@router.get("/admin/stats", dependencies=[Depends(require_admin)])
def stats():
    return {"open_tickets": 12}`, notes: [
      { line: 14, text: "Length matters more than forced symbols. The maximum stops giant inputs" },
      { line: 21, text: "A duplicate email fails here. Catch IntegrityError and answer 409" },
      { line: 25, text: "Depends on the current user, so login is checked first" },
      { line: 31, text: "Use this form when the endpoint needs the check but not the value" },
    ] },
    { t: 'p', text: "Real products keep roles in the database and verify email addresses before trusting them. A fixed set in code is only for this example." },
    { t: 'h', text: "Mistakes that reviewers look for" },
    { t: 'p', text: "Most security bugs in APIs are not clever attacks on cryptography. They are small omissions: a route that forgot its dependency, a field that was returned by accident, a secret that landed in Git. Walk through this list before you call the feature finished." },
    { t: 'table', title: "Authentication review checklist", head: ["Mistake", "What goes wrong", "Fix"], rows: [
      ["Decoding a token without verifying it", "Anyone can claim to be anyone", "Always pass the key and `algorithms`"],
      ["Secret key written in code", "Whoever reads the repository can forge tokens", "Environment variable or secret manager"],
      ["Access tokens that last months", "A stolen token works for months", "Minutes, plus a refresh flow"],
      ["Token in the URL", "It ends up in logs and browser history", "Use the `Authorization` header or a cookie"],
      ["Logging request bodies on login", "Passwords appear in your logs", "Never log credentials"],
      ["A new route without `CurrentUser`", "Open to the world", "Apply the dependency to the whole router"],
    ] },
    { t: 'quiz', q: "Why is plain SHA-256 a poor choice for storing passwords?", options: ['It is reversible', 'It is so fast that attackers can try huge numbers of guesses', 'It cannot handle long text', 'It needs a license'], answer: 1, why: "Password hashes should be deliberately slow and salted, which is what Argon2 provides." },
    { t: 'qa', title: "Interview round", items: [
      { q: "What is a salt and why is it needed?", a: "A random value mixed into each password before hashing. It makes identical passwords hash differently and defeats precomputed lookup tables." },
      { q: "How do you log a user out with JWTs?", a: "The client discards the token, but it stays valid until expiry. To force it, keep access tokens short and revoke refresh tokens, or keep a denylist or a token version on the user record." },
      { q: "Difference between 401 and 403?", a: "401 means authentication is missing or invalid. 403 means the identity is known but lacks permission." },
      { q: "How would you stop users reading each other's records?", a: "Authorize per object on the server: include the owner or tenant in the query, never trust IDs from the client, and test with two accounts." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Register two users, log in as each in `/docs` with the Authorize button, and create a ticket as user A. Correct behaviour: A reads it with 200, B gets 404 for the same id, no token gets 401, and no response anywhere contains `password_hash`." },
    { t: 'keypoints', items: [
      "Hash passwords with Argon2 through a trusted library.",
      "A JWT is signed, readable and valid until it expires.",
      "A dependency such as `CurrentUser` protects any route in one line.",
      "Always check that the object belongs to the caller.",
      "Secrets come from the environment, and traffic uses HTTPS.",
    ] },
  ],
};

const llm = {
  id: 'llm-apis-and-streaming', title: 'Calling LLM APIs and Streaming Replies', minutes: 19, part: 'Part 3 · AI and Production',
  summary: "Put a language model behind your own endpoint, keep the key safe, and send words to the browser as they arrive.",
  blocks: [
    { t: 'h', text: "Why the model call goes through your server" },
    { t: 'p', text: "A language model is used through a web API: you send messages, it sends text back. Your frontend must **not** call it directly, because that would put your secret API key in the user's browser. Your backend sits in the middle and adds login, limits, logging and your own instructions." },
    { t: 'diagram', kind: 'flow', title: "The safe path", steps: [
      { label: 'Browser', sub: 'no secrets', tone: 'gray' },
      { label: 'Your FastAPI app', sub: 'auth, limits, prompt', tone: 'green' },
      { label: 'Model API', sub: 'billed per token', tone: 'violet' },
    ] },
    { t: 'p', text: "We use the official Anthropic Python SDK here. Other providers follow the same shape with different names. A **token** is a small chunk of text, often part of a word, and you pay per token in and out." },
    { t: 'code', lang: 'bash', title: "Install and give the app a key", code: py`pip install anthropic pydantic-settings
export ANTHROPIC_API_KEY="paste-your-key-here"
export LLM_MODEL="claude-opus-5-5"`, notes: [
      { line: 2, text: "The SDK reads this variable itself. On your own machine, ant auth login also works" },
      { line: 3, text: "Keep the model name in config so you can change it without editing code" },
    ] },
    { t: 'h', text: "A complete reply in one response" },
    { t: 'code', lang: 'python', title: 'app/llm.py', code: py`import anthropic
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    llm_model: str = "claude-opus-5-5"


settings = Settings()
client = anthropic.AsyncAnthropic(timeout=120)
app = FastAPI()


class Question(BaseModel):
    text: str = Field(min_length=1, max_length=4000)


@app.post("/ask")
async def ask(question: Question):
    try:
        reply = await client.beta.messages.create(
            model=settings.llm_model,
            max_tokens=16000,
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
            system="You are a helpdesk assistant. Answer briefly.",
            messages=[{"role": "user", "content": question.text}],
        )
    except anthropic.RateLimitError:
        raise HTTPException(429, "The assistant is busy. Try again shortly.")
    except anthropic.APIStatusError:
        raise HTTPException(502, "The model service returned an error.")
    except anthropic.APIConnectionError:
        raise HTTPException(504, "Could not reach the model service.")

    if reply.stop_reason == "refusal":
        raise HTTPException(422, "The assistant cannot help with that request.")
    answer = "".join(block.text for block in reply.content if block.type == "text")
    return {"answer": answer, "output_tokens": reply.usage.output_tokens}`, notes: [
      { line: 12, text: "Create the client once. The async version does not block the event loop" },
      { line: 17, text: "A length limit protects your bill" },
      { line: 25, text: "A hard ceiling on the reply, including any thinking the model does" },
      { line: 27, text: "If the model declines for safety reasons, a suitable fallback model retries" },
      { line: 31, text: "The SDK already retries some failures. You translate what is left" },
      { line: 40, text: "content is a list of blocks, so pick the text ones instead of taking the first" },
    ] },
    { t: 'callout', kind: 'warn', title: "Check why the reply ended", text: "`stop_reason` is `end_turn` for a normal finish, `max_tokens` when the reply was cut off, and `refusal` when the model declined. A cut-off answer that looks complete is a nasty bug, especially when you expect JSON." },
    { t: 'hand', text: "Treat model output as **untrusted input**. Do not run it, do not paste it into SQL and do not render it as raw HTML." },
    { t: 'quiz', q: "Why should a web page call your backend instead of calling a model API directly with your key?", options: ['Browsers cannot send JSON', 'Anyone could take the key from the page and spend your money', 'Model APIs refuse HTTPS', 'It makes replies shorter'], answer: 1, why: "Everything shipped to a browser is visible to its user. Secrets stay on the server." },
    { t: 'h', text: "Why stream" },
    { t: 'p', text: "A long answer may take many seconds to generate. If you wait for all of it, the user stares at a spinner. With **streaming**, text appears as it is written. The total time is similar, but the wait before the first word is much shorter." },
    { t: 'diagram', kind: 'seq', title: "Streaming through your server", actors: ['Browser', 'FastAPI', 'Model API'], messages: [
      { from: 0, to: 1, text: "POST /chat/stream" },
      { from: 1, to: 2, text: "request with streaming" },
      { from: 2, to: 1, text: "text piece", dashed: true },
      { from: 1, to: 0, text: "event: token", dashed: true },
      { from: 2, to: 1, text: "more pieces, then end", dashed: true },
      { from: 1, to: 0, text: "event: done", dashed: true },
    ] },
    { t: 'p', text: "The usual format is **Server-Sent Events** (SSE): one long HTTP response made of small text events. FastAPI has built-in support from version 0.135. You `yield` events and it formats them." },
    { t: 'code', lang: 'python', title: "Add to app/llm.py", code: py`from collections.abc import AsyncIterable

from fastapi.sse import EventSourceResponse, ServerSentEvent


@app.post("/chat/stream", response_class=EventSourceResponse)
async def chat_stream(question: Question) -> AsyncIterable[ServerSentEvent]:
    try:
        async with client.beta.messages.stream(
            model=settings.llm_model,
            max_tokens=16000,
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
            messages=[{"role": "user", "content": question.text}],
        ) as stream:
            async for text in stream.text_stream:
                yield ServerSentEvent(data=text, event="token")
            final = await stream.get_final_message()
        yield ServerSentEvent(data=final.stop_reason, event="done")
    except anthropic.APIError:
        yield ServerSentEvent(data="The reply was interrupted.", event="error")`, notes: [
      { line: 6, text: "Tells FastAPI to send each yielded value as an event" },
      { line: 9, text: "The context manager closes the upstream connection even if something fails" },
      { line: 17, text: "data is JSON encoded, so newlines inside the text stay safe" },
      { line: 18, text: "The assembled message, useful for logging usage and saving the chat" },
      { line: 21, text: "The 200 status is already sent, so report failure as an event" },
    ] },
    { t: 'code', lang: 'js', title: "Reading the stream in the browser", code: py`const response = await fetch('/chat/stream', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'How do I reset my VPN?' }),
});

const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
let buffer = '';
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  buffer += value.replaceAll('\r\n', '\n');
  const events = buffer.split('\n\n');
  buffer = events.pop();
  for (const block of events) {
    const lines = block.split('\n');
    const name = lines.find((l) => l.startsWith('event: '))?.slice(7);
    const data = lines.find((l) => l.startsWith('data: '))?.slice(6);
    if (name === 'token') document.querySelector('#answer').textContent += JSON.parse(data);
  }
}`, notes: [
      { line: 1, text: "The built-in EventSource only does GET, so use fetch for a POST" },
      { line: 13, text: "A blank line ends one event" },
      { line: 14, text: "The last piece may be half an event. Keep it for the next read" },
      { line: 19, text: "textContent shows text safely, never as HTML" },
    ] },
    { t: 'hand', text: "Network chunks do not line up with events. The bug where words vanish now and then is almost always a missing buffer." },
    { t: 'table', title: "Production checklist for an LLM endpoint", head: ['Risk', 'Defence'], rows: [
      ['Someone runs up your bill', 'Require login, rate limit per user, cap input length and `max_tokens`'],
      ['Model service is slow or down', 'Timeouts, limited retries, a clear fallback message'],
      ['Prompt injection from user text or documents', 'Give the model few permissions and check actions in your own code'],
      ['No idea what it costs', 'Log model name, token usage and latency per request'],
      ['A proxy buffers your stream', 'Turn off response buffering and test behind the real proxy'],
      ['User closes the tab', 'Let the cancellation close the upstream stream'],
    ] },
    { t: 'analogy', title: "Live commentary", text: "A normal response is reading the match report after the game ends. Streaming is listening to live commentary. The match is not shorter, but you are never left wondering whether anything is happening." },
    { t: 'callout', kind: 'tip', title: "Database sessions and streams", text: "A dependency with `yield` normally stays open until the response has been sent, which for a stream can be a long time. Read what you need, close the session, then start streaming. Open a new session to save the result." },
    { t: 'h3', text: 'Walkthrough: the bytes of a stream' },
    { t: 'p', text: "An SSE response is plain text that arrives in pieces. Each event is a few `name: value` lines, and an **empty line** marks the end of the event. For the answer \"Restart the client\" the browser receives something like this." },
    { t: 'code', lang: 'http', title: 'What travels over the connection', code: py`HTTP/1.1 200 OK
Content-Type: text/event-stream

event: token
data: "Restart"

event: token
data: " the client"

event: done
data: "end_turn"`, notes: [
      { line: 2, text: 'This content type tells the client to expect events' },
      { line: 5, text: 'The data is JSON, so spaces and newlines survive' },
      { line: 11, text: 'Without a final event, the client cannot tell "finished" from "cut off"' }
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['The whole answer appears at once', 'A proxy or the client is buffering', 'Disable proxy buffering; read the body as a stream'],
      ['Words go missing now and then', 'An event was split across two network chunks', 'Keep a buffer and split on the blank line'],
      ['Quotes around every word', 'The data was not parsed', '`JSON.parse(data)`'],
      ['Answer stops mid sentence', '`stop_reason` is `max_tokens`', 'Tell the user, or raise the limit'],
      ['401 from the provider', 'Key missing in this environment', 'Set the variable where the server runs']
    ] },
    { t: 'h', text: "Conversations are your job" },
    { t: 'p', text: "The model API is **stateless**: it does not remember the previous question. To hold a conversation, you store the turns and send them again each time, with roles alternating between `user` and `assistant`. Longer history means more input tokens, so you pay for memory." },
    { t: 'code', lang: 'python', title: "Building the message list", code: py`def build_messages(history: list[dict], question: str, keep: int = 10) -> list[dict]:
    recent = history[-keep:]
    while recent and recent[0]["role"] != "user":
        recent = recent[1:]
    return [*recent, {"role": "user", "content": question}]


history = [
    {"role": "user", "content": "My VPN drops every hour."},
    {"role": "assistant", "content": "Which client are you using?"},
]
print(len(build_messages(history, "The built-in one on Windows.")))`, output: py`3`, notes: [
      { line: 2, text: "Keep only recent turns to control cost" },
      { line: 3, text: "Start on a user turn after trimming" },
      { line: 5, text: "Load history from your database by conversation ID, after checking the owner" },
    ] },
    { t: 'p', text: "Never accept the whole history from the browser and trust it. A user can edit it, including inventing things the assistant supposedly said." },
    { t: 'quiz', q: "A streaming reply has already started and the model service fails halfway. How should your API report it?", options: ['Change the status code to 500', 'Silently end the stream', 'Send an error event inside the stream', 'Restart the server'], answer: 2, why: "Status and headers were sent before the first chunk, so the failure must travel inside the body." },
    { t: 'qa', title: "Interview round", items: [
      { q: "What are Server-Sent Events and how do they differ from WebSockets?", a: "SSE is a one-way stream from server to client over ordinary HTTP, ideal for token streaming. WebSockets are a two-way channel, useful when both sides send often, such as voice or collaboration." },
      { q: "Does streaming make the model faster?", a: "Not in total. It reduces the time to the first visible token, which makes the product feel much more responsive." },
      { q: "How do you control cost in an LLM feature?", a: "Authenticate and rate limit, cap input and output, choose a model that fits the task, cache repeated context or answers where safe, and monitor token usage per feature and user." },
      { q: "How would you test this without paying for model calls?", a: "Inject the client as a dependency and replace it with a fake that returns fixed text, including error cases. Run a small separate evaluation set against the real model." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Without spending any money, write an `async def fake_stream()` that yields three words with `await asyncio.sleep(0.5)` between them and send it through your streaming endpoint instead of the model. Correct behaviour: `curl -N` shows the three `token` events arriving half a second apart, followed by `done`." },
    { t: 'keypoints', items: [
      "The API key lives on the server only.",
      "Use the async client, set timeouts and map provider errors to your own status codes.",
      "Check `stop_reason` and read text blocks by type.",
      "Stream with SSE so users see words quickly; send failures as events.",
      "Limit, log and distrust: bills, usage and model output.",
    ] },
  ],
};

const extras = {
  id: 'background-tasks-files-cors', title: 'Background Tasks, File Uploads and CORS', minutes: 17, part: 'Part 3 · AI and Production',
  summary: "Reply first and work later, accept files without getting burned, and understand why the browser blocks your call.",
  blocks: [
    { t: 'h', text: "Do not make the user wait for chores" },
    { t: 'p', text: "After creating a ticket you may want to send an email or write an audit record. The user does not need to wait for that. FastAPI's `BackgroundTasks` runs a function **after the response is sent**." },
    { t: 'code', lang: 'python', title: "Reply now, email afterwards", code: py`import logging

from fastapi import BackgroundTasks, FastAPI
from pydantic import BaseModel

app = FastAPI()
log = logging.getLogger("helpdesk")


class TicketIn(BaseModel):
    title: str
    email: str


def send_confirmation(email: str, ticket_id: int) -> None:
    try:
        log.info("emailing %s about ticket %s", email, ticket_id)
    except Exception:
        log.exception("confirmation failed for ticket %s", ticket_id)


@app.post("/tickets", status_code=201)
def create_ticket(data: TicketIn, tasks: BackgroundTasks):
    ticket_id = 42
    tasks.add_task(send_confirmation, data.email, ticket_id)
    return {"id": ticket_id}`, notes: [
      { line: 16, text: "Nobody is waiting for this, so catch and log errors yourself" },
      { line: 23, text: "Declaring this parameter is enough to receive the task list" },
      { line: 25, text: "Pass the function and its arguments. Do not call it here" },
    ] },
    { t: 'hand', text: "Pass **IDs and plain values** to a background task, not a database session or an object from the request. The task should open what it needs itself." },
    { t: 'p', text: "These tasks live inside your web process. If it restarts, they are gone, and nobody retries them. For work that **must** happen, takes minutes or is heavy on CPU, use a **job queue**: the API writes a job to Redis or a database, and a separate **worker** process runs it. Celery, RQ and Dramatiq are common choices." },
    { t: 'diagram', kind: 'flow', title: "A job queue for slow work", steps: [
      { label: 'API', sub: 'saves job, returns 202 with an ID', tone: 'green' },
      { label: 'Queue', sub: 'Redis or a database table', tone: 'amber' },
      { label: 'Worker', sub: 'separate process, retries on failure', tone: 'violet' },
      { label: 'Status endpoint', sub: 'GET /jobs/{id}', tone: 'cyan' },
    ] },
    { t: 'table', title: "Which tool", head: ['Work', 'Use'], rows: [
      ['A quick notification, fine to lose rarely', '`BackgroundTasks`'],
      ['Payments, invoices, anything that must not be lost', 'Job queue with retries'],
      ['Indexing a 300 page document for search', 'Job queue and a status endpoint'],
      ['A nightly report', 'Scheduler or cron starting a job'],
    ] },
    { t: 'quiz', q: "You must send an invoice after every payment, and it must not be lost if the server restarts. What should you use?", options: ['BackgroundTasks, because it is built in', 'A durable job queue processed by a worker', 'A global Python list', 'A longer request timeout'], answer: 1, why: "In-process background tasks vanish on restart. A queue stores the job and can retry it." },
    { t: 'analogy', title: 'A cafe and a laundry', text: "A background task is the barista who hands you your coffee and then wipes the counter. If the cafe closes suddenly, the wiping is simply forgotten. A job queue is a laundry ticket: the request is written down, a separate worker does it, and it is still on the list tomorrow if something goes wrong." },
    { t: 'table', title: 'What can happen to a job in a queue', head: ['State', 'Meaning', 'You should'], rows: [
      ['queued', 'Written down, waiting for a worker', 'Alert if the queue keeps growing'],
      ['running', 'A worker has taken it', 'Set a time limit'],
      ['done', 'Finished', 'Store the result'],
      ['retrying', 'Failed, will run again', 'Make the job **idempotent**: running it twice must not charge or email twice'],
      ['dead', 'Failed too many times', 'Park it and tell a human']
    ] },
    { t: 'h', text: "File uploads" },
    { t: 'p', text: "Files arrive as `multipart/form-data`, not JSON. FastAPI gives you an `UploadFile`, which keeps small files in memory and spills large ones to disk. It needs the `python-multipart` package, included in `fastapi[standard]`." },
    { t: 'code', lang: 'python', title: "Accept a file carefully", code: py`from pathlib import Path
from uuid import uuid4

from fastapi import FastAPI, HTTPException, UploadFile

app = FastAPI()
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)
MAX_BYTES = 5 * 1024 * 1024
ALLOWED = {".txt", ".csv", ".pdf"}


@app.post("/documents", status_code=201)
async def upload(file: UploadFile):
    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in ALLOWED:
        raise HTTPException(415, "Only txt, csv and pdf files are accepted")

    data = await file.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise HTTPException(413, "File is larger than 5 MB")

    stored_name = f"{uuid4().hex}{suffix}"
    (UPLOAD_DIR / stored_name).write_bytes(data)
    return {"id": stored_name, "size": len(data)}`, notes: [
      { line: 15, text: "The file name comes from the user, so use only its extension" },
      { line: 19, text: "Read one byte more than the limit, never the whole unknown file" },
      { line: 23, text: "Your own random name blocks path tricks and overwrites" },
    ] },
    { t: 'callout', kind: 'warn', title: "What this check cannot do", text: "An extension and a `content_type` are claims made by the client. For risky formats, inspect the actual content and scan for malware. Also set an upload size limit at your proxy, because the framework receives the data before your function runs." },
    { t: 'p', text: "Local disk is fine on your laptop. Many hosting platforms wipe it on each deploy, and two servers do not share it. In production, store files in **object storage** such as Amazon S3 and keep only the key in your database." },
    { t: 'h', text: "CORS: why the browser complains" },
    { t: 'p', text: "Your React app runs at `http://localhost:5173` and your API at `http://localhost:8000`. Different ports mean different **origins** (scheme, host and port). Browsers block a page from reading another origin's responses unless that server says it is allowed. This permission system is **CORS**, Cross-Origin Resource Sharing." },
    { t: 'diagram', kind: 'seq', title: "A preflight check", actors: ['Page on :5173', 'API on :8000'], messages: [
      { from: 0, to: 1, text: "OPTIONS /tickets (may I send a JSON POST?)" },
      { from: 1, to: 0, text: "Allow-Origin: http://localhost:5173", dashed: true },
      { from: 0, to: 1, text: "POST /tickets" },
      { from: 1, to: 0, text: "201 with the same allow header", dashed: true },
    ] },
    { t: 'code', lang: 'python', title: "Allow your own frontend", code: py`from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://app.example.com"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)`, notes: [
      { line: 6, text: "Middleware wraps every request and response" },
      { line: 8, text: "Exact origins, with no trailing slash" },
      { line: 9, text: "Allows cookies. Never combine this with a wildcard origin" },
      { line: 11, text: "Headers the browser is allowed to send" },
    ] },
    { t: 'hand', text: "CORS is a **browser** rule. `curl` and your tests ignore it. So \"works in Postman, fails in the browser\" almost always means CORS." },
    { t: 'callout', kind: 'mistake', title: "CORS is not security for your API", text: "It stops other websites from reading responses in a user's browser. It does not stop scripts or servers from calling you. You still need authentication and authorization." },
    { t: 'h', text: "Startup and shutdown" },
    { t: 'p', text: "Some things should be created once, such as an HTTP client or a loaded model. A **lifespan** function runs code before the first request and after the last." },
    { t: 'code', lang: 'python', title: "Lifespan", code: py`from contextlib import asynccontextmanager

import httpx2
from fastapi import FastAPI, Request


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with httpx2.AsyncClient(timeout=10) as http:
        app.state.http = http
        yield


app = FastAPI(lifespan=lifespan)


@app.get("/partner-status")
async def partner_status(request: Request):
    response = await request.app.state.http.get("https://status.example.com/api")
    return {"code": response.status_code}`, notes: [
      { line: 3, text: "Install with pip install httpx2. It succeeds httpx, with the same style of API" },
      { line: 10, text: "Store shared objects on app.state" },
      { line: 11, text: "The app serves requests while paused here. Cleanup follows" },
    ] },
    { t: 'h', text: "Streaming a file back" },
    { t: 'p', text: "Downloads need the same care as uploads. Check that the caller may see the file, and never join a user-supplied path onto a folder without checking it. `FileResponse` streams the file from disk and sets the headers." },
    { t: 'code', lang: 'python', title: "A safe download", code: py`from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse

app = FastAPI()
UPLOAD_DIR = Path("uploads").resolve()


@app.get("/documents/{name}")
def download(name: str):
    path = (UPLOAD_DIR / name).resolve()
    if not path.is_relative_to(UPLOAD_DIR) or not path.is_file():
        raise HTTPException(404, "File not found")
    return FileResponse(path, filename=name)`, notes: [
      { line: 12, text: "resolve removes tricks such as .. from the path" },
      { line: 13, text: "Refuse anything that ends up outside the upload folder" },
      { line: 15, text: "filename makes the browser download it. Add your ownership check too" },
    ] },
    { t: 'h', text: "Middleware, dependency or task?" },
    { t: 'p', text: "Three tools let you run code around your endpoint, and beginners often reach for the wrong one. Ask when it must run, whether the endpoint needs a value from it, and whether the user should wait." },
    { t: 'table', title: "Where should this code live?", head: ["Need", "Tool", "Why"], rows: [
      ["CORS, request logging, timing", "Middleware", "Applies to every request"],
      ["Current user, database session", "Dependency", "Per endpoint, gives it a value, easy to override"],
      ["A permission rule for one router", "Dependency on the router", "One line covers all its routes"],
      ["Welcome email after sign-up", "Background task or queue", "The user should not wait"],
      ["Loading a model or opening a client", "Lifespan", "Once per process"],
    ] },
    { t: 'quiz', q: "Your API works with curl, but the browser reports a CORS error from your React app. What is missing?", options: ['An allow-origin response from the API for the frontend origin', 'A faster database', 'A GET method', 'A bigger upload limit'], answer: 0, why: "Only browsers enforce CORS. The API has to say that the page's origin is allowed." },
    { t: 'qa', title: "Interview round", items: [
      { q: "Limitations of FastAPI BackgroundTasks?", a: "They run in the same process after the response, with no persistence, retries, scheduling or separate scaling. Use a task queue when any of those matter." },
      { q: "What is a preflight request?", a: "An automatic OPTIONS request the browser sends before certain cross-origin calls, such as ones with a JSON content type or an Authorization header, to ask if the real request is permitted." },
      { q: "How would you make file upload safe?", a: "Limit size at the proxy and in code, allow-list types and verify content, generate your own file names, store outside the web root or in object storage, scan if needed, and require authentication." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Run the upload endpoint and send three files with `curl -F \"file=@notes.txt\" http://127.0.0.1:8000/documents`, then a `.exe` file and a 6 MB `.txt`. Correct behaviour: 201 with a random stored name, then 415, then 413. The stored name must never be the name you sent." },
    { t: 'keypoints', items: [
      "`BackgroundTasks` is for small, losable chores; use a queue for important or heavy work.",
      "Never trust a file name, type or size from the client.",
      "Keep uploaded files in object storage in production.",
      "CORS is a browser permission rule, not an access control for your API.",
      "Create shared clients once with a lifespan function.",
    ] },
  ],
};

const testing = {
  id: 'testing-fastapi', title: 'Testing Your API', minutes: 16, part: 'Part 3 · AI and Production',
  summary: "Call your app from pytest without a running server, swap in a throwaway database and fake the expensive parts.",
  blocks: [
    { t: 'h', text: "Why test an API" },
    { t: 'p', text: "Clicking through `/docs` after every change works for a day. Soon you have twenty endpoints, and a fix in one quietly breaks another. A **test** is code that calls your code and checks the result. You run them all in seconds, before every push." },
    { t: 'diagram', kind: 'layers', title: "A healthy mix of tests", layers: [
      { label: 'A few end-to-end tests', sub: 'real deployment, real services: slow', tone: 'red' },
      { label: 'API tests', sub: 'request in, response out, test database', tone: 'amber' },
      { label: 'Many unit tests', sub: 'pure functions and validators: instant', tone: 'green' },
    ] },
    { t: 'code', lang: 'bash', title: "Install", code: py`pip install pytest httpx2
pytest -q`, notes: [
      { line: 1, text: "TestClient is built on an HTTP client library. Current Starlette prefers httpx2" },
      { line: 2, text: "Finds files named test_*.py and functions named test_*" },
    ] },
    { t: 'h', text: "The TestClient" },
    { t: 'p', text: "`TestClient` sends requests straight into your app inside the test process. No server, no port, no network." },
    { t: 'code', lang: 'python', title: 'test_basics.py: app and tests in one file', code: py`from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()


class TicketIn(BaseModel):
    title: str = Field(min_length=3)


@app.post("/tickets", status_code=201)
def create_ticket(data: TicketIn):
    return {"id": 1, "title": data.title}


client = TestClient(app)


def test_create_ticket():
    response = client.post("/tickets", json={"title": "Screen flickers"})

    assert response.status_code == 201
    assert response.json() == {"id": 1, "title": "Screen flickers"}


def test_short_title_is_rejected():
    response = client.post("/tickets", json={"title": "x"})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["body", "title"]`, notes: [
      { line: 17, text: "Wraps the app. It behaves like an HTTP client" },
      { line: 21, text: "json= encodes the dict and sets the Content-Type header" },
      { line: 23, text: "Plain assert. pytest prints both sides when it fails" },
      { line: 27, text: "Test the failures as carefully as the success" },
    ] },
    { t: 'hand', text: "Name a test after the behaviour: `test_user_cannot_read_another_users_ticket`. When it fails at 6 pm, the name alone tells you what broke." },
    { t: 'p', text: "Each test follows three moves, often called **arrange, act, assert**: set up the data, make one call, check what came back." },
    { t: 'analogy', title: 'A flight simulator', text: "Pilots practise engine failures in a simulator, not with passengers on board. The simulator has the same controls, and the dangerous parts are replaced by safe ones that behave predictably. `TestClient` plus dependency overrides is that simulator: same routes, same validation, fake database and fake model." },
    { t: 'h3', text: 'Walkthrough: what one test does with fixtures' },
    { t: 'diagram', kind: 'seq', title: 'test_created_ticket_is_saved', actors: ['pytest', 'session fixture', 'client fixture', 'your app'], messages: [
      { from: 0, to: 1, text: 'build a fresh in-memory database' },
      { from: 0, to: 2, text: 'override get_session' },
      { from: 0, to: 3, text: 'POST /tickets' },
      { from: 3, to: 1, text: 'INSERT into the test database' },
      { from: 3, to: 0, text: '201 and the new id', dashed: true },
      { from: 0, to: 1, text: 'check the row exists, then dispose' }
    ] },
    { t: 'p', text: "Each test gets its own copy of this sequence. That is why `test_list_is_empty_at_first` passes even if another test just created a ticket." },
    { t: 'h', text: "A throwaway database" },
    { t: 'p', text: "Tests must not touch real data, and one test must not depend on another. Because your session comes from a dependency, you can replace it. `app.dependency_overrides` maps an original dependency to a substitute." },
    { t: 'code', lang: 'python', title: 'tests/conftest.py', code: py`import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.db import Base, get_session
from app.main import app
from app.models import User


@pytest.fixture
def session():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    with Session(engine, expire_on_commit=False) as db:
        db.add(User(id=1, email="test@example.com", password_hash="unused"))
        db.commit()
        yield db
    engine.dispose()


@pytest.fixture
def client(session):
    app.dependency_overrides[get_session] = lambda: session
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()`, notes: [
      { line: 12, text: "A fixture is reusable setup. Tests ask for it by parameter name" },
      { line: 15, text: "An empty URL path means a database in memory" },
      { line: 17, text: "Reuse one connection, or each connection would see an empty database" },
      { line: 29, text: "From now on the app receives the test session" },
      { line: 30, text: "The with block also runs the lifespan startup and shutdown" },
      { line: 32, text: "Undo the override so other tests start clean" },
    ] },
    { t: 'code', lang: 'python', title: 'tests/test_tickets.py', code: py`from app.models import Ticket


def test_created_ticket_is_saved(client, session):
    response = client.post("/tickets", json={"title": "Mouse is dead"})

    assert response.status_code == 201
    saved = session.get(Ticket, response.json()["id"])
    assert saved.title == "Mouse is dead"


def test_list_is_empty_at_first(client):
    response = client.get("/tickets")

    assert response.json() == []`, notes: [
      { line: 4, text: "pytest sees the parameter names and builds both fixtures" },
      { line: 8, text: "Check the effect, not only the response" },
      { line: 15, text: "Passes in any order, because each test gets a new database" },
    ] },
    { t: 'callout', kind: 'tip', title: "When to use the real database engine", text: "SQLite in memory is fast, but it differs from PostgreSQL in types and constraints. If you rely on PostgreSQL features, run tests against a real PostgreSQL, for example a container in your CI pipeline." },
    { t: 'quiz', q: "How can a FastAPI test use a different database from the real app?", options: ['Edit the production connection string before each run', 'Override the session dependency with `app.dependency_overrides`', 'Run tests only at night', 'Delete the tables after each test'], answer: 1, why: "Overrides replace a dependency for the test, so no application code or real data is touched." },
    { t: 'h', text: "Fake what is slow, costly or random" },
    { t: 'p', text: "Do not call a real model or payment service in normal tests. Make the call a dependency, then override it with a fake that behaves predictably." },
    { t: 'code', lang: 'python', title: 'test_summary.py', code: py`from collections.abc import Callable
from typing import Annotated

from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient

app = FastAPI()
Summarizer = Callable[[str], str]


def get_summarizer():
    raise RuntimeError("real model call, configured in production")


@app.get("/tickets/{ticket_id}/summary")
def summary(ticket_id: int, summarize: Annotated[Summarizer, Depends(get_summarizer)]):
    return {"summary": summarize(f"ticket {ticket_id}")}


def test_summary_uses_the_model_reply():
    seen = []

    def fake(text: str) -> str:
        seen.append(text)
        return "Short summary"

    app.dependency_overrides[get_summarizer] = lambda: fake
    response = TestClient(app).get("/tickets/7/summary")
    app.dependency_overrides.clear()

    assert response.json() == {"summary": "Short summary"}
    assert seen == ["ticket 7"]`, notes: [
      { line: 11, text: "In a real app this returns a function that calls the model" },
      { line: 16, text: "The endpoint receives the summarizer instead of creating it" },
      { line: 27, text: "Swap in the fake for this test" },
      { line: 32, text: "Also check what your code sent to the model" },
    ] },
    { t: 'table', title: "What to test for every endpoint", head: ['Case', 'Expect'], rows: [
      ['Valid request', 'Right status, body and stored effect'],
      ['Invalid input', '422, nothing saved'],
      ['No token', '401'],
      ['Someone else\'s object', '404 or 403'],
      ['Missing object', '404'],
      ['Dependency fails (model, email)', 'Clear error, no half-saved data'],
      ['Sensitive fields', 'Absent from the response'],
    ] },
    { t: 'h', text: "Async tests" },
    { t: 'p', text: "`TestClient` works for `async def` endpoints too. Use an async client only when the test itself must `await`, for example to check the database through an async session." },
    { t: 'code', lang: 'python', title: 'tests/test_async.py', code: py`import pytest
from httpx2 import ASGITransport, AsyncClient

from app.main import app


@pytest.mark.anyio
async def test_list_tickets(client):
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as http:
        response = await http.get("/tickets")
    assert response.status_code == 200`, notes: [
      { line: 7, text: "The anyio plugin, installed with FastAPI, runs the coroutine" },
      { line: 8, text: "Asking for the client fixture points the app at the test database" },
      { line: 9, text: "Calls the app directly. Note that it does not run lifespan events" },
    ] },
    { t: 'diagram', kind: 'flow', title: "Tests as a gate", steps: [
      { label: 'You push', tone: 'gray' },
      { label: 'CI installs and runs pytest', tone: 'violet' },
      { label: 'Pass: merge and deploy', tone: 'green' },
      { label: 'Fail: fix first', tone: 'red' },
    ] },
    { t: 'hand', text: "Found a bug in production? Write the failing test **first**, then fix it. Now that bug can never sneak back unnoticed." },
    { t: 'h', text: "Many inputs, one test" },
    { t: 'p', text: "Validation rules have edges: exactly three characters, two characters, only spaces. **Parametrize** runs one test body once for each case, and reports each case separately." },
    { t: 'code', lang: 'python', title: 'test_titles.py', code: py`import pytest
from pydantic import BaseModel, Field, ValidationError


class TicketIn(BaseModel):
    title: str = Field(min_length=3, max_length=10)


@pytest.mark.parametrize("title", ["abc", "abcdefghij"])
def test_titles_at_the_limits_are_accepted(title):
    assert TicketIn(title=title).title == title


@pytest.mark.parametrize("title", ["", "ab", "abcdefghijk", None, 123])
def test_bad_titles_are_rejected(title):
    with pytest.raises(ValidationError):
        TicketIn(title=title)`, notes: [
      { line: 9, text: "Both edges that must pass" },
      { line: 14, text: "Just outside each edge, plus wrong types" },
      { line: 16, text: "The test passes only if this exception is raised" },
    ] },
    { t: 'h', text: "When a test fails" },
    { t: 'p', text: "A failing test is information, so read it before changing anything. `pytest -x` stops at the first failure, `pytest -k ticket` runs only tests whose names match, and `pytest --lf` reruns the ones that failed last time. When an API test returns an unexpected status, print `response.json()`: the reason is usually written right there." },
    { t: 'table', title: "Common test surprises", head: ["Symptom", "Likely cause"], rows: [
      ["422 instead of 201", "Sent `data=` (form) where the endpoint expects `json=`"],
      ["`no such table`", "Models not imported before `create_all`, or a memory database without `StaticPool`"],
      ["Passes alone, fails with others", "Shared state: overrides not cleared, a global list, a real database"],
      ["Startup code never ran", "`TestClient` was not used as a context manager"],
      ["`ModuleNotFoundError: app`", "Run from the project root, or set `pythonpath = [\".\"]` in the pytest config"],
    ] },
    { t: 'quiz', q: "Which is the best reason to fake the language model in everyday API tests?", options: ['Models cannot be called from Python', 'Fakes prove the answers are accurate', 'pytest blocks network access', 'Real calls are slow, cost money and give varying output'], answer: 3, why: "API tests check your code's behaviour. Answer quality is measured separately with evaluations." },
    { t: 'qa', title: "Interview round", items: [
      { q: "Unit test versus integration test?", a: "A unit test checks one function in isolation. An integration test checks that pieces work together, such as an endpoint with validation and a real or test database." },
      { q: "What is a pytest fixture?", a: "A function that provides setup and teardown. Tests request it by naming it as a parameter, and code after `yield` cleans up." },
      { q: "How do you keep tests independent?", a: "Give each test fresh state, such as a new database or a rolled back transaction, clear overrides, and never rely on execution order." },
      { q: "How do you test an LLM feature?", a: "Test the plumbing with a fake: prompts built correctly, errors handled, output parsed. Test quality with a separate evaluation set scored by rules or graders, run on prompt or model changes." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write `test_unknown_ticket_returns_404` and `test_title_is_required`. Correct result: `pytest -q` shows them passing. Then break the endpoint on purpose (return 200 for a missing ticket) and check that exactly the 404 test fails." },
    { t: 'keypoints', items: [
      "`TestClient` calls your app with no server running.",
      "Assert status, body and the stored effect.",
      "Override dependencies for the database and external services.",
      "Test bad input, missing login and access to other people's data.",
      "Run tests automatically on every push.",
    ] },
  ],
};

const deploying = {
  id: 'deploying-fastapi', title: 'Deploying to Production', minutes: 17, part: 'Part 3 · AI and Production',
  summary: "Config from the environment, a small container, migrations, health checks and logs you can search.",
  blocks: [
    { t: 'h', text: "What changes in production" },
    { t: 'p', text: "On your laptop one person uses the app and you watch the terminal. In production, strangers use it all day, it must restart after crashes, secrets must be protected and you debug through logs. **Deploying** means putting your code on a server that stays on, behind a public HTTPS address." },
    { t: 'diagram', kind: 'graph', title: "A typical small production setup", nodes: [
      { id: 'user', label: 'Users', x: 5, y: 50, tone: 'gray' },
      { id: 'lb', label: 'HTTPS proxy', x: 28, y: 50, tone: 'amber' },
      { id: 'a1', label: 'API copy 1', x: 55, y: 25, tone: 'green' },
      { id: 'a2', label: 'API copy 2', x: 55, y: 75, tone: 'green' },
      { id: 'db', label: 'PostgreSQL', x: 90, y: 35, tone: 'violet' },
      { id: 'llm', label: 'Model API', x: 90, y: 75, tone: 'cyan' },
    ], edges: [
      { from: 'user', to: 'lb', directed: true },
      { from: 'lb', to: 'a1', directed: true },
      { from: 'lb', to: 'a2', directed: true },
      { from: 'a1', to: 'db', directed: true },
      { from: 'a2', to: 'db', directed: true },
      { from: 'a2', to: 'llm', directed: true },
    ] },
    { t: 'h', text: "Configuration from the environment" },
    { t: 'p', text: "The same code runs everywhere. What differs, such as the database address and keys, comes from **environment variables**. `pydantic-settings` reads and validates them at startup." },
    { t: 'code', lang: 'python', title: 'app/config.py', code: py`from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str
    secret_key: SecretStr
    allowed_origins: list[str] = []
    llm_model: str = "claude-opus-5-5"


settings = Settings()`, notes: [
      { line: 6, text: "A .env file helps locally. Keep it out of Git" },
      { line: 8, text: "No default: the app refuses to start if DATABASE_URL is missing" },
      { line: 9, text: "SecretStr hides the value when printed or logged" },
      { line: 10, text: "Lists are written as JSON in the variable" },
    ] },
    { t: 'hand', text: "Failing at startup is a gift. A missing setting found at 10 am during deploy is far better than one found at 2 am by the first user who needs it." },
    { t: 'quiz', q: "Where should a production database password live?", options: ['In a Python file committed to a private repository', 'In the Dockerfile', 'In an environment variable or secret manager supplied at run time', 'In a comment in the code'], answer: 2, why: "Code and images get copied widely. Secrets are injected when the app runs and can be rotated without a rebuild." },
    { t: 'h', text: "Package it in a container" },
    { t: 'p', text: "A **container** bundles your code, Python and packages into one image that runs the same everywhere. You describe it in a `Dockerfile`. The Docker topic covers this in depth." },
    { t: 'code', lang: 'dockerfile', title: 'Dockerfile', code: py`FROM python:3.14-slim

WORKDIR /code

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app ./app
COPY migrations ./migrations
COPY alembic.ini .

RUN useradd --create-home appuser
USER appuser

CMD ["fastapi", "run", "app/main.py", "--port", "8000", "--proxy-headers"]`, notes: [
      { line: 1, text: "A small official image with Python ready" },
      { line: 5, text: "Copy the dependency list first, so installs are cached between builds" },
      { line: 13, text: "Do not run your app as the root user" },
      { line: 15, text: "proxy-headers: trust the HTTPS information sent by the proxy in front" },
    ] },
    { t: 'code', lang: 'bash', title: "Build and run", code: py`docker build -t helpdesk-api .
docker run --env-file .env -p 8000:8000 helpdesk-api`, notes: [
      { line: 2, text: "Secrets are passed at run time, never baked into the image" },
    ] },
    { t: 'callout', kind: 'warn', title: "Keep secrets out of the image", text: "Add `.env`, `.venv`, `.git` and local database files to `.dockerignore`. Anyone who gets an image can read every file inside it, including ones you deleted in a later layer." },
    { t: 'analogy', title: 'A food stall becomes a restaurant', text: "At home you cook and watch the pan yourself. A restaurant needs the same recipe, plus things that work when you are not looking: a fixed kitchen layout (the image), keys kept in a safe (environment secrets), a manager who replaces a sick cook (the platform restarting containers) and an order book (logs)." },
    { t: 'h3', text: 'Walkthrough: what happens when the container starts' },
    { t: 'steps', items: [
      { title: 'The platform pulls the image', text: 'The same bytes your CI built and tested.' },
      { title: 'It sets environment variables', text: '`DATABASE_URL`, `SECRET_KEY` and the rest come from the platform, not the image.' },
      { title: 'CMD runs', text: '`fastapi run` imports your app. `Settings()` validates the variables and stops here if one is missing.' },
      { title: 'Readiness is checked', text: 'The platform calls `/health/ready`. Until it answers 200, no users are sent to this copy.' },
      { title: 'Traffic moves over', text: 'New copies take requests, then old copies are told to stop and finish what they are doing.' }
    ] },
    { t: 'table', title: 'The connection sum, worked', head: ['Containers', 'Workers each', 'Pool size + overflow', 'Possible connections'], rows: [
      ['1', '1', '5 + 10', '15'],
      ['2', '4', '5 + 10', '120'],
      ['6', '1', '5 + 10', '90']
    ] },
    { t: 'p', text: "PostgreSQL allows 100 connections by default, so the middle row already fails under load. Lower the pool, run fewer processes, or put a **connection pooler** (a small program that shares a few real connections among many clients, such as PgBouncer) in front of the database." },
    { t: 'h', text: "Workers and scaling" },
    { t: 'p', text: "One Python process uses mostly one CPU core. To use more, run several **worker processes**, or several containers. On a single server, `fastapi run --workers 4` is reasonable. On a platform that runs containers for you, use one process per container and add containers." },
    { t: 'table', title: "Where to host", head: ['Option', 'Examples', 'You manage', 'Fits'], rows: [
      ['Managed app platform', 'Render, Railway, Fly.io, FastAPI Cloud', 'Almost nothing', 'Side projects, small teams'],
      ['Managed containers', 'Google Cloud Run, AWS ECS', 'Image and settings', 'Most company services'],
      ['Kubernetes', 'EKS, GKE, AKS', 'A lot', 'Many services, a platform team'],
      ['Virtual machine', 'EC2, any VPS', 'Everything: patches, proxy, restarts', 'Learning, special needs'],
    ] },
    { t: 'p', text: "Many connections from many workers can exhaust the database. Total connections are roughly copies times workers times pool size plus overflow, so check that number against your database limit." },
    { t: 'h', text: "Migrations and health checks" },
    { t: 'p', text: "Run `alembic upgrade head` as a **separate release step**, once, before the new code takes traffic. If every worker runs it at startup they race each other. Prefer changes the old code can live with: add a column first, remove the old one in a later release." },
    { t: 'code', lang: 'python', title: "Liveness and readiness", code: py`from fastapi import FastAPI, HTTPException
from sqlalchemy import text

from app.db import engine

app = FastAPI()


@app.get("/health/live")
def live():
    return {"status": "ok"}


@app.get("/health/ready")
def ready():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
    except Exception:
        raise HTTPException(503, "Database unavailable")
    return {"status": "ready"}`, notes: [
      { line: 11, text: "Is the process alive? Restart it if this fails" },
      { line: 18, text: "Can it actually serve? Stop sending traffic if not" },
      { line: 20, text: "503 means temporarily unable to serve" },
    ] },
    { t: 'h', text: "Seeing what happens" },
    { t: 'p', text: "You cannot attach a debugger to production at 2 am. Log each request with a **request ID**, status and duration. A **middleware** is a function that wraps every request, so one place covers them all." },
    { t: 'code', lang: 'python', title: "Request logging middleware", code: py`import logging
import time
from uuid import uuid4

from fastapi import FastAPI, Request

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("helpdesk")
app = FastAPI()


@app.middleware("http")
async def log_requests(request: Request, call_next):
    request_id = request.headers.get("x-request-id", uuid4().hex)
    start = time.perf_counter()
    response = await call_next(request)
    ms = (time.perf_counter() - start) * 1000
    log.info("%s %s %s %.0fms id=%s", request.method, request.url.path,
             response.status_code, ms, request_id)
    response.headers["x-request-id"] = request_id
    return response`, notes: [
      { line: 16, text: "Runs the rest of the app and gets the response" },
      { line: 18, text: "Log the path, not bodies or tokens, which may hold private data" },
      { line: 20, text: "A user can quote this ID when reporting a problem" },
    ] },
    { t: 'callout', kind: 'remember', title: "Release checklist", text: "Secrets in the environment, HTTPS only, exact CORS origins, migrations applied, health checks wired, logs collected, error alerts on, database backups **tested by restoring one**, and a way to roll back to the previous image." },
    { t: 'hand', text: "Public `/docs` is a choice, not an accident. For a private API, pass `docs_url=None, redoc_url=None, openapi_url=None` to `FastAPI()`, or put them behind a login." },
    { t: 'h', text: "Automate the release" },
    { t: 'p', text: "Doing releases by hand invites skipped steps. A **CI/CD pipeline** runs the same commands on every merge: test, build, migrate, deploy, check. If one step fails, the ones after it do not run." },
    { t: 'diagram', kind: 'flow', title: "One release", steps: [
      { label: 'Test', sub: 'pytest', tone: 'violet' },
      { label: 'Build', sub: 'image tagged with the commit', tone: 'cyan' },
      { label: 'Migrate', sub: 'alembic upgrade head', tone: 'amber' },
      { label: 'Deploy', sub: 'replace copies gradually', tone: 'green' },
      { label: 'Verify', sub: 'health, error rate', tone: 'gray' },
    ] },
    { t: 'p', text: "Tag each image with the Git commit, not only `latest`. Rolling back then means deploying the previous tag, and you always know which code is running. Remember that rolling back code does not undo a migration, which is another reason to keep schema changes backward compatible." },
    { t: 'h', text: "When the deploy goes wrong" },
    { t: 'p', text: "The first deploy rarely works, and that is normal. Read the platform's logs from the top, because the first error is usually the real one and the rest follow from it. Reproduce locally by running the same image with the same variable names before changing code at random." },
    { t: 'table', title: "First deploy problems", head: ["Symptom", "Likely cause"], rows: [
      ["Container exits at once", "A required setting is missing, or a package is not in `requirements.txt`"],
      ["Platform says nothing is listening", "Wrong port, or the server bound to 127.0.0.1 instead of 0.0.0.0"],
      ["502 from the proxy", "The app crashed or is still starting"],
      ["`relation does not exist`", "Migrations were not applied to this database"],
      ["Links use http behind HTTPS", "Missing proxy headers settings"],
      ["Uploads vanish after a release", "Files were written to the container's own disk"],
    ] },
    { t: 'quiz', q: "Your app runs as 4 containers that each run migrations on startup. What is the main risk?", options: ['The migrations run concurrently and can clash', 'The containers become larger', 'CORS stops working', 'Python cannot start'], answer: 0, why: "Run migrations once as a release step, then start the new containers." },
    { t: 'qa', title: "Interview round", items: [
      { q: "Why not use the development server in production?", a: "It is built for convenience: it watches files and reloads, listens locally and is not tuned or hardened. Use `fastapi run` or Uvicorn with a proper process or container manager behind HTTPS." },
      { q: "Liveness versus readiness?", a: "Liveness asks whether the process should be restarted. Readiness asks whether it should receive traffic right now, which can depend on the database and other essentials." },
      { q: "How do you deploy a schema change with no downtime?", a: "Expand and contract: add the new column in a backward compatible way, deploy code that writes both, backfill, switch reads, then drop the old column in a later release." },
      { q: "Your API is slow in production. Where do you look?", a: "Request logs and traces to find the slow endpoint, then database queries and indexes, blocking calls on the event loop, external service latency, pool exhaustion and CPU or memory limits." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Build the image and run it with `SECRET_KEY` deliberately missing. Correct behaviour: the container stops at once and `docker logs` names the missing field. Add it back: `curl http://127.0.0.1:8000/health/live` returns `{\"status\":\"ok\"}`." },
    { t: 'keypoints', items: [
      "One build, many environments: configuration comes from outside.",
      "A slim container, a non-root user and no secrets inside.",
      "Scale with workers or containers and watch database connections.",
      "Migrate once per release, add health checks.",
      "Log requests with IDs and plan how to roll back.",
    ] },
  ],
};

const django = {
  id: 'django-essentials', title: 'Django Essentials: Models, Admin and Views', minutes: 20, part: 'Part 4 · Django and Interviews',
  summary: "The batteries-included framework: define a model, get an admin panel, and serve pages with views.",
  blocks: [
    { t: 'h', text: "A different philosophy" },
    { t: 'p', text: "FastAPI gives you a small core and lets you choose the database layer, migrations and auth. **Django** ships them all: ORM, migrations, login system, admin panel, forms, templates and security protections. You follow its conventions and move quickly. Many companies have large Django codebases, so you will likely meet one." },
    { t: 'table', title: "FastAPI and Django side by side", head: ['Need', 'FastAPI', 'Django'], rows: [
      ['Database layer', 'You choose, often SQLAlchemy', 'Built-in ORM'],
      ['Migrations', 'Alembic', 'Built in'],
      ['Admin panel', 'Build or add a library', 'Built in'],
      ['Users and login', 'You assemble it', 'Built in'],
      ['Input checking', 'Pydantic models', 'Forms, or serializers in Django REST framework'],
      ['Best at', 'APIs, AI services, streaming', 'Data-heavy web apps and internal tools'],
    ] },
    { t: 'analogy', title: "Furnished flat or empty flat", text: "Django is a furnished flat: bed, cooker and wiring are there the day you move in, arranged the landlord's way. FastAPI is an empty, well-built flat: you pick every piece, which is freedom and also work." },
    { t: 'h', text: "Project and app" },
    { t: 'code', lang: 'bash', title: "Create a project", code: py`pip install django
django-admin startproject helpdesk .
python manage.py startapp tickets
python manage.py runserver`, notes: [
      { line: 1, text: "Django 6.1 needs Python 3.12 or newer" },
      { line: 2, text: "The project holds settings and top-level URLs. The dot avoids an extra folder" },
      { line: 3, text: "An app is one feature area. A project has many" },
      { line: 4, text: "Development server only, on http://127.0.0.1:8000" },
    ] },
    { t: 'p', text: "Add `\"tickets\"` to `INSTALLED_APPS` in `helpdesk/settings.py`. Django ignores an app's models until you do." },
    { t: 'diagram', kind: 'tree', title: "What you get", root: { label: 'project root', children: [
      { label: 'manage.py', sub: 'command runner' },
      { label: 'helpdesk/', children: [
        { label: 'settings.py', sub: 'database, apps, security' },
        { label: 'urls.py', sub: 'top-level routes' },
      ] },
      { label: 'tickets/', children: [
        { label: 'models.py', sub: 'tables' },
        { label: 'admin.py', sub: 'admin setup' },
        { label: 'views.py', sub: 'request handlers' },
        { label: 'migrations/' },
      ] },
    ] } },
    { t: 'h', text: "Models" },
    { t: 'code', lang: 'python', title: 'tickets/models.py', code: py`from django.conf import settings
from django.db import models


class Ticket(models.Model):
    class Priority(models.IntegerChoices):
        LOW = 1
        NORMAL = 2
        URGENT = 3

    title = models.CharField(max_length=120)
    details = models.TextField(blank=True)
    priority = models.IntegerField(choices=Priority, default=Priority.NORMAL)
    is_open = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="tickets",
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title`, notes: [
      { line: 5, text: "Each model class is a table. An id column is added for you" },
      { line: 12, text: "blank=True means forms may leave it empty" },
      { line: 18, text: "Deleting a user deletes their tickets. Choose this on purpose" },
      { line: 19, text: "Lets you write user.tickets.all()" },
      { line: 23, text: "Newest first by default" },
      { line: 25, text: "The readable name shown in the admin" },
    ] },
    { t: 'code', lang: 'bash', title: "Migrate and create an admin user", code: py`python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser`, notes: [
      { line: 1, text: "Writes migration files from your model changes" },
      { line: 2, text: "Applies them to the database" },
    ] },
    { t: 'code', lang: 'python', title: "Querying with the ORM (try it in: python manage.py shell)", code: py`from tickets.models import Ticket

open_tickets = Ticket.objects.filter(is_open=True)
urgent = open_tickets.filter(priority__gte=Ticket.Priority.URGENT)
vpn = Ticket.objects.filter(title__icontains="vpn").exclude(is_open=False)

for ticket in urgent.select_related("owner")[:10]:
    print(ticket.title, ticket.owner.username)

Ticket.objects.filter(pk=7).update(is_open=False)`, notes: [
      { line: 3, text: "Nothing is queried yet. QuerySets are lazy" },
      { line: 4, text: "Double underscore adds a lookup: greater than or equal" },
      { line: 7, text: "select_related joins the owner, avoiding a query per ticket" },
      { line: 10, text: "One UPDATE statement. It skips the model's save method and signals" },
    ] },
    { t: 'hand', text: "`select_related` follows a foreign key with a join. `prefetch_related` handles many-to-many and reverse relations with a second query. Interviewers love this one." },
    { t: 'quiz', q: "In Django, what do `makemigrations` and `migrate` do?", options: ['Both apply changes to the database', 'makemigrations writes migration files from model changes; migrate applies them', 'makemigrations copies data; migrate deletes it', 'migrate creates models from the database'], answer: 1, why: "One generates the versioned scripts, the other runs them against the database." },
    { t: 'h3', text: 'Walkthrough: counting queries' },
    { t: 'p', text: "A QuerySet is **lazy**: writing `Ticket.objects.filter(...)` sends nothing. SQL runs only when you loop over it, print it or call `len`. Here is what three orders from two customers cost." },
    { t: 'table', title: 'Looping and reading order.customer.name', head: ['Code', 'SQL queries', 'Why'], rows: [
      ['`Order.objects.all()`', '4', '1 for the orders, then 1 per order for its customer'],
      ['`Order.objects.select_related("customer")`', '1', 'A join brings each customer with its order'],
      ['`Order.objects.prefetch_related("customer")`', '2', 'Orders, then all needed customers at once']
    ] },
    { t: 'code', lang: 'sql', title: 'The one query behind select_related', code: py`SELECT "shop_order"."id", "shop_order"."total", "shop_order"."customer_id",
       "shop_customer"."id", "shop_customer"."name"
FROM "shop_order"
INNER JOIN "shop_customer"
  ON ("shop_order"."customer_id" = "shop_customer"."id")`, notes: [
      { line: 4, text: 'See any QuerySet\'s SQL with print(queryset.query)' }
    ] },
    { t: 'table', title: 'ORM lookups you will use daily', head: ['Lookup', 'Meaning'], rows: [
      ['`filter(priority=2)`', 'equals'],
      ['`filter(priority__gte=2)`', 'greater than or equal'],
      ['`filter(title__icontains="vpn")`', 'contains, ignoring case'],
      ['`filter(owner__username="asha")`', 'follow a relation (a join)'],
      ['`get(pk=7)`', 'exactly one row, or an error'],
      ['`annotate(n=Count("tickets"))`', 'add a count per row (a GROUP BY)']
    ] },
    { t: 'h', text: "The admin" },
    { t: 'p', text: "Register a model and Django gives your team a working screen to search, filter, create and edit records. For internal tools, this alone can save weeks." },
    { t: 'code', lang: 'python', title: 'tickets/admin.py', code: py`from django.contrib import admin

from .models import Ticket


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = ["title", "owner", "priority", "is_open", "created_at"]
    list_filter = ["is_open", "priority"]
    search_fields = ["title", "details", "owner__username"]
    actions = ["close_tickets"]

    @admin.action(description="Close selected tickets")
    def close_tickets(self, request, queryset):
        count = queryset.update(is_open=False)
        self.message_user(request, f"{count} ticket(s) closed")`, notes: [
      { line: 8, text: "Columns in the list page" },
      { line: 9, text: "Filter sidebar" },
      { line: 10, text: "A search box, even across relations" },
      { line: 14, text: "A bulk action on the rows the user ticked" },
    ] },
    { t: 'callout', kind: 'warn', title: "The admin is for trusted staff", text: "It is not your customer-facing interface. Use strong passwords, add two-factor sign-in where possible, and give staff only the permissions they need." },
    { t: 'h', text: "Views, URLs and templates" },
    { t: 'p', text: "A **view** takes a request and returns a response. Django calls its pattern **MTV**: Model (data), Template (HTML), View (logic)." },
    { t: 'diagram', kind: 'flow', title: "A Django request", steps: [
      { label: 'Middleware', sub: 'sessions, auth, CSRF', tone: 'amber' },
      { label: 'URLconf', sub: 'find the view', tone: 'violet' },
      { label: 'View', sub: 'your logic', tone: 'green' },
      { label: 'ORM', sub: 'read the data', tone: 'cyan' },
      { label: 'Template or JSON', sub: 'response', tone: 'gray' },
    ] },
    { t: 'code', lang: 'python', title: 'tickets/views.py', code: py`from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, render

from .models import Ticket


@login_required
def ticket_list(request):
    tickets = Ticket.objects.filter(owner=request.user)
    return render(request, "tickets/list.html", {"tickets": tickets})


@login_required
def ticket_detail(request, pk):
    ticket = get_object_or_404(Ticket, pk=pk, owner=request.user)
    return JsonResponse({"id": ticket.pk, "title": ticket.title})`, notes: [
      { line: 8, text: "Anonymous visitors are redirected to the login page" },
      { line: 11, text: "Fill a template with data and return HTML" },
      { line: 16, text: "404 if missing or owned by someone else" },
    ] },
    { t: 'code', lang: 'python', title: 'helpdesk/urls.py', code: py`from django.contrib import admin
from django.urls import include, path

from tickets import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("accounts/", include("django.contrib.auth.urls")),
    path("tickets/", views.ticket_list, name="ticket-list"),
    path("tickets/<int:pk>/", views.ticket_detail, name="ticket-detail"),
]`, notes: [
      { line: 8, text: "Ready-made login and logout views. You supply registration/login.html" },
      { line: 10, text: "int:pk captures a number and passes it to the view" },
    ] },
    { t: 'code', lang: 'html', title: 'tickets/templates/tickets/list.html', code: py`<h1>My tickets</h1>
<ul>
  {% for ticket in tickets %}
    <li>
      <a href="{% url 'ticket-detail' ticket.pk %}">{{ ticket.title }}</a>
    </li>
  {% empty %}
    <li>No tickets yet.</li>
  {% endfor %}
</ul>`, notes: [
      { line: 5, text: "Values are escaped automatically, which protects against script injection" },
      { line: 7, text: "Shown when the list is empty" },
    ] },
    { t: 'p', text: "Besides these **function views**, Django has **class-based views** such as `ListView` and `CreateView` that cover common pages with a few attributes. To build a JSON API in Django, most teams add **Django REST framework** or **Django Ninja**." },
    { t: 'hand', text: "Before going live set `DEBUG = False`, move `SECRET_KEY` to the environment, set `ALLOWED_HOSTS`, and run `python manage.py check --deploy`. A debug page on a public site shows your insides to everyone." },
    { t: 'callout', kind: 'info', title: "Versions", text: "As of December 2026, 6.1 is the newest series, 5.2 is the long-term support release still receiving security fixes, and the next LTS (6.2) is planned for April 2027. Check which one a codebase uses before reading its docs." },
    { t: 'h', text: "Forms and tests, also included" },
    { t: 'p', text: "A **ModelForm** builds validation from your model, and Django's test runner creates a temporary database for you." },
    { t: 'code', lang: 'python', title: "A create view with a form", code: py`from django import forms
from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render

from .models import Ticket


class TicketForm(forms.ModelForm):
    class Meta:
        model = Ticket
        fields = ["title", "details", "priority"]


@login_required
def ticket_create(request):
    form = TicketForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        ticket = form.save(commit=False)
        ticket.owner = request.user
        ticket.save()
        return redirect("ticket-list")
    return render(request, "tickets/form.html", {"form": form})`, notes: [
      { line: 11, text: "List allowed fields, so nobody can post their own owner value" },
      { line: 17, text: "Validation runs here and errors are kept on the form" },
      { line: 19, text: "The server decides the owner" },
      { line: 21, text: "Redirect after a successful POST, so refreshing does not submit twice" },
    ] },
    { t: 'p', text: "To use it, add a `tickets/new/` path in `urls.py` and a `form.html` template containing a form with `method=\"post\"`, the `csrf_token` tag and `form.as_p`." },
    { t: 'h', text: "Finding your way in an existing codebase" },
    { t: 'p', text: "On the job you will usually inherit a Django project rather than start one. Begin with `urls.py` to find which view serves a page, follow it into `views.py`, then read `models.py` to understand the data. `python manage.py showmigrations` tells you what the database has applied, and `python manage.py shell` lets you explore with real queries. Be careful: that shell talks to whatever database the settings point at." },
    { t: 'table', title: "Where to look", head: ["Question", "Open"], rows: [
      ["Which code runs for this address?", "`urls.py`, then the view it names"],
      ["What tables exist?", "`models.py` in each app"],
      ["What runs on every request?", "`MIDDLEWARE` in `settings.py`"],
      ["Why did something happen on save?", "The model's `save` method and `signals.py`"],
      ["Where is the HTML?", "`templates/` folders"],
      ["Which version is this?", "`requirements.txt` or `pyproject.toml`"],
    ] },
    { t: 'quiz', q: "A Django page lists 100 orders and shows each order's customer name through a foreign key, running 101 queries. What fixes it?", options: ['`select_related` on the customer', 'Caching the admin', 'Turning off DEBUG', 'Using `exclude` instead of `filter`'], answer: 0, why: "`select_related` fetches the related row in the same query with a join." },
    { t: 'qa', title: "Interview round", items: [
      { q: "Explain Django's MTV pattern.", a: "Models define data and database access, templates define presentation, and views hold the request logic that connects them. URL configuration maps paths to views." },
      { q: "What is middleware in Django?", a: "Layers that process every request on the way in and every response on the way out, used for sessions, authentication, CSRF protection and security headers." },
      { q: "What is CSRF and how does Django handle it?", a: "A malicious site makes a logged-in user's browser submit a request using their cookies. Django requires a secret token in unsafe requests, added to forms with the `csrf_token` tag and checked by middleware." },
      { q: "When would you choose Django over FastAPI?", a: "When the product needs a database-driven site, user management and an admin panel quickly. FastAPI fits lean APIs, async-heavy work and model serving. Teams sometimes run both." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add a `Comment` model with a foreign key to `Ticket` (`related_name=\"comments\"`), migrate, register it in the admin and add three comments there. Then in the shell print `Ticket.objects.first().comments.count()`. A correct result is `3` if all three went to that ticket, and your new migration file appears in `tickets/migrations/`." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`no such table` or `relation does not exist`', 'Migrations not made or not applied', '`makemigrations`, then `migrate`'],
      ['`makemigrations` says no changes', 'The app is not in `INSTALLED_APPS`', 'Add it'],
      ['`TemplateDoesNotExist`', 'Wrong folder', 'Use `app/templates/app/name.html`'],
      ['403 CSRF verification failed', 'The form has no token', 'Add the `csrf_token` tag inside the form'],
      ['`DisallowedHost`', 'The domain is not listed', 'Add it to `ALLOWED_HOSTS`']
    ] },
    { t: 'keypoints', items: [
      "Django includes ORM, migrations, auth, admin and security by default.",
      "Models define tables; `makemigrations` then `migrate`.",
      "Registering a model gives you a useful admin screen.",
      "Views handle requests, URLconf routes them, templates render HTML.",
      "Avoid N+1 with `select_related` and `prefetch_related`.",
    ] },
  ],
};

const interview = {
  id: 'python-web-interview-round', title: 'Interview Round: Python Backends', minutes: 18, part: 'Part 4 · Django and Interviews',
  summary: "How to answer design, debugging and coding questions, with a worked example for AI and customer-facing roles.",
  blocks: [
    { t: 'h', text: "What interviewers are really checking" },
    { t: 'p', text: "They rarely want a recital of features. They want to see that you can **explain a request from end to end**, notice what can go wrong and choose a sensible trade-off. AI full stack and Forward Deployed Engineer interviews often add a messy customer scenario and watch how you narrow it down." },
    { t: 'diagram', kind: 'flow', title: "A path that works for any design question", steps: [
      { label: 'Clarify', sub: 'users, size, must-haves', tone: 'violet' },
      { label: 'Data', sub: 'tables and ownership', tone: 'cyan' },
      { label: 'Endpoints', sub: 'methods, inputs, status codes', tone: 'green' },
      { label: 'Failure', sub: 'slow, down, abused', tone: 'red' },
      { label: 'Operate', sub: 'logs, cost, rollout', tone: 'amber' },
    ] },
    { t: 'hand', text: "Ask two or three questions before you design. Jumping straight to tools is the most common way strong coders lose this round." },
    { t: 'h', text: "Worked scenario: ask questions about company documents" },
    { t: 'p', text: "\"A customer wants staff to upload policy documents and ask questions about them.\" Start with the questions: How many documents and users? May everyone see every document? How fresh must answers be? What happens if an answer is wrong?" },
    { t: 'table', title: "A first API design", head: ['Endpoint', 'Does', 'Notes'], rows: [
      ['`POST /documents`', 'Upload a file', 'Auth, size and type limits, returns 202 and an ID'],
      ['`GET /documents/{id}`', 'Processing status', 'Owner or team check'],
      ['`POST /questions`', 'Ask and stream an answer', 'SSE, rate limit, cite the source passages'],
      ['`POST /questions/{id}/feedback`', 'Thumbs up or down', 'Feeds your evaluation set'],
    ] },
    { t: 'diagram', kind: 'seq', title: "Slow work goes to a worker", actors: ['Client', 'API', 'Queue', 'Worker'], messages: [
      { from: 0, to: 1, text: "upload document" },
      { from: 1, to: 2, text: "enqueue indexing job" },
      { from: 1, to: 0, text: "202 Accepted + id", dashed: true },
      { from: 2, to: 3, text: "job" },
      { from: 0, to: 1, text: "GET status" },
      { from: 1, to: 0, text: "ready", dashed: true },
    ] },
    { t: 'p', text: "Then name the risks yourself: documents leaking between teams (filter retrieval by permission, not only the final answer), invented answers (show sources and say when nothing was found), instructions hidden inside documents (the model gets no power to act on them) and cost (limits and usage logs)." },
    { t: 'h3', text: 'Walkthrough: one request, told in order' },
    { t: 'diagram', kind: 'layers', title: 'What to narrate for "what happens when a user asks a question?"', layers: [
      { label: 'Browser', sub: 'sends HTTPS request with a token', tone: 'violet' },
      { label: 'Proxy or load balancer', sub: 'TLS, size limit, picks a copy', tone: 'cyan' },
      { label: 'Uvicorn and middleware', sub: 'request ID, CORS, logging', tone: 'amber' },
      { label: 'Dependencies and validation', sub: 'who is it, is the input valid', tone: 'pink' },
      { label: 'Your endpoint', sub: 'permission-filtered search, model call', tone: 'green' },
      { label: 'Database and model API', sub: 'with timeouts', tone: 'gray' }
    ] },
    { t: 'h', text: "A coding task to practise" },
    { t: 'p', text: "A frequent exercise: \"limit each user to N requests per minute.\" Here is a clear single-process version." },
    { t: 'code', lang: 'python', title: 'rate_limit.py: a sliding window', code: py`import time
from collections import defaultdict, deque


class RateLimiter:
    def __init__(self, limit: int, window: float, clock=time.monotonic):
        self.limit = limit
        self.window = window
        self.clock = clock
        self.hits: dict[str, deque[float]] = defaultdict(deque)

    def allow(self, user: str) -> bool:
        now = self.clock()
        recent = self.hits[user]
        while recent and now - recent[0] >= self.window:
            recent.popleft()
        if len(recent) >= self.limit:
            return False
        recent.append(now)
        return True


fake_time = [0.0]
limiter = RateLimiter(limit=2, window=60, clock=lambda: fake_time[0])
print([limiter.allow("meera") for _ in range(3)])
fake_time[0] = 61.0
print(limiter.allow("meera"))`, output: py`[True, True, False]
True`, notes: [
      { line: 6, text: "Passing the clock in makes time testable without sleeping" },
      { line: 10, text: "One queue of timestamps per user" },
      { line: 15, text: "Drop hits that left the window" },
      { line: 18, text: "A rejected call is not recorded" },
    ] },
    { t: 'p', text: "Now say what is wrong with it before they do. The counts live in one process, so with four copies a user gets four times the limit. They vanish on restart, and idle users stay in the dictionary. In production you would keep the counters in a shared store such as Redis, or use the limiter in your API gateway." },
    { t: 'callout', kind: 'interview', title: "Say the trade-off out loud", text: "\"I would start with this because it is simple and correct for one server. It breaks when we add a second one, and then I would move the state to Redis.\" That sentence shows more seniority than a complicated first answer." },
    { t: 'quiz', q: "An in-memory rate limiter allows 10 requests per minute. The service runs 3 independent processes behind a load balancer. What can one user get?", options: ['Exactly 10 per minute', 'Up to about 30 per minute', 'Zero, because processes conflict', '10 per second'], answer: 1, why: "Each process counts separately. A shared store such as Redis gives one common count." },
    { t: 'h3', text: 'Tracing the limiter' },
    { t: 'table', title: 'limit=2, window=60', head: ['Time', 'Stored hits before', 'Action', 'allow returns'], rows: [
      ['0', '`[]`', 'add 0', 'True'],
      ['0', '`[0]`', 'add 0', 'True'],
      ['0', '`[0, 0]`', 'full', 'False'],
      ['61', '`[0, 0]`', 'drop both (61 seconds old), add 61', 'True']
    ] },
    { t: 'p', text: "Notice that the rejected call is not recorded. If it were, a client that kept hammering would never get back in, which may or may not be what the product wants. Raising that question is a good sign." },
    { t: 'h', text: "Debugging questions" },
    { t: 'table', title: "Symptom, first suspects", head: ['Symptom', 'Look at'], rows: [
      ['All requests slow at once', 'Blocking call inside `async def`, exhausted pool, CPU saturated'],
      ['One list endpoint slow', 'N+1 queries, missing index, no pagination'],
      ['Works locally, fails deployed', 'Environment variables, migrations not applied, CORS origin, file system'],
      ['Random 500 errors', 'Logs by request ID, external timeouts, dropped database connections'],
      ['Stream arrives all at once', 'A proxy or compression layer buffering the response'],
      ['Users see each other\'s data', 'Missing ownership filter, shared global state, bad cache key'],
    ] },
    { t: 'hand', text: "Describe how you would **find** the cause before you guess it: read the logs, reproduce it, measure, change one thing." },
    { t: 'code', lang: 'python', title: "Spot the problems (a classic review question)", code: py`results_cache = []


@app.get("/search")
async def search(term: str, results=results_cache):
    rows = db.execute(f"SELECT * FROM users WHERE name = '{term}'")
    for row in rows:
        results.append(row)
    return results`, notes: [
      { line: 1, text: "Global list shared by every user" },
      { line: 5, text: "A mutable default keeps growing, and no login is required" },
      { line: 6, text: "SQL injection, plus a blocking call on the event loop" },
      { line: 9, text: "Returns whole rows, including password hashes, with no limit" },
    ] },
    { t: 'table', title: 'Answer to the review snippet', head: ['Problem', 'Effect', 'Fix'], rows: [
      ['f-string builds the SQL', 'SQL injection', 'Pass `term` as a parameter'],
      ['`results=results_cache` is a shared list', 'It grows for ever and users see each other\'s rows', 'Create the list inside the function'],
      ['Blocking `db.execute` inside `async def`', 'Every request stalls', 'Use plain `def` or an async driver'],
      ['`SELECT *` on users', 'Password hashes can leak', 'Select named columns and use a response model'],
      ['No login, no limit, no page size', 'Anyone can dump the table', 'Add a dependency and `LIMIT`']
    ] },
    { t: 'h', text: "For customer-facing roles" },
    { t: 'cards', items: [
      { title: 'Scope small', text: "Offer a first version that works on one team's real data in days." },
      { title: 'Agree on success', text: "Pick a measure, such as minutes saved per ticket, before building." },
      { title: 'Explain simply', text: "Say what it does, where it can be wrong and who checks it." },
      { title: 'Leave it runnable', text: "Docs, tests, config and a handover note." },
    ] },
    { t: 'analogy', title: "A doctor, not a pharmacist", text: "A pharmacist hands over what is asked for. A doctor asks where it hurts first. In a scenario round, \"we need a chatbot\" is a symptom. Find the problem behind it before prescribing anything." },
    { t: 'h', text: "Telling your project story" },
    { t: 'p', text: "Expect \"tell me about a backend you built\". A small project explained well beats a big one you cannot defend. Prepare two minutes in this order." },
    { t: 'steps', items: [
      { title: 'The problem', text: "Who needed it and why. One or two sentences." },
      { title: 'The shape', text: "Main endpoints, data model and what is hosted where." },
      { title: 'One hard part', text: "A real bug or decision, the options you saw and why you chose one." },
      { title: 'Proof and limits', text: "How you tested it, what you measured and what you would improve next." },
    ] },
    { t: 'h', text: "Weak and strong answers" },
    { t: 'p', text: "The difference is usually not knowledge. A strong answer is specific, names a condition and admits a cost. Practise saying your answers aloud, because a sentence that looks clear in your head often comes out tangled the first time." },
    { t: 'table', title: "Make the answer concrete", head: ["Question", "Weak", "Stronger"], rows: [
      ["Why FastAPI?", "It is fast and popular", "Most of our time is waiting on model calls, so async helps, and typed validation catches bad input early"],
      ["How do you scale it?", "Add more servers", "First find the limit. Then add stateless copies and watch database connections"],
      ["Is it secure?", "We use JWT", "Passwords are hashed, tokens expire, and every query is filtered by owner, with a test for it"],
      ["How do you know it works?", "I tried it", "API tests on each push, request logs and an evaluation set for the model answers"],
    ] },
    { t: 'quiz', q: "A customer says \"build us an AI assistant\". What is the best first step?", options: ['Choose a vector database', 'Fine-tune a model', 'Write the frontend', 'Ask who will use it, for what task, with which data, and how success is measured'], answer: 3, why: "Scope and success criteria decide every later technical choice." },
    { t: 'qa', title: "Rapid fire", items: [
      { q: "What happens between a request arriving and your FastAPI function running?", a: "Uvicorn parses HTTP and calls the ASGI app, middleware runs, the router matches the path and method, dependencies are resolved, parameters are validated, then the function is called." },
      { q: "What are dependencies good for?", a: "Shared setup such as database sessions, the current user, settings and permission checks. They are composable, cached per request by default and replaceable in tests." },
      { q: "What is an idempotent operation, and why care?", a: "Doing it twice has the same effect as once. Clients retry after timeouts, so for creating payments or orders accept an idempotency key and return the first result on repeats." },
      { q: "How do you paginate a very large table?", a: "Offset paging is simple but slows down and can skip rows as data changes. Cursor paging, filtering by the last seen indexed value, stays fast and stable." },
      { q: "What is the GIL, and does it matter for web apps?", a: "In the standard CPython build, one thread executes Python bytecode at a time. I/O releases it, so web apps still benefit from threads and async. CPU-heavy work uses processes. A free-threaded build also exists, so check which build and libraries you run." },
      { q: "How would you version an API?", a: "Avoid breaking changes by only adding fields. When you must break, publish a new version such as `/v2`, support both for a stated period and watch who still calls the old one." },
      { q: "How do you add caching safely?", a: "Cache what is read often and changes rarely, include the user or tenant in the key when data is private, set an expiry and decide how updates invalidate it." },
      { q: "An LLM endpoint must return structured data. What do you do?", a: "Ask for output that follows a schema using the provider's structured output feature, validate it with Pydantic, and handle failure, truncation and refusal explicitly." },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Record yourself answering \"design an API for uploading CSV files and reporting bad rows\" in five minutes. A good recording asks about file size and who may upload, names at least three endpoints with status codes, moves slow work to a worker, and states two things that can fail and how you would notice." },
    { t: 'keypoints', items: [
      "Clarify, then data, endpoints, failures and operations.",
      "State limits and trade-offs of your own solution first.",
      "Debug with evidence: logs, reproduction, measurement.",
      "In reviews, look for injection, shared state, blocking calls and leaked fields.",
      "For customer problems, scope small and agree how to measure success.",
    ] },
  ],
};

export default {
  id: 'python-web', title: 'FastAPI & Django', icon: 'fastapi', color: '#2a9d8f', desc: 'Python backends for APIs, data and AI products.', level: 'Intermediate',
  lectures: [httpAndVenv, firstApp, inputs, errors, asyncLecture, database, auth, llm, extras, testing, deploying, django, interview],
};
