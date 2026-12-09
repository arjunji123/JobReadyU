// Python and C++ interview questions. Every snippet was run (python3 3.12, C++17 with clang++) and the shown output matches.
const r = String.raw;

export default [
  // ===================== PYTHON =====================
  {
    id: 'py-list-tuple-set-dict',
    topic: 'python', lecture: 'collections',
    q: 'What is the difference between a list, tuple, set and dictionary in Python? What are their time complexities?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'accenture', 'amazon', 'early-startup'],
    mins: 4,
    short: 'A list is an ordered, mutable sequence. A tuple is an ordered, immutable sequence. A set is an unordered collection of unique items. A dict maps unique keys to values and keeps insertion order. Set and dict lookups are O(1) on average because they use hashing, while checking membership in a list or tuple is O(n).',
    answer: [
      { t: 'p', text: 'Pick the type by asking two questions: **do I need order or position**, and **do I need fast lookup**? Lists and tuples are sequences you index by position. Sets and dicts are hash tables, so they find an item without scanning.' },
      { t: 'table', title: 'Cheat sheet', head: ['Type', 'Mutable', 'Order', 'Duplicates', 'x in c', 'Add item'], rows: [
        ['`list`', 'Yes', 'Yes, by index', 'Allowed', 'O(n)', '`append` O(1) amortised, insert at front O(n)'],
        ['`tuple`', 'No', 'Yes, by index', 'Allowed', 'O(n)', 'Not possible, build a new tuple'],
        ['`set`', 'Yes', 'No index', 'Not allowed', 'O(1) average', '`add` O(1) average'],
        ['`dict`', 'Yes', 'Insertion order (3.7+)', 'Keys unique', 'O(1) average by key', 'O(1) average'],
      ] },
      {
        t: 'code', lang: 'python', title: 'Hashing decides what can be a key',
        code: r`point = (3, 4)\nlookup = {point: 'A'}\nprint(lookup[(3, 4)])\ntry:\n    lookup[[3, 4]] = 'B'\nexcept TypeError as e:\n    print(e)`.replace(/\\n/g, '\n'),
        output: "A\nunhashable type: 'list'",
        notes: [
          { line: 1, text: 'A tuple of numbers is immutable, so it has a stable hash and can be a dict key.' },
          { line: 5, text: 'A list can change, so its hash could change. Python refuses to hash it.' },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'What to add', text: 'Say that "x in my_list" inside a loop is the classic hidden O(n squared). Convert the list to a set once, and each check becomes O(1). Also mention that set and dict need hashable items or keys.' },
    ],
    followups: ['Why can a tuple be a dict key but a list cannot?', 'How would you remove duplicates from a list and keep the order?', 'How does a dict handle two keys with the same hash?'],
    tags: ['collections', 'complexity'],
  },
  {
    id: 'py-mutable-default-argument',
    topic: 'python', lecture: 'functions',
    q: 'What is wrong with def add_item(item, bucket=[])? What does it print when you call it repeatedly?',
    level: 'easy', kind: 'debug', round: 'screening',
    companies: ['tcs', 'infosys', 'cognizant', 'accenture', 'google', 'amazon', 'ai-startup', 'early-startup'],
    mins: 4,
    short: 'Default values are created once, when the function is defined, not on every call. A mutable default such as a list is therefore shared by all calls that do not pass their own. The fix is to use None as the default and create a fresh list inside the function.',
    answer: [
      { t: 'p', text: 'Python evaluates default argument expressions **one time**, at the moment `def` runs. The resulting object is stored on the function. If it is a list, every call without that argument gets the very same list.' },
      {
        t: 'code', lang: 'python', title: 'The trap',
        code: r`def add_item(item, bucket=[]):\n    bucket.append(item)\n    return bucket\n\nprint(add_item(1))\nprint(add_item(2))\nprint(add_item(3, []))\nprint(add_item.__defaults__)`.replace(/\\n/g, '\n'),
        output: '[1]\n[1, 2]\n[3]\n([1, 2],)',
        notes: [
          { line: 1, text: 'This list is created once and stored in `add_item.__defaults__`.' },
          { line: 6, text: 'The second call mutates the same list, so it prints [1, 2].' },
          { line: 7, text: 'Passing your own list avoids the shared default, so the result is just [3].' },
        ],
      },
      {
        t: 'code', lang: 'python', title: 'The fix',
        code: r`def add_item(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket\n\nprint(add_item(1))\nprint(add_item(2))`.replace(/\\n/g, '\n'),
        output: '[1]\n[2]',
        notes: [{ line: 2, text: 'Use `is None`, not `if not bucket`, so a caller who passes an empty list still gets that list used.' }],
      },
      { t: 'callout', kind: 'remember', title: 'Applies to every mutable default', text: 'Lists, dicts, sets and your own objects all behave this way. Immutable defaults such as numbers, strings, tuples and None are safe. In a dataclass, use `field(default_factory=list)` for the same reason.' },
    ],
    followups: ['When is a shared mutable default actually useful?', 'Does the same problem happen with default values in a class body?', 'How do dataclasses protect you from this?'],
    tags: ['functions', 'gotchas'],
  },
  {
    id: 'py-is-vs-equals',
    topic: 'python', lecture: 'getting-started',
    q: 'What is the difference between == and is in Python? When should you use each?',
    level: 'easy', kind: 'output', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'hcltech', 'techmahindra', 'capgemini', 'accenture', 'growth-startup'],
    mins: 3,
    short: '== compares values by calling __eq__. is compares identity, meaning whether both names point to the exact same object in memory. Use == for values and is only for singletons such as None, True and False.',
    answer: [
      { t: 'p', text: 'Every object has an identity (see `id(x)`). `is` checks that two names refer to the **same object**. `==` asks the object whether it considers itself **equal** to another, which a class can customise with `__eq__`.' },
      {
        t: 'code', lang: 'python', title: 'Equal but not identical',
        code: r`x = [1, 2]\ny = [1, 2]\nz = x\nprint(x == y)\nprint(x is y)\nprint(x is z)`.replace(/\\n/g, '\n'),
        output: 'True\nFalse\nTrue',
        notes: [
          { line: 4, text: 'Same contents, so == is True.' },
          { line: 5, text: 'Two separate list objects, so is is False.' },
          { line: 6, text: 'z is just another name for the same list.' },
        ],
      },
      { t: 'diagram', kind: 'cells', title: 'Names point to objects', rows: [
        { label: 'x and z', cells: ['list object A', '[1, 2]'], highlight: [0] },
        { label: 'y', cells: ['list object B', '[1, 2]'], highlight: [0] },
      ] },
      { t: 'callout', kind: 'mistake', title: 'Do not rely on is for numbers or strings', text: 'CPython caches small integers and some strings, so `is` can look like it works and then fail with larger values. That is an implementation detail. Python even warns with SyntaxWarning when you write `x is 5`.' },
      { t: 'p', text: 'The one place `is` is the right tool is `if value is None`, because there is exactly one `None` object and a class cannot fake it by overriding `__eq__`.' },
    ],
    followups: ['Why does `is None` beat `== None`?', 'What does id() return in CPython?', 'Why can two equal strings sometimes be the same object?'],
    tags: ['identity', 'equality'],
  },
  {
    id: 'py-shallow-vs-deep-copy',
    topic: 'python', lecture: 'collections',
    q: 'What is the difference between a shallow copy and a deep copy? Predict the output of the snippet.',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'wipro', 'amazon', 'microsoft', 'growth-startup', 'ai-startup'],
    mins: 5,
    short: 'A shallow copy makes a new outer container but reuses the same inner objects. A deep copy recursively copies everything, so nothing is shared. Changing a nested item through the original shows up in a shallow copy but not in a deep copy.',
    answer: [
      { t: 'p', text: '`list(a)`, `a[:]`, `a.copy()` and `copy.copy(a)` are all **shallow**. They copy the references in the outer list, not the objects those references point to. `copy.deepcopy(a)` walks the whole structure and builds new copies of every inner object.' },
      {
        t: 'code', lang: 'python', title: 'Which copy sees the change?',
        code: r`import copy\n\norig = [[1, 2], [3, 4]]\nshallow = copy.copy(orig)\ndeep = copy.deepcopy(orig)\n\norig[0].append(99)\nprint(shallow)\nprint(deep)\n\norig.append([5])\nprint(shallow)`.replace(/\\n/g, '\n'),
        output: '[[1, 2, 99], [3, 4]]\n[[1, 2], [3, 4]]\n[[1, 2, 99], [3, 4]]',
        notes: [
          { line: 4, text: 'New outer list, but its two slots still point to the same inner lists.' },
          { line: 8, text: 'The inner list is shared, so the shallow copy sees 99.' },
          { line: 12, text: 'Appending to the outer list only changes the original outer list. The shallow copy has its own outer list.' },
        ],
      },
      { t: 'diagram', kind: 'cells', title: 'What each copy holds', rows: [
        { label: 'orig (outer)', cells: ['ref to A', 'ref to B'], highlight: [0, 1] },
        { label: 'shallow (outer)', cells: ['ref to A', 'ref to B'], highlight: [0, 1] },
        { label: 'deep (outer)', cells: ['ref to A copy', 'ref to B copy'] },
      ] },
      { t: 'callout', kind: 'interview', title: 'Trade-offs to mention', text: 'Deep copy is slower and uses more memory. It handles cycles safely through a memo dictionary, and a class can customise it with `__deepcopy__`. For a flat list of numbers or strings, a shallow copy is already enough because those items are immutable.' },
    ],
    followups: ['What does [[0] * 3] * 3 create, and why is it a bug in a grid?', 'How does deepcopy avoid infinite loops on circular references?', 'Is slicing a list a deep or shallow copy?'],
    tags: ['copy', 'references'],
  },
  {
    id: 'py-args-kwargs',
    topic: 'python', lecture: 'functions',
    q: 'What are *args and **kwargs? How do you unpack arguments when calling a function?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcltech', 'techmahindra', 'early-startup', 'ai-startup'],
    mins: 4,
    short: '*args collects extra positional arguments into a tuple, and **kwargs collects extra keyword arguments into a dict. At the call site, * unpacks an iterable into positional arguments and ** unpacks a dict into keyword arguments. They are how wrappers, decorators and flexible APIs forward arguments.',
    answer: [
      { t: 'p', text: 'The names `args` and `kwargs` are only a convention. What matters is the star. One star **packs** (in a definition) or **unpacks** (in a call) positional values. Two stars do the same for named values.' },
      {
        t: 'code', lang: 'python', title: 'Packing and unpacking',
        code: r`def report(title, *scores, sep='-', **meta):\n    print(title, scores, sep, meta)\n\nreport('t', 1, 2, sep='|', user='asha', id=7)\n\nnums = [1, 2]\nopts = {'user': 'x'}\nreport('u', *nums, **opts)`.replace(/\\n/g, '\n'),
        output: "t (1, 2) | {'user': 'asha', 'id': 7}\nu (1, 2) - {'user': 'x'}",
        notes: [
          { line: 1, text: '`*scores` swallows all extra positional values as a tuple.' },
          { line: 1, text: '`sep` comes after `*scores`, so it is keyword-only and can only be passed by name.' },
          { line: 8, text: 'Star unpacks the list into separate arguments. Double star unpacks the dict into keywords.' },
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Where you will really use it', text: 'Decorators use `*args, **kwargs` to forward any call unchanged. Subclasses use `super().__init__(*args, **kwargs)` to pass options up. Python also has `/` and `*` markers in a signature to force positional-only or keyword-only parameters.' },
      { t: 'p', text: 'Order in a signature is: normal parameters, `*args`, keyword-only parameters, then `**kwargs`.' },
    ],
    followups: ['What does a bare * in a parameter list do?', 'Can you merge two dicts with **? What happens on duplicate keys?', 'What error do you get if you pass the same argument twice?'],
    tags: ['functions', 'arguments'],
  },
  {
    id: 'py-list-comprehension-vs-generator',
    topic: 'python', lecture: 'comprehensions-generators-decorators',
    q: 'What is the difference between a list comprehension and a generator expression? What does the snippet print?',
    level: 'easy', kind: 'output', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'capgemini', 'accenture', 'amazon', 'growth-startup', 'ai-startup'],
    mins: 4,
    short: 'A list comprehension builds the whole list in memory right away. A generator expression produces values one at a time, only when asked, so it uses almost no memory but can be consumed just once. Use a generator when you only need to loop or aggregate once.',
    answer: [
      { t: 'p', text: 'The only syntax difference is the bracket. Square brackets make a **list**. Round brackets make a **generator**, which is a lazy iterator.' },
      {
        t: 'code', lang: 'python', title: 'Eager vs lazy',
        code: r`squares = [n * n for n in range(5)]\nlazy = (n * n for n in range(5))\n\nprint(squares)\nprint(sum(lazy))\nprint(sum(lazy))`.replace(/\\n/g, '\n'),
        output: '[0, 1, 4, 9, 16]\n30\n0',
        notes: [
          { line: 1, text: 'All five values exist in memory at once.' },
          { line: 2, text: 'Nothing is computed yet. `lazy` just remembers how to produce values.' },
          { line: 6, text: 'The generator is already exhausted, so the second sum is 0, with no error.' },
        ],
      },
      { t: 'compare', left: { title: 'List comprehension', tone: 'neutral', items: ['Memory grows with the data', 'Supports indexing, len and repeat loops', 'Best when you need the list again'] }, right: { title: 'Generator expression', tone: 'good', items: ['Constant memory', 'One pass only', 'Best for sum, any, all, max over big data'] } },
      { t: 'callout', kind: 'tip', title: 'Related forms', text: 'Python also has set comprehensions `{x for x in data}` and dict comprehensions `{k: v for k, v in pairs}`. A generator passed as the only argument needs no extra brackets: `sum(n * n for n in data)`.' },
    ],
    followups: ['How would you read a 10 GB file line by line without loading it?', 'Can you use len() or indexing on a generator?', 'Is a list comprehension always faster than a for loop with append?'],
    tags: ['comprehensions', 'generators', 'memory'],
  },
  {
    id: 'py-generators-yield',
    topic: 'python', lecture: 'comprehensions-generators-decorators',
    q: 'How do iterators and generators work? What does yield do, and in what order does this code print?',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['google', 'amazon', 'microsoft', 'atlassian', 'uber', 'tcs', 'infosys', 'ai-startup'],
    mins: 5,
    short: 'An iterator is any object with __iter__ and __next__. A generator function is a shortcut: when it contains yield, calling it returns a generator object without running any code. Each next() runs the body until the next yield, hands back the value and pauses with all local state kept.',
    answer: [
      { t: 'p', text: 'A `for` loop calls `iter()` on the object, then calls `next()` repeatedly until `StopIteration` is raised. A generator gives you that protocol without writing a class. `yield` **pauses** the function and remembers where it was, so the next `next()` resumes right after it.' },
      {
        t: 'code', lang: 'python', title: 'Follow the pauses',
        code: r`def countdown(n):\n    print('start')\n    while n > 0:\n        yield n\n        n -= 1\n    print('done')\n\ng = countdown(2)\nprint('created')\nprint(next(g))\nprint(next(g))\nprint(next(g, 'empty'))`.replace(/\\n/g, '\n'),
        output: 'created\nstart\n2\n1\ndone\nempty',
        notes: [
          { line: 8, text: 'Calling the function runs nothing. It only creates the generator object.' },
          { line: 10, text: 'The first next() runs from the top, prints start, then pauses at the first yield and returns 2.' },
          { line: 12, text: 'The loop ends, done prints, then StopIteration is raised. The default value empty is returned instead of an error.' },
        ],
      },
      { t: 'diagram', kind: 'flow', title: 'Life of a generator', steps: [{ label: 'Call function', sub: 'returns generator', tone: 'cyan' }, { label: 'next()', sub: 'run to yield', tone: 'green' }, { label: 'Paused', sub: 'locals kept', tone: 'amber' }, { label: 'next()', sub: 'resume', tone: 'green' }, { label: 'Return', sub: 'StopIteration', tone: 'red' }] },
      { t: 'callout', kind: 'interview', title: 'What a strong answer adds', text: 'Generators are memory friendly (stream a huge file), lazy (infinite sequences) and composable in pipelines. `yield from other()` delegates to another iterable. Remember they are single-use, and `send()` can push a value back in, which is how coroutines started.' },
    ],
    followups: ['What is the difference between an iterable and an iterator?', 'What does yield from do?', 'How would you write an infinite Fibonacci generator and take the first 10 values?'],
    tags: ['generators', 'iterators', 'yield'],
  },
  {
    id: 'py-decorator-timing',
    topic: 'python', lecture: 'comprehensions-generators-decorators',
    q: 'What is a decorator? Write one that prints how long a function takes to run.',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['google', 'amazon', 'uber', 'razorpay', 'stripe', 'tcs', 'infosys', 'growth-startup'],
    mins: 8,
    short: 'A decorator is a function that takes a function and returns a new function, usually a wrapper that adds behaviour before or after the original call. The @name syntax is shorthand for func = name(func). Always use functools.wraps so the wrapper keeps the original name and docstring.',
    answer: [
      { t: 'p', text: 'Functions are objects, so you can pass them around. A decorator uses a **closure**: the inner `wrapper` remembers `func` and forwards every call with `*args, **kwargs`.' },
      {
        t: 'code', lang: 'python', title: 'A timing decorator',
        code: r`import functools\nimport time\n\ndef timed(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        try:\n            return func(*args, **kwargs)\n        finally:\n            elapsed = time.perf_counter() - start\n            print(f'{func.__name__} took {elapsed:.1f}s')\n    return wrapper\n\n@timed\ndef slow_add(a, b):\n    time.sleep(0.1)\n    return a + b\n\nprint(slow_add(2, 3))\nprint(slow_add.__name__)`.replace(/\\n/g, '\n'),
        output: 'slow_add took 0.1s\n5\nslow_add',
        notes: [
          { line: 5, text: '`wraps` copies __name__ and __doc__ from func onto wrapper, which keeps debugging and help() honest.' },
          { line: 6, text: '`*args, **kwargs` lets the wrapper accept whatever the real function accepts.' },
          { line: 7, text: '`perf_counter` is the right clock for measuring durations.' },
          { line: 10, text: '`finally` prints the time even if the function raises.' },
          { line: 15, text: '`@timed` is the same as `slow_add = timed(slow_add)`.' },
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Decorators with arguments', text: 'For something like `@retry(times=3)`, add one more layer: a factory `retry(times)` that returns the real decorator. Inside the wrapper, loop up to `times` attempts, catch the exception, and re-raise on the last attempt.' },
      { t: 'callout', kind: 'mistake', title: 'Forgetting to return the result', text: 'If the wrapper does not return what func returns, the decorated function silently starts returning None.' },
    ],
    followups: ['How would you change this to accept @retry(times=3)?', 'Why do we need functools.wraps?', 'How do you decorate a method or an async function?'],
    complexity: { time: 'O(1) added per call', space: 'O(1)' },
    tags: ['decorators', 'closures'],
  },
  {
    id: 'py-context-manager',
    topic: 'python', lecture: 'files-exceptions',
    q: 'How does the with statement work? How do you write your own context manager?',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'accenture', 'microsoft', 'atlassian', 'stripe', 'early-startup'],
    mins: 6,
    short: 'with calls __enter__ when the block starts and __exit__ when it ends, even if an exception was raised. That guarantees cleanup such as closing files or releasing locks. You can write one as a class with those two methods or with the @contextmanager decorator and a single yield.',
    answer: [
      { t: 'p', text: 'A context manager is an object that **sets something up and always tears it down**. `with open(path) as f:` closes the file for you. The value after `as` is whatever `__enter__` returns. `__exit__` receives the exception details, and if it returns `True` the exception is swallowed.' },
      {
        t: 'code', lang: 'python', title: 'Class-based',
        code: r`class Resource:\n    def __enter__(self):\n        print('open')\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        print('close', exc_type.__name__ if exc_type else None)\n        return True  # suppress the exception\n\nwith Resource():\n    print('working')\n    raise ValueError('boom')\nprint('after')`.replace(/\\n/g, '\n'),
        output: 'open\nworking\nclose ValueError\nafter',
        notes: [
          { line: 2, text: 'Runs when the with block starts.' },
          { line: 6, text: 'Runs when the block ends, normally or with an error. The three arguments are None when there was no error.' },
          { line: 8, text: 'Returning True hides the ValueError, so the program continues after the block. Return False or None to let it propagate.' },
        ],
      },
      {
        t: 'code', lang: 'python', title: 'Generator-based, usually shorter',
        code: r`from contextlib import contextmanager\n\n@contextmanager\ndef opened(name):\n    print('acquire', name)\n    try:\n        yield name.upper()\n    finally:\n        print('release', name)\n\nwith opened('db') as handle:\n    print('using', handle)`.replace(/\\n/g, '\n'),
        output: 'acquire db\nusing DB\nrelease db',
        notes: [
          { line: 7, text: 'Everything before yield is setup. The yielded value goes to `as`.' },
          { line: 9, text: 'Put cleanup in `finally` so it runs even when the block raises.' },
        ],
      },
      { t: 'callout', kind: 'remember', title: 'Common real uses', text: 'Files, locks (`with lock:`), database transactions, temporary directories, `pytest.raises`, and `decimal.localcontext`. In modern code you can combine several in one statement: `with open(a) as f, open(b) as g:`.' },
    ],
    followups: ['What happens if __exit__ itself raises?', 'What is the difference between with open() and calling open() then close()?', 'How would you write an async context manager?'],
    complexity: { time: 'O(1) added per block', space: 'O(1)' },
    tags: ['with', 'context-managers'],
  },
  {
    id: 'py-closure-late-binding',
    topic: 'python', lecture: 'functions',
    q: 'What is a closure in Python? Predict the output, and explain nonlocal.',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['google', 'amazon', 'meta', 'atlassian', 'razorpay', 'tcs', 'infosys', 'growth-startup'],
    mins: 5,
    short: 'A closure is an inner function that keeps access to variables of the enclosing function after that function has returned. Python closures capture variables, not values, so a loop that creates lambdas all see the final loop value. nonlocal lets the inner function rebind an enclosing variable.',
    answer: [
      { t: 'p', text: 'The inner function holds a reference to the **variable** in the outer scope, and looks up its current value when called. That is called late binding, and it is the source of the classic loop trap.' },
      {
        t: 'code', lang: 'python', title: 'Late binding and nonlocal',
        code: r`funcs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])\n\nfixed = [lambda i=i: i for i in range(3)]\nprint([f() for f in fixed])\n\ndef counter():\n    count = 0\n    def inc():\n        nonlocal count\n        count += 1\n        return count\n    return inc\n\nc = counter()\nprint(c(), c())`.replace(/\\n/g, '\n'),
        output: '[2, 2, 2]\n[0, 1, 2]\n1 2',
        notes: [
          { line: 1, text: 'All three lambdas share one variable `i`. When they run, the loop has finished and `i` is 2.' },
          { line: 4, text: 'The default argument `i=i` is evaluated at creation time, freezing the current value for each lambda.' },
          { line: 10, text: 'Without `nonlocal`, `count += 1` would make `count` a local name and raise UnboundLocalError.' },
        ],
      },
      { t: 'table', title: 'Which keyword for which scope', head: ['Keyword', 'Rebinds a name in', 'Typical use'], rows: [['(none)', 'The current function only', 'Normal local variables'], ['`nonlocal`', 'The nearest enclosing function', 'Closures with state, counters'], ['`global`', 'The module level', 'Rare, usually a design smell']] },
      { t: 'callout', kind: 'interview', title: 'Say this', text: 'You only need `nonlocal` to rebind. Mutating an enclosing list (`items.append(x)`) works without it. For richer state, a small class or `functools.partial` is often clearer than a closure.' },
    ],
    followups: ['What is the LEGB rule?', 'Why does Python raise UnboundLocalError in some functions that read a global?', 'How can functools.partial replace the default argument trick?'],
    tags: ['closures', 'scope', 'lambda'],
  },
  {
    id: 'py-gil-threads-processes-asyncio',
    topic: 'python', lecture: 'stdlib-async',
    q: 'What is the GIL? When would you use threads, multiprocessing or asyncio in Python?',
    level: 'hard', kind: 'concept', round: 'technical',
    companies: ['google', 'amazon', 'microsoft', 'uber', 'atlassian', 'razorpay', 'ai-startup', 'growth-startup'],
    mins: 7,
    short: 'The Global Interpreter Lock lets only one thread run Python bytecode at a time in standard CPython, so threads do not speed up CPU-bound work. Use threads or asyncio for I/O-bound work, where waiting dominates, and multiprocessing for CPU-bound work, which uses separate processes with their own interpreters.',
    answer: [
      { t: 'p', text: 'The GIL is a mutex that protects CPython internals such as reference counts. It makes the interpreter simpler and single-thread code fast. The cost is that **CPU-bound Python threads cannot run in parallel**. The lock is released while a thread waits for I/O, and many C extensions (NumPy, for example) release it during heavy work.' },
      { t: 'table', title: 'Choosing a model', head: ['Tool', 'Parallel CPU?', 'Best for', 'Cost'], rows: [
        ['`threading`', 'No (GIL)', 'I/O-bound, a few dozen blocking calls', 'Shared memory, needs locks'],
        ['`asyncio`', 'No (one thread)', 'Thousands of network connections', 'Whole code path must be async'],
        ['`multiprocessing`', 'Yes', 'CPU-bound: image work, number crunching', 'Process startup, data must be pickled'],
      ] },
      {
        t: 'code', lang: 'python', title: 'Same API, different engine',
        code: r`from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor\n\ndef square(n):\n    return n * n\n\nif __name__ == '__main__':\n    with ThreadPoolExecutor(4) as pool:\n        print(list(pool.map(square, range(5))))\n    with ProcessPoolExecutor(2) as pool:\n        print(list(pool.map(square, range(5))))`.replace(/\\n/g, '\n'),
        output: '[0, 1, 4, 9, 16]\n[0, 1, 4, 9, 16]',
        notes: [
          { line: 6, text: 'The `__main__` guard is required for processes, because child processes may import this file again.' },
          { line: 7, text: 'Threads: great when `square` would wait on a network call or disk.' },
          { line: 9, text: 'Processes: each worker has its own interpreter and its own GIL, so CPU work runs in parallel.' },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Stay current', text: 'Python 3.13 introduced an optional free-threaded build without the GIL, and it is officially supported from 3.14, but the default build still has the GIL and many libraries are still catching up. A strong answer names the GIL, the I/O versus CPU split, and says you would measure before choosing.' },
    ],
    followups: ['Why does the GIL exist at all?', 'Can threads still cause race conditions with the GIL?', 'How would you speed up a CPU-heavy loop without multiprocessing?'],
    tags: ['gil', 'concurrency'],
  },
  {
    id: 'py-memory-refcount-gc',
    topic: 'python', lecture: 'python-interview',
    q: 'How does Python manage memory? Explain reference counting and the garbage collector.',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['google', 'microsoft', 'amazon', 'tcs', 'infosys', 'wipro', 'cognizant', 'ai-startup'],
    mins: 6,
    short: 'CPython stores a reference count on every object and frees the object the moment the count reaches zero. Because reference counting cannot free reference cycles, a cyclic garbage collector also runs periodically to find and free unreachable cycles. All objects live on a private heap managed by Python.',
    answer: [
      { t: 'p', text: 'Every assignment, argument pass or container insertion **increments** the count. `del`, reassignment or leaving scope **decrements** it. At zero, the object is freed at once, which makes cleanup predictable.' },
      { t: 'diagram', kind: 'cells', title: 'Reference count of one object', rows: [
        { label: 'a = Node()', cells: ['a', 'Node  count 1'], highlight: [1] },
        { label: 'b = a', cells: ['a, b', 'Node  count 2'], highlight: [1] },
        { label: 'del a, del b', cells: ['(none)', 'Node  count 0, freed'] },
      ] },
      {
        t: 'code', lang: 'python', title: 'Counts, freeing and a cycle',
        code: r`import gc\nimport sys\n\nclass Node:\n    def __init__(self, name):\n        self.name = name\n\n    def __del__(self):\n        print('freed', self.name)\n\na = Node('a')\nb = a\nprint(sys.getrefcount(a) - 1)\ndel a\nprint('a deleted')\ndel b\n\nn = Node('loop')\nn.me = n\ndel n\nprint('n deleted')\ngc.collect()`.replace(/\\n/g, '\n'),
        output: '2\na deleted\nfreed a\nn deleted\nfreed loop',
        notes: [
          { line: 13, text: '`getrefcount` counts its own temporary argument, so subtract one. Two names mean a count of 2.' },
          { line: 15, text: 'Deleting one name is not enough, the other name still keeps the object alive.' },
          { line: 16, text: 'The last reference goes, so `__del__` runs immediately.' },
          { line: 19, text: 'The object points to itself, so its count never reaches zero by deletion alone.' },
          { line: 22, text: 'The cycle collector finds the unreachable object and frees it.' },
        ],
      },
      { t: 'callout', kind: 'remember', title: 'Details worth knowing', text: 'The collector groups objects into generations, because most objects die young. `weakref` lets you refer to an object without raising its count, which breaks cycles in caches and trees. Avoid relying on `__del__`, and prefer context managers for cleanup. Other implementations such as PyPy use different strategies.' },
    ],
    followups: ['How can you create a memory leak in Python?', 'What is a weak reference and when would you use one?', 'Why are small integers and short strings reused?'],
    tags: ['memory', 'gc', 'refcount'],
  },
  {
    id: 'py-init-vs-new',
    topic: 'python', lecture: 'oop',
    q: 'What is the difference between __init__ and __new__ in Python? Predict the output of this singleton.',
    level: 'hard', kind: 'output', round: 'technical',
    companies: ['google', 'microsoft', 'atlassian', 'amazon', 'uber', 'tcs', 'ai-startup'],
    mins: 6,
    short: '__new__ is a static method that creates and returns the new instance. __init__ then initialises that already created instance and returns nothing. You override __new__ to control creation, as in singletons or immutable subclasses, and __init__ for normal setup. __init__ runs every time __new__ returns an instance of the class.',
    answer: [
      { t: 'p', text: 'Calling `Config()` runs two steps: `Config.__new__(Config)` **builds** the object, then, if the result is an instance of `Config`, Python calls `__init__` on it. Most classes never need `__new__`.' },
      {
        t: 'code', lang: 'python', title: 'A simple singleton',
        code: r`class Config:\n    _instance = None\n\n    def __new__(cls, *args, **kwargs):\n        if cls._instance is None:\n            print('creating')\n            cls._instance = super().__new__(cls)\n        return cls._instance\n\n    def __init__(self, env='dev'):\n        print('init', env)\n        self.env = env\n\na = Config('dev')\nb = Config('prod')\nprint(a is b, a.env)`.replace(/\\n/g, '\n'),
        output: 'creating\ninit dev\ninit prod\nTrue prod',
        notes: [
          { line: 4, text: '`__new__` receives the class, not an instance, because no instance exists yet.' },
          { line: 7, text: 'Delegate to `object.__new__` to actually allocate the object.' },
          { line: 10, text: '`__init__` ran twice. Python calls it every time, even for the reused instance.' },
          { line: 16, text: 'Both names are the same object, and its env was overwritten by the second call.' },
        ],
      },
      { t: 'table', head: ['', '`__new__`', '`__init__`'], rows: [['Job', 'Create the object', 'Set up the object'], ['First argument', 'The class (`cls`)', 'The instance (`self`)'], ['Returns', 'An instance', 'Must return None'], ['Typical use', 'Singletons, immutable types such as `str` or `tuple` subclasses', 'Almost every class']] },
      { t: 'callout', kind: 'interview', title: 'Say this', text: 'For a singleton, a module-level object is usually simpler and more Pythonic. Subclassing an immutable type is the case where `__new__` is truly required, because the value must be fixed at creation.' },
    ],
    followups: ['How would you subclass int and change the value at creation?', 'What is a metaclass and how does it relate to __new__?', 'What if __new__ returns an object of a different class?'],
    tags: ['oop', 'dunder', 'singleton'],
  },
  {
    id: 'py-dunder-methods',
    topic: 'python', lecture: 'oop',
    q: 'What are dunder (magic) methods? Implement a Vector class that supports +, ==, printing and use in a set.',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'microsoft', 'atlassian', 'ai-startup', 'early-startup'],
    mins: 8,
    short: 'Dunder methods are special names such as __repr__, __add__ and __eq__ that Python calls for you when you use operators and built-in functions. They let your own classes behave like built-in types. If you define __eq__, also define __hash__, or the object becomes unhashable.',
    answer: [
      { t: 'p', text: 'Writing `a + b` actually calls `a.__add__(b)`. Printing calls `__repr__` or `__str__`. `len(x)` calls `__len__`. You never call these directly, you implement them so the **language syntax works on your objects**.' },
      {
        t: 'code', lang: 'python', title: 'A small Vector',
        code: r`class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f'Vector({self.x}, {self.y})'\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n\n    def __eq__(self, other):\n        return isinstance(other, Vector) and (self.x, self.y) == (other.x, other.y)\n\n    def __hash__(self):\n        return hash((self.x, self.y))\n\nv = Vector(1, 2) + Vector(3, 4)\nprint(v)\nprint(v == Vector(4, 6))\nprint(len({v, Vector(4, 6)}))`.replace(/\\n/g, '\n'),
        output: 'Vector(4, 6)\nTrue\n1',
        notes: [
          { line: 5, text: '`__repr__` should be unambiguous. It is what the REPL and debuggers show, and `__str__` falls back to it.' },
          { line: 8, text: 'Return a new Vector instead of mutating, so `+` behaves like numbers do.' },
          { line: 11, text: 'Return False, or `NotImplemented`, for other types rather than raising.' },
          { line: 14, text: 'Equal objects must have equal hashes, so the set sees only one item.' },
        ],
      },
      { t: 'table', title: 'Dunders you should know', head: ['Syntax', 'Method'], rows: [['`str(x)`, `print(x)`', '`__str__`, falls back to `__repr__`'], ['`len(x)`', '`__len__`'], ['`x[i]`', '`__getitem__`'], ['`for a in x`', '`__iter__`, `__next__`'], ['`x < y`', '`__lt__`'], ['`if x:`', '`__bool__`, falls back to `__len__`'], ['`x()`', '`__call__`'], ['`with x:`', '`__enter__`, `__exit__`']] },
      { t: 'callout', kind: 'tip', title: 'Shortcut', text: 'A `@dataclass` generates `__init__`, `__repr__` and `__eq__` for you, and `@functools.total_ordering` fills in the other comparisons from `__eq__` plus one of `__lt__`.' },
    ],
    followups: ['What is the difference between __str__ and __repr__?', 'Why does defining __eq__ alone make a class unhashable?', 'What does returning NotImplemented do?'],
    complexity: { time: 'O(1) per operation', space: 'O(1)' },
    tags: ['dunder', 'operators', 'oop'],
  },
  {
    id: 'py-classmethod-staticmethod',
    topic: 'python', lecture: 'oop',
    q: 'What is the difference between an instance method, a @classmethod and a @staticmethod?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcltech', 'techmahindra', 'early-startup'],
    mins: 4,
    short: 'An instance method receives the object as self and works with that object. A classmethod receives the class as cls and is used for alternative constructors and class-level data. A staticmethod receives nothing automatically and is just a plain function that lives in the class namespace for organisation.',
    answer: [
      { t: 'table', head: ['Kind', 'First argument', 'Can read', 'Typical use'], rows: [['Instance method', '`self`, the object', 'Instance and class data', 'Behaviour of one object'], ['`@classmethod`', '`cls`, the class', 'Class data only', 'Alternative constructors, factories'], ['`@staticmethod`', 'none', 'Nothing implicit', 'Helper related to the class']] },
      {
        t: 'code', lang: 'python', title: 'All three together',
        code: r`class Student:\n    school = 'JRU'\n\n    def __init__(self, name):\n        self.name = name\n\n    @classmethod\n    def from_csv(cls, line):\n        return cls(line.split(',')[0])\n\n    @staticmethod\n    def is_valid_name(name):\n        return name.isalpha()\n\n    def greet(self):\n        return f'Hi {self.name} from {self.school}'\n\ns = Student.from_csv('Asha,21')\nprint(s.greet())\nprint(Student.is_valid_name('R2D2'))`.replace(/\\n/g, '\n'),
        output: 'Hi Asha from JRU\nFalse',
        notes: [
          { line: 9, text: '`cls(...)` builds an instance. Because it uses `cls`, a subclass calling `from_csv` gets a subclass object back.' },
          { line: 12, text: 'No self and no cls. It could be a module-level function, it just sits here because it belongs to the idea of a student.' },
          { line: 15, text: 'Uses `self`, so it needs a real object.' },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'The point interviewers look for', text: 'Name the benefit of classmethod: **it works correctly with inheritance**, unlike hard-coding the class name in a factory. Use staticmethod sparingly. If the helper does not need the class at all, a plain function is often cleaner.' },
    ],
    followups: ['Why is cls better than hard-coding the class name?', 'Can you call a classmethod on an instance?', 'What is a @property and how is it different?'],
    tags: ['oop', 'methods'],
  },
  {
    id: 'py-mro-multiple-inheritance',
    topic: 'python', lecture: 'oop',
    q: 'How does multiple inheritance work in Python? What is the MRO, and what does the diamond example print?',
    level: 'hard', kind: 'output', round: 'technical',
    companies: ['google', 'microsoft', 'adobe', 'atlassian', 'tcs', 'infosys', 'techmahindra', 'ai-startup'],
    mins: 7,
    short: 'Python resolves attribute lookups along the Method Resolution Order, computed with the C3 linearisation. It visits a class before its parents, respects the order of bases, and visits a shared base only once. super() does not mean the parent, it means the next class in the MRO.',
    answer: [
      { t: 'p', text: 'In a diamond, `D` inherits from `B` and `C`, and both inherit from `A`. Without a rule, `A` could run twice. C3 gives one consistent linear order, and cooperative `super()` calls walk it.' },
      {
        t: 'code', lang: 'python', title: 'The diamond',
        code: r`class A:\n    def hello(self):\n        print('A')\n\nclass B(A):\n    def hello(self):\n        print('B')\n        super().hello()\n\nclass C(A):\n    def hello(self):\n        print('C')\n        super().hello()\n\nclass D(B, C):\n    def hello(self):\n        print('D')\n        super().hello()\n\nD().hello()\nprint([k.__name__ for k in D.__mro__])`.replace(/\\n/g, '\n'),
        output: "D\nB\nC\nA\n['D', 'B', 'C', 'A', 'object']",
        notes: [
          { line: 8, text: 'Inside B, `super()` is the next class after B in the MRO of the object, which is C, not A.' },
          { line: 17, text: 'The order follows the base list: D, then B, then C, then the shared A, then object.' },
          { line: 21, text: '`__mro__` (or `D.mro()`) shows the exact lookup order.' },
        ],
      },
      { t: 'diagram', kind: 'flow', title: 'MRO of D(B, C)', steps: [{ label: 'D', tone: 'violet' }, { label: 'B', tone: 'cyan' }, { label: 'C', tone: 'cyan' }, { label: 'A', tone: 'green' }, { label: 'object', tone: 'gray' }] },
      { t: 'callout', kind: 'warn', title: 'Keep it cooperative', text: 'If one class in the chain forgets to call `super()`, the rest of the chain is skipped. All methods in a cooperative hierarchy should accept `*args, **kwargs` and forward them. Mixins are the healthy use of multiple inheritance. If the bases cannot be ordered consistently, Python raises TypeError at class creation.' },
    ],
    followups: ['What does class D(C, B) print instead, and why?', 'What is a mixin?', 'Why does Java not allow multiple inheritance of classes but Python does?'],
    tags: ['inheritance', 'mro', 'super'],
  },
  {
    id: 'py-dataclasses',
    topic: 'python', lecture: 'type-hints-testing',
    q: 'What is a dataclass? What do frozen, order and default_factory do?',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['atlassian', 'stripe', 'razorpay', 'uber', 'microsoft', 'ai-startup', 'growth-startup', 'early-startup'],
    mins: 5,
    short: 'A dataclass is a class decorated with @dataclass that auto-generates __init__, __repr__ and __eq__ from annotated fields. frozen=True makes instances immutable and hashable, order=True adds comparison methods, and field(default_factory=list) gives each instance its own mutable default.',
    answer: [
      { t: 'p', text: 'Plain classes for holding data need the same boilerplate every time: an `__init__` that copies arguments, a `__repr__` and an `__eq__`. The decorator reads the **type-annotated class attributes** and writes all of that for you.' },
      {
        t: 'code', lang: 'python', title: 'Common options',
        code: r`from dataclasses import dataclass, field\n\n@dataclass(frozen=True, order=True)\nclass Job:\n    title: str\n    salary: int = 0\n    tags: tuple[str, ...] = ()\n\n@dataclass\nclass Cart:\n    items: list[str] = field(default_factory=list)\n\nj = Job('SDE', 12)\nprint(j)\nprint(Job('A', 1) < Job('A', 2))\ntry:\n    j.salary = 5\nexcept Exception as e:\n    print(type(e).__name__)\nprint(Cart(), Cart().items is Cart().items)`.replace(/\\n/g, '\n'),
        output: "Job(title='SDE', salary=12, tags=())\nTrue\nFrozenInstanceError\nCart(items=[]) False",
        notes: [
          { line: 3, text: '`frozen` blocks assignment after creation and makes the class hashable. `order` compares field by field, in the order declared.' },
          { line: 7, text: 'Use an immutable default such as a tuple. A bare list would be rejected, because it is the shared mutable default trap.' },
          { line: 11, text: '`default_factory` runs per instance, so every cart gets its own list.' },
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Other useful switches', text: '`slots=True` saves memory and blocks accidental new attributes. `kw_only=True` forces keyword arguments. `__post_init__` runs after the generated `__init__` for validation. Use `dataclasses.replace(obj, field=value)` to make a modified copy of a frozen object.' },
      { t: 'callout', kind: 'interview', title: 'When not to use it', text: 'For untrusted external data that needs validation and parsing, such as API payloads, reach for Pydantic. Dataclasses do not check types at runtime.' },
    ],
    followups: ['How is a dataclass different from a namedtuple?', 'Why does a dataclass with eq=True and no frozen become unhashable?', 'When would you pick Pydantic over a dataclass?'],
    complexity: { time: 'O(1) per generated method', space: 'O(1)' },
    tags: ['dataclasses', 'oop'],
  },
  {
    id: 'py-exceptions-try-else-finally',
    topic: 'python', lecture: 'files-exceptions',
    q: 'How do try, except, else and finally work together? What does this function print for run(2) and run(0)?',
    level: 'easy', kind: 'output', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'accenture', 'hcltech', 'techmahindra'],
    mins: 4,
    short: 'The try block runs first. If it raises, a matching except runs. If it does not raise, else runs. The finally block always runs last, whether there was an error, a return or nothing at all. Catch specific exceptions, and keep the try block small.',
    answer: [
      {
        t: 'code', lang: 'python', title: 'Trace the order',
        code: r`def run(x):\n    try:\n        print('try')\n        result = 10 / x\n    except ZeroDivisionError:\n        print('except')\n        return 'error'\n    else:\n        print('else')\n        return result\n    finally:\n        print('finally')\n\nprint(run(2))\nprint(run(0))`.replace(/\\n/g, '\n'),
        output: 'try\nelse\nfinally\n5.0\ntry\nexcept\nfinally\nerror',
        notes: [
          { line: 5, text: 'Runs only when the try block raised that exception type.' },
          { line: 8, text: 'Runs only when the try block finished without an exception. Code here is not protected by the except above.' },
          { line: 11, text: 'Runs in every case, even after a return. The returned value is printed after finally completes.' },
        ],
      },
      { t: 'diagram', kind: 'flow', title: 'Which blocks run', steps: [{ label: 'try', sub: 'always first', tone: 'cyan' }, { label: 'except', sub: 'only on error', tone: 'red' }, { label: 'else', sub: 'only if no error', tone: 'green' }, { label: 'finally', sub: 'always last', tone: 'amber' }] },
      { t: 'callout', kind: 'mistake', title: 'Habits to avoid', text: 'A bare `except:` also catches KeyboardInterrupt and SystemExit. Catching `Exception` and doing nothing hides real bugs. Do not return from `finally`, because it silently swallows exceptions.' },
      { t: 'p', text: 'To raise your own errors, subclass `Exception`. Use `raise NewError(...) from err` to keep the original cause in the traceback.' },
    ],
    followups: ['What is the difference between Exception and BaseException?', 'How do you create a custom exception?', 'What does raise without arguments do inside except?'],
    tags: ['exceptions', 'finally'],
  },
  {
    id: 'py-type-hints',
    topic: 'python', lecture: 'type-hints-testing',
    q: 'What are type hints in Python? Does Python enforce them at runtime?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['stripe', 'atlassian', 'microsoft', 'razorpay', 'ai-startup', 'growth-startup', 'infosys', 'cognizant'],
    mins: 4,
    short: 'Type hints are annotations such as def f(x: int) -> str that document the expected types. Python itself ignores them at runtime. Tools like mypy, Pyright and your editor read them to catch bugs before you run the code, and libraries such as Pydantic and FastAPI use them to validate data.',
    answer: [
      { t: 'p', text: 'Python stays dynamically typed. Hints are **optional metadata**, and they are checked by a separate static type checker, not by the interpreter.' },
      {
        t: 'code', lang: 'python', title: 'Hints are not enforced',
        code: r`def double(x: int) -> int:\n    return x * 2\n\nprint(double('ab'))\n\ndef first[T](items: list[T]) -> T | None:\n    return items[0] if items else None\n\nprint(first([3, 4]), first([]))`.replace(/\\n/g, '\n'),
        output: 'abab\n3 None',
        notes: [
          { line: 4, text: 'Runs fine and returns "abab". mypy or Pyright would flag the str argument before runtime.' },
          { line: 6, text: 'Python 3.12 syntax for generics. `T` is a type variable, so the result type follows the list type.' },
          { line: 6, text: '`X | None` replaces `Optional[X]`, and built-in `list[int]` replaces `typing.List[int]`.' },
        ],
      },
      { t: 'table', title: 'Modern spelling', head: ['Older style', 'Python 3.10+ style'], rows: [['`List[int]`, `Dict[str, int]`', '`list[int]`, `dict[str, int]`'], ['`Optional[str]`', '`str | None`'], ['`Union[int, str]`', '`int | str`'], ['`TypeVar` plus `Generic`', '`def f[T](...)`, `class Box[T]` (3.12+)']] },
      { t: 'callout', kind: 'interview', title: 'Why teams care', text: 'Hints work as living documentation, power editor autocomplete and let a type checker catch whole classes of bugs in CI. Introduce them gradually. Useful tools to name: `Protocol` for structural typing, `TypedDict`, `Literal` and `Callable`.' },
    ],
    followups: ['What is the difference between a static type checker and the runtime?', 'What is Optional[int] really?', 'How do FastAPI or Pydantic use annotations at runtime?'],
    tags: ['typing', 'mypy'],
  },
  {
    id: 'py-venv-pip',
    topic: 'python', lecture: 'modules-packages-venv',
    q: 'What is a virtual environment and why use one? How do pip and requirements.txt fit in?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcltech', 'early-startup', 'growth-startup', 'ai-startup'],
    mins: 4,
    short: 'A virtual environment is an isolated folder with its own Python and its own installed packages, so each project can use different versions without conflicts. pip installs packages into the active environment, and requirements.txt records the exact versions so teammates and servers can recreate the same setup.',
    answer: [
      { t: 'p', text: 'Without isolation, every project shares one global set of packages. Project A needs `requests` 2.28 and project B needs 2.32, and one of them breaks. A virtual environment gives each project its own `site-packages`.' },
      { t: 'steps', items: [
        { title: 'Create', text: '`python3 -m venv .venv` makes the folder. Add `.venv` to `.gitignore`.' },
        { title: 'Activate', text: 'On macOS or Linux run `source .venv/bin/activate`. On Windows run `.venv\\Scripts\\activate`. Your prompt shows the environment name.' },
        { title: 'Install', text: '`pip install requests` installs into this environment only.' },
        { title: 'Freeze', text: '`pip freeze > requirements.txt` saves exact versions.' },
        { title: 'Recreate', text: 'A teammate runs `pip install -r requirements.txt` in a fresh environment.' },
      ] },
      { t: 'code', lang: 'bash', title: 'Typical session', code: r`python3 -m venv .venv\nsource .venv/bin/activate\npip install requests\npip freeze > requirements.txt\ndeactivate`.replace(/\\n/g, '\n') },
      { t: 'callout', kind: 'tip', title: 'Modern alternatives', text: 'Tools such as `uv` create environments and install packages much faster, and `pyproject.toml` is the modern place to declare dependencies. The idea is the same: one isolated environment per project, with versions pinned.' },
      { t: 'callout', kind: 'mistake', title: 'Common mistake', text: 'Running `pip install` while no environment is active installs into the global Python. Check with `which python` or `pip -V` before installing.' },
    ],
    followups: ['What does activating an environment actually change?', 'What is the difference between requirements.txt and pyproject.toml?', 'Why should you not commit the .venv folder?'],
    tags: ['venv', 'pip', 'packaging'],
  },
  {
    id: 'py-async-await-basics',
    topic: 'python', lecture: 'stdlib-async',
    q: 'How do async and await work in Python? What does asyncio.gather do in this snippet?',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['uber', 'razorpay', 'atlassian', 'stripe', 'microsoft', 'ai-startup', 'growth-startup', 'google'],
    mins: 6,
    short: 'async def defines a coroutine. await pauses it until something finishes and lets the event loop run other coroutines meanwhile, all on one thread. asyncio.gather runs several coroutines concurrently, so the total time is roughly the slowest one, not the sum. It is for I/O-bound work, not CPU-bound work.',
    answer: [
      { t: 'p', text: 'Calling an `async def` function does not run it. It returns a **coroutine object**. The event loop runs it, and at each `await` the coroutine can hand control back so another one can progress.' },
      {
        t: 'code', lang: 'python', title: 'Two tasks at once',
        code: r`import asyncio\nimport time\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    print('done', name)\n    return name\n\nasync def main():\n    start = time.perf_counter()\n    results = await asyncio.gather(fetch('a', 0.2), fetch('b', 0.1))\n    print(results)\n    print(round(time.perf_counter() - start, 1))\n\nasyncio.run(main())`.replace(/\\n/g, '\n'),
        output: "done b\ndone a\n['a', 'b']\n0.2",
        notes: [
          { line: 5, text: '`asyncio.sleep` yields to the loop. It stands in for a network call.' },
          { line: 11, text: 'Both coroutines start together. The shorter one (b) finishes first.' },
          { line: 12, text: '`gather` returns results in the order you passed them, not the order they finished.' },
          { line: 13, text: 'About 0.2 seconds in total, not 0.3, because the waits overlapped.' },
        ],
      },
      { t: 'callout', kind: 'mistake', title: 'Two bugs that bite beginners', text: 'Forgetting `await` gives "coroutine was never awaited" and nothing runs. Calling blocking code such as `time.sleep` or `requests.get` inside a coroutine freezes the whole event loop. Use `asyncio.sleep`, an async client such as `httpx`, or `asyncio.to_thread` for blocking calls.' },
      { t: 'p', text: 'In Python 3.11+ prefer `asyncio.TaskGroup` for structured concurrency: if one task fails, the others are cancelled and the errors are reported together.' },
    ],
    followups: ['What is the difference between a coroutine and a task?', 'How would you limit concurrency to 10 requests at a time?', 'Why is asyncio a poor fit for CPU-heavy work?'],
    tags: ['asyncio', 'concurrency'],
  },
  {
    id: 'py-string-interning',
    topic: 'python', lecture: 'strings',
    q: 'Predict the output: why can two equal strings be the same object in one case and different objects in another?',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['google', 'amazon', 'microsoft', 'meta', 'tcs', 'infosys', 'cognizant', 'ai-startup'],
    mins: 5,
    short: 'CPython interns some strings, such as identifier-like literals, meaning equal values share one object. Strings built at runtime, for example with join, are usually new objects. So == is always True for equal text, but is depends on how the string was created, which is why you must never use is to compare strings.',
    answer: [
      {
        t: 'code', lang: 'python', title: 'Same text, different objects',
        code: r`import sys\n\na = 'hello'\nb = 'hello'\nprint(a is b)\n\nc = ''.join(['hel', 'lo'])\nprint(a == c, a is c)\n\nd = sys.intern(c)\nprint(a is d)`.replace(/\\n/g, '\n'),
        output: 'True\nTrue False\nTrue',
        notes: [
          { line: 3, text: 'Two identical literals in the same code are stored once, so both names point at the same object.' },
          { line: 7, text: '`join` builds a brand new string at runtime. Equal by value, but a separate object.' },
          { line: 11, text: '`sys.intern` looks the text up in the interned table and returns the shared object.' },
        ],
      },
      { t: 'p', text: 'Interning saves memory and makes dictionary key comparison faster, because identical objects can be recognised by pointer without comparing characters. CPython interns names (identifiers), many short literals, and the strings Python uses for attribute names. It is an optimisation, not a promise in the language.' },
      { t: 'callout', kind: 'warn', title: 'What the rules are not', text: 'There is no guarantee which strings are interned. It changes with the Python version, with where the string was created, and whether it looks like an identifier. Code that depends on it will break without warning. Small integers from -5 to 256 are cached in a similar way, also as an implementation detail.' },
      { t: 'callout', kind: 'interview', title: 'Safe answer', text: 'Always compare strings with `==`. Use `sys.intern` only when you handle huge numbers of repeated strings and you have measured the benefit.' },
    ],
    followups: ['Why are small integers cached?', 'Would the first line print True for a string with spaces and punctuation?', 'Why are strings immutable in Python?'],
    tags: ['strings', 'interning', 'identity'],
  },

  // ===================== C++ =====================
  {
    id: 'cpp-pointer-vs-reference',
    topic: 'cpp', lecture: 'pointers',
    q: 'What is the difference between a pointer and a reference in C++? Predict the output.',
    level: 'easy', kind: 'output', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'hcltech', 'capgemini', 'adobe', 'microsoft', 'apple'],
    mins: 4,
    short: 'A pointer holds a memory address, can be null, and can be reseated to point somewhere else. A reference is another name for an existing object, must be initialised and can never be rebound. Use references for ordinary parameters and pointers when the value can be absent or must change target.',
    answer: [
      {
        t: 'code', lang: 'cpp', title: 'Reseating vs aliasing',
        code: r`#include <iostream>

int main() {
    int a = 10, b = 20;
    int* p = &a;   // pointer to a
    int& r = a;    // reference: another name for a

    p = &b;        // p now points at b
    *p = 21;       // changes b
    r = 30;        // changes a, r still refers to a

    std::cout << a << " " << b << "\n";
}`,
        output: '30 21',
        notes: [
          { line: 5, text: '`p` stores the address of `a`. Its own value can change later.' },
          { line: 6, text: '`r` is bound to `a` for life. There is no syntax to point it elsewhere.' },
          { line: 8, text: 'Reassigning a pointer changes the target. Assigning to a reference changes the object it names.' },
        ],
      },
      { t: 'table', head: ['', 'Pointer', 'Reference'], rows: [['Can be null', 'Yes (`nullptr`)', 'No'], ['Must be initialised', 'No (but should be)', 'Yes'], ['Can be reseated', 'Yes', 'No'], ['Syntax to use', '`*p`, `p->x`', 'Same as the object: `r`, `r.x`'], ['Pointer arithmetic', 'Yes', 'No'], ['Typical use', 'Optional values, arrays, ownership, C APIs', 'Function parameters, return values, range-for loops']] },
      { t: 'callout', kind: 'interview', title: 'Good habit to mention', text: 'Pass large objects as `const T&` to avoid a copy, and use `T&` when the function must modify the caller\'s object. Prefer `nullptr` over `NULL` or `0`. Under the hood a reference is often implemented as a pointer, but the language guarantees it is never null and never rebinds.' },
    ],
    followups: ['What is a dangling reference?', 'What does const int* p differ from int* const p?', 'Can you have a reference to a pointer? A pointer to a reference?'],
    tags: ['pointers', 'references'],
  },
  {
    id: 'cpp-stack-vs-heap',
    topic: 'cpp', lecture: 'memory-stack-heap',
    q: 'What is the difference between stack and heap memory in C++? Where does each variable live?',
    level: 'easy', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'adobe', 'microsoft', 'apple', 'google'],
    mins: 5,
    short: 'Stack memory holds local variables and function call frames. It is very fast and freed automatically when the scope ends, but it is small. Heap memory is allocated explicitly with new or by containers, lives until it is released, and is larger but slower and your responsibility to free.',
    answer: [
      { t: 'diagram', kind: 'cells', title: 'Where each variable lives in main', rows: [
        { label: 'Stack', cells: ['x = 5', 'p (address)', 'v (ptr, size, cap)'], highlight: [1, 2] },
        { label: 'Heap', cells: ['7  (from new int)', '1, 2, 3  (vector data)'] },
      ] },
      {
        t: 'code', lang: 'cpp', title: 'Three kinds of storage',
        code: r`#include <iostream>
#include <vector>

int main() {
    int x = 5;                  // stack
    int* p = new int(7);        // p is on the stack, the int is on the heap
    std::vector<int> v{1, 2, 3}; // the vector object is on the stack, its elements on the heap

    std::cout << x + *p + v[2] << "\n";
    delete p;                   // you must free what you new
}`,
        output: '15',
        notes: [
          { line: 5, text: 'Automatic storage. Freed when `main` ends, with no action from you.' },
          { line: 6, text: 'The pointer variable is a stack object. The thing it points to is on the heap and outlives the scope unless you delete it.' },
          { line: 7, text: 'Standard containers manage their heap memory themselves, which is why they are safer than raw `new`.' },
          { line: 10, text: 'Forgetting this line is a memory leak.' },
        ],
      },
      { t: 'table', head: ['', 'Stack', 'Heap'], rows: [['Allocation', 'Automatic, moves a pointer', 'Explicit: `new`, `malloc`, containers'], ['Speed', 'Very fast', 'Slower, bookkeeping needed'], ['Lifetime', 'Until the scope ends', 'Until you free it'], ['Size', 'Small (about 1 to 8 MB per thread)', 'Limited by available memory'], ['Typical failure', 'Stack overflow: deep recursion, huge arrays', 'Leaks, double free, fragmentation']] },
      { t: 'callout', kind: 'tip', title: 'Rule of thumb', text: 'Default to stack objects. Use the heap only for large data, for lifetimes that outlive the scope, or for polymorphism. When you do, let `std::vector` or smart pointers own the memory.' },
    ],
    followups: ['What causes a stack overflow?', 'Why is allocating on the heap slower?', 'Can a function safely return a pointer to a local variable?'],
    tags: ['memory', 'stack', 'heap'],
  },
  {
    id: 'cpp-new-delete-leak',
    topic: 'cpp', lecture: 'memory-stack-heap',
    q: 'Find the memory bugs in this C++ code that uses new and delete, then fix them.',
    level: 'easy', kind: 'debug', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'techmahindra', 'adobe', 'microsoft', 'apple', 'google'],
    mins: 5,
    short: 'There are two bugs. Memory from new[] must be freed with delete[], not delete, which is undefined behaviour. And reassigning the pointer p without deleting first loses the only address of the old allocation, which is a leak. Better still, use std::vector and std::unique_ptr so no manual delete is needed.',
    answer: [
      {
        t: 'code', lang: 'cpp', title: 'Buggy version, do not run',
        code: r`#include <iostream>

int main() {
    int* arr = new int[3]{1, 2, 3};
    int* p = new int(5);

    delete arr;       // bug 1
    p = new int(6);   // bug 2
    std::cout << *p << "\n";
    delete p;
}`,
        notes: [
          { line: 7, text: 'Bug 1: array allocation needs `delete[]`. Plain `delete` is undefined behaviour and may corrupt the heap.' },
          { line: 8, text: 'Bug 2: the first `int(5)` is now unreachable. Nobody can free it, so it leaks.' },
        ],
      },
      {
        t: 'code', lang: 'cpp', title: 'Fixed with manual management',
        code: r`#include <iostream>

int main() {
    int* arr = new int[3]{1, 2, 3};
    int* p = new int(5);

    delete[] arr;     // matches new[]
    delete p;         // free the old one first
    p = new int(6);
    std::cout << *p << "\n";
    delete p;
}`,
        output: '6',
      },
      {
        t: 'code', lang: 'cpp', title: 'Better: no manual delete at all',
        code: r`#include <iostream>
#include <memory>
#include <vector>

int main() {
    std::vector<int> arr{1, 2, 3};
    auto p = std::make_unique<int>(5);
    p = std::make_unique<int>(6);   // old int is freed automatically
    std::cout << *p << " " << arr.size() << "\n";
}`,
        output: '6 3',
        notes: [{ line: 8, text: 'Assigning to a `unique_ptr` destroys the object it previously owned.' }],
      },
      { t: 'callout', kind: 'interview', title: 'How you would find it in practice', text: 'Compile with `-fsanitize=address` (AddressSanitizer) or run Valgrind. Both report leaks and mismatched delete. Also list the other classic bugs: double delete, use after free, and forgetting to free on an early return or exception.' },
    ],
    followups: ['What happens if you delete a pointer twice?', 'Why does an exception between new and delete cause a leak?', 'What does delete do on a nullptr?'],
    tags: ['memory', 'leaks', 'new-delete'],
  },
  {
    id: 'cpp-raii-smart-pointers',
    topic: 'cpp', lecture: 'smart-pointers-move',
    q: 'What is RAII? How do unique_ptr and shared_ptr work, and when would you use each?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['microsoft', 'adobe', 'apple', 'google', 'uber', 'tcs', 'infosys', 'wipro'],
    mins: 6,
    short: 'RAII means a resource is acquired in a constructor and released in the destructor, so cleanup is automatic when the object leaves scope, even if an exception is thrown. unique_ptr is sole ownership, cannot be copied and has no overhead. shared_ptr is shared ownership with a reference count, and the object is deleted when the last owner goes away.',
    answer: [
      { t: 'p', text: 'RAII ties the lifetime of a resource (memory, file, lock, socket) to the lifetime of an **object on the stack**. Destructors run on every exit path, so you cannot forget cleanup. Smart pointers apply that idea to heap memory.' },
      {
        t: 'code', lang: 'cpp', title: 'Ownership in action',
        code: r`#include <iostream>
#include <memory>

struct Conn {
    Conn()  { std::cout << "open\n"; }
    ~Conn() { std::cout << "close\n"; }
};

int main() {
    auto a = std::make_unique<Conn>();   // one owner
    auto s1 = std::make_shared<Conn>();  // shared owners
    auto s2 = s1;                        // count becomes 2
    std::cout << s1.use_count() << "\n";
    s2.reset();                          // count becomes 1
    std::cout << s1.use_count() << "\n";
}   // s1 then a are destroyed here`,
        output: 'open\nopen\n2\n1\nclose\nclose',
        notes: [
          { line: 10, text: '`make_unique` allocates and wraps in one safe step. It cannot be copied, only moved.' },
          { line: 12, text: 'Copying a `shared_ptr` increments the shared count.' },
          { line: 16, text: 'Locals are destroyed in reverse order. The shared object closes when its count reaches zero.' },
        ],
      },
      { t: 'table', head: ['', '`unique_ptr`', '`shared_ptr`', '`weak_ptr`'], rows: [['Ownership', 'Exclusive', 'Shared, counted', 'None, observes'], ['Copyable', 'No, only moved', 'Yes', 'Yes'], ['Overhead', 'None (same as raw pointer)', 'Control block, atomic counts', 'Uses the control block'], ['Use for', 'Default choice', 'Truly shared lifetime', 'Break cycles, caches']] },
      { t: 'callout', kind: 'warn', title: 'The cycle trap', text: 'Two objects holding `shared_ptr` to each other never reach count zero, so they leak. Make one direction a `weak_ptr`. Prefer `make_shared` and `make_unique` over `new`, and never put the same raw pointer into two smart pointers.' },
    ],
    followups: ['Why prefer make_unique over unique_ptr<T>(new T)?', 'How does shared_ptr stay thread safe?', 'What is a weak_ptr and how do you use it?'],
    tags: ['raii', 'smart-pointers'],
  },
  {
    id: 'cpp-rule-of-three-five',
    topic: 'cpp', lecture: 'constructors-destructors-raii',
    q: 'What is the rule of three, and the rule of five? Show a class that owns a dynamic array.',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['microsoft', 'adobe', 'apple', 'google', 'tcs', 'infosys', 'techmahindra'],
    mins: 9,
    short: 'If a class needs a custom destructor, copy constructor or copy assignment operator, it almost certainly needs all three, because it owns a resource. Since C++11 the rule of five adds the move constructor and move assignment. The better advice is the rule of zero: use std::vector or smart pointers and write none of them.',
    answer: [
      { t: 'p', text: 'The default copy just copies the pointer, so two objects then own the **same** array. Both destructors delete it, which is a double free. A class that owns a resource has to define how it is destroyed, copied and moved.' },
      {
        t: 'code', lang: 'cpp', title: 'Rule of five, with copy-and-swap',
        code: r`#include <algorithm>
#include <cstddef>
#include <iostream>
#include <utility>

class Buffer {
    std::size_t n_;
    int* data_;
public:
    explicit Buffer(std::size_t n) : n_(n), data_(new int[n]()) {}
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer& o) : n_(o.n_), data_(new int[o.n_]) {
        std::copy(o.data_, o.data_ + n_, data_);
    }
    Buffer(Buffer&& o) noexcept : n_(o.n_), data_(o.data_) {
        o.n_ = 0;
        o.data_ = nullptr;
    }
    Buffer& operator=(Buffer o) noexcept {   // takes a copy or a move
        std::swap(n_, o.n_);
        std::swap(data_, o.data_);
        return *this;
    }

    int& at(std::size_t i) { return data_[i]; }
    std::size_t size() const { return n_; }
};

int main() {
    Buffer a(3);
    a.at(0) = 42;
    Buffer b = a;              // copy constructor: deep copy
    b.at(0) = 7;
    Buffer c = std::move(a);   // move constructor: steals the array
    std::cout << c.at(0) << " " << b.at(0) << " " << a.size() << "\n";
}`,
        output: '42 7 0',
        notes: [
          { line: 11, text: 'Destructor: releases the resource. Note `delete[]` for an array.' },
          { line: 13, text: 'Copy constructor: allocates a new array and copies the values (deep copy).' },
          { line: 16, text: 'Move constructor: takes the pointer and leaves the source empty but valid. `noexcept` lets containers use it.' },
          { line: 20, text: 'Assignment by value: the parameter is already a copy or a move, so swapping gives strong exception safety and handles self-assignment.' },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Finish with the rule of zero', text: 'Real code should hold `std::vector<int>` or a `unique_ptr` as the member. Then the compiler-generated destructor, copy and move do the right thing and you write none of the five. Mention `= default` and `= delete` to state intent explicitly.' },
    ],
    followups: ['What happens to the moved-from object?', 'Why is the move constructor marked noexcept?', 'What is the difference between a deep copy and a shallow copy?'],
    complexity: { time: 'Copy O(n), move O(1)', space: 'O(n)' },
    tags: ['rule-of-five', 'raii', 'copy'],
  },
  {
    id: 'cpp-virtual-functions-vtable',
    topic: 'cpp', lecture: 'inheritance-polymorphism',
    q: 'How do virtual functions work internally? What is a vtable, and what is object slicing?',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['microsoft', 'adobe', 'apple', 'google', 'uber', 'tcs', 'infosys', 'cognizant'],
    mins: 6,
    short: 'A class with virtual functions has a hidden table of function pointers, the vtable. Each object carries a hidden vptr to its class\'s vtable. A call through a base pointer or reference looks up the function in the vtable at runtime, so the most derived override runs. Copying a derived object into a base object by value slices off the derived part and loses that behaviour.',
    answer: [
      {
        t: 'code', lang: 'cpp', title: 'Dynamic dispatch and slicing',
        code: r`#include <iostream>

struct Animal {
    virtual void speak() const { std::cout << "...\n"; }
    virtual ~Animal() = default;
};

struct Dog : Animal {
    void speak() const override { std::cout << "Woof\n"; }
};

int main() {
    Dog d;
    Animal* p = &d;
    p->speak();       // dispatch through the vtable

    Animal a = d;     // slicing: only the Animal part is copied
    a.speak();
}`,
        output: 'Woof\n...',
        notes: [
          { line: 4, text: '`virtual` makes the call resolved at runtime, using the real type of the object.' },
          { line: 5, text: 'A base class with virtual functions needs a virtual destructor, or deleting through a base pointer is undefined behaviour.' },
          { line: 9, text: '`override` makes the compiler check that you really override something. Always use it.' },
          { line: 17, text: '`a` is a real `Animal`. Its vptr points to the Animal vtable, so the Dog override is gone.' },
        ],
      },
      { t: 'diagram', kind: 'flow', title: 'What p->speak() does', steps: [{ label: 'Object Dog', sub: 'vptr is the first hidden field', tone: 'cyan' }, { label: 'Dog vtable', sub: '[~Dog, speak]', tone: 'violet' }, { label: 'Dog::speak', sub: 'function in the table', tone: 'green' }], edges: ['follow vptr', 'index of speak'] },
      { t: 'p', text: 'Cost: one extra pointer per object and one indirect call per virtual call. That is small, but it blocks inlining, so avoid virtual functions in hot inner loops. Constructors cannot be virtual, and calling a virtual function inside a constructor or destructor runs the version of the class being built, not the most derived one.' },
      { t: 'callout', kind: 'mistake', title: 'Why slicing is a bug', text: 'Passing a polymorphic object by value, or storing it in `std::vector<Animal>`, slices it. Use pointers, references or `std::vector<std::unique_ptr<Animal>>` instead.' },
    ],
    followups: ['Why must a base class destructor be virtual?', 'What is the difference between overloading, overriding and hiding?', 'What does the final keyword do?'],
    tags: ['virtual', 'vtable', 'polymorphism'],
  },
  {
    id: 'cpp-abstract-class-pure-virtual',
    topic: 'cpp', lecture: 'inheritance-polymorphism',
    q: 'What is an abstract class in C++? Write a Shape interface with two implementations and call it polymorphically.',
    level: 'easy', kind: 'coding', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcltech', 'microsoft', 'adobe'],
    mins: 7,
    short: 'An abstract class has at least one pure virtual function, declared with = 0. You cannot create objects of it, it only defines an interface. Derived classes must override every pure virtual function to be concrete. Keep a virtual destructor so objects can be deleted safely through a base pointer.',
    answer: [
      {
        t: 'code', lang: 'cpp', title: 'Shape interface',
        code: r`#include <iostream>
#include <memory>
#include <vector>

struct Shape {
    virtual double area() const = 0;   // pure virtual
    virtual ~Shape() = default;
};

struct Rect : Shape {
    double w, h;
    Rect(double w, double h) : w(w), h(h) {}
    double area() const override { return w * h; }
};

struct Circle : Shape {
    double r;
    explicit Circle(double r) : r(r) {}
    double area() const override { return 3.14 * r * r; }
};

int main() {
    // Shape s;   // error: cannot instantiate an abstract class
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Rect>(3, 4));
    shapes.push_back(std::make_unique<Circle>(2));
    for (const auto& s : shapes) std::cout << s->area() << "\n";
}`,
        output: '12\n12.56',
        notes: [
          { line: 6, text: '`= 0` makes the function pure virtual, so `Shape` is abstract.' },
          { line: 7, text: 'Virtual destructor, so `unique_ptr<Shape>` destroys the real derived object.' },
          { line: 13, text: '`override` guarantees the signature matches the base. A typo becomes a compile error.' },
          { line: 24, text: 'You can still hold pointers or references to an abstract type. That is how polymorphism is used.' },
          { line: 25, text: 'The vector owns the shapes through `unique_ptr`, with no slicing and no manual delete.' },
        ],
      },
      { t: 'compare', left: { title: 'Abstract class', tone: 'neutral', items: ['Has at least one pure virtual function', 'Can also have data members and normal methods', 'Cannot be instantiated'] }, right: { title: 'Interface (convention)', tone: 'neutral', items: ['Only pure virtual functions, no data', 'Plus a virtual destructor', 'C++ has no separate keyword, it is an abstract class'] } },
      { t: 'callout', kind: 'tip', title: 'Detail interviewers like', text: 'A pure virtual function may still have a body, and a pure virtual destructor must have one. Mark leaf classes `final` when you do not want further inheritance.' },
    ],
    followups: ['Can an abstract class have a constructor?', 'What happens if a derived class does not override a pure virtual function?', 'Abstract class versus Java interface: what are the differences?'],
    complexity: { time: 'O(n) to sum n shapes, O(1) per virtual call', space: 'O(n)' },
    tags: ['abstract', 'pure-virtual', 'oop'],
  },
  {
    id: 'cpp-const-correctness',
    topic: 'cpp', lecture: 'classes-and-objects',
    q: 'What is const correctness in C++? What do const member functions and const int*, int* const mean?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'capgemini', 'accenture', 'microsoft', 'adobe', 'apple'],
    mins: 5,
    short: 'const correctness means marking everything that should not change as const, so the compiler enforces it. A const member function promises not to modify the object. For pointers, read the declaration right to left: const int* is a pointer to a constant int, and int* const is a constant pointer to a modifiable int.',
    answer: [
      { t: 'table', title: 'Reading pointer declarations', head: ['Declaration', 'Can change the value?', 'Can change where it points?'], rows: [['`const int* p`', 'No (`*p = 1` fails)', 'Yes'], ['`int* const p`', 'Yes', 'No (`p = &x` fails)'], ['`const int* const p`', 'No', 'No'], ['`const int& r`', 'No', 'Not applicable']] },
      {
        t: 'code', lang: 'cpp', title: 'const member functions',
        code: r`#include <iostream>

class Account {
    int balance_ = 100;
public:
    int balance() const { return balance_; }   // promises not to modify
    void deposit(int amount) { balance_ += amount; }
};

void show(const Account& a) {
    std::cout << a.balance() << "\n";
    // a.deposit(5);   // error: deposit is not const
}

int main() {
    Account acc;
    acc.deposit(20);
    show(acc);
}`,
        output: '120',
        notes: [
          { line: 6, text: 'The trailing `const` makes `this` a pointer to const, so the function cannot change members.' },
          { line: 10, text: 'Taking `const Account&` avoids a copy and promises not to modify the caller\'s object.' },
          { line: 12, text: 'On a const object only const member functions can be called. That is why getters must be marked const.' },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'What to add', text: 'Const is checked at compile time and costs nothing at runtime. Use `constexpr` for values known at compile time. The `mutable` keyword allows a member such as a cache or a mutex to change inside a const function. Casting const away with `const_cast` and then modifying a truly const object is undefined behaviour.' },
    ],
    followups: ['What does mutable do and when is it justified?', 'What is the difference between const and constexpr?', 'Can you overload a function on const-ness?'],
    tags: ['const', 'classes'],
  },
  {
    id: 'cpp-stl-containers-complexity',
    topic: 'cpp', lecture: 'stl-containers',
    q: 'Compare vector, map, unordered_map and set in C++. What are their complexities, and what does map operator[] do on a missing key?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'google', 'amazon', 'uber', 'adobe'],
    mins: 7,
    short: 'vector is a contiguous dynamic array with O(1) indexing and amortised O(1) push_back. map and set are balanced trees, sorted, with O(log n) operations. unordered_map and unordered_set are hash tables with O(1) average and O(n) worst case. Calling operator[] on a map or unordered_map for a missing key inserts a default value.',
    answer: [
      { t: 'table', head: ['Container', 'Structure', 'Access or find', 'Insert', 'Ordered?'], rows: [
        ['`vector`', 'Contiguous array', 'O(1) by index, O(n) find', '`push_back` amortised O(1), middle O(n)', 'By position'],
        ['`map`, `set`', 'Red-black tree', 'O(log n)', 'O(log n)', 'Sorted by key'],
        ['`unordered_map`, `unordered_set`', 'Hash table', 'O(1) average, O(n) worst', 'O(1) average', 'No'],
        ['`deque`', 'Chunked array', 'O(1) by index', 'O(1) at both ends', 'By position'],
        ['`priority_queue`', 'Binary heap', 'O(1) top', 'O(log n) push and pop', 'Max first'],
      ] },
      {
        t: 'code', lang: 'cpp', title: 'The operator[] surprise',
        code: r`#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> stock{{"pen", 5}};
    std::cout << stock.count("book") << " " << stock.size() << "\n";

    if (stock["book"] == 0) std::cout << "empty\n";

    std::cout << stock.count("book") << " " << stock.size() << "\n";
}`,
        output: '0 1\nempty\n1 2',
        notes: [
          { line: 7, text: '`count` only looks. The map still has one entry.' },
          { line: 9, text: 'Reading with `[]` inserted "book" with value 0. Use `find`, `count` or `contains` (C++20) to test for a key.' },
        ],
      },
      { t: 'callout', kind: 'warn', title: 'Iterator invalidation', text: '`push_back` on a vector can reallocate, which invalidates every iterator, pointer and reference into it. Erasing while looping needs `it = v.erase(it)`. For map and set, only iterators to erased elements are invalidated.' },
      { t: 'callout', kind: 'interview', title: 'How to choose', text: 'Start with `vector` for almost everything, because contiguous memory is cache friendly and often beats theoretical winners. Use `unordered_map` for fast key lookup, `map` when you need sorted iteration or range queries such as `lower_bound`, and reserve capacity up front when you know the size.' },
    ],
    followups: ['Why can vector beat list even for insertion in the middle?', 'How does unordered_map handle collisions and rehashing?', 'What is the difference between map::insert, emplace and operator[]?'],
    tags: ['stl', 'containers', 'complexity'],
  },
  {
    id: 'cpp-struct-class-static-inline',
    topic: 'cpp', lecture: 'classes-and-objects',
    q: 'What is the difference between struct and class in C++? What do static members and inline functions mean?',
    level: 'easy', kind: 'output', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'hcltech', 'techmahindra', 'capgemini', 'adobe', 'microsoft'],
    mins: 4,
    short: 'The only language difference is the default access: members of a struct are public, members of a class are private, and the same applies to default inheritance. By convention a struct holds plain data and a class holds behaviour with invariants. A static member belongs to the class, shared by all objects. An inline function may be expanded at the call site, and in modern C++ inline mostly means it can be defined in a header without breaking the one definition rule.',
    answer: [
      {
        t: 'code', lang: 'cpp', title: 'All in one',
        code: r`#include <iostream>

struct P { int x = 1; };                 // public by default

class Q {
    int x = 2;                           // private by default
public:
    int get() const { return x; }
};

struct Counter {
    inline static int count = 0;         // one shared variable (C++17)
    Counter() { ++count; }
};

inline int square(int n) { return n * n; }

int main() {
    P p;
    Q q;
    Counter a, b, c;
    std::cout << p.x << " " << q.get() << " " << Counter::count << " " << square(4) << "\n";
}`,
        output: '1 2 3 16',
        notes: [
          { line: 3, text: '`struct` and `class` can both have constructors, methods, inheritance and virtual functions.' },
          { line: 5, text: 'Private by default, so `q.x` from outside would not compile.' },
          { line: 12, text: '`static` data exists once per class. `inline` here (C++17) lets you define it inside the class without a separate definition in a .cpp file.' },
          { line: 16, text: 'The compiler may substitute the body at the call site. It is only a hint, the compiler decides.' },
        ],
      },
      { t: 'table', head: ['Keyword', 'On a member', 'On a free function or variable'], rows: [['`static`', 'One copy shared by all objects. Static functions have no `this`', 'Internal linkage: visible only in this file'], ['`inline`', 'Functions defined inside the class are implicitly inline', 'May be defined in many files as long as the definitions are identical']] },
      { t: 'callout', kind: 'mistake', title: 'Common confusion', text: '`static` has three meanings: class-wide member, file-local linkage, and a local variable that keeps its value between calls. Say which one you mean. Do not call a static member function through an object expecting it to see `this`.' },
    ],
    followups: ['Can a static member function access non-static members?', 'What is the one definition rule?', 'When would you choose struct over class?'],
    tags: ['struct', 'static', 'inline'],
  },
  {
    id: 'cpp-move-semantics',
    topic: 'cpp', lecture: 'smart-pointers-move',
    q: 'What is move semantics in C++? What do rvalue references and std::move do? Predict the output.',
    level: 'hard', kind: 'output', round: 'technical',
    companies: ['google', 'microsoft', 'apple', 'adobe', 'uber', 'tcs', 'infosys'],
    mins: 8,
    short: 'Move semantics lets an object hand over its internal resources, such as a heap buffer, to another object instead of copying them. An rvalue reference T&& binds to temporaries, and std::move is only a cast that says "this object may be moved from". The actual stealing happens in the move constructor or move assignment you write.',
    answer: [
      { t: 'p', text: 'Copying a vector with a million elements allocates and copies a million values. A move just copies three pointers and leaves the source empty. Moves are cheap because they **transfer ownership**, and they are safe to use when the source is a temporary or is no longer needed.' },
      {
        t: 'code', lang: 'cpp', title: 'Count the copies and moves',
        code: r`#include <iostream>
#include <utility>
#include <vector>

struct T {
    T() = default;
    T(const T&)     { std::cout << "copy\n"; }
    T(T&&) noexcept { std::cout << "move\n"; }
};

T make() { return T{}; }

int main() {
    T a;
    T b = a;                 // a is an lvalue: copy
    T c = std::move(a);      // cast to rvalue: move
    [[maybe_unused]] T d = make(); // temporary: no copy, no move (guaranteed elision)

    std::vector<T> v;
    v.push_back(T{});        // temporary goes in by move
}`,
        output: 'copy\nmove\nmove',
        notes: [
          { line: 15, text: 'A named object is an lvalue, so overload resolution picks the copy constructor.' },
          { line: 16, text: '`std::move` does not move anything, it only casts to `T&&` so the move constructor is chosen.' },
          { line: 17, text: 'Since C++17, returning a prvalue constructs the object directly in `d`. Neither constructor runs.' },
          { line: 20, text: 'The vector had no capacity, so the new element is built by moving the temporary.' },
        ],
      },
      { t: 'table', head: ['Value category', 'Example', 'What it means'], rows: [['lvalue', '`a`, `v[0]`', 'Has a name and an address, still needed'], ['rvalue', '`T{}`, `std::move(a)`', 'Temporary or about to expire, safe to steal from']] },
      { t: 'callout', kind: 'warn', title: 'Rules to remember', text: 'A moved-from object is valid but its value is unspecified, so only assign to it or destroy it. Mark move operations `noexcept`, otherwise `std::vector` falls back to copying when it grows. Do not write `return std::move(local);`, it blocks the compiler\'s own optimisation. Prefer the rule of zero so you rarely write moves by hand.' },
    ],
    followups: ['What is perfect forwarding and std::forward?', 'Why does vector reallocation prefer noexcept moves?', 'What is copy elision and RVO?'],
    tags: ['move', 'rvalue', 'cpp11'],
  },
  {
    id: 'cpp-undefined-behaviour',
    topic: 'cpp', lecture: 'interview-round',
    q: 'What is undefined behaviour in C++? Give common examples and explain why it is dangerous.',
    level: 'hard', kind: 'concept', round: 'technical',
    companies: ['google', 'microsoft', 'apple', 'adobe', 'uber', 'tcs', 'infosys', 'wipro'],
    mins: 7,
    short: 'Undefined behaviour means the standard places no requirements on what the program does. It might crash, print garbage, or appear to work today and fail after a compiler upgrade. The compiler assumes UB never happens and optimises on that assumption, so one bug can change unrelated code. Examples are out-of-bounds access, use after free, signed overflow and reading an uninitialised variable.',
    answer: [
      { t: 'p', text: 'UB is not "a crash". It is a contract violation, so the compiler is allowed to do anything, including removing checks you wrote. It is the main reason C++ bugs can look random and change between debug and release builds.' },
      { t: 'table', title: 'Classic examples', head: ['Cause', 'Example', 'Safer alternative'], rows: [
        ['Out-of-bounds access', '`v[5]` on a vector of 3', '`v.at(5)` throws an exception'],
        ['Use after free or dangling pointer', 'Using `*p` after `delete p`, returning `&local`', 'Smart pointers, return by value'],
        ['Signed integer overflow', '`INT_MAX + 1`', 'Wider type, check before adding, unsigned for wraparound'],
        ['Uninitialised variable', '`int x; std::cout << x;`', 'Always initialise: `int x{};`'],
        ['Null pointer dereference', '`*nullptr`', 'Check, or use a reference'],
        ['Mismatched delete', '`new[]` freed with `delete`', '`std::vector`, `delete[]`'],
        ['Data race', 'Two threads write the same variable with no lock', '`std::mutex`, `std::atomic`'],
      ] },
      {
        t: 'code', lang: 'cpp', title: 'Buggy: three undefined behaviours, do not run',
        code: r`#include <iostream>
#include <vector>

int* dangling() {
    int local = 5;
    return &local;            // address of a dead variable
}

int main() {
    std::vector<int> v{1, 2, 3};
    std::cout << v[5] << "\n";    // out of bounds
    int x;
    std::cout << x << "\n";       // uninitialised read
    int* p = dangling();
    std::cout << *p << "\n";      // use after scope ends
}`,
      },
      {
        t: 'code', lang: 'cpp', title: 'Defined behaviour with checks',
        code: r`#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3};
    std::cout << v.at(1) << "\n";
    try {
        (void)v.at(5);
    } catch (const std::out_of_range&) {
        std::cout << "caught\n";
    }
}`,
        output: '2\ncaught',
        notes: [{ line: 7, text: '`at` checks the index and throws. `operator[]` does not check, for speed.' }],
      },
      { t: 'callout', kind: 'interview', title: 'How you find and prevent it', text: 'Compile with `-Wall -Wextra`, then test with `-fsanitize=address,undefined` and run Valgrind on suspicious code. Use containers, smart pointers and `std::span` or `std::string_view` instead of raw pointers, and initialise every variable. Compare this with "unspecified" behaviour (valid but unpredictable, such as argument evaluation order) and "implementation defined" behaviour (documented by the compiler).' },
    ],
    followups: ['Why does signed overflow count as UB but unsigned overflow does not?', 'How can UB make a program behave differently with -O2?', 'What is the difference between undefined, unspecified and implementation-defined behaviour?'],
    tags: ['undefined-behaviour', 'sanitizers', 'safety'],
  },
];
