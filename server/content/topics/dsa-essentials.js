export default {
  id: 'dsa-essentials', title: 'DSA Essentials', icon: 'dsa', color: '#c084fc', desc: 'Complexity, arrays, hashing, recursion, trees, graphs and DP.', level: 'Beginner to Intermediate',
  lectures: [
  {
    id: 'framework-big-o', title: 'Problem-solving framework & Big-O', minutes: 25, part: 'Part 1 · Foundations',
    summary: 'A repeatable way to attack any coding question, and how to judge your solution before you even run it.',
    blocks: [
      { t: 'h', text: 'What DSA means' },
      { t: 'p', text: '**DSA** stands for **Data Structures and Algorithms**. A **data structure** is a way of organising data so that certain jobs are quick, for example a list, or a lookup table. An **algorithm** is a step-by-step method for solving a problem. All you need to begin is basic JavaScript: variables, `if`, loops, functions, arrays and objects.' },
      { t: 'h', text: 'DSA is not memorising — it is a method' },
      { t: 'p', text: 'Most freshers fail coding rounds not because they do not know arrays or maps, but because they **start typing too early**. They see a problem, panic, and write the first thing that comes to mind. Strong candidates do something boring and repeatable: they clarify, try an example by hand, find a slow solution, and *then* make it fast.' },
      { t: 'p', text: 'This whole topic is built around that habit. Every later lecture teaches one **pattern** (hashing, two pointers, DP...) — but the pattern only helps if you can recognise when to use it. That recognition comes from the framework below and from knowing how to measure a solution with ==Big-O==.' },
      { t: 'analogy', title: 'Think of it like this', text: 'Imagine you are driving from Delhi to Jaipur. First you look at the map (understand), pick a route that will definitely get you there (brute force), then see where you can avoid tolls or traffic (optimise). You do not just start the car and hope for the best. A coding problem works the same way.' },
      { t: 'h', text: 'The 6-step framework' },
      { t: 'steps', items: [
        { title: 'Understand', text: 'Restate the problem in your own words. Ask: input size? Can values be negative or duplicate? Sorted or not? What to return if there is no answer? Empty input?' },
        { title: 'Examples', text: 'Work one normal case and one edge case by hand. Writing the answer yourself often reveals the algorithm.' },
        { title: 'Brute force', text: 'Say the obvious solution aloud and its complexity. Even if it is slow, it proves you understand the problem and gives you a correctness baseline.' },
        { title: 'Optimise', text: 'Ask: what work is repeated? What information can I store? Is there order I can exploit? This is where patterns come in.' },
        { title: 'Code', text: 'Write clean code with meaningful names. Talk while coding — the interviewer is grading your thinking, not just the output.' },
        { title: 'Test', text: 'Dry-run your own code on the example, then on edge cases: empty, single element, all same, max size, negatives.' },
      ] },
      { t: 'hand', text: 'Do not code in silence during an interview. Even 30 seconds of silence feels long. Keep talking: "The brute force is O(n²), and a hash map can bring it to O(n)."' },
      { t: 'h3', text: 'The framework on one small problem' },
      { t: 'p', text: 'Problem: "Return the **first value that appears a second time** in an array, or -1." Watch what each of the six steps produces before any final code exists.' },
      { t: 'table', title: 'The 6 steps applied to "first repeated value"', head: ['Step', 'What you say or write'], rows: [
        ['Understand', '"First" means the repeat I meet first while reading left to right? Can values be negative? Is an empty array possible?'],
        ['Examples', '`[2, 5, 1, 5, 2]` gives `5` (the second 5 appears before the second 2). `[1, 2, 3]` gives `-1`.'],
        ['Brute force', 'For each position, look back through all earlier ones. About n²/2 comparisons, so `O(n²)` time, `O(1)` space.'],
        ['Optimise', 'The looking back is repeated work. Remember the values already seen in a **Set** (a collection of unique values with a very quick "is it there?" check).'],
        ['Code', 'One loop: if the Set has the value, return it; otherwise add it.'],
        ['Test', 'Dry run both examples, then `[]` (gives -1) and `[7, 7]` (gives 7).'],
      ] },
      { t: 'code', lang: 'js', title: 'firstRepeat.js', code: `function firstRepeat(nums) {
  const seen = new Set();
  for (const x of nums) {
    if (seen.has(x)) return x;
    seen.add(x);
  }
  return -1;
}
console.log(firstRepeat([2, 5, 1, 5, 2]), firstRepeat([1, 2, 3]), firstRepeat([]));`, output: '5 -1 -1', notes: [{ line: 2, text: 'The memory we spend to avoid looking back' }, { line: 4, text: 'Check first: have I met this value before?' }, { line: 5, text: 'Then record it for later items' }, { line: 7, text: 'Also covers the empty array' }] },
      { t: 'table', title: 'Dry run: firstRepeat([2, 5, 1, 5, 2])', head: ['x', 'In `seen` already?', 'Action', '`seen` after'], rows: [
        ['2', 'no', 'add', '{2}'],
        ['5', 'no', 'add', '{2, 5}'],
        ['1', 'no', 'add', '{2, 5, 1}'],
        ['5', '**yes**', 'return 5', '-'],
      ] },
      { t: 'h', text: 'What Big-O actually means' },
      { t: 'p', text: '**Big-O describes how the work grows as the input grows** — not how many seconds it takes. We drop constants and smaller terms because for large `n` only the fastest-growing term matters. `3n² + 50n + 7` is simply `O(n²)`.' },
      { t: 'p', text: 'Also remember: Big-O is usually quoted for the **worst case**. Linear search is `O(n)` even though it might find the item at index 0. Interviewers also love **space complexity** — the extra memory you allocate beyond the input.' },
      { t: 'hand', text: 'Say it as "order of n" or "big O of n". Read it as an answer to one question: **if I make the input twice as big, what happens to the work?** For O(n) it doubles. For O(n²) it becomes four times as much. For O(1) nothing changes.' },
      { t: 'p', text: 'Here `n` means **the size of the input**, such as the number of items in an array. One word needs explaining before the table. A **logarithm**, written `log n`, is the number of times you can **halve** `n` until you reach 1. For 16 that is 4 (16, 8, 4, 2, 1). For a million it is only about 20.' },
      { t: 'diagram', kind: 'cells', title: 'Halving 16 items: log₂(16) = 4 steps', rows: [
        { label: 'step', cells: [0, 1, 2, 3, 4] },
        { label: 'items left', cells: [16, 8, 4, 2, 1], highlight: [4] },
      ], caption: 'Doubling the input to 32 adds just one more step. That is why O(log n) is so fast.' },
      { t: 'table', title: 'How fast do these grow? (approx. operations)', head: ['Class (name)', 'n = 10', 'n = 1,000', 'n = 1,000,000'], rows: [
        ['`O(1)` constant', '1', '1', '1'],
        ['`O(log n)` logarithmic', '3', '10', '20'],
        ['`O(n)` linear', '10', '1,000', '1,000,000'],
        ['`O(n log n)` linearithmic', '33', '10,000', '20,000,000'],
        ['`O(n²)` quadratic', '100', '1,000,000', '10¹² (too slow)'],
        ['`O(2ⁿ)` exponential', '1,024', '~10³⁰¹ (never)', 'never'],
        ['`O(n!)` factorial', '3,628,800', 'never', 'never'],
      ] },
      { t: 'table', title: 'Where each class shows up', head: ['Class', 'Typical example'], rows: [
        ['`O(1)`', 'read an array item by position'],
        ['`O(log n)`', 'binary search: halving a sorted list to find a value'],
        ['`O(n)`', 'one loop over the data'],
        ['`O(n log n)`', 'a good sort, such as `sort()`'],
        ['`O(n²)`', 'a loop inside a loop'],
        ['`O(2ⁿ)` / `O(n!)`', 'trying every selection / every ordering'],
      ] },
      { t: 'p', text: 'You will see names such as hash map, heap, recursion and backtracking in the next tables. Do not worry about them yet: each one gets its own lecture. For now, just read the growth rates.' },
      { t: 'callout', kind: 'remember', title: 'The 10⁸ rule', text: 'A modern machine does roughly **10⁷ to 10⁸ simple operations per second**. So if `n = 10⁵`, an `O(n²)` solution (10¹⁰) will time out, but `O(n log n)` (~1.7 million) is a breeze. Use the constraints in the problem to guess the intended complexity.' },
      { t: 'table', title: 'Constraint → expected complexity', head: ['n is up to', 'Aim for', 'Likely technique'], rows: [
        ['≤ 10', '`O(n!)`', 'brute-force permutations, backtracking'],
        ['≤ 20', '`O(2ⁿ)`', 'subsets, bitmask, backtracking'],
        ['≤ 500', '`O(n³)`', 'triple loops, shortest paths between all pairs'],
        ['≤ 5,000', '`O(n²)`', 'nested loops, 2D DP'],
        ['≤ 100,000', '`O(n log n)`', 'sorting, heap, binary search'],
        ['≤ 1,000,000', '`O(n)`', 'hash map, two pointers, prefix sums'],
        ['≤ 10⁹ or more', '`O(log n)` / `O(1)`', 'binary search, math formula'],
      ] },
      { t: 'h3', text: 'See the growth with your own eyes' },
      { t: 'p', text: 'You do not have to take the table on trust. This program does no useful work: it only **counts how many times each loop body runs**.' },
      { t: 'code', lang: 'js', title: 'countSteps.js', code: `function countSteps(n) {
  let logarithmic = 0;
  for (let i = n; i > 1; i = Math.floor(i / 2)) logarithmic++;

  let linear = 0;
  for (let i = 0; i < n; i++) linear++;

  let quadratic = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) quadratic++;
  }
  return { n, logarithmic, linear, quadratic };
}
for (const n of [10, 100, 1000]) console.log(JSON.stringify(countSteps(n)));`, output: '{"n":10,"logarithmic":3,"linear":10,"quadratic":100}\n{"n":100,"logarithmic":6,"linear":100,"quadratic":10000}\n{"n":1000,"logarithmic":9,"linear":1000,"quadratic":1000000}', notes: [{ line: 3, text: 'Halve each turn: log n turns' }, { line: 6, text: 'One turn per item: n' }, { line: 10, text: 'A full inner loop for every outer turn: n x n' }] },
      { t: 'p', text: 'Read the columns downwards. Each time `n` grows ten times, the first count grows by about 3, the second by 10 times and the third by 100 times. That difference in **shape** is all Big-O records.' },
      { t: 'table', title: 'Rules for working out Big-O', head: ['Rule', 'Example', 'Result'], rows: [
        ['Steps one after another: **add**, keep the biggest', 'sort, then one loop', '`O(n log n) + O(n)` = `O(n log n)`'],
        ['A step inside a loop: **multiply**', 'a loop of n with `includes` inside', '`O(n) x O(n)` = `O(n²)`'],
        ['Drop constant factors', 'three separate loops over n', '`O(3n)` = `O(n)`'],
        ['Two different inputs keep two letters', 'loop over array a, then over array b', '`O(a + b)`, not `O(n)`'],
        ['Nested over two inputs', 'compare every user with every product', '`O(a x b)`, not `O(n²)`'],
        ['A loop with a fixed number of turns is constant', 'loop over the 26 letters', '`O(26)` = `O(1)`'],
      ] },
      { t: 'h3', text: 'Space complexity, concretely' },
      { t: 'p', text: '**Space complexity** counts the **extra** memory your code asks for, as the input grows. The input itself is usually not counted. Two things use memory: data structures you build, and (for functions that call themselves) the unfinished calls waiting for an answer.' },
      { t: 'table', title: 'What costs how much extra memory', head: ['Your code keeps', 'Extra space'], rows: [
        ['A few numbers: a total, two indices', '`O(1)`'],
        ['A copy of the array, or a Set / Map of its values', '`O(n)`'],
        ['An n x n grid', '`O(n²)`'],
        ['A function calling itself n levels deep', '`O(n)`'],
        ['A function that halves the input and calls itself once', '`O(log n)`'],
      ] },
      { t: 'diagram', kind: 'tree', title: 'Why splitting in half twice per call costs n log n (n = 8)', root: { label: '8 items', sub: 'level 1: 8 work', tone: 'violet', children: [
        { label: '4 items', sub: 'level 2', tone: 'cyan', children: [{ label: '2', sub: 'level 3' }, { label: '2' }] },
        { label: '4 items', sub: '4 + 4 = 8 work', tone: 'cyan', children: [{ label: '2' }, { label: '2', sub: '2+2+2+2 = 8' }] },
      ] }, caption: 'Each level adds up to n work, and there are about log n levels. Merge sort in the sorting lecture has exactly this shape.' },
      { t: 'h', text: 'Reading complexity off real code' },
      { t: 'p', text: 'Here is the classic **Two Sum** problem: given an array and a target, return the indices (positions, counted from 0) of two numbers that add up to the target. Look at two solutions to the same problem and count the work.' },
      { t: 'p', text: 'The faster one uses a JavaScript `Map`: a lookup table of **key to value** pairs. `set(key, value)` stores a pair, `has(key)` asks "is this key there?" and `get(key)` reads the value. Each takes about the same short time however big the Map is. The hashing lecture shows why.' },
      { t: 'codetabs', tabs: [
        { label: 'Brute force O(n²)', lang: 'js', code: `function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
}`, notes: [{ line: 2, text: 'Outer loop runs n times' }, { line: 3, text: 'Inner loop runs up to n times for each i, so about n²/2 pair checks → O(n²)' }, { line: 4, text: 'O(1) work per pair, no extra memory → space O(1)' }] },
        { label: 'Hash map O(n)', lang: 'js', code: `function twoSum(nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`, notes: [{ line: 2, text: 'We pay O(n) memory to remember what we already saw' }, { line: 4, text: 'The partner we need is a single subtraction away' }, { line: 5, text: 'Map lookup is O(1) on average → whole loop is O(n)' }, { line: 6, text: 'Insert AFTER checking so an element is never paired with itself' }] },
        { label: 'Python', lang: 'python', code: `def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []` },
      ] },
      { t: 'diagram', kind: 'cells', title: 'Dry run: nums = [2, 11, 7, 15], target = 9', rows: [
        { label: 'nums', cells: [2, 11, 7, 15], highlight: [0, 2] },
        { label: 'need = 9 - x', cells: [7, -2, 2, '-'] },
        { label: 'in the Map?', cells: ['no', 'no', 'yes', '-'], highlight: [2] },
      ], caption: 'At index 2 the value we need (2) was stored earlier at index 0, so the answer is [0, 2]. A dry run means following the code by hand like this.' },
      { t: 'callout', kind: 'tip', title: 'The time-space trade', text: 'Look at what just happened: we bought speed with memory. `O(n²)` time + `O(1)` space became `O(n)` time + `O(n)` space. Almost every optimisation in DSA is a trade like this. Always mention both.' },
      { t: 'quiz', q: 'What is the time complexity?\n\nfor (let i = 1; i < n; i *= 2) { work(); }', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(√n)'], answer: 1, why: 'i doubles each time (1, 2, 4, 8...), so the loop runs about log₂(n) times. Whenever a variable is halved or doubled each step, think log n.' },
      { t: 'h', text: 'Patterns in loops and recursion' },
      { t: 'table', title: 'Code shape → complexity', head: ['What you see', 'Complexity', 'Why'], rows: [
        ['One loop over n items', '`O(n)`', 'each item touched once'],
        ['Loop inside loop, both up to n', '`O(n²)`', 'n × n pairs'],
        ['Two loops one after another', '`O(n)`', 'n + n = 2n, drop the constant'],
        ['Loop where the index doubles or halves', '`O(log n)`', 'n shrinks geometrically'],
        ['Loop of n, each step does a binary search', '`O(n log n)`', 'n × log n'],
        ['Recursion that makes 2 calls on n-1', '`O(2ⁿ)`', 'tree doubles each level'],
        ['Recursion that halves the input, work n per level', '`O(n log n)`', 'log n levels × n work (merge sort)'],
        ['Sorting inside your function', '`O(n log n)` at least', 'sorting dominates'],
      ] },
      { t: 'code', lang: 'js', title: 'amortized.js', code: `// Dynamic array push: is it O(1) or O(n)?
const list = [];
for (let i = 0; i < 1_000_000; i++) {
  list.push(i); // usually O(1), occasionally the array resizes (copy everything)
}
// The resize happens at sizes 1, 2, 4, 8, ... so total copy work
// is 1 + 2 + 4 + ... + n ≈ 2n.  Spread over n pushes => O(1) AMORTIZED each.`, notes: [{ line: 4, text: 'Most pushes just drop the value in a free slot' }, { line: 6, text: 'Doubling capacity makes the copies add up to ~2n, not n²' }, { line: 7, text: '**Amortized** = average cost over a long sequence of operations, not per-call worst case' }] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes', text: '(1) Calling `str.slice()`, `arr.includes()`, `indexOf`, or spread `[...arr]` inside a loop as if they were free — each is `O(n)`, so the loop silently becomes `O(n²)`. (2) Forgetting that recursion (a function calling itself) uses memory for every unfinished call: `n` calls deep means `O(n)` space. (3) Saying "O(2n)" — drop the constant, say `O(n)`.' },
      { t: 'quiz', q: 'You must process n = 200,000 numbers inside a 1-second limit. Which complexity is safe?', options: ['O(n²)', 'O(n log n)', 'O(2ⁿ)', 'O(n³)'], answer: 1, why: 'n² = 4×10¹⁰ is far above ~10⁸. n log n ≈ 3.5 million operations is trivial.' },
      { t: 'hand', text: 'When you practise, always write the brute force first and say its complexity out loud. You can only optimise once you see which work is being repeated.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `hasPairWithSum(nums, target)` twice: first with two loops, then with one loop and a Set. Add a counter inside each and run both on an array of 10,000 distinct numbers with a target no pair can make. Correct result: both return `false`, the first counts 49,995,000 pair checks and the second counts 10,000 loop turns.' },
      { t: 'qa', title: 'Interview questions', items: [
        { q: 'Difference between O(n) and Θ(n) and Ω(n)?', a: 'O is an upper bound, Ω a lower bound, Θ a tight bound (both). In interviews people say "O" when they mean the tight worst-case bound. Knowing Θ exists is a bonus, not a requirement.' },
        { q: 'What is amortized analysis? Example?', a: 'Averaging the cost over a sequence of operations. Dynamic array push is O(1) amortized: rare O(n) resizes are paid for by many cheap pushes. Same idea for hash map inserts with rehashing.' },
        { q: 'Practice: What is the complexity of checking whether a string has duplicate characters (a) with nested loops, (b) with a Set, (c) if the alphabet is only lowercase a-z?', a: '(a) O(n²) time, O(1) space. (b) O(n) time, O(n) space. (c) A string longer than 26 must contain a duplicate (27 letters cannot fit into 26 different ones), so the Set version is O(min(n, 26)) = O(1) space and the check is effectively O(1).' },
        { q: 'Practice: Which is faster for n = 10⁶: 100·n or n·log₂(n)? Does Big-O tell you?', a: 'log₂(10⁶) ≈ 20, so n log n ≈ 20n which is smaller than 100n. Big-O hides constants, so a "worse" class can win on small n. Big-O only guarantees the ordering as n grows toward infinity.' },
      ] },
      { t: 'keypoints', items: ['Follow the framework: understand → examples → brute force → optimise → code → test. Do not start typing blind.', 'Big-O = growth rate, constants and lower terms dropped, usually worst case. Always state time AND space.', 'Use constraints to guess the target complexity: 10⁵ means O(n log n), 10⁶ means O(n).', 'Halving or doubling a value each step gives log n; nested full loops give n².', 'Hidden O(n) calls (slice, includes, indexOf, spread) inside loops are the #1 accidental slowdown.', 'Optimisation is usually a trade: spend memory (map, array) to save time.'] },
    ],
  },
  {
    id: 'arrays-strings', title: 'Arrays & strings', minutes: 24, part: 'Part 1 · Foundations',
    summary: 'The two structures behind 40% of interview questions: how they sit in memory, what is cheap, what is not, and the in-place tricks.',
    blocks: [
      { t: 'h', text: 'What an array is' },
      { t: 'p', text: 'An **array** is an ordered row of values. Every value has a position number called its **index**, starting at 0. So in an array of 5 items the indices run from 0 to 4.' },
      { t: 'diagram', kind: 'cells', title: 'const nums = [10, 20, 30, 40, 50]', rows: [
        { label: 'index', cells: [0, 1, 2, 3, 4] },
        { label: 'value', cells: [10, 20, 30, 40, 50], highlight: [2], pointers: [{ index: 2, label: 'nums[2]' }] },
      ] },
      { t: 'code', lang: 'js', title: 'arrayBasics.js', code: `const nums = [10, 20, 30];
console.log(nums[0], nums.length);   // read, size
nums[1] = 25;                        // update
nums.push(40);                       // add at the end
const last = nums.pop();             // remove from the end
nums.unshift(5);                     // add at the front
nums.splice(2, 0, 99);               // insert 99 at index 2
console.log(nums, last);
console.log(nums.indexOf(99), nums.includes(7));`, output: '10 3\n[5, 10, 99, 25, 30] 40\n2 false', notes: [{ line: 4, text: 'Cheap: nothing else has to move' }, { line: 6, text: 'Costly: every existing item moves one step right' }, { line: 7, text: 'Arguments: where, how many to delete, what to insert' }, { line: 9, text: 'Both search from the start, one item at a time' }] },
      { t: 'analogy', title: 'Think of it like this', text: 'A row of numbered lockers. If you know the number, you walk straight to it. But to squeeze a new locker into the middle of the row, every locker after it has to be moved along by one.' },
      { t: 'h', text: 'Why arrays are fast (and where they hurt)' },
      { t: 'p', text: 'Picture memory as a very long row of numbered boxes. A classic array is a **contiguous block**: its items sit next to each other. Element `i` lives at `start + i × size`, so the computer jumps straight to it. That is why `arr[i]` is `O(1)`. Neighbouring items are also loaded together into the processor\'s small fast memory (the **cache**), which makes loops over arrays quick. (JavaScript arrays are more flexible internally, but these costs are the right model.)' },
      { t: 'p', text: 'The price of being packed tight: **inserting or deleting in the middle means shifting everything after it**. Adding at the end is cheap, adding at the front is not.' },
      { t: 'diagram', kind: 'cells', title: 'Insert 99 at index 2 → everything to the right shifts', rows: [
        { label: 'before', cells: [10, 20, 30, 40, 50, '_'], highlight: [2, 3, 4], pointers: [{ index: 2, label: 'insert here' }] },
        { label: 'after', cells: [10, 20, 99, 30, 40, 50], highlight: [2] },
      ], caption: 'Three elements had to move. In the worst case (insert at index 0) all n move → O(n).' },
      { t: 'table', title: 'Array operation costs', head: ['Operation', 'Cost', 'Note'], rows: [
        ['Read / write `arr[i]`', '`O(1)`', 'direct address arithmetic'],
        ['`push` / `pop` (end)', '`O(1)` amortized', 'occasional resize'],
        ['`unshift` / `shift` (front)', '`O(n)`', 'everything shifts (engines may optimise, never rely on it)'],
        ['`splice(i, ...)` middle', '`O(n)`', 'shifting'],
        ['`indexOf` / `includes`', '`O(n)`', 'linear scan'],
        ['`slice`, `concat`, spread', '`O(n)`', 'copies the data'],
        ['`sort()`', '`O(n log n)`', 'JS default sorts as STRINGS, pass a compare function'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'The JS sort trap', text: '`[10, 9, 1].sort()` gives `[1, 10, 9]` because it compares as strings. Always write `arr.sort((a, b) => a - b)` for numbers. Also `sort` **mutates** the original array.' },
      { t: 'h3', text: 'How an array grows' },
      { t: 'p', text: 'A packed block has a fixed size, so how can `push` keep working? A **dynamic array** (what JavaScript arrays, Python lists and Java `ArrayList` behave like) reserves more room than it currently needs. Its **capacity** is the room reserved; its **length** is the number of items in use.' },
      { t: 'diagram', kind: 'flow', title: 'What happens inside push', direction: 'row', steps: [
        { label: 'push(x)', tone: 'violet' },
        { label: 'free slot?', sub: 'length < capacity', tone: 'amber' },
        { label: 'if full: bigger block', sub: 'copy all n items', tone: 'red' },
        { label: 'write x', sub: 'length + 1', tone: 'green' },
      ], edges: ['check', 'only when full', ''], caption: 'The copy is O(n) but rare, because the new block is much larger than the old one. Averaged over many pushes, each push is O(1).' },
      { t: 'h', text: 'Pattern 1: work in-place with a write pointer' },
      { t: 'p', text: 'A lot of array questions say "do it in `O(1)` extra space". The trick: use one index to **read** and another to **write**. The reader scans everything; the writer only advances when we keep an element. Example: move all zeroes to the end while keeping the order of the others.' },
      { t: 'hand', text: 'Picture two fingers on the array. The **read** finger visits every box. The **write** finger waits at the first box that is still free for a "good" value. Whenever read finds something worth keeping, it hands it to write, and write moves one step.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: moveZeroes([0, 1, 0, 3, 12])', rows: [
        { label: 'start', cells: [0, 1, 0, 3, 12], pointers: [{ index: 0, label: 'write' }] },
        { label: 'read=1: swap', cells: [1, 0, 0, 3, 12], highlight: [0], pointers: [{ index: 1, label: 'write' }] },
        { label: 'read=3: swap', cells: [1, 3, 0, 0, 12], highlight: [0, 1], pointers: [{ index: 2, label: 'write' }] },
        { label: 'read=4: swap', cells: [1, 3, 12, 0, 0], highlight: [0, 1, 2], pointers: [{ index: 3, label: 'write' }] },
      ], caption: 'When read lands on a zero (0 and 2) nothing happens. Highlighted cells are final.' },
      { t: 'code', lang: 'js', title: 'moveZeroes.js', code: `function moveZeroes(nums) {
  let write = 0; // next slot for a non-zero value
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}
console.log(moveZeroes([0, 1, 0, 3, 12]));`, output: '[1, 3, 12, 0, 0]', notes: [{ line: 2, text: 'Everything before `write` is already the final, zero-free prefix' }, { line: 5, text: 'Swap (not overwrite) so the zeroes drift to the back automatically' }, { line: 6, text: 'Only advance write when we placed a non-zero. If read === write the swap is a harmless no-op' }] },
      { t: 'p', text: 'Complexity: one pass → `O(n)` time, `O(1)` space. The same read/write idea solves *remove duplicates from sorted array*, *remove element*, and *partition around a pivot* (used by quicksort in the sorting lecture).' },
      { t: 'h', text: 'Pattern 2: reverse tricks (rotate an array)' },
      { t: 'p', text: 'Rotate `[1..7]` right by `k = 3`. Making a new array is easy but uses `O(n)` space. The elegant in-place method: **reverse everything, then reverse the two parts**.' },
      { t: 'diagram', kind: 'cells', title: 'Rotate right by 3 using three reversals', rows: [
        { label: 'start', cells: [1, 2, 3, 4, 5, 6, 7] },
        { label: '1. reverse all', cells: [7, 6, 5, 4, 3, 2, 1], highlight: [0, 1, 2, 3, 4, 5, 6] },
        { label: '2. reverse first k', cells: [5, 6, 7, 4, 3, 2, 1], highlight: [0, 1, 2] },
        { label: '3. reverse rest', cells: [5, 6, 7, 1, 2, 3, 4], highlight: [3, 4, 5, 6] },
      ], caption: 'The last k items must end up in front. Reversing all brings them to the front (backwards); two small reversals fix the orientation.' },
      { t: 'code', lang: 'js', title: 'rotate.js', code: `function rotate(nums, k) {
  const n = nums.length;
  k %= n; // k can be larger than n
  reverse(nums, 0, n - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, n - 1);
  return nums;
}

function reverse(a, l, r) {
  while (l < r) {
    [a[l], a[r]] = [a[r], a[l]];
    l++;
    r--;
  }
}`, notes: [{ line: 3, text: 'Forgetting this line is the classic bug when k >= n' }, { line: 4, text: 'Whole array reversed' }, { line: 10, text: 'Helper that reverses a[l..r] using two converging pointers' }], },
      { t: 'quiz', q: 'rotate([1,2,3,4,5,6,7], 10) gives what?', options: ['[1,2,3,4,5,6,7]', '[5,6,7,1,2,3,4]', '[4,5,6,7,1,2,3]', 'error'], answer: 1, why: '10 % 7 = 3, so it is the same as rotating by 3 → [5,6,7,1,2,3,4].' },
      { t: 'h', text: 'Pattern 3: running state (Kadane\'s algorithm)' },
      { t: 'p', text: 'Maximum subarray sum: find the contiguous slice with the biggest sum. Brute force tries all `O(n²)` slices. **Kadane** asks one question at each element: *is it better to extend the previous slice, or start fresh here?* If the running sum so far is negative, it only drags us down, so we drop it.' },
      { t: 'diagram', kind: 'cells', title: 'Kadane on [-2, 1, -3, 4, -1, 2, 1, -5, 4]', rows: [
        { label: 'nums', cells: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlight: [3, 4, 5, 6] },
        { label: 'cur (best ending here)', cells: [-2, 1, -2, 4, 3, 5, 6, 1, 5], highlight: [6] },
        { label: 'best so far', cells: [-2, 1, 1, 4, 4, 5, 6, 6, 6], highlight: [6] },
      ], caption: 'At index 3, cur = max(4, -2 + 4) = 4: we restart. The winning slice is [4, -1, 2, 1] with sum 6.' },
      { t: 'code', lang: 'js', title: 'kadane.js', code: `function maxSubArray(nums) {
  let cur = nums[0];  // best sum of a slice ENDING at i
  let best = nums[0]; // best sum seen anywhere
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));`, notes: [{ line: 2, text: 'Initialise with nums[0], NOT 0, otherwise an all-negative array wrongly returns 0' }, { line: 5, text: 'Extend the previous slice or restart at nums[i]' }, { line: 6, text: 'cur is only a candidate; best remembers the maximum' }], output: '6' },
      { t: 'hand', text: 'A way to remember Kadane: "Is the sum so far negative? Drop it and start fresh."' },
      { t: 'h', text: 'Pattern 4: look from the left and from the right' },
      { t: 'p', text: '*Product of Array Except Self:* for each position, return the product of **all other** values, without using division. For position `i` that is (everything to its left) times (everything to its right). One pass from the left fills in the first part, one pass from the right multiplies in the second.' },
      { t: 'code', lang: 'js', title: 'productExceptSelf.js', code: `function productExceptSelf(nums) {
  const out = new Array(nums.length);
  let left = 1;
  for (let i = 0; i < nums.length; i++) {
    out[i] = left;       // product of everything before i
    left *= nums[i];
  }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    out[i] *= right;     // times everything after i
    right *= nums[i];
  }
  return out;
}
console.log(productExceptSelf([1, 2, 3, 4]));`, output: '[24, 12, 8, 6]', notes: [{ line: 5, text: 'Store BEFORE multiplying in nums[i], so i itself is left out' }, { line: 10, text: 'Same idea mirrored from the right' }, { line: 13, text: 'O(n) time; only the output array plus two numbers' }] },
      { t: 'diagram', kind: 'cells', title: 'nums = [1, 2, 3, 4]', rows: [
        { label: 'nums', cells: [1, 2, 3, 4] },
        { label: 'product to the left', cells: [1, 1, 2, 6] },
        { label: 'product to the right', cells: [24, 12, 4, 1] },
        { label: 'left x right', cells: [24, 12, 8, 6], highlight: [0, 1, 2, 3] },
      ], caption: 'The code keeps the "right" row in a single variable instead of a second array.' },
      { t: 'h3', text: 'Majority element: Boyer-Moore voting' },
      { t: 'p', text: 'One value appears **more than half** the time; find it using `O(1)` memory. Keep one **candidate** and a counter. A matching value adds a vote, a different value cancels one, and when the counter is 0 the next value becomes the candidate. The majority has more copies than all others combined, so it cannot be fully cancelled.' },
      { t: 'code', lang: 'js', title: 'majority.js', code: `function majorityElement(nums) {
  let candidate = null;
  let count = 0;
  for (const x of nums) {
    if (count === 0) candidate = x;
    count += x === candidate ? 1 : -1;
  }
  return candidate; // valid only if a majority is guaranteed
}
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2]));`, output: '2', notes: [{ line: 5, text: 'No surviving candidate: adopt the current value' }, { line: 6, text: 'A vote for, or one cancelled' }, { line: 8, text: 'If a majority is not promised, count the candidate in a second pass' }] },
      { t: 'table', title: 'Dry run: [2, 2, 1, 1, 1, 2, 2]', head: ['x', 'candidate', 'count after'], rows: [
        ['2', '2', '1'], ['2', '2', '2'], ['1', '2', '1'], ['1', '2', '0'], ['1', '1', '1'], ['2', '1', '0'], ['2', '2', '1'],
      ] },
      { t: 'h', text: 'Strings: arrays of characters with a catch' },
      { t: 'p', text: 'In JavaScript, Java and Python, strings are **immutable**: you cannot change one character in place. `s[0] = "x"` does not change the string in JS (in modules and strict mode it throws an error). Every "modification" builds a new string, which is `O(n)`. So to edit characters, convert to an array, change, and join back.' },
      { t: 'hand', text: '"Immutable" confuses people because `s = s + "!"` clearly works. That line does not edit the old string. It builds a **brand new** one and points the name `s` at it. The old text was never touched.' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `function reverseString(s) {
  const chars = s.split('');
  let l = 0, r = chars.length - 1;
  while (l < r) {
    [chars[l], chars[r]] = [chars[r], chars[l]];
    l++; r--;
  }
  return chars.join('');
}`, notes: [{ line: 2, text: 'Strings are immutable, so work on an array copy' }, { line: 8, text: 'One join at the end is O(n); doing result += ch repeatedly is risky in some languages' }] },
        { label: 'Java', lang: 'java', code: `String reverse(String s) {
    StringBuilder sb = new StringBuilder(s);
    return sb.reverse().toString();
}
// Building with  result += ch  inside a loop is O(n^2) in Java.
// Use StringBuilder.` },
        { label: 'Python', lang: 'python', code: `def reverse_string(s):
    return s[::-1]          # slicing creates a new string, O(n)

# Building: collect pieces in a list, join once
parts = []
for ch in "hello":
    parts.append(ch.upper())
result = "".join(parts)` },
      ] },
      { t: 'h3', text: 'Valid anagram with a frequency array' },
      { t: 'p', text: 'Two strings are anagrams if they have the same letters with the same counts. Sorting both works in `O(n log n)`. Counting is `O(n)`: because the alphabet is fixed (26 lowercase letters), a tiny array is enough.' },
      { t: 'code', lang: 'js', title: 'isAnagram.js', code: `function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < a.length; i++) {
    count[a.charCodeAt(i) - 97]++; // 'a' is 97
    count[b.charCodeAt(i) - 97]--;
  }
  return count.every((c) => c === 0);
}
console.log(isAnagram('listen', 'silent'), isAnagram('rat', 'car'));`, output: 'true false', notes: [{ line: 2, text: 'Different lengths can never be anagrams, cheap early exit' }, { line: 5, text: 'Map letter to index 0..25 using char codes' }, { line: 6, text: 'One loop increments for a and decrements for b, they cancel if equal' }, { line: 8, text: 'Space is O(26) = O(1), time is O(n)' }] },
      { t: 'h3', text: 'Palindromes: expand around the centre' },
      { t: 'p', text: 'A **palindrome** reads the same both ways, such as `level` or `abba`. To find the **longest palindromic substring**, use the fact that every palindrome has a middle. Try every middle (a letter, or the gap between two letters) and grow outwards while both sides match.' },
      { t: 'code', lang: 'js', title: 'longestPalindrome.js', code: `function longestPalindrome(s) {
  let best = '';
  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      l--;
      r++;
    }
    const found = s.slice(l + 1, r); // step back to the last match
    if (found.length > best.length) best = found;
  }
  for (let i = 0; i < s.length; i++) {
    expand(i, i);     // odd length: one middle letter
    expand(i, i + 1); // even length: middle is a gap
  }
  return best;
}
console.log(longestPalindrome('babad'), longestPalindrome('cbbd'));`, output: 'bab bb', notes: [{ line: 4, text: 'Stop at the edge or at the first mismatch' }, { line: 12, text: 'Both kinds of middle are needed, or abba is missed' }, { line: 13, text: '2n - 1 middles, each grows up to n: O(n²) time, O(1) extra space apart from the answer' }] },
      { t: 'callout', kind: 'tip', title: 'Always ask about the alphabet', text: 'Lowercase only? ASCII? Full Unicode? If it is 26 letters, use an array of size 26; if it can be anything, use a `Map`. This single question shows maturity in interviews.' },
      { t: 'callout', kind: 'mistake', title: 'Off-by-one and empty input', text: 'Check `n = 0` and `n = 1` before you trust your loop bounds. Typical bugs: `i <= n` instead of `i < n`, `k` larger than length, accessing `nums[-1]`, and comparing strings with `==` in Java (use `.equals`).' },
      { t: 'quiz', q: 'Why is building a string with `s += ch` inside a loop considered risky in interviews?', options: ['It does not work in JS', 'In many languages each += copies the string, making total work O(n²)', 'It changes the original string', 'It uses recursion'], answer: 1, why: 'Immutable strings mean each concatenation may copy all previous characters. JS engines optimise it, but Java and others do not, so use StringBuilder / array + join.' },
      { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
        ['`NaN` or `undefined` in a sum', 'loop reads one past the end (`i <= n`)', 'use `i < n`'],
        ['`[1, 10, 9]` after sorting', 'default sort compares as text', '`sort((a, b) => a - b)`'],
        ['The caller\'s array changed unexpectedly', '`sort`, `reverse`, `splice` edit in place', 'copy first: `[...nums]`'],
        ['Rotation is wrong when `k` is large', '`k` not reduced', '`k %= n`'],
        ['Answer is 0 for an all-negative array', 'maximum started at 0', 'start from `nums[0]`'],
        ['Time limit exceeded', '`includes` or `shift` inside a loop', 'use a Set, or an index pointer'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `removeDuplicates(nums)` for a **sorted** array, editing it in place with a write pointer and returning the new length `k`. Correct result: for `[1, 1, 2, 2, 2, 3]` it returns `3` and the first three items are `1, 2, 3`. Then check `[]` gives 0 and `[5]` gives 1.' },
      { t: 'qa', title: 'Practice problems', items: [
        { q: 'Merge two sorted arrays into one sorted array.', a: 'Use three pointers (i, j, k) and always take the smaller head. O(n + m) time. This is the heart of merge sort (sorting lecture). If merging into the first array that has trailing space, fill from the BACK to avoid overwriting.' },
        { q: 'Best Time to Buy and Sell Stock (one transaction).', a: 'Scan once, track `minPrice` so far, and at each day candidate profit = price - minPrice. O(n) time, O(1) space. It is Kadane in disguise.' },
        { q: 'Longest Common Prefix of an array of strings.', a: 'Take the first string as prefix; for each other string shrink the prefix until it matches the start. Or compare column by column. O(total characters).' },
        { q: 'Interview: Why is arr.shift() inside a loop dangerous?', a: 'Each shift is O(n), so a loop doing it n times is O(n²). Use an index pointer (head) or a real queue instead.' },
      ] },
      { t: 'keypoints', items: ['Arrays are contiguous: index access O(1), middle insert/delete O(n), end push/pop O(1) amortized.', 'Read/write pointer = in-place filtering in O(1) space (move zeroes, remove duplicates).', 'Reverse-all-then-reverse-parts rotates in place; always take k % n.', 'Kadane: cur = max(x, cur + x); initialise from nums[0] to handle all-negative input.', 'Strings are immutable, so edit via arrays and join once at the end.', 'Fixed alphabet = frequency array of size 26, not a map.'] },
    ],
  },
  {
    id: 'hashing', title: 'Hashing: maps, sets & frequency patterns', minutes: 20, part: 'Part 2 · Core patterns',
    summary: 'The single most useful trick in interviews: trade memory for O(1) lookups. Learn how a hash map really works inside.',
    blocks: [
      { t: 'h', text: 'The big idea: turn a search into a lookup' },
      { t: 'p', text: 'Searching an unsorted array costs `O(n)` every time. A **hash map** answers "have I seen this?" or "what is stored under this key?" in `O(1)` *on average*. That is why the standard fix for a slow nested loop is: "put things in a map first, then look up instead of loop".' },
      { t: 'analogy', title: 'Think of it like this', text: 'In a library, every book gets a rack number computed from its title (by a formula). To find a book, apply the formula and walk straight to that rack, with no need to search the whole library. The hash function is that formula, and the rack is the bucket.' },
      { t: 'h', text: 'How a hash map works inside' },
      { t: 'steps', items: [
        { title: 'Hash the key', text: 'A hash function turns any key (string, number, object) into a big integer, deterministically. Same key, same number, always.' },
        { title: 'Compress to an index', text: '`index = hash % capacity`. Now we have a slot in an internal array of **buckets**.' },
        { title: 'Store / fetch', text: 'Put `(key, value)` in that bucket, or look in that bucket when reading.' },
        { title: 'Handle collisions', text: 'Two different keys can land on the same index (there are endlessly many possible keys but only a few slots, so some must share). The bucket must cope with it.' },
        { title: 'Resize when crowded', text: 'When `size / capacity` (the **load factor**) passes about 0.75, double the array and re-insert everything so buckets stay short.' },
      ] },
      { t: 'hand', text: 'Try it with small numbers. Say the hash of a name comes out as 1234 and there are 8 buckets. `1234 % 8` is the remainder, 2, so the name goes into bucket 2. Ask for the same name later and the same sum sends you to the same bucket. Nothing is searched.' },
      { t: 'diagram', kind: 'cells', title: 'Separate chaining: capacity 5, a collision in bucket 2', rows: [
        { label: 'bucket 0', cells: ['-'] },
        { label: 'bucket 1', cells: ['"ravi"→21'] },
        { label: 'bucket 2', cells: ['"asha"→19', '"meera"→23'], highlight: [0, 1] },
        { label: 'bucket 3', cells: ['-'] },
        { label: 'bucket 4', cells: ['"kabir"→20'] },
      ], caption: '"asha" and "meera" hash to the same index. Lookup of "meera" goes to bucket 2 and scans its tiny chain comparing keys.' },
      { t: 'table', title: 'Two ways to resolve collisions', head: ['Strategy', 'How', 'Used by', 'Weak spot'], rows: [
        ['**Chaining**', 'each bucket holds a list (or tree) of entries', 'Java HashMap (list → tree when long), C++ std::unordered_map', 'extra pointers, cache-unfriendly'],
        ['**Open addressing**', 'on collision probe the next free slot (linear / quadratic / double hashing)', 'Python dict, Rust HashMap, many fast C++ libraries', 'deletes need tombstones, degrades near full'],
      ] },
      { t: 'code', lang: 'js', title: 'tinyHashMap.js', code: `class TinyHashMap {
  constructor(capacity = 8) {
    this.buckets = Array.from({ length: capacity }, () => []);
    this.size = 0;
  }
  hash(key) {
    let h = 0;
    for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return h % this.buckets.length;
  }
  set(key, value) {
    const bucket = this.buckets[this.hash(key)];
    for (const pair of bucket) {
      if (pair[0] === key) { pair[1] = value; return; } // update
    }
    bucket.push([key, value]);
    this.size++;
    if (this.size / this.buckets.length > 0.75) this.resize();
  }
  get(key) {
    for (const [k, v] of this.buckets[this.hash(key)]) if (k === key) return v;
    return undefined;
  }
  resize() {
    const old = this.buckets;
    this.buckets = Array.from({ length: old.length * 2 }, () => []);
    this.size = 0;
    for (const bucket of old) for (const [k, v] of bucket) this.set(k, v);
  }
}
const m = new TinyHashMap();
['asha', 'ravi', 'meera', 'kabir', 'zoya', 'dev', 'isha'].forEach((n, i) => m.set(n, 20 + i));
console.log(m.get('meera'), m.get('nobody'), m.buckets.length);`, output: '22 undefined 16', notes: [{ line: 8, text: 'Polynomial rolling hash: multiply by a prime (31) so order of characters matters. >>> 0 keeps it an unsigned 32-bit int' }, { line: 9, text: 'Compress the big number into a valid bucket index' }, { line: 14, text: 'Same key already there? overwrite instead of adding a duplicate' }, { line: 18, text: 'Load factor check: this is why inserts are O(1) AMORTIZED' }, { line: 21, text: 'Lookup only scans ONE bucket, short if the hash spreads keys well' }, { line: 24, text: 'Resize must re-hash every key because index depends on capacity' }] },
      { t: 'callout', kind: 'remember', title: 'O(1) is average, not guaranteed', text: 'If every key collides into one bucket, the map degrades to an `O(n)` list. Good hash functions + resizing make that extremely unlikely. In an interview say: "O(1) average, O(n) worst case." Java 8+ converts long chains into balanced trees so the worst case becomes about `O(log n)` for keys that can be ordered. (Balanced trees are explained in the trees lecture.)' },
      { t: 'quiz', q: 'Which keys can safely be used in a hash map?', options: ['Any key whose hash and equality never change while stored', 'Only strings', 'Only numbers', 'Any mutable object, even if you change it later'], answer: 0, why: 'If a key mutates after insertion, its hash changes and the entry becomes unreachable. That is why a JS Map compares object keys by identity (not by contents), and Python refuses mutable built-ins such as lists as dictionary keys.' },
      { t: 'diagram', kind: 'flow', title: 'What `m.get("meera")` does inside', direction: 'row', steps: [
        { label: 'key', sub: '"meera"', tone: 'violet' },
        { label: 'hash', sub: 'a big integer', tone: 'cyan' },
        { label: '% capacity', sub: 'bucket number', tone: 'amber' },
        { label: 'compare keys', sub: 'inside that bucket only', tone: 'pink' },
        { label: 'value', sub: 'or undefined', tone: 'green' },
      ] },
      { t: 'h', text: 'Map, Set and plain objects in JavaScript' },
      { t: 'table', title: 'Which one do I reach for?', head: ['', '`Map`', '`Set`', 'Plain `{}`'], rows: [
        ['Stores', 'key → value', 'unique values only', 'string/symbol key → value'],
        ['Key types', 'anything (numbers stay numbers)', 'anything', 'coerced to strings (`1` and `"1"` clash)'],
        ['Order', 'insertion order', 'insertion order', 'integer-like keys first, ascending (surprise!)'],
        ['Size', '`map.size`', '`set.size`', '`Object.keys(o).length`'],
        ['Danger', 'none', 'none', 'prototype keys like `constructor`; use `Object.create(null)` or Map'],
        ['Best for', 'counting, caches, index maps', 'dedupe, visited, membership', 'fixed-shape records'],
      ] },
      { t: 'hand', text: 'In DSA problems, default to Map or Set, not a plain object. If your keys are numbers and order matters, an object will confuse you.' },
      { t: 'h', text: 'Pattern 1: frequency counting' },
      { t: 'p', text: 'Whenever the problem talks about *counts*, *duplicates*, *majority*, *top-k*, or *anagrams*, count with a map first. The idiom is a single line: `count.set(x, (count.get(x) ?? 0) + 1)`.' },
      { t: 'diagram', kind: 'cells', title: 'Counting the letters of "level"', rows: [
        { label: 'read', cells: ['l', 'e', 'v', 'e', 'l'] },
        { label: 'its count now', cells: [1, 1, 1, 2, 2], highlight: [3, 4] },
      ], caption: 'Final Map: l → 2, e → 2, v → 1. Only "v" appears once, at index 2.' },
      { t: 'code', lang: 'js', title: 'firstUnique.js', code: `function firstUniqueChar(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) ?? 0) + 1);
  for (let i = 0; i < s.length; i++) {
    if (freq.get(s[i]) === 1) return i;
  }
  return -1;
}
console.log(firstUniqueChar('leetcode'), firstUniqueChar('aabb'));`, output: '0 -1', notes: [{ line: 3, text: 'Pass 1: build counts. ?? 0 handles a missing key' }, { line: 4, text: 'Pass 2: walk in ORIGINAL order, so the first count of 1 is the answer' }, { line: 7, text: 'Two passes = O(n); extra space O(k) where k = distinct characters' }] },
      { t: 'h3', text: 'Group anagrams: choose a good key' },
      { t: 'p', text: 'The hard part of hashing problems is deciding **what the key should be**. All anagrams share the same sorted letters, so `"eat"`, `"tea"`, `"ate"` all become `"aet"`.' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
}
console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']));`, notes: [{ line: 4, text: 'The sorted (standard) form of a word is the group id' }, { line: 5, text: 'Create the bucket lazily the first time we see the key' }, { line: 8, text: 'Total O(n · k log k) where k is the word length' }] },
        { label: 'Python', lang: 'python', code: `from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())` },
        { label: 'Java', lang: 'java', code: `Map<String, List<String>> groups = new HashMap<>();
for (String w : words) {
    char[] c = w.toCharArray();
    Arrays.sort(c);
    groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);
}
return new ArrayList<>(groups.values());` },
      ] },
      { t: 'h', text: 'Pattern 2: remember what you have seen' },
      { t: 'p', text: 'Two Sum was this pattern: store earlier elements, check whether the partner already exists. The same shape detects **duplicates**, **cycles** and **visited nodes**. Here is a bigger example, *Longest Consecutive Sequence*, where sorting would cost `O(n log n)` but a Set gets `O(n)`.' },
      { t: 'code', lang: 'js', title: 'longestConsecutive.js', code: `function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (set.has(n - 1)) continue; // not the start of a run
    let len = 1;
    while (set.has(n + len)) len++;
    best = Math.max(best, len);
  }
  return best;
}
console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));`, output: '4', notes: [{ line: 2, text: 'Set removes duplicates and gives O(1) membership' }, { line: 5, text: 'Key insight: only start counting from the first number of a run. Without this skip it would be O(n²)' }, { line: 7, text: 'Each number is visited by at most one while-loop, so total work is O(n)' }] },
      { t: 'hand', text: 'A `while` inside a `for` looks like O(n²). It is not, because only the **smallest** number of a run is allowed to start counting. In `1, 2, 3, 4` the 2, 3 and 4 see their left neighbour and give up at once. So the run is walked one time, not four times.' },
      { t: 'table', title: 'Dry run: longestConsecutive([100, 4, 200, 1, 3, 2])', head: ['n', 'is n - 1 present?', 'Numbers counted', 'best'], rows: [
        ['100', 'no, start a run', '100', '1'],
        ['4', 'yes (3), skip', '-', '1'],
        ['200', 'no, start a run', '200', '1'],
        ['1', 'no, start a run', '1, 2, 3, 4', '4'],
        ['3', 'yes (2), skip', '-', '4'],
        ['2', 'yes (1), skip', '-', '4'],
      ] },
      { t: 'h', text: 'Pattern 3: group by count (bucket trick)' },
      { t: 'p', text: '*Top K Frequent Elements:* return the `k` values that appear most. After counting, sorting by count would cost `O(n log n)`. But a count can never be larger than `n`, so you can use the count itself as an array index: `buckets[c]` holds every value seen `c` times. Then read from the highest index downwards.' },
      { t: 'code', lang: 'js', title: 'topKBuckets.js', code: `function topKFrequent(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [value, c] of count) buckets[c].push(value);

  const out = [];
  for (let c = nums.length; c > 0 && out.length < k; c--) {
    for (const value of buckets[c]) {
      if (out.length < k) out.push(value);
    }
  }
  return out;
}
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));`, output: '[1, 2]', notes: [{ line: 5, text: 'Index = how many times; a value can appear at most n times' }, { line: 6, text: 'Each distinct value goes into exactly one bucket' }, { line: 9, text: 'Walk from most frequent to least: O(n) overall, no sorting' }] },
      { t: 'diagram', kind: 'cells', title: 'buckets for [1, 1, 1, 2, 2, 3]', rows: [
        { label: 'count c', cells: [0, 1, 2, 3, 4, 5, 6] },
        { label: 'values seen c times', cells: ['-', '3', '2', '1', '-', '-', '-'], highlight: [2, 3] },
      ], caption: 'Reading from c = 6 downwards, the first two values met are 1 and then 2.' },
      { t: 'callout', kind: 'interview', title: 'Spot the hashing problem', text: 'Trigger phrases: "find a pair/triplet with...", "count occurrences", "first non-repeating", "contains duplicate", "two arrays have common elements", "subarray with sum k" (map of prefix sums). If your first idea is a nested loop searching for a partner, a hash map is probably the fix.' },
      { t: 'callout', kind: 'mistake', title: 'Pitfalls', text: '(1) Using an array `.includes` inside a loop and calling it `O(n)`. (2) Using objects as maps when keys look like numbers. (3) Forgetting that `map.get(k)` returns `undefined` for missing keys, so `if (map.get(k))` fails when the stored value is `0`. Use `has`. (4) Hashing floats or mutable objects as keys.' },
      { t: 'quiz', q: 'You need to check if any two numbers in an unsorted array sum to a target, in O(n) time. Best tool?', options: ['Sort + binary search', 'Hash set of numbers seen so far', 'Nested loop', 'Stack'], answer: 1, why: 'For each x check if (target - x) is already in the set; O(n) time, O(n) space. Sorting costs O(n log n).' },
      { t: 'table', title: 'The same tools in three languages', head: ['Job', 'JavaScript', 'Python', 'Java'], rows: [
        ['Key to value', '`new Map()`', '`dict`', '`HashMap`'],
        ['Unique values', '`new Set()`', '`set`', '`HashSet`'],
        ['Count items', '`m.set(x, (m.get(x) ?? 0) + 1)`', '`collections.Counter(items)`', '`m.merge(x, 1, Integer::sum)`'],
        ['Has key?', '`m.has(k)`', '`k in d`', '`m.containsKey(k)`'],
        ['List as key', 'join into a string', 'use a `tuple`', 'a `List` or a `record`'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `intersection(a, b)` returning the values present in both arrays, each listed once, in `O(a + b)` time. Correct result: `intersection([4, 9, 5, 4], [9, 4, 9, 8, 4])` gives the values 9 and 4 (in either order), and `intersection([1], [])` gives `[]`.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Contains Duplicate: any value appears twice?', a: 'Put into a Set; if `set.has(x)` return true. Or compare `new Set(nums).size !== nums.length`. O(n) time and space.' },
        { q: 'Subarray Sum Equals K (count subarrays).', a: 'Keep a running prefix sum and a map of prefix → how many times seen. At each step add `map.get(prefix - k)` to the answer. Seed map with `{0: 1}`. O(n). (Revisited in the prefix-sum lecture.)' },
        { q: 'Top K Frequent Elements.', a: 'Count with a Map, then either use a min-heap of size k, O(n log k) (heaps lecture), or put each value in a list indexed by its count and read from the highest count down, O(n).' },
        { q: 'Interview: How does a HashMap handle resizing and why is insert O(1) amortized?', a: 'When load factor exceeds ~0.75 it doubles capacity and rehashes all keys. That O(n) cost happens rarely (after n/2 inserts), so spread across all inserts it averages to O(1).' },
        { q: 'Interview: HashMap vs TreeMap?', a: 'HashMap: O(1) average, no ordering. TreeMap (a balanced search tree, see the trees lecture): O(log n), keys kept sorted, supports floor/ceiling/range queries. Pick TreeMap when you need ordered iteration or nearest-key queries.' },
      ] },
      { t: 'keypoints', items: ['Hash map = array of buckets + hash function + collision handling + resizing at ~0.75 load.', 'Lookup/insert O(1) average, O(n) worst case; amortized because of occasional rehash.', 'Collisions are normal: chaining (lists in buckets) or open addressing (probing).', 'In JS prefer Map/Set over {} for algorithmic work; check existence with has, not truthiness.', 'Frequency map, seen-set and "choose a canonical key" cover most hashing problems.', 'Trade O(n) memory to remove an inner loop and drop O(n²) to O(n).'] },
    ],
  },
  {
    id: 'two-pointers-sliding-window', title: 'Two pointers & sliding window', minutes: 25, part: 'Part 2 · Core patterns',
    summary: 'Turn O(n²) pair and subarray searches into a single pass by moving two indices intelligently.',
    blocks: [
      { t: 'h', text: 'Stop re-doing work' },
      { t: 'p', text: 'Look at a brute-force subarray problem: for every start `i`, for every end `j`, compute something. Neighbouring windows overlap almost completely, yet we recompute from scratch. **Two pointers** and **sliding window** fix exactly this: keep two indices, move them in a controlled way, and reuse what you already know. Result: `O(n²)` → `O(n)`.' },
      { t: 'analogy', title: 'Think of it like this', text: 'Look out of a train window. As the train moves, a new scene appears and the old one slips behind. You do not re-view the whole scene; a new piece is added on one side and an old piece leaves on the other. That is a sliding window.' },
      { t: 'p', text: 'A **pointer** here simply means a variable that holds an index. A **subarray** (or substring) is a piece of consecutive items.' },
      { t: 'table', title: 'Three flavours', head: ['Flavour', 'Pointers start', 'Move rule', 'Examples'], rows: [
        ['**Opposite ends** (sorted or mirrored data)', 'left = 0, right = n-1', 'move the one that can improve the answer', 'sorted Two Sum, palindrome, 3Sum'],
        ['**Same direction** (edit in place)', 'both at 0', 'fast scans, slow marks the result', 'remove duplicates, move zeroes'],
        ['**Sliding window** (consecutive items)', 'left = right = 0', 'grow right, shrink left when needed', 'longest substring, min subarray sum'],
      ] },
      { t: 'h', text: 'Opposite ends: Two Sum on a sorted array' },
      { t: 'p', text: 'Array sorted ascending, find two numbers summing to `target`. Put `L` at the smallest and `R` at the largest. If the sum is too big, the only way to shrink it is to move `R` left. If too small, move `L` right. **Each step discards one element for good**, so there are at most `n` steps.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [1, 3, 4, 6, 8, 11], target = 10', rows: [
        { label: 'step 1: 1+11=12 > 10', cells: [1, 3, 4, 6, 8, 11], highlight: [0, 5], pointers: [{ index: 0, label: 'L' }, { index: 5, label: 'R' }] },
        { label: 'step 2: 1+8=9 < 10', cells: [1, 3, 4, 6, 8, 11], highlight: [0, 4], pointers: [{ index: 0, label: 'L' }, { index: 4, label: 'R' }] },
        { label: 'step 3: 3+8=11 > 10', cells: [1, 3, 4, 6, 8, 11], highlight: [1, 4], pointers: [{ index: 1, label: 'L' }, { index: 4, label: 'R' }] },
        { label: 'step 4: 3+6=9 < 10', cells: [1, 3, 4, 6, 8, 11], highlight: [1, 3], pointers: [{ index: 1, label: 'L' }, { index: 3, label: 'R' }] },
        { label: 'step 5: 4+6=10 found', cells: [1, 3, 4, 6, 8, 11], highlight: [2, 3], pointers: [{ index: 2, label: 'L' }, { index: 3, label: 'R' }] },
      ], caption: 'Why it is safe to discard: when 1+11 is already too big, 11 is too big with ANY other number (everything is >= 1), so 11 can never be part of the answer.' },
      { t: 'hand', text: 'The sorted order is doing the thinking for you. You have the smallest and the largest in hand. If together they are too big, the largest cannot work with *anyone*, so throw it away. If too small, the smallest cannot work with anyone. One number leaves at every step.' },
      { t: 'code', lang: 'js', title: 'twoSumSorted.js', code: `function twoSumSorted(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [-1, -1];
}
console.log(twoSumSorted([1, 3, 4, 6, 8, 11], 10));`, output: '[2, 3]', notes: [{ line: 4, text: 'Strict < so we never use the same element twice' }, { line: 7, text: 'Sum too small → need a bigger value → move the left (smaller) pointer right' }, { line: 8, text: 'Sum too big → move the right pointer left' }, { line: 10, text: 'O(n) time, O(1) space; compare with the hash approach that needs O(n) space' }] },
      { t: 'h3', text: 'Container With Most Water' },
      { t: 'p', text: 'Heights `h[i]`; pick two lines to hold the most water: `area = min(h[l], h[r]) × (r - l)`. Start with the widest container. Width can only shrink from now on, so the only way to do better is a taller **limiting** wall. So always move the **shorter** side.' },
      { t: 'code', lang: 'js', title: 'maxArea.js', code: `function maxArea(h) {
  let l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
    if (h[l] < h[r]) l++;
    else r--;
  }
  return best;
}
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));`, output: '49', notes: [{ line: 4, text: 'Water level is limited by the shorter wall' }, { line: 5, text: 'Moving the taller wall can never help: width shrinks and the limit is still the shorter wall' }] },
      { t: 'h3', text: 'Trapping Rain Water' },
      { t: 'p', text: 'Bars of different heights stand side by side; how much water stays between them after rain? Water above bar `i` is `min(tallest on the left, tallest on the right) - height[i]`. With two pointers you do not need both maximums: whichever side has the **smaller** maximum is the side that limits the water, so settle that side and move inward.' },
      { t: 'code', lang: 'js', title: 'trapWater.js', code: `function trap(height) {
  let l = 0, r = height.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      leftMax = Math.max(leftMax, height[l]);
      water += leftMax - height[l];
      l++;
    } else {
      rightMax = Math.max(rightMax, height[r]);
      water += rightMax - height[r];
      r--;
    }
  }
  return water;
}
console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), trap([4, 2, 0, 3, 2, 5]));`, output: '6 9', notes: [{ line: 5, text: 'The right side has something at least this tall, so only leftMax can limit this bar' }, { line: 7, text: 'Water on this bar = wall level minus its own height (never negative)' }, { line: 15, text: 'One pass, O(n) time and O(1) space' }] },
      { t: 'diagram', kind: 'cells', title: 'height = [4, 2, 0, 3, 2, 5]', rows: [
        { label: 'height', cells: [4, 2, 0, 3, 2, 5], highlight: [0, 5] },
        { label: 'water above each bar', cells: [0, 2, 4, 1, 2, 0], highlight: [1, 2, 3, 4] },
      ], caption: 'The left wall (4) is the lower one, so every bar fills up to level 4: 2 + 4 + 1 + 2 = 9.' },
      { t: 'h3', text: '3Sum: sort, fix one, two-pointer the rest' },
      { t: 'p', text: 'Find all unique triplets summing to 0. Sort first (`O(n log n)`). Fix `nums[i]`, then solve Two Sum II on the rest with target `-nums[i]`. Total `O(n²)`. The tricky part is **skipping duplicates** so triplets are unique.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: sorted [-4, -1, -1, 0, 1, 2]', rows: [
        { label: 'i=1: sum 0', cells: [-4, -1, -1, 0, 1, 2], highlight: [1, 2, 5], pointers: [{ index: 1, label: 'i' }, { index: 2, label: 'L' }, { index: 5, label: 'R' }] },
        { label: 'next: sum 0', cells: [-4, -1, -1, 0, 1, 2], highlight: [1, 3, 4], pointers: [{ index: 1, label: 'i' }, { index: 3, label: 'L' }, { index: 4, label: 'R' }] },
      ], caption: 'i = 0 (-4) finds nothing. i = 1 finds both triplets. i = 2 is another -1, so it is skipped.' },
      { t: 'code', lang: 'js', title: 'threeSum.js', code: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;                      // smallest is positive: no sum of 0
    if (i > 0 && nums[i] === nums[i - 1]) continue; // skip duplicate anchor
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s < 0) l++;
      else if (s > 0) r--;
      else {
        result.push([nums[i], nums[l], nums[r]]);
        l++; r--;
        while (l < r && nums[l] === nums[l - 1]) l++;
        while (l < r && nums[r] === nums[r + 1]) r--;
      }
    }
  }
  return result;
}
console.log(threeSum([-1, 0, 1, 2, -1, -4]));`, output: '[[-1, -1, 2], [-1, 0, 1]]', notes: [{ line: 2, text: 'Sorting is what makes pointer movement valid AND makes duplicates adjacent' }, { line: 6, text: 'Same anchor value again would only recreate triplets we already found' }, { line: 15, text: 'After a hit, skip equal neighbours on both sides' }] },
      { t: 'quiz', q: 'Why does two-pointer Two Sum require a sorted array?', options: ['It does not', 'Sorted order lets us decide which pointer to move based on sum vs target', 'Because arrays are faster when sorted', 'To avoid using extra variables'], answer: 1, why: 'The decision "too small → move left, too big → move right" is only valid when values increase left to right. For unsorted input use a hash map instead.' },
      { t: 'h', text: 'Sliding window' },
      { t: 'p', text: 'A **window** is a contiguous range `[left, right]`. We grow it by moving `right`, and shrink it by moving `left`. Two types: **fixed size** (window length is `k`) and **variable size** (grow until a condition breaks / is met, then shrink).' },
      { t: 'h3', text: 'Fixed window: max sum of k consecutive elements' },
      { t: 'code', lang: 'js', title: 'maxSumK.js', code: `function maxSumK(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i]; // first window
  let best = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k]; // add new, drop old
    best = Math.max(best, windowSum);
  }
  return best;
}
console.log(maxSumK([2, 1, 5, 1, 3, 2], 3));`, output: '9', notes: [{ line: 3, text: 'Compute the first window the slow way once' }, { line: 6, text: 'Slide: O(1) update instead of re-adding k numbers. Total O(n) instead of O(n·k)' }] },
      { t: 'h3', text: 'Variable window: longest substring without repeating characters' },
      { t: 'p', text: 'Expand `right` every step. If `s[right]` already exists inside the window, jump `left` just past its previous position. We store the **last index** of each character.' },
      { t: 'diagram', kind: 'cells', title: 's = "abcabcbb", window = highlighted', rows: [
        { label: 'r=2  "abc" len 3', cells: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlight: [0, 1, 2], pointers: [{ index: 0, label: 'L' }, { index: 2, label: 'R' }] },
        { label: 'r=3  a repeats → L=1', cells: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlight: [1, 2, 3], pointers: [{ index: 1, label: 'L' }, { index: 3, label: 'R' }] },
        { label: 'r=4  b repeats → L=2', cells: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlight: [2, 3, 4], pointers: [{ index: 2, label: 'L' }, { index: 4, label: 'R' }] },
        { label: 'r=6  b repeats → L=5', cells: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlight: [5, 6], pointers: [{ index: 5, label: 'L' }, { index: 6, label: 'R' }] },
      ], caption: 'The window never contains a duplicate. Best length seen: 3.' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `function lengthOfLongestSubstring(s) {
  const last = new Map(); // char -> most recent index
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (last.has(ch) && last.get(ch) >= left) {
      left = last.get(ch) + 1;
    }
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
console.log(lengthOfLongestSubstring('abcabcbb'));`, notes: [{ line: 7, text: 'Only care if the previous occurrence is INSIDE the window (>= left); older ones are irrelevant' }, { line: 8, text: 'Jump left directly instead of moving one step at a time' }, { line: 11, text: 'Window length is right - left + 1' }] },
        { label: 'Python', lang: 'python', code: `def length_of_longest_substring(s):
    last, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best` },
      ] },
      { t: 'h3', text: 'Variable window with shrink loop: minimum size subarray sum' },
      { t: 'p', text: 'Positive numbers, find the shortest subarray with sum `>= target`. Expand to reach the target, then shrink from the left **while still valid**, recording the length each time.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: target 7, nums = [2, 3, 1, 2, 4, 3]', rows: [
        { label: 'sum 8, len 4', cells: [2, 3, 1, 2, 4, 3], highlight: [0, 1, 2, 3] },
        { label: 'sum 10, len 4', cells: [2, 3, 1, 2, 4, 3], highlight: [1, 2, 3, 4] },
        { label: 'sum 7, len 3', cells: [2, 3, 1, 2, 4, 3], highlight: [2, 3, 4] },
        { label: 'sum 9, len 3', cells: [2, 3, 1, 2, 4, 3], highlight: [3, 4, 5] },
        { label: 'sum 7, len 2', cells: [2, 3, 1, 2, 4, 3], highlight: [4, 5] },
      ], caption: 'Each row is a window that reached the target. The shortest, [4, 3], has length 2.' },
      { t: 'code', lang: 'js', title: 'minSubArrayLen.js', code: `function minSubArrayLen(target, nums) {
  let left = 0;
  let sum = 0;
  let best = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left];
      left++;
    }
  }
  return best === Infinity ? 0 : best;
}
console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));`, output: '2', notes: [{ line: 7, text: 'while, not if: one new element may allow several shrinks' }, { line: 8, text: 'Record while the window is valid' }, { line: 13, text: 'No window qualified → return 0, not Infinity' }] },
      { t: 'h3', text: 'A window that tracks letter counts: Minimum Window Substring' },
      { t: 'p', text: '*Find the shortest piece of `s` that contains every character of `t`, counting repeats.* The window state is a map of **how many of each character are still needed**, plus one number `missing`. When `missing` hits 0 the window is valid, so shrink it from the left until it stops being valid.' },
      { t: 'code', lang: 'js', title: 'minWindow.js', code: `function minWindow(s, t) {
  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) ?? 0) + 1);
  let missing = t.length;
  let left = 0, bestStart = 0, bestLen = Infinity;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (need.has(ch)) {
      if (need.get(ch) > 0) missing--;
      need.set(ch, need.get(ch) - 1);
    }
    while (missing === 0) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const out = s[left++];
      if (need.has(out)) {
        need.set(out, need.get(out) + 1);
        if (need.get(out) > 0) missing++;
      }
    }
  }
  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);
}
console.log(minWindow('ADOBECODEBANC', 'ABC'));`, output: 'BANC', notes: [{ line: 4, text: 'How many required characters the window still lacks' }, { line: 10, text: 'Only a character we still need reduces missing; spare copies do not' }, { line: 11, text: 'A negative count means "the window holds spares"' }, { line: 13, text: 'Valid window: record it, then try to make it smaller' }, { line: 21, text: 'We just dropped a needed copy, so the window is invalid again' }] },
      { t: 'table', title: 'Dry run: valid windows found in "ADOBECODEBANC"', head: ['right reaches', 'First valid window', 'After shrinking', 'Best so far'], rows: [
        ['index 5 (C)', '`ADOBEC` (0..5)', 'drop A, now invalid', '`ADOBEC` (6)'],
        ['index 10 (A)', '`DOBECODEBA` (1..10)', 'shrinks to `CODEBA` (5..10), drop C', '`ADOBEC` (6)'],
        ['index 12 (C)', '`ODEBANC` (6..12)', 'shrinks to `BANC` (9..12), drop B', '`BANC` (4)'],
      ] },
      { t: 'callout', kind: 'remember', title: 'The variable-window template', text: 'for right in range: add nums[right] to state → while window invalid (or while still valid, for minimising): remove nums[left] from state, left++ → update answer. Each pointer only moves forward, so total work is `O(n)` even though there is a loop inside a loop.' },
      { t: 'hand', text: 'Do not count loops, count **pointer moves**. `right` can step forward at most n times in the whole run, and so can `left`. The inner loop does not restart for each `right`; it carries on from where it stopped. At most 2n steps in total.' },
      { t: 'callout', kind: 'mistake', title: 'Where it breaks', text: 'Sliding window with shrinking needs the window property to be **monotonic** (growing the window can only push it one way, for example the sum only goes up). With **negative numbers**, adding an element can decrease the sum, so "shrink while sum >= target" fails. For those, use prefix sums + hash map (next lecture).' },
      { t: 'hand', text: 'Always keep the window state small (one sum, one map). If you rescan the whole window at every step, you are not doing a sliding window, you are doing brute force.' },
      { t: 'quiz', q: 'Longest substring with at most 2 distinct characters. Which approach fits?', options: ['Sorting', 'Variable sliding window + frequency map', 'Binary search on index', 'Recursion'], answer: 1, why: 'Contiguous substring + a condition on window contents = variable window. Track counts in a map, shrink from the left when distinct count exceeds 2.' },
      { t: 'diagram', kind: 'flow', title: 'Which technique? Ask in this order', direction: 'col', steps: [
        { label: 'Need consecutive items (subarray / substring)?', tone: 'violet' },
        { label: 'Window size fixed?', sub: 'yes: add new, drop old', tone: 'cyan' },
        { label: 'Does growing only push the condition one way?', sub: 'yes: variable window', tone: 'amber' },
        { label: 'No (negative numbers)', sub: 'prefix sums + hash map', tone: 'pink' },
      ], caption: 'If the answer to the first question is no and the data is sorted, think opposite-end pointers.' },
      { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
        ['Same element used twice', 'loop condition `left <= right` in a pair search', 'use `left < right`'],
        ['Duplicate triplets in 3Sum', 'equal values not skipped', 'skip equal anchor and equal neighbours after a hit'],
        ['`left` jumps backwards', 'old position from outside the window was used', 'only jump if `last.get(ch) >= left`'],
        ['Minimum length comes out too long', '`if` used instead of `while` when shrinking', 'shrink in a `while` loop'],
        ['Returns `Infinity`', 'no window ever qualified', 'return 0 or an empty string in that case'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `longestWithKDistinct(s, k)`: the length of the longest substring with at most `k` different characters, using a Map of counts. Correct result: `("eceba", 2)` gives 3 (`ece`), `("aa", 1)` gives 2 and `("abc", 0)` gives 0. Remember to delete a key when its count drops to 0, otherwise `map.size` lies.' },
      { t: 'qa', title: 'Practice problems', items: [
        { q: 'Valid Palindrome (ignore non-alphanumerics and case).', a: 'Opposite-end pointers: skip non-alphanumeric characters on each side, compare lowercase, move inward. O(n) time, O(1) space.' },
        { q: 'Remove Duplicates from Sorted Array in place.', a: 'Same-direction pointers: `slow` marks the last unique position; when `nums[fast] !== nums[slow]` do `nums[++slow] = nums[fast]`. Return `slow + 1`.' },
        { q: 'Longest Repeating Character Replacement (replace at most k letters).', a: 'Variable window with a count map and `maxFreq`; window is valid while `len - maxFreq <= k`, otherwise left++. O(n). It is fine that maxFreq is not decreased when shrinking.' },
        { q: 'Interview: How can nested loops still be O(n) in a sliding window?', a: 'Because left and right each only move forward and never exceed n. The inner while advances `left` and the total number of left moves across the whole run is at most n. So total is at most 2n steps.' },
      ] },
      { t: 'keypoints', items: ['Two pointers: opposite ends (sorted/symmetric), same direction (in-place), fast/slow (linked lists lecture).', 'Opposite-end rule: decide the move by comparing the current value with the goal, discarding one element per step.', 'Sliding window = contiguous subarray/substring; fixed uses add-new-drop-old, variable uses expand then shrink.', 'Both pointers only move forward so the nested-looking loop is still O(n).', 'Sort first when order is not given (3Sum), and skip duplicates on both anchor and pointers.', 'Negative numbers break shrink-based windows; switch to prefix sums.'] },
    ],
  },
  {
    id: 'prefix-binary-search', title: 'Prefix sums & binary search', minutes: 25, part: 'Part 2 · Core patterns',
    summary: 'Precompute once to answer range queries instantly, and learn binary search as a way of thinking, not just a way to find a number.',
    blocks: [
      { t: 'h', text: 'Prefix sums: pay once, query forever' },
      { t: 'p', text: 'Suppose you get 100,000 queries of the form "what is the sum of `nums[l..r]`?". Looping each time is `O(n)` per query. Instead, build a **prefix array** once in `O(n)`, where `prefix[i]` holds the sum of the first `i` elements. Then any range sum is **one subtraction**: `prefix[r + 1] - prefix[l]`.' },
      { t: 'diagram', kind: 'cells', title: 'sum of nums[2..4] using prefix sums', rows: [
        { label: 'nums', cells: [3, 1, 4, 1, 5, 9], highlight: [2, 3, 4] },
        { label: 'prefix', cells: [0, 3, 4, 8, 9, 14, 23], highlight: [2, 5], pointers: [{ index: 2, label: 'prefix[l]' }, { index: 5, label: 'prefix[r+1]' }] },
      ], caption: '14 - 4 = 10 = 4 + 1 + 5. The leading 0 in prefix is deliberate: it makes ranges starting at index 0 work without special cases.' },
      { t: 'code', lang: 'js', title: 'prefixSum.js', code: `class RangeSum {
  constructor(nums) {
    this.prefix = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.prefix[i + 1] = this.prefix[i] + nums[i];
    }
  }
  // inclusive range [l, r]
  sum(l, r) {
    return this.prefix[r + 1] - this.prefix[l];
  }
}
const rs = new RangeSum([3, 1, 4, 1, 5, 9]);
console.log(rs.sum(2, 4), rs.sum(0, 5));`, output: '10 23', notes: [{ line: 3, text: 'Length n+1: prefix[0] = 0 means "sum of nothing"' }, { line: 5, text: 'Each prefix entry builds on the previous one in O(1)' }, { line: 10, text: 'Every query is O(1) after O(n) preprocessing' }] },
      { t: 'h3', text: 'Prefix sum + hash map: subarray sum equals k' },
      { t: 'p', text: 'Count subarrays whose sum is exactly `k`; numbers may be negative, so sliding window fails. Idea: the sum of `nums[i+1..j]` equals `prefix[j] - prefix[i]`. We want that to be `k`, i.e. an earlier prefix equal to `prefix[j] - k`. So while scanning, keep a **map of how often each prefix sum occurred**.' },
      { t: 'hand', text: 'Think of a distance board on a highway. You drove past the 40 km mark and you are now at the 43 km mark, so that stretch was 3 km. Same here: if the total so far is 10 and k is 3, ask "how many times was my total exactly 7 before?" Each of those moments starts one subarray that ends right here.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: nums = [1, 2, 1, 2], k = 3', rows: [
        { label: 'x', cells: [1, 2, 1, 2] },
        { label: 'running sum', cells: [1, 3, 4, 6] },
        { label: 'look for sum-3', cells: [-2, 0, 1, 3] },
        { label: 'found (count)', cells: [0, 1, 1, 1], highlight: [1, 2, 3] },
      ], caption: 'Three subarrays sum to 3: [1,2], [2,1] and [1,2]. The 0 at step two is found only because the Map starts with {0: 1}.' },
      { t: 'code', lang: 'js', title: 'subarraySum.js', code: `function subarraySum(nums, k) {
  const seen = new Map([[0, 1]]); // empty prefix has sum 0, seen once
  let sum = 0;
  let count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}
console.log(subarraySum([1, 1, 1], 2), subarraySum([1, -1, 0], 0));`, output: '2 3', notes: [{ line: 2, text: 'Seed with {0: 1}, otherwise subarrays starting at index 0 are missed' }, { line: 7, text: 'How many earlier prefixes make a subarray ending HERE with sum k?' }, { line: 8, text: 'Record the current prefix AFTER querying, so we never count an empty subarray' }] },
      { t: 'callout', kind: 'tip', title: 'Same trick, other costumes', text: 'Difference arrays (range add updates), 2D prefix sums for matrix rectangle sums (next lecture), and "product of array except self" (prefix and suffix products). Whenever you see **many range queries**, precompute.' },
      { t: 'h3', text: 'The mirror image: difference arrays' },
      { t: 'p', text: 'Prefix sums answer many **range questions** on fixed data. A **difference array** handles the opposite job: many **range updates**, with the final values read once at the end. To add `v` to every item from `l` to `r`, mark `+v` where it starts and `-v` just after it stops. A running sum then rebuilds the values.' },
      { t: 'code', lang: 'js', title: 'differenceArray.js', code: `// each update [l, r, v] adds v to every index l..r
function applyUpdates(n, updates) {
  const diff = new Array(n + 1).fill(0);
  for (const [l, r, v] of updates) {
    diff[l] += v;
    diff[r + 1] -= v;
  }
  const out = [];
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i];
    out.push(running);
  }
  return out;
}
console.log(applyUpdates(5, [[1, 3, 2], [2, 4, 3]]));`, output: '[0, 2, 5, 5, 3]', notes: [{ line: 5, text: 'The extra amount switches on here' }, { line: 6, text: 'and switches off after r' }, { line: 11, text: 'O(1) per update and one O(n) pass at the end, instead of O(n) per update' }] },
      { t: 'diagram', kind: 'cells', title: 'Updates [1..3, +2] and [2..4, +3]', rows: [
        { label: 'diff', cells: [0, 2, 3, 0, -2, -3], highlight: [1, 2, 4, 5] },
        { label: 'running sum', cells: [0, 2, 5, 5, 3, '-'] },
      ], caption: 'Typical problems: flight bookings, car pooling, "how many people are present at each hour".' },
      { t: 'quiz', q: 'prefix = [0, 2, 5, 6, 10]. What is nums[1..3] (inclusive)?', options: ['6', '8', '4', '10'], answer: 1, why: 'prefix[3 + 1] - prefix[1] = 10 - 2 = 8. (nums is [2, 3, 1, 4]; 3 + 1 + 4 = 8.)' },
      { t: 'analogy', title: 'Think of it like this', text: 'A car\'s trip meter. To know how far you drove between two towns, you do not measure the road again: you subtract the reading at the first town from the reading at the second. A prefix sum is that reading, noted down at every position.' },
      { t: 'h', text: 'Binary search: halve the problem' },
      { t: 'p', text: 'Binary search works whenever you can look at one position and **throw away half** of the remaining possibilities. For a sorted array: compare the middle with the target, then discard the half that cannot contain it. `n = 10⁹` needs only about 30 steps.' },
      { t: 'diagram', kind: 'cells', title: 'find 11 in [1, 3, 5, 7, 9, 11, 13]', rows: [
        { label: 'lo=0 hi=6 mid=3 (7 < 11)', cells: [1, 3, 5, 7, 9, 11, 13], highlight: [3], pointers: [{ index: 0, label: 'lo' }, { index: 3, label: 'mid' }, { index: 6, label: 'hi' }] },
        { label: 'lo=4 hi=6 mid=5 (11 = 11)', cells: [1, 3, 5, 7, 9, 11, 13], highlight: [5], pointers: [{ index: 4, label: 'lo' }, { index: 5, label: 'mid' }, { index: 6, label: 'hi' }] },
      ], caption: 'After checking 7 we discard indices 0..3 for good. Two comparisons instead of six.' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `function binarySearch(nums, target) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
console.log(binarySearch([1, 3, 5, 7, 9, 11, 13], 11));`, output: '5', notes: [{ line: 4, text: '<= because a single remaining element (lo === hi) still has to be checked' }, { line: 5, text: 'lo + (hi - lo)/2 avoids integer overflow in Java/C++ where (lo+hi) can exceed 2³¹' }, { line: 7, text: 'mid + 1 and mid - 1, never mid, or the loop can stay stuck forever' }] },
        { label: 'Java', lang: 'java', code: `int binarySearch(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;   // not (lo + hi) / 2
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}` },
        { label: 'Python', lang: 'python', code: `import bisect

def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

# built-in: bisect.bisect_left(nums, target) is the lower bound` },
      ] },
      { t: 'diagram', kind: 'flow', title: 'One turn of the binary search loop', direction: 'row', steps: [
        { label: 'lo <= hi?', sub: 'no: not found', tone: 'violet' },
        { label: 'mid', sub: 'middle index', tone: 'cyan' },
        { label: 'compare', sub: 'equal: done', tone: 'amber' },
        { label: 'move one end', sub: 'lo = mid+1 or hi = mid-1', tone: 'green' },
      ], caption: 'The range must get smaller on every turn. That is the guarantee that the loop ends.' },
      { t: 'h3', text: 'The version you will use 90% of the time: lower bound' },
      { t: 'p', text: 'Often the target may be missing or duplicated, and you need "**the first index where the condition becomes true**" (first element `>= target`, first bad version, insertion position). Use a half-open range `[lo, hi)` and keep `hi` as a candidate.' },
      { t: 'code', lang: 'js', title: 'lowerBound.js', code: `// first index i such that nums[i] >= target (nums.length if none)
function lowerBound(nums, target) {
  let lo = 0;
  let hi = nums.length;      // hi is one past the end: a valid answer
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] >= target) hi = mid; // mid might be the answer, keep it
    else lo = mid + 1;                 // mid is too small, discard it
  }
  return lo;
}
const a = [1, 2, 2, 2, 5, 8];
console.log(lowerBound(a, 2), lowerBound(a, 3), lowerBound(a, 9));
// first and last position of 2: lowerBound(a,2) and lowerBound(a,3)-1`, output: '1 4 6', notes: [{ line: 4, text: 'Answer can be "after everything", so hi = length, not length - 1' }, { line: 5, text: 'lo < hi (not <=): when they meet, that index is the answer' }, { line: 7, text: 'Condition true → answer is at mid or to its left → hi = mid' }, { line: 8, text: 'Condition false → answer must be to the right → lo = mid + 1' }] },
      { t: 'hand', text: 'The real question behind binary search: "What do I have that is first False, then True?" Finding that boundary is binary search.' },
      { t: 'table', title: 'One lower bound, many questions (sorted array `a`)', head: ['Question', 'Expression'], rows: [
        ['First index with value `>= x`', '`lowerBound(a, x)`'],
        ['First index with value `> x` (**upper bound**, integers)', '`lowerBound(a, x + 1)`'],
        ['How many times does `x` appear?', '`lowerBound(a, x + 1) - lowerBound(a, x)`'],
        ['How many values are `< x`?', '`lowerBound(a, x)`'],
        ['Largest value `<= x`', '`a[lowerBound(a, x + 1) - 1]` (check the index is not -1)'],
        ['Does `x` exist?', '`a[lowerBound(a, x)] === x`'],
      ] },
      { t: 'h3', text: 'Not fully sorted: search in a rotated array' },
      { t: 'p', text: '`[4, 5, 6, 7, 0, 1, 2]` is a sorted array that was rotated. Cut it anywhere in the middle and **at least one half is still in order**. Find that half, check whether the target lies inside its two ends, and keep or discard it.' },
      { t: 'code', lang: 'js', title: 'searchRotated.js', code: `function searchRotated(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {            // left half is sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                                // right half is sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}
console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0), searchRotated([4, 5, 6, 7, 0, 1, 2], 3));`, output: '4 -1', notes: [{ line: 6, text: 'No drop between lo and mid means that part is in order (values are distinct here)' }, { line: 7, text: 'The target is inside the sorted half only if it is between its two ends' }, { line: 9, text: 'Otherwise the drop is on the left, so the right half is in order' }] },
      { t: 'table', title: 'Dry run: target 0 in [4, 5, 6, 7, 0, 1, 2]', head: ['lo', 'hi', 'mid', 'nums[mid]', 'Sorted half', 'Move'], rows: [
        ['0', '6', '3', '7', 'left (4..7), 0 not inside', 'lo = 4'],
        ['4', '6', '5', '1', 'left (0..1), 0 inside', 'hi = 4'],
        ['4', '4', '4', '0', '-', 'found at 4'],
      ] },
      { t: 'h', text: 'Search on the answer' },
      { t: 'p', text: 'The most powerful upgrade: you are not searching an array, you are searching the **range of possible answers**. If you can write a function `feasible(x)` that is false for small `x` and true for large `x` (**monotonic**), binary search finds the smallest feasible `x`.' },
      { t: 'hand', text: 'You are playing a guess-the-number game. Guess a speed in the middle and test it. Works in time? Then every faster speed works too, so look lower. Too slow? Then every slower speed fails too, so look higher. The "array" you search is just 1, 2, 3, ... and you never need to create it.' },
      { t: 'p', text: '*Koko Eating Bananas.* Piles `[3, 6, 7, 11]`, you have `h = 8` hours; each hour Koko eats up to `speed` bananas from one pile. Find the minimum integer `speed` that finishes in time. A faster speed never hurts, so feasibility is monotonic: `speed = 1..max(pile)`.' },
      { t: 'code', lang: 'js', title: 'minEatingSpeed.js', code: `function minEatingSpeed(piles, h) {
  const canFinish = (speed) => {
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / speed);
    return hours <= h;
  };
  let lo = 1;
  let hi = Math.max(...piles); // eating max pile per hour always works
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (canFinish(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
console.log(minEatingSpeed([3, 6, 7, 11], 8));`, output: '4', notes: [{ line: 2, text: 'The feasibility check is the real problem; binary search is just the wrapper' }, { line: 4, text: 'Each pile takes ceil(p / speed) hours' }, { line: 8, text: 'Answer range [1, max pile]. Setting the bounds correctly is half the battle' }, { line: 11, text: 'Same lower-bound loop as before, with feasible() in place of nums[mid] >= target' }] },
      { t: 'table', title: 'Dry run: piles [3, 6, 7, 11], h = 8', head: ['lo', 'hi', 'mid (speed)', 'Hours needed', 'In time?', 'Move'], rows: [
        ['1', '11', '6', '1 + 1 + 2 + 2 = 6', 'yes', 'hi = 6'],
        ['1', '6', '3', '1 + 2 + 3 + 4 = 10', 'no', 'lo = 4'],
        ['4', '6', '5', '1 + 2 + 2 + 3 = 8', 'yes', 'hi = 5'],
        ['4', '5', '4', '1 + 2 + 2 + 3 = 8', 'yes', 'hi = 4'],
      ] },
      { t: 'table', title: 'Recognise "binary search on answer"', head: ['Problem', 'Search space', 'feasible(x) means'], rows: [
        ['Koko eating bananas', 'speed 1..max pile', 'finish within h hours'],
        ['Ship packages in D days', 'capacity max(w)..sum(w)', 'can split into <= D days'],
        ['Split array largest sum', 'max(a)..sum(a)', 'can split into <= m parts, each sum <= x'],
        ['Integer square root', '0..x', '`mid * mid <= x` (find the largest, mirror the template)'],
        ['Aggressive cows (maximise the minimum gap)', '1..max gap', 'can place all items at least x apart (find the LARGEST such x)'],
      ] },
      { t: 'callout', kind: 'interview', title: 'Trigger words', text: '"Minimise the maximum...", "maximise the minimum...", "smallest x such that...", "kth smallest" with a sorted structure. Whenever the answer is a number in a range and checking a candidate is easy, think binary search on answer. Total complexity: `O(log(range) × cost of feasible)`.' },
      { t: 'callout', kind: 'mistake', title: 'Bugs that cost people offers', text: '(1) Infinite loop: `lo = mid` with `mid` rounded down. (2) Using `<=` with the half-open template, or `<` with the closed template. (3) `(lo + hi) / 2` overflow in Java/C++. (4) Applying binary search when the condition is not monotonic. (5) Forgetting that the array must be sorted, or the answer space must be ordered.' },
      { t: 'quiz', q: 'In lowerBound, why is `hi = nums.length` and not `nums.length - 1`?', options: ['Typo', 'Because the answer could be "insert at the end"', 'To make the loop run once more', 'It does not matter'], answer: 1, why: 'If every element is smaller than the target, the first index with nums[i] >= target is nums.length. The search range must include that possibility.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `shipWithinDays(weights, days)`: the smallest ship capacity that carries the packages, in order, within `days`. Search between the heaviest package and the total weight, with a `canShip(cap)` helper. Correct result: `([1,2,3,4,5,6,7,8,9,10], 5)` gives 15 and `([3,2,2,4,1,4], 3)` gives 6.' },
      { t: 'qa', title: 'Practice problems', items: [
        { q: 'Search in Rotated Sorted Array ([4,5,6,7,0,1,2]).', a: 'At each step one half (lo..mid or mid..hi) is always sorted. Check whether target lies in the sorted half; if yes go there, else go to the other half. O(log n).' },
        { q: 'Find First and Last Position of Element in Sorted Array.', a: 'first = lowerBound(nums, t); last = lowerBound(nums, t + 1) - 1. If first is out of range or nums[first] !== t return [-1, -1].' },
        { q: 'Find Peak Element.', a: 'Compare nums[mid] with nums[mid + 1]. If increasing, a peak lies on the right (lo = mid + 1); else it is at mid or left (hi = mid). Works even though the array is not sorted, because we search for a boundary.' },
        { q: 'Interview: Why is prefix-sum + map better than sliding window for subarray sum = k?', a: 'Sliding window assumes adding elements only increases the sum (all positives). With negatives the sum can go up and down, so shrinking is not monotonic; prefix + map has no such assumption.' },
      ] },
      { t: 'keypoints', items: ['Prefix sums: O(n) build, O(1) range sum via prefix[r+1] - prefix[l]; keep a leading 0.', 'Prefix sum + hash map counts subarrays with sum k (negatives allowed); seed the map with {0: 1}.', 'Binary search needs a monotonic condition, not necessarily a sorted array.', 'Use lo + (hi - lo)/2; always move past mid (mid ± 1) to avoid infinite loops.', 'Lower-bound template `[lo, hi)` with `hi = mid` / `lo = mid + 1` solves first-true problems.', 'Search on answer: define feasible(x), search the value range, cost = log(range) × check.'] },
    ],
  },
  {
    id: 'string-matching', title: 'String matching: KMP & Rabin-Karp', minutes: 13, part: 'Part 2 · Core patterns',
    summary: 'Find a pattern inside a long text without starting over after every mismatch.',
    blocks: [
      { t: 'h', text: 'The problem' },
      { t: 'p', text: 'You have a long **text** and a shorter **pattern**. Where does the pattern first appear inside the text? Editors, search boxes and virus scanners all do this. In daily work you call `text.indexOf(pattern)`, but interviews ask you to explain (or write) what a good version does inside. Call the text length `n` and the pattern length `m`.' },
      { t: 'analogy', title: 'Think of it like this', text: 'You are listening for the phone number 12 12 13 on a noisy radio. You have heard 12 12 and then 12 again, not 13. You do not forget everything: the last "12 12" you heard is already a fresh start, so you carry on from there.' },
      { t: 'h', text: 'The simple way: try every start' },
      { t: 'code', lang: 'js', title: 'naiveSearch.js', code: `function naiveSearch(text, pattern) {
  for (let start = 0; start + pattern.length <= text.length; start++) {
    let j = 0;
    while (j < pattern.length && text[start + j] === pattern[j]) j++;
    if (j === pattern.length) return start;
  }
  return -1;
}
console.log(naiveSearch('abababca', 'ababc'), naiveSearch('aaaa', 'b'));`, output: '2 -1', notes: [{ line: 2, text: 'Every position where the pattern could still fit' }, { line: 4, text: 'Compare letter by letter until a mismatch' }, { line: 7, text: 'Worst case O(n x m): think of text aaaaaaaa and pattern aaab' }] },
      { t: 'p', text: 'The waste is easy to see. After matching `abab` and failing on the fifth letter, the simple method throws that knowledge away and starts again one step to the right. But we already know what those four letters of the text are: they are the pattern\'s own first four letters.' },
      { t: 'diagram', kind: 'cells', title: 'The mismatch, and where KMP resumes', rows: [
        { label: 'text', cells: ['a', 'b', 'a', 'b', 'a', 'b', 'c', 'a'], highlight: [4], pointers: [{ index: 4, label: 'i' }] },
        { label: 'pattern (try 1)', cells: ['a', 'b', 'a', 'b', 'c'], highlight: [4] },
        { label: 'pattern (shifted by 2)', cells: ['·', '·', 'a', 'b', 'a', 'b', 'c'], highlight: [2, 3] },
      ], caption: 'The matched part "abab" ends with "ab", which is also how the pattern begins. So slide the pattern 2 places and keep reading the text from i. The text pointer never moves back.' },
      { t: 'h', text: 'KMP: the longest prefix that is also a suffix' },
      { t: 'p', text: 'A **prefix** is a beginning part of a string and a **suffix** is an ending part. **KMP** (Knuth-Morris-Pratt) prepares one array from the pattern alone, called **LPS**: `lps[i]` is the length of the longest proper prefix of `pattern[0..i]` that is also its suffix. "Proper" means it is not the whole piece. On a mismatch after matching `j` letters, `lps[j - 1]` says how many letters are still good.' },
      { t: 'table', title: 'LPS for the pattern "ababc"', head: ['i', 'Piece `pattern[0..i]`', 'Longest prefix that is also a suffix', '`lps[i]`'], rows: [
        ['0', '`a`', '(none)', '0'],
        ['1', '`ab`', '(none)', '0'],
        ['2', '`aba`', '`a`', '1'],
        ['3', '`abab`', '`ab`', '2'],
        ['4', '`ababc`', '(none)', '0'],
      ] },
      { t: 'code', lang: 'js', title: 'kmp.js', code: `function buildLps(p) {
  const lps = new Array(p.length).fill(0);
  let len = 0; // length of the current prefix-suffix
  for (let i = 1; i < p.length; i++) {
    while (len > 0 && p[i] !== p[len]) len = lps[len - 1];
    if (p[i] === p[len]) len++;
    lps[i] = len;
  }
  return lps;
}

function kmpSearch(text, pattern) {
  if (pattern === '') return 0;
  const lps = buildLps(pattern);
  let j = 0; // letters of the pattern matched so far
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) return i - j + 1;
  }
  return -1;
}
console.log(buildLps('ababc').join(' '));
console.log(kmpSearch('abababca', 'ababc'), kmpSearch('hello', 'll'), kmpSearch('abc', 'zz'));`, output: '0 0 1 2 0\n2 2 -1', notes: [{ line: 5, text: 'Cannot extend: fall back to the next shorter prefix-suffix and try again' }, { line: 7, text: 'Building LPS is matching the pattern against itself' }, { line: 17, text: 'On a mismatch move only j. The text index i never goes back' }, { line: 19, text: 'Whole pattern matched: report where it started. O(n + m) in total, O(m) space' }] },
      { t: 'table', title: 'Dry run: search "ababc" in "abababca"', head: ['i', 'text[i]', 'j before', 'What happens', 'j after'], rows: [
        ['0', 'a', '0', 'match', '1'],
        ['1', 'b', '1', 'match', '2'],
        ['2', 'a', '2', 'match', '3'],
        ['3', 'b', '3', 'match', '4'],
        ['4', 'a', '4', 'expects c: fall back to lps[3] = 2, then a matches', '3'],
        ['5', 'b', '3', 'match', '4'],
        ['6', 'c', '4', 'match, whole pattern found: start 6 - 5 + 1 = 2', '5'],
      ] },
      { t: 'hand', text: 'Why is it linear when there is a `while` inside the `for`? `j` goes up at most once per text letter, and every fall-back takes it down. It cannot go down more often than it went up.' },
      { t: 'quiz', q: 'What is the LPS array of "aaaa"?', options: ['[0, 0, 0, 0]', '[0, 1, 2, 3]', '[1, 2, 3, 4]', '[0, 1, 1, 1]'], answer: 1, why: 'For "aa" the prefix "a" is also a suffix (1), for "aaa" it is "aa" (2), and so on. The whole piece never counts.' },
      { t: 'h', text: 'Rabin-Karp: compare numbers instead of strings' },
      { t: 'p', text: 'Another idea: turn the pattern into one number (a **hash**), and turn every window of `m` letters of the text into a number the same way. Compare the letters only when the numbers match. The trick that makes it fast is a **rolling hash**: when the window slides, remove the old letter\'s share, shift, and add the new letter, in `O(1)`.' },
      { t: 'diagram', kind: 'flow', title: 'Sliding the hash by one letter', direction: 'row', steps: [
        { label: 'hash of "abc"', tone: 'violet' },
        { label: 'remove a', sub: 'subtract a x base²', tone: 'red' },
        { label: 'shift', sub: 'multiply by base', tone: 'amber' },
        { label: 'add d', sub: 'hash of "bcd"', tone: 'green' },
      ], caption: 'The same idea as the fixed sliding window: add the new item, drop the old one.' },
      { t: 'code', lang: 'js', title: 'rabinKarp.js', code: `function rabinKarp(text, pattern) {
  const n = text.length, m = pattern.length;
  if (m === 0) return 0;
  if (m > n) return -1;
  const BASE = 256, MOD = 1000003;
  let power = 1; // BASE^(m-1) % MOD
  for (let i = 1; i < m; i++) power = (power * BASE) % MOD;

  let target = 0, window = 0;
  for (let i = 0; i < m; i++) {
    target = (target * BASE + pattern.charCodeAt(i)) % MOD;
    window = (window * BASE + text.charCodeAt(i)) % MOD;
  }
  for (let s = 0; ; s++) {
    if (window === target && text.slice(s, s + m) === pattern) return s;
    if (s + m >= n) return -1;
    window = (window - (text.charCodeAt(s) * power) % MOD + MOD) % MOD;
    window = (window * BASE + text.charCodeAt(s + m)) % MOD;
  }
}
console.log(rabinKarp('abababca', 'ababc'), rabinKarp('needle in hay', 'hay'));`, output: '2 10', notes: [{ line: 5, text: 'MOD keeps the number small enough to stay exact in JavaScript' }, { line: 15, text: 'Equal hashes can be a coincidence (a collision), so check the letters' }, { line: 17, text: 'Remove the leftmost letter; + MOD avoids a negative result' }, { line: 18, text: 'Shift and add the new letter' }] },
      { t: 'table', title: 'Which method?', head: ['Method', 'Time', 'Extra space', 'Best for'], rows: [
        ['Simple', '`O(n x m)` worst, often near `O(n)` on ordinary text', '`O(1)`', 'short patterns, quick code'],
        ['KMP', '`O(n + m)` guaranteed', '`O(m)`', 'one pattern, no bad cases allowed'],
        ['Rabin-Karp', '`O(n + m)` average, `O(n x m)` worst', '`O(1)`', 'many patterns of one length, duplicate substrings'],
        ['Trie / Aho-Corasick', 'about linear in the text', 'size of all patterns', 'a whole dictionary of patterns (tries lecture)'],
        ['Built-in `indexOf` / `includes`', 'engine dependent', '-', 'real application code'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes and fixes', text: '(1) On a mismatch resetting `j` to 0 instead of `lps[j - 1]`: fix by following the LPS chain in a `while`. (2) Moving `i` backwards in KMP: never needed. (3) Trusting a hash match in Rabin-Karp: always compare the text. (4) Letting the hash grow without a modulus: large numbers lose precision. (5) Forgetting the empty pattern and a pattern longer than the text.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `repeatedPattern(s)`: is `s` one smaller piece repeated two or more times? With `k = buildLps(s)[s.length - 1]`, the answer is `k > 0 && s.length % (s.length - k) === 0`. Correct result: `abab` and `abcabcabc` give true, `aba` and `abcd` give false.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Why does KMP never move backwards in the text?', a: 'The matched letters are already known from the pattern, and LPS tells us how many of them still form the start of the pattern. Re-reading them would teach nothing new.' },
        { q: 'Find All Anagrams of p in s.', a: 'This is not exact matching: order does not matter. Use a fixed sliding window of length p.length over s with 26 letter counts, and record the start whenever the counts equal those of p. O(n).' },
        { q: 'Find the longest substring that appears twice.', a: 'Binary search on the length L (if a repeat of length L exists, shorter ones do too), and for each L put rolling hashes of all windows in a set, verifying matches. About O(n log n) on average.' },
      ] },
      { t: 'keypoints', items: ['Simple search is O(n x m) in the worst case because it forgets what it matched.', 'KMP precomputes LPS (longest proper prefix that is also a suffix) and never moves back in the text: O(n + m).', 'Rabin-Karp compares rolling hashes and verifies on a match.', 'Use the built-in search in real code; know the ideas for interviews.'] },
    ],
  },
  {
    id: 'matrix-problems', title: 'Matrix (2D grid) problems', minutes: 21, part: 'Part 2 · Core patterns',
    summary: 'A grid is just an array of arrays. Learn to walk it, rotate it, spiral through it and search it without index mistakes.',
    blocks: [
      { t: 'h', text: 'What a matrix is' },
      { t: 'p', text: 'A **matrix** (or 2D array) is a table of values with rows and columns. JavaScript has no special matrix type: you build it as **an array whose items are arrays**. Each inner array is one row. You read a value with two indices, `grid[row][col]`, both starting at 0.' },
      { t: 'analogy', title: 'Think of it like this', text: 'A cinema hall. To find your seat you need the row first, then the seat number in that row. `grid[2][1]` means "third row, second seat", because counting starts at 0.' },
      { t: 'diagram', kind: 'cells', title: 'A 3 x 4 matrix: grid[row][col]', rows: [
        { label: 'row 0', cells: [1, 2, 3, 4] },
        { label: 'row 1', cells: [5, 6, 7, 8], highlight: [2], pointers: [{ index: 2, label: 'grid[1][2]' }] },
        { label: 'row 2', cells: [9, 10, 11, 12] },
      ], caption: 'grid.length is the number of rows (3). grid[0].length is the number of columns (4).' },
      { t: 'code', lang: 'js', title: 'matrixBasics.js', code: `// 3 rows, 4 columns, all zeroes
const board = Array.from({ length: 3 }, () => new Array(4).fill(0));
board[1][2] = 7;

let total = 0;
for (let r = 0; r < board.length; r++) {
  for (let c = 0; c < board[0].length; c++) {
    total += board[r][c];
  }
}
console.log(board.length, board[0].length, total);

// The trap: fill() repeats the SAME inner array
const wrong = new Array(3).fill(new Array(4).fill(0));
wrong[0][0] = 1;
console.log(wrong[1][0]);`, output: '3 4 7\n1', notes: [{ line: 2, text: 'The arrow function runs once per row, so every row is a separate array' }, { line: 6, text: 'Outer loop picks the row, inner loop walks across it: O(rows x cols)' }, { line: 14, text: 'All three rows are one shared array, so changing one changes all' }] },
      { t: 'hand', text: '`fill(row)` does not photocopy the row three times. It puts three signposts that all point to **one** row. Write through any signpost and the others show the change. `Array.from` with a function builds a fresh row on every call.' },
      { t: 'table', title: 'Matrix operation costs (R rows, C columns)', head: ['Operation', 'Time', 'Note'], rows: [
        ['Read / write `grid[r][c]`', '`O(1)`', 'two array jumps'],
        ['Visit every cell', '`O(R x C)`', 'cannot do better if each cell matters'],
        ['Walk one row or column', '`O(C)` or `O(R)`', ''],
        ['Copy the matrix', '`O(R x C)`', '`grid.map((row) => [...row])`'],
      ] },
      { t: 'h', text: 'Neighbours: the direction list' },
      { t: 'p', text: 'Many grid questions ask you to look up, down, left and right. Writing four `if` blocks invites mistakes. Keep the moves in a small list of `[rowChange, colChange]` pairs, loop over it, and check the boundaries once.' },
      { t: 'code', lang: 'js', title: 'neighbours.js', code: `const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // up down left right

function neighbours(grid, r, c) {
  const result = [];
  for (const [dr, dc] of DIRS) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length) {
      continue; // off the board
    }
    result.push(grid[nr][nc]);
  }
  return result;
}
const grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(neighbours(grid, 1, 1), neighbours(grid, 0, 0));`, output: '[2, 8, 4, 6] [4, 2]', notes: [{ line: 1, text: 'Add the four diagonal pairs if the problem counts 8 neighbours' }, { line: 8, text: 'Check bounds BEFORE reading grid[nr][nc]' }] },
      { t: 'quiz', q: 'In a grid with R rows and C columns, which cell is the bottom-right corner?', options: ['grid[R][C]', 'grid[R - 1][C - 1]', 'grid[C - 1][R - 1]', 'grid[R - 1][R - 1]'], answer: 1, why: 'Indices start at 0, so the last row is R - 1 and the last column is C - 1. Row always comes first.' },
      { t: 'diagram', kind: 'graph', title: 'The four neighbours of cell (r, c)', nodes: [
        { id: 'm', label: '(r, c)', x: 50, y: 50, tone: 'violet' },
        { id: 'u', label: '(r-1, c)', x: 50, y: 10, tone: 'cyan' },
        { id: 'd', label: '(r+1, c)', x: 50, y: 90, tone: 'cyan' },
        { id: 'l', label: '(r, c-1)', x: 15, y: 50, tone: 'cyan' },
        { id: 'r', label: '(r, c+1)', x: 85, y: 50, tone: 'cyan' },
      ], edges: [{ from: 'm', to: 'u', label: 'up' }, { from: 'm', to: 'd', label: 'down' }, { from: 'm', to: 'l', label: 'left' }, { from: 'm', to: 'r', label: 'right' }], caption: 'Up means a SMALLER row number: row 0 is the top.' },
      { t: 'h', text: 'Rotate an image by 90 degrees' },
      { t: 'p', text: 'Given an `n x n` matrix, turn it clockwise **in place**. Do it in two easy moves. First **transpose** (swap `m[r][c]` with `m[c][r]`, which flips along the main diagonal). Then **reverse every row**.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: transpose, then reverse each row', rows: [
        { label: 'start r0', cells: [1, 2, 3] },
        { label: 'start r1', cells: [4, 5, 6] },
        { label: 'start r2', cells: [7, 8, 9] },
        { label: 'transposed r0', cells: [1, 4, 7], highlight: [1, 2] },
        { label: 'transposed r1', cells: [2, 5, 8], highlight: [0, 2] },
        { label: 'transposed r2', cells: [3, 6, 9], highlight: [0, 1] },
        { label: 'final r0', cells: [7, 4, 1] },
        { label: 'final r1', cells: [8, 5, 2] },
        { label: 'final r2', cells: [9, 6, 3] },
      ], caption: 'The old left column (1, 4, 7), read bottom to top, is now the top row.' },
      { t: 'code', lang: 'js', title: 'rotateImage.js', code: `function rotateImage(m) {
  const n = m.length;
  for (let r = 0; r < n; r++) {
    for (let c = r + 1; c < n; c++) {
      [m[r][c], m[c][r]] = [m[c][r], m[r][c]]; // transpose
    }
  }
  for (const row of m) row.reverse();
  return m;
}
console.log(rotateImage([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));`, output: '[[7,4,1],[8,5,2],[9,6,3]]', notes: [{ line: 4, text: 'Start at r + 1. Starting at 0 would swap every pair twice and undo the work' }, { line: 8, text: 'Reversing rows turns the transpose into a clockwise rotation' }] },
      { t: 'h', text: 'Spiral order' },
      { t: 'p', text: 'Print the matrix like a snail shell: right along the top, down the right side, left along the bottom, up the left side, then repeat inside. Keep four **boundaries** (`top`, `bottom`, `left`, `right`) and shrink one after finishing that side.' },
      { t: 'code', lang: 'js', title: 'spiralOrder.js', code: `function spiralOrder(m) {
  const out = [];
  let top = 0, bottom = m.length - 1;
  let left = 0, right = m[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) out.push(m[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) out.push(m[r][right]);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) out.push(m[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) out.push(m[r][left]);
      left++;
    }
  }
  return out;
}
console.log(spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]).join(' '));`, output: '1 2 3 4 8 12 11 10 9 5 6 7', notes: [{ line: 5, text: 'Stop as soon as the boundaries cross' }, { line: 7, text: 'The top row is used up, so move the boundary down' }, { line: 10, text: 'Without this check a single middle row is printed twice' }, { line: 14, text: 'Same protection for a single middle column' }] },
      { t: 'hand', text: 'Test spiral code on a 1 x 4 and a 4 x 1 matrix. Square examples hide the double-printing bug.' },
      { t: 'table', title: 'Dry run: spiralOrder on the 3 x 4 matrix 1..12', head: ['Side walked', 'Values added', 'top', 'bottom', 'left', 'right'], rows: [
        ['top row, left to right', '1 2 3 4', '1', '2', '0', '3'],
        ['right column, downwards', '8 12', '1', '2', '0', '2'],
        ['bottom row, right to left', '11 10 9', '1', '1', '0', '2'],
        ['left column, upwards', '5', '1', '1', '1', '2'],
        ['top row again (inner)', '6 7', '2', '1', '1', '2'],
      ] },
      { t: 'h', text: 'Set matrix zeroes' },
      { t: 'p', text: 'If a cell is 0, set its whole row and column to 0. The trap: if you zero cells while scanning, the new zeroes trigger more zeroing. So work in **two passes**: first remember which rows and columns are affected, then write.' },
      { t: 'code', lang: 'js', title: 'setZeroes.js', code: `function setZeroes(m) {
  const rows = new Set();
  const cols = new Set();
  for (let r = 0; r < m.length; r++) {
    for (let c = 0; c < m[0].length; c++) {
      if (m[r][c] === 0) { rows.add(r); cols.add(c); }
    }
  }
  for (let r = 0; r < m.length; r++) {
    for (let c = 0; c < m[0].length; c++) {
      if (rows.has(r) || cols.has(c)) m[r][c] = 0;
    }
  }
  return m;
}
console.log(setZeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]]));`, output: '[[1,0,1],[0,0,0],[1,0,1]]', notes: [{ line: 6, text: 'A Set stores unique values. Pass 1 only records, it changes nothing' }, { line: 11, text: 'Pass 2 writes. O(R x C) time, O(R + C) extra space' }] },
      { t: 'callout', kind: 'interview', title: 'The follow-up', text: '"Can you do it with `O(1)` extra space?" Yes: use the first row and first column of the matrix itself as the markers, and keep two booleans to remember whether that first row or column originally had a zero.' },
      { t: 'code', lang: 'js', title: 'setZeroesInPlace.js', code: `function setZeroesInPlace(m) {
  const R = m.length, C = m[0].length;
  const firstRowZero = m[0].includes(0);
  const firstColZero = m.some((row) => row[0] === 0);

  for (let r = 1; r < R; r++) {
    for (let c = 1; c < C; c++) {
      if (m[r][c] === 0) { m[r][0] = 0; m[0][c] = 0; }
    }
  }
  for (let r = 1; r < R; r++) {
    for (let c = 1; c < C; c++) {
      if (m[r][0] === 0 || m[0][c] === 0) m[r][c] = 0;
    }
  }
  if (firstRowZero) m[0].fill(0);
  if (firstColZero) for (const row of m) row[0] = 0;
  return m;
}
console.log(setZeroesInPlace([[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]));`, output: '[[0,0,0,0],[0,4,5,0],[0,3,1,0]]', notes: [{ line: 3, text: 'Remember these BEFORE the first row and column are reused as notes' }, { line: 8, text: 'Leave a mark at the start of the row and of the column' }, { line: 13, text: 'Read the marks and write the inner cells' }, { line: 16, text: 'Only now is it safe to overwrite the marker row and column' }] },
      { t: 'h', text: 'Searching a sorted matrix' },
      { t: 'p', text: 'Suppose each row is sorted and each column is sorted. Start at the **top-right corner**. If the value is too big, the whole column below is even bigger, so move left. If it is too small, the whole row to the left is even smaller, so move down. Each step removes a full row or column.' },
      { t: 'diagram', kind: 'cells', title: 'Search for 5, starting top-right', rows: [
        { label: 'row 0', cells: [1, 4, 7], highlight: [1, 2], pointers: [{ index: 2, label: '1st: 7 > 5' }] },
        { label: 'row 1', cells: [2, 5, 8], highlight: [1], pointers: [{ index: 1, label: 'found' }] },
        { label: 'row 2', cells: [3, 6, 9] },
      ], caption: 'Path: 7 (go left), 4 (go down), 5 (found). Three looks instead of nine.' },
      { t: 'codetabs', tabs: [
        { label: 'Staircase O(R + C)', lang: 'js', code: `function searchMatrix(m, target) {
  let r = 0;
  let c = m[0].length - 1;
  while (r < m.length && c >= 0) {
    if (m[r][c] === target) return true;
    if (m[r][c] > target) c--;
    else r++;
  }
  return false;
}
console.log(searchMatrix([[1, 4, 7], [2, 5, 8], [3, 6, 9]], 5));`, notes: [{ line: 6, text: 'Too big: drop this column' }, { line: 7, text: 'Too small: drop this row' }] },
        { label: 'Binary search O(log RC)', lang: 'js', code: `// Only when each row starts after the previous row ends
function searchFlat(m, target) {
  const cols = m[0].length;
  let lo = 0;
  let hi = m.length * cols - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    const value = m[Math.floor(mid / cols)][mid % cols];
    if (value === target) return true;
    if (value < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}
console.log(searchFlat([[1, 3, 5], [7, 9, 11]], 9));`, notes: [{ line: 8, text: 'Treat the grid as one long sorted list: row = index / cols, column = index % cols' }] },
      ] },
      { t: 'h', text: '2D prefix sums' },
      { t: 'p', text: 'The prefix-sum idea works in two dimensions too. Let `p[r][c]` be the sum of the rectangle from the top-left corner up to, but not including, row `r` and column `c`. Then the sum of **any** rectangle takes four lookups.' },
      { t: 'code', lang: 'js', title: 'rectangleSum.js', code: `function buildPrefix(m) {
  const p = Array.from({ length: m.length + 1 },
    () => new Array(m[0].length + 1).fill(0));
  for (let r = 0; r < m.length; r++) {
    for (let c = 0; c < m[0].length; c++) {
      p[r + 1][c + 1] = m[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c];
    }
  }
  return p;
}
// sum of rows r1..r2 and columns c1..c2 (inclusive)
function rectSum(p, r1, c1, r2, c2) {
  return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1];
}
const p = buildPrefix([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
console.log(rectSum(p, 1, 1, 2, 2), rectSum(p, 0, 0, 2, 2));`, output: '28 45', notes: [{ line: 6, text: 'Above + left counts the top-left block twice, so subtract it once' }, { line: 13, text: 'Remove the part above and the part to the left, then add back the corner removed twice' }] },
      { t: 'hand', text: 'Draw four boxes. Take the big rectangle from the corner, cut off the strip **above** your area, cut off the strip to its **left**. The small top-left piece was inside both strips, so you cut it twice. Add it back once. That is the whole formula.' },
      { t: 'quiz', q: 'You transpose a square matrix and then reverse the ORDER of the rows (not the items inside each row). What do you get?', options: ['90 degrees clockwise', '90 degrees anticlockwise', '180 degrees', 'The original matrix'], answer: 1, why: 'Reversing inside each row gives clockwise. Reversing the order of the rows gives anticlockwise. Check with a 2 x 2 example.' },
      { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
        ['Changing one cell changes a whole column', '`fill` shared one row array', 'build rows with `Array.from`'],
        ['`Cannot read properties of undefined`', 'row index out of range', 'check bounds before `grid[nr][nc]`'],
        ['Wrong only on non-square input', 'used `grid.length` for the number of columns', 'columns are `grid[0].length`'],
        ['Transpose seems to do nothing', 'inner loop starts at 0 and swaps back', 'start at `c = r + 1`'],
        ['Spiral prints some values twice', 'missing boundary checks', 're-check `top <= bottom` and `left <= right`'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `rotateAnticlockwise(m)` for a square matrix, in place: transpose, then reverse the order of the rows (`m.reverse()`). Correct result: `[[1,2,3],[4,5,6],[7,8,9]]` becomes `[[3,6,9],[2,5,8],[1,4,7]]`.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Valid Sudoku: check that no row, column or 3 x 3 box repeats a digit.', a: 'Visit each filled cell once and put three keys in a Set, for example `r4-7`, `c2-7`, `b3-7`. A repeated key means invalid. The box number is `Math.floor(r / 3) * 3 + Math.floor(c / 3)`.' },
        { q: 'Print the matrix diagonal by diagonal.', a: 'Cells on the same top-right to bottom-left diagonal share the same `r + c`. Cells on the other direction share the same `r - c`. Group by that number.' },
        { q: 'Why is looping row by row usually faster than column by column?', a: 'Values in one row sit close together in memory, so the processor cache is used well. Both are O(R x C); only the constant differs.' },
        { q: 'Interview: How are grid problems related to graphs?', a: 'Each cell is a point and its neighbours are connections. Islands, flood fill and shortest path in a maze are graph searches on a grid. The graphs lecture covers them.' },
      ] },
      { t: 'keypoints', items: ['A matrix is an array of row arrays: `grid[row][col]`, rows = `grid.length`, columns = `grid[0].length`.', 'Create rows with `Array.from`; `fill` with an array shares one row.', 'Use a direction list and one bounds check for neighbours.', 'Rotate clockwise = transpose, then reverse each row.', 'Spiral order uses four shrinking boundaries.', 'Row-and-column sorted matrix: start top-right and drop a row or column per step.'] },
    ],
  },
  {
    id: 'recursion-backtracking', title: 'Recursion & backtracking', minutes: 24, part: 'Part 3 · Structures & recursion',
    summary: 'Trust the function to solve a smaller version of itself, then use the same idea to explore every possibility without losing track.',
    blocks: [
      { t: 'h', text: 'Recursion in one sentence' },
      { t: 'p', text: 'A recursive function solves a problem by **solving a smaller copy of the same problem** and combining the answer. It needs exactly two things: a **base case** (so small that we answer directly, which stops the recursion) and a **recursive case** (reduce the problem and call yourself).' },
      { t: 'analogy', title: 'Think of it like this', text: 'You are standing in a queue and want to know your position. You ask the person ahead, "What number are you?", and they ask the person ahead of them. The person at the front says "1". Then everyone adds 1 and passes the answer back. The person at the front is the base case.' },
      { t: 'code', lang: 'js', title: 'factorial.js', code: `function factorial(n) {
  if (n <= 1) return 1;          // base case
  return n * factorial(n - 1);   // trust the smaller call
}
console.log(factorial(4));`, output: '24', notes: [{ line: 2, text: 'Without this the function calls itself forever → "Maximum call stack size exceeded"' }, { line: 3, text: 'The problem shrinks by one every call, so we always move toward the base case' }] },
      { t: 'p', text: 'How does the computer remember all those unfinished calls? It keeps a **call stack**: a pile where each new call is placed on top, and only the top one is running. When it returns, it is removed and the one below continues. Each entry in the pile is a **stack frame** holding that call\'s own variables.' },
      { t: 'diagram', kind: 'layers', title: 'Call stack while computing factorial(3) (top = running now)', layers: [
        { label: 'factorial(1)', sub: 'base case → returns 1', tone: 'green' },
        { label: 'factorial(2)', sub: 'waiting: 2 * factorial(1)', tone: 'cyan' },
        { label: 'factorial(3)', sub: 'waiting: 3 * factorial(2)', tone: 'violet' },
        { label: 'main', sub: 'calls factorial(3)', tone: 'gray' },
      ], caption: 'Each call gets its own stack frame holding its own n. When the base case returns, frames unwind one by one: 1 → 2 → 6. Depth n means O(n) space.' },
      { t: 'hand', text: 'Nothing gets multiplied on the way **down**. `factorial(3)` writes "3 x ?" on a sticky note and goes to find the "?". Only when the bottom call answers 1 do the notes get filled in, newest first.' },
      { t: 'callout', kind: 'remember', title: 'The 3 questions', text: '1) What is the **smallest input** I can answer directly (base case)? 2) How do I make the input **smaller** by one step? 3) Assuming the smaller answer is correct, how do I **build** mine from it? Do not trace every call in your head; trust, then verify with a tiny example.' },
      { t: 'h', text: 'When recursion makes a tree' },
      { t: 'p', text: 'Factorial makes a single chain. Fibonacci calls itself **twice**, so the calls form a tree, and the same sub-problems appear again and again.' },
      { t: 'diagram', kind: 'tree', title: 'fib(4): count the repeated work', root: { label: 'fib(4)', children: [
        { label: 'fib(3)', children: [
          { label: 'fib(2)', tone: 'pink', children: [{ label: 'fib(1)' }, { label: 'fib(0)' }] },
          { label: 'fib(1)' },
        ] },
        { label: 'fib(2)', tone: 'pink', children: [{ label: 'fib(1)' }, { label: 'fib(0)' }] },
      ] }, caption: 'fib(2) is computed twice. For fib(40) the naive tree has over 300 million calls: O(2ⁿ). Remember this picture; it is the entire motivation for dynamic programming.' },
      { t: 'quiz', q: 'What is the space complexity of the naive recursive fib(n)?', options: ['O(1)', 'O(n)', 'O(2ⁿ)', 'O(log n)'], answer: 1, why: 'Time is exponential, but the stack only holds ONE root-to-leaf path at a time, which is n frames deep. Time and space can differ a lot.' },
      { t: 'h', text: 'Backtracking = recursion that tries, then undoes' },
      { t: 'p', text: 'Backtracking is a brute-force search over all possible choices, built as a **decision tree**. At every level we **choose** something, **explore** deeper, then **un-choose** (undo) so the next sibling starts from a clean state. Where a partial choice already breaks a rule, we **prune** and never go down that branch.' },
      { t: 'steps', items: [
        { title: 'Choose', text: 'Add an option to the current `path` (and mark it used).' },
        { title: 'Explore', text: 'Recurse to decide the remaining positions.' },
        { title: 'Un-choose', text: 'Remove it again (pop / unmark) to restore the state.' },
        { title: 'Record', text: 'When the path is a complete answer, **copy** it into the results (`[...path]`).' },
      ] },
      { t: 'h3', text: 'Subsets (the power set)' },
      { t: 'p', text: 'For `[1, 2, 3]` there are `2³ = 8` subsets. We build each one by choosing which later elements to add, always moving forward with a `start` index so we never create `[2, 1]` after `[1, 2]`.' },
      { t: 'diagram', kind: 'tree', title: 'Subsets of [1,2,3]: every node is an answer', root: { label: '[ ]', children: [
        { label: '[1]', tone: 'violet', children: [
          { label: '[1,2]', tone: 'violet', children: [{ label: '[1,2,3]', tone: 'green' }] },
          { label: '[1,3]', tone: 'violet' },
        ] },
        { label: '[2]', tone: 'cyan', children: [{ label: '[2,3]', tone: 'cyan' }] },
        { label: '[3]', tone: 'amber' },
      ] }, caption: 'Edge = "add nums[i]". After finishing [1,2,3] we pop 3, then pop 2, then try 3 → [1,3]. Popping is the "backtrack".' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `function subsets(nums) {
  const result = [];
  const path = [];
  function dfs(start) {
    result.push([...path]);            // record a COPY
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);              // choose
      dfs(i + 1);                      // explore
      path.pop();                      // un-choose
    }
  }
  dfs(0);
  return result;
}
console.log(subsets([1, 2, 3]));`, output: '[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]', notes: [{ line: 5, text: 'Push a copy! path keeps mutating, so pushing the reference would give n empty arrays at the end' }, { line: 6, text: 'start prevents reusing earlier elements and avoids duplicate orderings' }, { line: 8, text: 'i + 1 (not start + 1): the next element must come after the one we just took' }, { line: 9, text: 'The backtrack step. Forget it and path grows forever' }] },
        { label: 'Python', lang: 'python', code: `def subsets(nums):
    result, path = [], []

    def dfs(start):
        result.append(path[:])      # copy
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()

    dfs(0)
    return result` },
        { label: 'Java', lang: 'java', code: `List<List<Integer>> result = new ArrayList<>();

void dfs(int[] nums, int start, List<Integer> path) {
    result.add(new ArrayList<>(path));   // copy
    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);
        dfs(nums, i + 1, path);
        path.remove(path.size() - 1);    // backtrack
    }
}` },
      ] },
      { t: 'hand', text: '`path` is one shared notepad that every call writes on. If you pencil in a 2 to explore a branch, rub it out when you come back, or the next branch starts with your leftovers. And when you find an answer, photograph the page (`[...path]`), because the page will keep changing.' },
      { t: 'p', text: 'Complexity: there are `2ⁿ` subsets and copying each costs up to `n`, so `O(n · 2ⁿ)`. That is unavoidable because the output itself has that size.' },
      { t: 'table', title: 'Dry run: the first moves of subsets([1, 2, 3])', head: ['Call', 'Action', '`path`', '`result` gains'], rows: [
        ['dfs(0)', 'record', '[]', '[]'],
        ['dfs(0)', 'choose 1, call dfs(1)', '[1]', '[1]'],
        ['dfs(1)', 'choose 2, call dfs(2)', '[1,2]', '[1,2]'],
        ['dfs(2)', 'choose 3, call dfs(3)', '[1,2,3]', '[1,2,3]'],
        ['dfs(3)', 'loop is empty, return; pop 3', '[1,2]', '-'],
        ['dfs(1)', 'pop 2, choose 3', '[1,3]', '[1,3]'],
        ['dfs(0)', 'pop 3, pop 1, choose 2', '[2]', '[2]'],
      ] },
      { t: 'h3', text: 'Permutations' },
      { t: 'p', text: 'Here order matters, so at each position we may pick **any unused** element. We track which ones are in `path` with a `used` array.' },
      { t: 'diagram', kind: 'tree', title: 'Permutations of [1,2,3]: answers are the leaves', root: { label: '[ ]', children: [
        { label: '1', children: [{ label: '12', children: [{ label: '123', tone: 'green' }] }, { label: '13', children: [{ label: '132', tone: 'green' }] }] },
        { label: '2', children: [{ label: '21', children: [{ label: '213', tone: 'green' }] }, { label: '23', children: [{ label: '231', tone: 'green' }] }] },
        { label: '3', children: [{ label: '31', children: [{ label: '312', tone: 'green' }] }, { label: '32', children: [{ label: '321', tone: 'green' }] }] },
      ] } },
      { t: 'code', lang: 'js', title: 'permutations.js', code: `function permute(nums) {
  const result = [];
  const path = [];
  const used = new Array(nums.length).fill(false);
  function dfs() {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      dfs();
      path.pop();
      used[i] = false;
    }
  }
  dfs();
  return result;
}
console.log(permute([1, 2, 3]).length, permute([1, 2, 3])[1]);`, output: '6 [1,3,2]', notes: [{ line: 6, text: 'Base case: a full-length path is one complete permutation' }, { line: 11, text: 'Skip elements already placed in this branch' }, { line: 15, text: 'Undo BOTH changes: remove from path and unmark used' }, { line: 22, text: 'n! results, O(n · n!) time' }] },
      { t: 'h3', text: 'Pruning: Combination Sum' },
      { t: 'p', text: 'Candidates `[2, 3, 6, 7]`, target `7`; each number may be reused. Sort, and stop a branch the moment the remaining total goes negative. Pruning is what separates a good backtracking solution from a slow one.' },
      { t: 'code', lang: 'js', title: 'combinationSum.js', code: `function combinationSum(candidates, target) {
  candidates.sort((a, b) => a - b);
  const result = [];
  const path = [];
  function dfs(start, remaining) {
    if (remaining === 0) { result.push([...path]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) break; // sorted: all later ones are too big
      path.push(candidates[i]);
      dfs(i, remaining - candidates[i]);    // i, not i+1: reuse allowed
      path.pop();
    }
  }
  dfs(0, target);
  return result;
}
console.log(combinationSum([2, 3, 6, 7], 7));`, output: '[[2,2,3],[7]]', notes: [{ line: 8, text: 'Pruning: sorting lets us cut the whole rest of the loop with break' }, { line: 10, text: 'Pass i to allow reusing the same number; pass i + 1 for "each number once"' }] },
      { t: 'h3', text: 'Duplicates in the input: Subsets II' },
      { t: 'p', text: 'With `[1, 2, 2]` the plain subsets code produces `[1, 2]` twice, once for each 2. Sort so equal values sit together, then at **one level** of the tree try each value only once.' },
      { t: 'code', lang: 'js', title: 'subsetsWithDup.js', code: `function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  const path = [];
  function dfs(start) {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  }
  dfs(0);
  return result;
}
console.log(JSON.stringify(subsetsWithDup([2, 1, 2])));`, output: '[[],[1],[1,2],[1,2,2],[2],[2,2]]', notes: [{ line: 2, text: 'Equal values must be neighbours for the skip to work' }, { line: 8, text: 'i > start means "a twin of this value was already tried at this level". Going deeper (i === start) is still allowed' }] },
      { t: 'h3', text: 'Rules as pruning: Generate Parentheses' },
      { t: 'p', text: 'Build all well-formed strings of `n` bracket pairs. There are only two choices at each step, and each has a rule: you may add `(` while fewer than `n` are used, and `)` only while it would close an open one.' },
      { t: 'code', lang: 'js', title: 'generateParentheses.js', code: `function generateParenthesis(n) {
  const result = [];
  function dfs(current, open, close) {
    if (current.length === 2 * n) {
      result.push(current);
      return;
    }
    if (open < n) dfs(current + '(', open + 1, close);
    if (close < open) dfs(current + ')', open, close + 1);
  }
  dfs('', 0, 0);
  return result;
}
console.log(generateParenthesis(3).join(' '));`, output: '((())) (()()) (())() ()(()) ()()()', notes: [{ line: 8, text: 'Rule 1: never open more than n' }, { line: 9, text: 'Rule 2: never close what is not open. Invalid strings are never even built' }, { line: 3, text: 'Strings are immutable, so each call has its own copy and there is nothing to undo' }] },
      { t: 'diagram', kind: 'tree', title: 'Generate Parentheses for n = 2', root: { label: 'empty', children: [
        { label: '(', tone: 'violet', children: [
          { label: '((', tone: 'cyan', children: [{ label: '(()', children: [{ label: '(())', tone: 'green' }] }] },
          { label: '()', tone: 'cyan', children: [{ label: '()(', children: [{ label: '()()', tone: 'green' }] }] },
        ] },
      ] }, caption: 'The branch starting with ")" does not exist at all: rule 2 pruned it before it began.' },
      { t: 'h3', text: 'Backtracking on a board: N-Queens' },
      { t: 'p', text: 'Place `n` queens on an `n x n` chess board so that no two share a row, column or diagonal. Put exactly one queen per row. Three Sets answer "is this column or diagonal taken?" in `O(1)`: cells on one diagonal share `row - col`, cells on the other share `row + col`.' },
      { t: 'code', lang: 'js', title: 'nQueens.js', code: `function solveNQueens(n) {
  const solutions = [];
  const cols = new Set(), down = new Set(), up = new Set();
  const queens = []; // queens[row] = column

  function place(row) {
    if (row === n) {
      solutions.push([...queens]);
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || down.has(row - col) || up.has(row + col)) continue;
      cols.add(col); down.add(row - col); up.add(row + col);
      queens.push(col);
      place(row + 1);
      queens.pop();
      cols.delete(col); down.delete(row - col); up.delete(row + col);
    }
  }
  place(0);
  return solutions;
}
console.log(JSON.stringify(solveNQueens(4)), solveNQueens(8).length);`, output: '[[1,3,0,2],[2,0,3,1]] 92', notes: [{ line: 7, text: 'Every row has a queen: one solution' }, { line: 12, text: 'Prune before placing: attacked squares are skipped' }, { line: 13, text: 'Choose' }, { line: 17, text: 'Un-choose exactly what was added' }] },
      { t: 'diagram', kind: 'cells', title: 'The first 4-queens solution, [1, 3, 0, 2]', rows: [
        { label: 'row 0', cells: ['.', 'Q', '.', '.'], highlight: [1] },
        { label: 'row 1', cells: ['.', '.', '.', 'Q'], highlight: [3] },
        { label: 'row 2', cells: ['Q', '.', '.', '.'], highlight: [0] },
        { label: 'row 3', cells: ['.', '.', 'Q', '.'], highlight: [2] },
      ] },
      { t: 'h3', text: 'Backtracking in a grid: Word Search' },
      { t: 'code', lang: 'js', title: 'wordSearch.js', code: `function exist(board, word) {
  const R = board.length, C = board[0].length;
  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r >= R || c >= C || board[r][c] !== word[i]) return false;
    board[r][c] = '#';                       // choose: block this cell
    const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) ||
                  dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
    board[r][c] = word[i];                   // un-choose
    return found;
  }
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) if (dfs(r, c, 0)) return true;
  }
  return false;
}
const board = [['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']];
console.log(exist(board, 'ABCCED'), exist(board, 'SEE'), exist(board, 'ABCB'));`, output: 'true true false', notes: [{ line: 5, text: 'Wrong letter, off the board or already used: abandon this path' }, { line: 6, text: 'A path may not use a cell twice' }, { line: 9, text: 'Restore, so other paths can use the cell' }, { line: 13, text: 'Any cell may be the start. O(R x C x 3^L) for a word of length L' }] },
      { t: 'callout', kind: 'mistake', title: 'Top backtracking bugs', text: '(1) Pushing `path` itself instead of a copy. (2) Forgetting to undo state (`pop`, `used[i] = false`). (3) Duplicates in the input: sort, then `if (i > start && nums[i] === nums[i - 1]) continue;`. (4) No pruning so a 15-element input takes forever. (5) Missing base case → stack overflow.' },
      { t: 'hand', text: 'For backtracking, first build a decision tree in your head. At every node ask: "What are my choices? When do I stop? What do I undo?" The code almost writes itself after that.' },
      { t: 'table', title: 'Backtracking cheat-sheet', head: ['Problem', 'Loop starts at', 'Reuse allowed?', 'Result size / time'], rows: [
        ['Subsets', '`start`, recurse `i + 1`', 'no', '`2ⁿ`'],
        ['Permutations', '`0`, skip `used`', 'no', '`n!`'],
        ['Combinations (n choose k)', '`start`, stop when `path.length === k`', 'no', '`C(n, k)`'],
        ['Combination Sum', '`start`, recurse `i`', 'yes', 'depends on target'],
        ['N-Queens / Sudoku', 'row by row, check conflicts first', 'no', 'heavy pruning needed'],
        ['Generate Parentheses', 'choose `(` if open < n, `)` if close < open', 'n/a', 'Catalan number'],
      ] },
      { t: 'quiz', q: 'Why do we write result.push([...path]) instead of result.push(path)?', options: ['Spread is faster', 'path is mutated later, so we must store a snapshot', 'To sort the path', 'JS requires it'], answer: 1, why: 'Arrays are references. Without copying, every stored answer points to the same array, which ends up empty after all pops.' },
      { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
        ['"Maximum call stack size exceeded"', 'missing base case, or input not getting smaller', 'check the base case with the smallest input, including 0 and negatives'],
        ['All answers are empty arrays', 'stored `path` itself', 'store `[...path]`'],
        ['Answers contain leftovers', 'an undo step is missing', 'every change before the call has a matching change after it'],
        ['Same answer listed twice', 'duplicate input values', 'sort, then skip with `i > start`'],
        ['Right but far too slow', 'no pruning', 'reject bad choices before recursing'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `combine(n, k)`: all ways to choose `k` numbers from `1..n`. Use a `start` value and stop when `path.length === k`. Correct result: `combine(4, 2)` gives 6 lists, from `[1,2]` to `[3,4]`, and `combine(5, 5)` gives only `[1,2,3,4,5]`.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Generate Parentheses (n = 3 → 5 strings).', a: 'dfs(open, close, current): add "(" if open < n; add ")" if close < open; when length is 2n record it. The two conditions prune every invalid string, no checking needed.' },
        { q: 'Word Search in a grid.', a: 'For each cell matching word[0], dfs in 4 directions. Mark the cell visited (e.g. temporarily set it to "#"), recurse for the next character, then restore it (backtrack).' },
        { q: 'Palindrome Partitioning.', a: 'dfs(start): for each end index where s[start..end] is a palindrome, choose that piece, recurse from end + 1, then pop. Precompute palindromes with DP to speed up.' },
        { q: 'Interview: Recursion vs iteration, when does recursion hurt?', a: 'Deep recursion can overflow the stack (JS ~10k frames, Python default 1000) and each frame has overhead. Convert to a loop with an explicit stack, or rewrite it as tail recursion if the language optimises that (most JavaScript engines do not).' },
        { q: 'Interview: How do you analyse recursion complexity?', a: 'Draw the call tree: time = (number of nodes) × (work per node); space = max depth (plus any extra structures). For branching b and depth d that is about b^d.' },
      ] },
      { t: 'keypoints', items: ['Recursion needs a base case and a call that moves toward it; trust the smaller call.', 'Each call has its own stack frame; recursion depth n costs O(n) space.', 'Draw the call tree: naive fib is O(2ⁿ) time but O(n) space, and repeats work (DP motivation).', 'Backtracking template: choose → explore → un-choose, record a COPY at the leaf.', 'Subsets use a start index, permutations use a used[] array, combination sum reuses by passing i.', 'Prune early (sorting + break, constraint checks) and skip duplicates after sorting.'] },
    ],
  },
  {
    id: 'bit-manipulation', title: 'Bit manipulation', minutes: 19, part: 'Part 3 · Structures & recursion',
    summary: 'Read numbers the way the computer stores them, then use a few bit tricks that turn up again and again in interviews.',
    blocks: [
      { t: 'h', text: 'Numbers in binary' },
      { t: 'p', text: 'A computer stores a number as **bits**: digits that are only 0 or 1. In normal (decimal) numbers each position is worth ten times the one to its right. In **binary** each position is worth **two** times: 1, 2, 4, 8, 16 and so on. So `1101` means `8 + 4 + 0 + 1 = 13`.' },
      { t: 'diagram', kind: 'cells', title: '13 in 8 bits', rows: [
        { label: 'bit position', cells: [7, 6, 5, 4, 3, 2, 1, 0] },
        { label: 'worth', cells: [128, 64, 32, 16, 8, 4, 2, 1] },
        { label: 'bits of 13', cells: [0, 0, 0, 0, 1, 1, 0, 1], highlight: [4, 5, 7] },
      ], caption: 'Positions are counted from the right, starting at 0. The highlighted bits add up to 8 + 4 + 1 = 13.' },
      { t: 'code', lang: 'js', title: 'binary.js', code: `console.log((13).toString(2));       // number -> binary text
console.log(parseInt('1101', 2));    // binary text -> number
console.log(0b1101);                 // 0b writes a binary literal`, output: '1101\n13\n13', notes: [{ line: 1, text: 'Handy while debugging: print the bits and look' }, { line: 3, text: 'The 0b prefix lets you write bits directly in code' }] },
      { t: 'h', text: 'The six bit operators' },
      { t: 'p', text: 'A **bit operator** works on the two numbers one column at a time. Here `a = 12` (`1100`) and `b = 10` (`1010`).' },
      { t: 'table', title: 'Operators with a = 1100 and b = 1010', head: ['Operator', 'Rule for each bit', 'Result'], rows: [
        ['`a & b` AND', '1 only if both are 1', '`1000` = 8'],
        ['`a | b` OR', '1 if at least one is 1', '`1110` = 14'],
        ['`a ^ b` XOR', '1 if the two bits differ', '`0110` = 6'],
        ['`~a` NOT', 'flip every bit', '-13 (see below)'],
        ['`a << 1` left shift', 'move bits left, fill 0', '24 (times 2)'],
        ['`a >> 1` right shift', 'move bits right', '6 (halve, round down)'],
      ] },
      { t: 'callout', kind: 'info', title: 'JavaScript uses 32 bits here', text: 'Bit operators first convert a number to a **32-bit signed integer**. The leftmost bit marks negative numbers, using a scheme called **two\'s complement**, which is why `~a` equals `-a - 1`. Values beyond about 2.1 billion get cut off. `>>>` is a right shift that always fills with 0. For bigger values use `BigInt` (`1n << 40n`).' },
      { t: 'code', lang: 'js', title: 'operators.js', code: `const a = 12; // 1100
const b = 10; // 1010
console.log(a & b, a | b, a ^ b, ~a, a << 1, a >> 1);

const n = 6;
console.log((n & 1) === 0 ? 'even' : 'odd');
console.log(n & 1 === 0);   // bug: read as n & (1 === 0)
console.log(2 ** 31 | 0);   // overflows 32 bits`, output: '8 14 6 -13 24 6\neven\n0\n-2147483648', notes: [{ line: 6, text: 'The last bit of an even number is 0' }, { line: 7, text: '=== runs before &, so always put the bit operation in brackets' }, { line: 8, text: 'The value no longer fits in a signed 32-bit integer and wraps to negative' }] },
      { t: 'quiz', q: 'What is 5 ^ 3?', options: ['8', '6', '2', '15'], answer: 1, why: '5 = 101 and 3 = 011. XOR keeps the bits that differ: 110 = 6. (In JavaScript, ^ is not "power"; use ** for that.)' },
      { t: 'h', text: 'Working with one bit: the mask' },
      { t: 'p', text: 'A **mask** is a number built to select particular bits. `1 << i` has a single 1 at position `i`. Combine it with an operator to check, switch on, switch off or flip exactly that bit.' },
      { t: 'analogy', title: 'Think of it like this', text: 'A row of light switches. Each bit is one switch. A mask is your finger pointing at one switch, so you can check it or flip it without touching the others.' },
      { t: 'code', lang: 'js', title: 'masks.js', code: `const has    = (n, i) => (n & (1 << i)) !== 0;
const set    = (n, i) => n | (1 << i);
const clear  = (n, i) => n & ~(1 << i);
const toggle = (n, i) => n ^ (1 << i);

const x = 0b1010; // 10
console.log(has(x, 1), has(x, 0));
console.log(set(x, 0), clear(x, 1), toggle(x, 3));`, output: 'true false\n11 8 2', notes: [{ line: 1, text: 'AND with the mask is non-zero only if that bit was already 1' }, { line: 2, text: 'OR forces the bit to 1' }, { line: 3, text: '~mask is all ones except position i, so AND wipes only that bit' }, { line: 4, text: 'XOR flips it' }] },
      { t: 'h', text: 'Trick 1: n & (n - 1) removes the lowest 1' },
      { t: 'p', text: 'Subtracting 1 turns the lowest `1` into `0` and every `0` after it into `1`. AND-ing with the original wipes exactly that lowest `1`. This gives two famous one-liners.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run with n = 12', rows: [
        { label: 'n = 12', cells: [1, 1, 0, 0], highlight: [1] },
        { label: 'n - 1 = 11', cells: [1, 0, 1, 1], highlight: [1, 2, 3] },
        { label: 'n & (n-1) = 8', cells: [1, 0, 0, 0], highlight: [1] },
      ], caption: 'The lowest 1 of 12 (position 2) is gone, everything to its left is untouched.' },
      { t: 'hand', text: 'It is the same as borrowing in school subtraction. `1000 - 1` makes `0111`: the rightmost 1 gives itself up and everything to its right fills with 1s. AND keeps only what both numbers share, so that whole right-hand part vanishes.' },
      { t: 'code', lang: 'js', title: 'countBits.js', code: `function countOnes(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1; // remove one set bit
    count++;
  }
  return count;
}
const isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0;

console.log(countOnes(13), countOnes(0), countOnes(255));
console.log(isPowerOfTwo(16), isPowerOfTwo(12), isPowerOfTwo(0));`, output: '3 0 8\ntrue false false', notes: [{ line: 4, text: 'The loop runs once per 1 bit, not once per bit position' }, { line: 9, text: 'A power of two has exactly one 1 bit, so removing it leaves 0. The n > 0 check rejects zero' }] },
      { t: 'h', text: 'Trick 2: XOR cancels pairs' },
      { t: 'p', text: 'XOR has three useful properties: `x ^ x = 0`, `x ^ 0 = x`, and the order does not matter. So if you XOR a whole list together, every value that appears twice disappears.' },
      { t: 'diagram', kind: 'cells', title: 'Single Number: [4, 1, 2, 1, 2]', rows: [
        { label: 'value', cells: [4, 1, 2, 1, 2] },
        { label: 'running XOR', cells: [4, 5, 7, 6, 4], highlight: [4], pointers: [{ index: 4, label: 'answer' }] },
      ], caption: 'The pairs 1,1 and 2,2 cancel out. Only 4 survives.' },
      { t: 'code', lang: 'js', title: 'xorTricks.js', code: `function singleNumber(nums) {
  let x = 0;
  for (const n of nums) x ^= n;
  return x;
}

// array holds 0..n with exactly one number missing
function missingNumber(nums) {
  let x = nums.length;
  for (let i = 0; i < nums.length; i++) x ^= i ^ nums[i];
  return x;
}
console.log(singleNumber([4, 1, 2, 1, 2]), missingNumber([3, 0, 1]));`, output: '4 2', notes: [{ line: 3, text: 'O(n) time and O(1) space. A Map would need O(n) space' }, { line: 10, text: 'XOR all indices with all values: matching numbers cancel, the missing one stays' }] },
      { t: 'hand', text: '"Every element appears twice except one" is the clearest XOR signal there is. Say it out loud and the code is three lines.' },
      { t: 'h3', text: 'Isolate the lowest 1: n & -n' },
      { t: 'p', text: 'In two\'s complement, `-n` is "flip every bit, then add 1". The flip makes every position differ from `n`; adding 1 carries up to the lowest 1 of `n` and no further. So `n & -n` keeps **only** that bit. Here it solves a harder puzzle: every value appears twice except **two** values.' },
      { t: 'code', lang: 'js', title: 'twoSingles.js', code: `function singleNumbers(nums) {
  let xorAll = 0;
  for (const x of nums) xorAll ^= x;   // equals a ^ b
  const bit = xorAll & -xorAll;        // a bit where a and b differ
  let a = 0, b = 0;
  for (const x of nums) {
    if (x & bit) a ^= x;
    else b ^= x;
  }
  return [a, b];
}
console.log(12 & -12, singleNumbers([1, 2, 1, 3, 2, 5]));`, output: '4 [3, 5]', notes: [{ line: 3, text: 'Pairs cancel, leaving the two singles mixed together' }, { line: 4, text: 'a and b are different, so at least one bit of a ^ b is 1' }, { line: 7, text: 'That bit splits the list: a and b land in different groups, and each pair stays together' }] },
      { t: 'table', title: 'Dry run: [1, 2, 1, 3, 2, 5]', head: ['Step', 'Value', 'In binary'], rows: [
        ['XOR of everything = 3 ^ 5', '6', '`110`'],
        ['Lowest set bit of 6', '2', '`010`'],
        ['Numbers with that bit: 2, 3, 2, XOR them', '3', '`011`'],
        ['Numbers without it: 1, 1, 5, XOR them', '5', '`101`'],
      ] },
      { t: 'h3', text: 'Bits meet DP: count the ones for every number' },
      { t: 'code', lang: 'js', title: 'countingBits.js', code: `function countBits(n) {
  const bits = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    bits[i] = bits[i >> 1] + (i & 1);
  }
  return bits;
}
console.log(countBits(7));`, output: '[0, 1, 1, 2, 1, 2, 2, 3]', notes: [{ line: 4, text: 'i >> 1 is i without its last bit and was computed earlier; add that last bit back' }] },
      { t: 'h', text: 'Trick 3: a number as a set (bitmask)' },
      { t: 'p', text: 'With `n` items, let bit `i` mean "item `i` is included". Then every number from `0` to `2ⁿ - 1` describes a different **subset** (a selection of the items). Looping over those numbers lists all subsets, no extra technique needed.' },
      { t: 'hand', text: 'Read the number as a **yes/no checklist**. Three items give three boxes. `000` means take nothing, `101` means take the first and third (counting from the right), `111` means take all. Counting from 0 to 7 ticks every possible combination exactly once.' },
      { t: 'diagram', kind: 'cells', title: 'items = [a, b, c]: mask 5 = binary 101', rows: [
        { label: 'item', cells: ['c', 'b', 'a'] },
        { label: 'bit', cells: [1, 0, 1], highlight: [0, 2] },
      ], caption: 'Bits 0 and 2 are on, so mask 5 stands for the subset {a, c}.' },
      { t: 'code', lang: 'js', title: 'subsetsByMask.js', code: `function allSubsets(items) {
  const result = [];
  const total = 1 << items.length; // 2 to the power n
  for (let mask = 0; mask < total; mask++) {
    const subset = items.filter((_, i) => mask & (1 << i));
    result.push(subset.join(''));
  }
  return result;
}
console.log(allSubsets(['a', 'b', 'c']));`, output: "['', 'a', 'b', 'ab', 'c', 'ac', 'bc', 'abc']", notes: [{ line: 3, text: '1 << n equals 2ⁿ (safe for n below 31)' }, { line: 5, text: 'Keep item i when bit i of the mask is on. Total O(n x 2ⁿ), fine for n up to about 20' }] },
      { t: 'callout', kind: 'tip', title: 'When bits are worth it', text: 'Use them for flags and permissions, for "which items have I used" when there are 20 or fewer items, and for pair-cancelling problems. Do not replace readable arithmetic with shifts just to look clever.' },
      { t: 'diagram', kind: 'flow', title: 'Choosing a bit trick', direction: 'col', steps: [
        { label: 'Everything pairs up except a few?', sub: 'XOR', tone: 'violet' },
        { label: 'Count or remove 1 bits?', sub: 'n & (n - 1)', tone: 'cyan' },
        { label: 'Need just the lowest 1?', sub: 'n & -n', tone: 'amber' },
        { label: '20 or fewer items to include or skip?', sub: 'bitmask', tone: 'green' },
      ] },
      { t: 'quiz', q: 'What does n & (n - 1) equal when n = 8?', options: ['0', '7', '8', '1'], answer: 0, why: '8 = 1000 and 7 = 0111. No position has a 1 in both, so the result is 0. That is how you know 8 is a power of two.' },
      { t: 'table', title: 'One-line tricks to remember', head: ['Want', 'Expression', 'Example'], rows: [
        ['Is n odd?', '`(n & 1) === 1` (for n >= 0)', '7 gives true'],
        ['Multiply by 2^k', '`n << k`', '`3 << 2` = 12'],
        ['Divide by 2^k, round down', '`n >> k`', '`13 >> 2` = 3'],
        ['Drop the lowest 1', '`n & (n - 1)`', '12 becomes 8'],
        ['Keep only the lowest 1', '`n & -n`', '12 becomes 4'],
        ['Mask of the lowest k bits', '`(1 << k) - 1`', 'k = 3 gives 7'],
        ['Is item i in the set?', '`(mask & (1 << i)) !== 0`', '-'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes and fixes', text: '(1) Writing `n & 1 === 0`: add brackets, `(n & 1) === 0`. (2) Using `^` for power: use `**`. (3) `1 << 31` is negative and `1 << 32` is 1 in JavaScript: use `BigInt` for wide masks. (4) Forgetting `n > 0` in the power-of-two test. (5) Using XOR cancelling when values appear **three** times: pairs cancel, triples do not.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `hammingDistance(x, y)`: the number of bit positions where two numbers differ. XOR them, then count the ones with `n & (n - 1)`. Correct result: `(1, 4)` gives 2 and `(7, 7)` gives 0.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Counting Bits: number of 1 bits for every value 0..n.', a: '`bits[i] = bits[i >> 1] + (i & 1)`: drop the last bit (already computed) and add it back. O(n) total.' },
        { q: 'Two numbers appear once, all others twice. Find both.', a: 'XOR everything to get `a ^ b`. Pick any bit that is 1 in it (`x & -x` gives the lowest). Split the numbers into two groups by that bit and XOR each group.' },
        { q: 'What happens to decimals in bit operators?', a: 'Bit operators drop the fraction first: they work on 32-bit integers only. So `5.9 | 0` is 5.' },
        { q: 'Interview: Swap two integers without a temporary variable?', a: '`a ^= b; b ^= a; a ^= b;` works for two different variables. Mention that `[a, b] = [b, a]` is clearer, and that the XOR version zeroes the value if both names refer to the same slot.' },
      ] },
      { t: 'keypoints', items: ['Binary positions are worth 1, 2, 4, 8...; positions count from the right starting at 0.', '`&` both, `|` either, `^` different, `<<` doubles, `>>` halves.', 'JavaScript bit operators work on 32-bit signed integers; bracket them in comparisons.', '`1 << i` is the mask for bit i.', '`n & (n - 1)` removes the lowest 1 bit.', 'XOR cancels pairs; a mask from 0 to 2ⁿ - 1 lists all subsets.'] },
    ],
  },
  {
    id: 'math-number-theory', title: 'Math basics: GCD, primes, modulo & fast power', minutes: 11, part: 'Part 3 · Structures & recursion',
    summary: 'The small amount of maths that coding rounds really use, plus fair shuffling and sampling.',
    blocks: [
      { t: 'h', text: 'Why a little maths shows up' },
      { t: 'p', text: 'Coding rounds, especially online tests, often include questions about divisors, primes or "give the answer modulo 1,000,000,007". You need only a few ideas, and each one turns a very slow loop into a quick one.' },
      { t: 'analogy', title: 'Think of it like this', text: 'A clock has only 12 numbers. Five hours after 10 o\'clock it is 3 o\'clock, because you keep only the remainder after dividing by 12. That is **modular arithmetic**, and it keeps huge numbers small.' },
      { t: 'h', text: 'GCD and LCM: the Euclidean algorithm' },
      { t: 'p', text: 'The **greatest common divisor (GCD)** of two numbers is the largest number that divides both. Trying every number up to the smaller one is slow. Euclid noticed that `gcd(a, b)` equals `gcd(b, a % b)`: anything that divides `a` and `b` also divides the remainder. The numbers shrink fast, so it takes `O(log min(a, b))` steps.' },
      { t: 'code', lang: 'js', title: 'gcd.js', code: `const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a / gcd(a, b)) * b;

console.log(gcd(48, 18), lcm(4, 6), gcd(7, 0));`, output: '6 12 7', notes: [{ line: 1, text: 'When the remainder is 0, the other number is the answer' }, { line: 2, text: 'LCM = least common multiple. Divide BEFORE multiplying to keep numbers small' }] },
      { t: 'table', title: 'Dry run: gcd(48, 18)', head: ['a', 'b', 'a % b'], rows: [['48', '18', '12'], ['18', '12', '6'], ['12', '6', '0'], ['6', '0', 'stop, answer 6']] },
      { t: 'h', text: 'Primes' },
      { t: 'p', text: 'A **prime** is a whole number above 1 divisible only by 1 and itself. To test one number, try divisors only up to its **square root**: if `n = a x b`, the smaller of the two cannot be larger than `√n`.' },
      { t: 'p', text: 'To find **all** primes up to `n`, do not test them one by one. The **Sieve of Eratosthenes** starts by assuming everything is prime, then crosses out the multiples of each prime it finds.' },
      { t: 'diagram', kind: 'cells', title: 'Sieve up to 15: highlighted numbers survive', rows: [
        { label: 'numbers', cells: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], highlight: [0, 1, 3, 5, 9, 11] },
        { label: 'crossed out by', cells: ['-', '-', 2, '-', 2, '-', 2, 3, 2, '-', 2, '-', 2, 3] },
      ], caption: 'After 2 and 3 there is nothing left to cross out, because 5 x 5 is already above 15.' },
      { t: 'code', lang: 'js', title: 'primes.js', code: `function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}
function sieve(n) {
  const composite = new Array(n + 1).fill(false);
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (composite[i]) continue;
    primes.push(i);
    for (let m = i * i; m <= n; m += i) composite[m] = true;
  }
  return primes;
}
console.log(isPrime(97), isPrime(91), sieve(30).join(' '));`, output: 'true false 2 3 5 7 11 13 17 19 23 29', notes: [{ line: 3, text: 'd * d <= n is "up to the square root" without floating point' }, { line: 14, text: 'Start at i x i: smaller multiples were crossed out by smaller primes' }, { line: 16, text: 'About O(n log log n), very close to linear' }] },
      { t: 'quiz', q: 'To check whether 101 is prime by trial division, the largest divisor you need to try is...', options: ['100', '50', '10', '101'], answer: 2, why: 'The square root of 101 is a little over 10. A factor larger than that would need a partner smaller than 10, which you would already have found.' },
      { t: 'h', text: 'Modulo: keeping answers small' },
      { t: 'p', text: 'Counts of paths or arrangements grow enormous. JavaScript numbers are exact only up to `Number.MAX_SAFE_INTEGER` (about 9 x 10¹⁵), so problems ask for the answer **modulo** a big prime, usually `1,000,000,007`. You may take the remainder after every step.' },
      { t: 'table', title: 'Rules for modular arithmetic', head: ['Operation', 'Safe form'], rows: [
        ['Add', '`(a + b) % M`'],
        ['Subtract', '`((a - b) % M + M) % M` (JavaScript `%` can be negative)'],
        ['Multiply', '`(BigInt(a) * BigInt(b)) % BigInt(M)` when `a x b` may pass 9 x 10¹⁵'],
        ['Divide', 'not allowed directly; multiply by the **modular inverse**, `b^(M-2) % M` when M is prime'],
      ] },
      { t: 'h3', text: 'Fast exponentiation' },
      { t: 'p', text: 'Computing `b^e` with a loop of `e` multiplications is too slow when `e` is a billion. Square instead: `b^10 = (b^5)²`. Reading the bits of `e`, you need about `log e` steps.' },
      { t: 'code', lang: 'js', title: 'modPow.js', code: `function modPow(base, exp, mod) {
  let result = 1n;
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return Number(result);
}
console.log(modPow(2, 10, 1000), modPow(2, 1000000, 1000000007) < 1000000007);`, output: '24 true', notes: [{ line: 2, text: 'BigInt (the n suffix) stays exact for any size' }, { line: 7, text: 'This bit of the exponent is on: include the current power' }, { line: 8, text: 'b, b², b⁴, b⁸ and so on' }] },
      { t: 'diagram', kind: 'flow', title: '2^10 by squaring (10 = binary 1010)', direction: 'row', steps: [
        { label: '2^1', sub: 'bit 0: skip', tone: 'gray' },
        { label: '2^2', sub: 'bit 1: take', tone: 'green' },
        { label: '2^4', sub: 'bit 0: skip', tone: 'gray' },
        { label: '2^8', sub: 'bit 1: take', tone: 'green' },
        { label: '4 x 256', sub: '= 1024', tone: 'violet' },
      ] },
      { t: 'h', text: 'Randomness done fairly' },
      { t: 'p', text: '**Fisher-Yates shuffle**: walk from the end and swap each position with a random position at or before it. Every ordering is equally likely. **Reservoir sampling**: pick one item uniformly from a stream whose length you do not know, by replacing your current choice with the i-th item with probability `1 / i`.' },
      { t: 'code', lang: 'js', title: 'random.js', code: `function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0..i
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sampleOne(stream) {
  let chosen, seen = 0;
  for (const item of stream) {
    seen++;
    if (Math.random() < 1 / seen) chosen = item;
  }
  return chosen;
}
console.log(shuffle([1, 2, 3, 4]).length, [10, 20, 30].includes(sampleOne([10, 20, 30])));`, output: '4 true', notes: [{ line: 3, text: 'The range must include i itself and shrink each time, or the result is biased' }, { line: 12, text: 'The first item is always taken, the second with 1/2, the third with 1/3...' }] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes and fixes', text: '(1) `sort(() => Math.random() - 0.5)` as a shuffle: it is biased, use Fisher-Yates. (2) Calling 1 a prime. (3) Taking the modulus only at the end, after precision is already lost. (4) A negative remainder after subtraction: add `M` and take `%` again. (5) Dividing under a modulus as if it were normal arithmetic.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `countTrailingZeros(n)` for `n!` without computing the factorial: add `floor(n/5) + floor(n/25) + floor(n/125) + ...`. Correct result: `n = 10` gives 2, `n = 100` gives 24.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Reverse the digits of an integer without turning it into a string.', a: 'Repeatedly take `x % 10`, build `result = result * 10 + digit`, and drop the digit with `Math.trunc(x / 10)`. Ask what to return if the result does not fit in 32 bits.' },
        { q: 'Why is d * d <= n preferred to d <= Math.sqrt(n)?', a: 'It uses only whole numbers, so there is no rounding to think about, and it avoids recomputing the square root.' },
        { q: 'How many ways to choose r of n items, modulo a prime?', a: 'Precompute factorials mod M, then n! x inverse(r!) x inverse((n-r)!), with each inverse found by fast power. Or build Pascal\'s triangle when n is small.' },
      ] },
      { t: 'keypoints', items: ['gcd(a, b) = gcd(b, a % b), O(log n).', 'Test primality up to the square root; use a sieve for all primes up to n.', 'Take the modulus after each step; use BigInt when a product can be too large.', 'Fast power squares its way to the answer in O(log e).', 'Fisher-Yates for shuffling; reservoir sampling for unknown-length streams.'] },
    ],
  },
  {
    id: 'linked-lists-stacks-queues', title: 'Linked lists, stacks & queues', minutes: 32, part: 'Part 3 · Structures & recursion',
    summary: 'Pointer manipulation without fear, plus the monotonic stack: the trick behind "next greater element" style questions.',
    blocks: [
      { t: 'h', text: 'Linked list: a chain of boxes' },
      { t: 'p', text: 'A linked list stores each value in a **node** that also holds a pointer to the next node. Nodes can live anywhere in memory. You only keep the **head**. That gives the opposite trade-off from arrays: `O(1)` insert/delete **if you already hold the node**, but no random access — reaching index `i` costs `O(i)`.' },
      { t: 'analogy', title: 'Think of it like this', text: 'A treasure hunt. Each clue holds a prize and tells you where the next clue is hidden. You can only start from the first clue, but adding a new stop means rewriting just one note, not moving everything else.' },
      { t: 'diagram', kind: 'flow', title: 'Singly linked list 1 → 2 → 3', direction: 'row', steps: [{ label: 'head', sub: 'pointer', tone: 'gray' }, { label: '1', sub: 'next →', tone: 'violet' }, { label: '2', sub: 'next →', tone: 'violet' }, { label: '3', sub: 'next → null', tone: 'violet' }] },
      { t: 'p', text: 'A "pointer" in this lecture is a variable that refers to a node (in JavaScript, an object reference). `head` refers to the first node, and the last node\'s `next` is `null`, meaning "nothing". Here are the basic operations.' },
      { t: 'code', lang: 'js', title: 'listBasics.js', code: `const node = (val, next = null) => ({ val, next });

let head = node(2, node(3));
head = node(1, head);                 // insert at front: 1 2 3

let cur = head;
while (cur.next) cur = cur.next;      // walk to the last node
cur.next = node(4);                   // insert at end: 1 2 3 4

head.next.next = head.next.next.next; // delete the 3

const values = [];
for (let n = head; n; n = n.next) values.push(n.val);
console.log(values.join(' -> '));`, output: '1 -> 2 -> 4', notes: [{ line: 4, text: 'O(1): the new node points at the old head' }, { line: 7, text: 'O(n): there is no shortcut to the end unless you also keep a tail pointer' }, { line: 10, text: 'Deleting = making the previous node skip over it' }, { line: 13, text: 'The standard way to visit every node' }] },
      { t: 'diagram', kind: 'cells', title: 'Deleting 3: only one arrow changes', rows: [
        { label: 'before', cells: ['1 →', '2 →', '3 →', '4'], highlight: [2] },
        { label: 'after', cells: ['1 →', '2 →', '4'], highlight: [1], pointers: [{ index: 1, label: 'next = 4' }] },
      ] },
      { t: 'table', title: 'Array vs linked list', head: ['', 'Array', 'Linked list'], rows: [
        ['Access `i`-th', '`O(1)`', '`O(n)`'],
        ['Insert/delete at front', '`O(n)`', '`O(1)`'],
        ['Insert/delete at known node', '`O(n)` (shift)', '`O(1)` (rewire, doubly linked for delete)'],
        ['Search', '`O(n)`', '`O(n)`'],
        ['Memory / cache', 'compact, cache-friendly', 'pointer overhead, scattered'],
        ['Use it when', 'almost always', 'frequent splicing, LRU cache, building other structures'],
      ] },
      { t: 'hand', text: '90% of linked list bugs come from missing null checks. Before writing every `.next.next`, ask: "Could this be null?"' },
      { t: 'h', text: 'Reversing a list (the question everyone gets)' },
      { t: 'p', text: 'Walk through the list and flip each arrow to point backwards. You need **three names**: `prev` (the already-reversed part), `cur` (node being flipped) and a saved `next` — save it *before* you overwrite `cur.next`, or the rest of the list is lost.' },
      { t: 'hand', text: 'Imagine a chain of people, each pointing at the next. Before you turn someone around to point backwards, **write down who they were pointing at**. Once their arm moves, that note is your only way to reach the rest of the chain.' },
      { t: 'diagram', kind: 'cells', title: 'Reverse 1 → 2 → 3  (first slot = null)', rows: [
        { label: 'start', cells: ['null', 1, 2, 3], pointers: [{ index: 0, label: 'prev' }, { index: 1, label: 'cur' }] },
        { label: 'after 1st flip: 1 → null', cells: ['null', 1, 2, 3], highlight: [1], pointers: [{ index: 1, label: 'prev' }, { index: 2, label: 'cur' }] },
        { label: 'after 2nd flip: 2 → 1', cells: ['null', 1, 2, 3], highlight: [1, 2], pointers: [{ index: 2, label: 'prev' }, { index: 3, label: 'cur' }] },
        { label: 'after 3rd flip: 3 → 2, cur = null', cells: ['null', 1, 2, 3], highlight: [1, 2, 3], pointers: [{ index: 3, label: 'prev = new head' }] },
      ], caption: 'Boxes show original positions; the highlighted ones are already reversed. When cur falls off the end, prev is the new head.' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseList(head) {
  let prev = null;
  let cur = head;
  while (cur) {
    const next = cur.next; // 1. remember the rest
    cur.next = prev;       // 2. flip the arrow
    prev = cur;            // 3. advance prev
    cur = next;            // 4. advance cur
  }
  return prev;
}
const list = new ListNode(1, new ListNode(2, new ListNode(3)));
let n = reverseList(list);
const out = [];
while (n) { out.push(n.val); n = n.next; }
console.log(out.join(' -> '));`, output: '3 -> 2 -> 1', notes: [{ line: 12, text: 'If you skip saving next, you lose the remaining list the moment you overwrite' }, { line: 13, text: 'This single line is the reversal' }, { line: 17, text: 'prev ends up at the old tail = new head. O(n) time, O(1) space' }] },
        { label: 'Python', lang: 'python', code: `def reverse_list(head):
    prev, cur = None, head
    while cur:
        cur.next, prev, cur = prev, cur, cur.next
    return prev` },
        { label: 'Java', lang: 'java', code: `ListNode reverse(ListNode head) {
    ListNode prev = null, cur = head;
    while (cur != null) {
        ListNode next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}` },
      ] },
      { t: 'h3', text: 'Slow and fast pointers' },
      { t: 'p', text: 'Move `slow` one step and `fast` two steps per turn. When `fast` reaches the end, `slow` is at the **middle**. If there is a **cycle**, `fast` eventually laps `slow` and they meet (Floyd\'s tortoise and hare). The gap closes by one each step, so they cannot skip over each other.' },
      { t: 'code', lang: 'js', title: 'cycle-and-middle.js', code: `function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function middleNode(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow; // second middle for even lengths
}`, notes: [{ line: 4, text: 'Check BOTH fast and fast.next before jumping two steps, else null.next crashes' }, { line: 7, text: 'Compare node identity (===), not values; two nodes can hold the same value' }, { line: 19, text: 'O(n) time, O(1) space; a Set of visited nodes would also detect cycles but costs O(n) memory' }] },
      { t: 'h3', text: 'Where does the cycle start?' },
      { t: 'p', text: 'After slow and fast meet, put one pointer back at the head and move **both one step** at a time: they meet at the first node of the cycle. Why: if the head is `a` steps before the cycle, then when they meet, fast has walked twice as far as slow, and the extra distance is a whole number of laps. That makes `a` steps from the head and `a` steps from the meeting point end at the same node.' },
      { t: 'code', lang: 'js', title: 'cycleStart.js', code: `function detectCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let p = head;
      while (p !== slow) {
        p = p.next;
        slow = slow.next;
      }
      return p;
    }
  }
  return null;
}
const nodes = [3, 2, 0, -4].map((val) => ({ val, next: null }));
nodes.forEach((n, i) => { n.next = nodes[i + 1] ?? null; });
nodes[3].next = nodes[1]; // tail points back to the node with value 2
console.log(detectCycle(nodes[0]).val);`, output: '2', notes: [{ line: 6, text: 'Phase 1: prove there is a cycle' }, { line: 8, text: 'Phase 2: equal speed from head and from the meeting point' }, { line: 15, text: 'fast fell off the end: no cycle' }] },
      { t: 'diagram', kind: 'graph', title: 'The list in the code: tail points back to 2', nodes: [
        { id: 'a', label: '3', x: 8, y: 50, tone: 'violet' }, { id: 'b', label: '2', x: 40, y: 50, tone: 'green' },
        { id: 'c', label: '0', x: 72, y: 15 }, { id: 'd', label: '-4', x: 72, y: 85 },
      ], edges: [{ from: 'a', to: 'b', directed: true }, { from: 'b', to: 'c', directed: true }, { from: 'c', to: 'd', directed: true }, { from: 'd', to: 'b', directed: true, label: 'back' }] },
      { t: 'h3', text: 'Dummy head: merge two sorted lists' },
      { t: 'p', text: 'Whenever the head itself might change (merge, remove node, partition), start with a fake **dummy** node and return `dummy.next`. It deletes all the "is this the first node?" special cases.' },
      { t: 'code', lang: 'js', title: 'mergeTwoLists.js', code: `function mergeTwoLists(a, b) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
  }
  tail.next = a ?? b; // attach whichever list still has nodes
  return dummy.next;
}`, notes: [{ line: 2, text: 'Dummy gives tail a place to start' }, { line: 5, text: '<= keeps the merge stable (equal items from list a come first)' }, { line: 9, text: 'At most one list has leftovers and it is already sorted, so link it in one go' }] },
      { t: 'h3', text: 'LRU cache: a hash map plus a doubly linked list' },
      { t: 'p', text: 'A **cache** keeps recent results close at hand. An **LRU (least recently used) cache** holds at most `capacity` items and, when full, throws out the one nobody has touched for the longest time. Interviewers want `get` and `put` both in `O(1)`. A **Map** finds a key at once. A **doubly linked list** (each node knows `prev` and `next`) keeps the order of use, and lets you unlink any node in `O(1)`.' },
      { t: 'diagram', kind: 'graph', title: 'The Map points straight into the list', nodes: [
        { id: 'm', label: 'Map: key to node', x: 50, y: 12, tone: 'amber' },
        { id: 'h', label: 'head (dummy)', x: 8, y: 70, tone: 'gray' }, { id: 'a', label: 'newest', x: 34, y: 70, tone: 'violet' },
        { id: 'b', label: 'oldest', x: 66, y: 70, tone: 'red' }, { id: 't', label: 'tail (dummy)', x: 92, y: 70, tone: 'gray' },
      ], edges: [{ from: 'm', to: 'a', directed: true }, { from: 'm', to: 'b', directed: true }, { from: 'h', to: 'a' }, { from: 'a', to: 'b' }, { from: 'b', to: 't' }], caption: 'The two dummy nodes mean there is never a "first node" or "last node" special case.' },
      { t: 'code', lang: 'js', title: 'lruCache.js', code: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // key -> node
    this.head = {};       // dummy: newest side
    this.tail = {};       // dummy: oldest side
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
  unlink(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }
  addFront(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }
  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this.unlink(node);
    this.addFront(node);
    return node.value;
  }
  put(key, value) {
    const old = this.map.get(key);
    if (old) this.unlink(old);
    const node = { key, value };
    this.map.set(key, node);
    this.addFront(node);
    if (this.map.size > this.capacity) {
      const lru = this.tail.prev;
      this.unlink(lru);
      this.map.delete(lru.key);
    }
  }
}
const cache = new LRUCache(2);
cache.put(1, 10);
cache.put(2, 20);
console.log(cache.get(1));
cache.put(3, 30);                 // evicts key 2
console.log(cache.get(2), cache.get(3));`, output: '10\n-1 30', notes: [{ line: 11, text: 'Removing a node needs both neighbours: that is why the list is doubly linked' }, { line: 23, text: 'A read counts as use, so move the node to the front' }, { line: 34, text: 'The node before the tail dummy is the least recently used' }, { line: 36, text: 'Each node stores its key so that the Map entry can be removed too' }] },
      { t: 'table', title: 'Dry run with capacity 2 (newest on the left)', head: ['Call', 'List after', 'Returns'], rows: [
        ['`put(1, 10)`', '1', '-'],
        ['`put(2, 20)`', '2, 1', '-'],
        ['`get(1)`', '1, 2', '10'],
        ['`put(3, 30)`', '3, 1 (2 evicted)', '-'],
        ['`get(2)`', '3, 1', '-1'],
        ['`get(3)`', '3, 1', '30'],
      ] },
      { t: 'callout', kind: 'tip', title: 'The short JavaScript version', text: 'A JavaScript `Map` remembers insertion order, so you can delete and re-set a key to mark it as newest, and evict `map.keys().next().value`. Mention it, but be ready to build the linked list: that is what the question is testing.' },
      { t: 'quiz', q: 'You are deleting a node and holding only a pointer to the node BEFORE it. Cost?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], answer: 1, why: 'prev.next = prev.next.next rewires one pointer. The expensive part of linked-list deletion is FINDING the node, not removing it.' },
      { t: 'h', text: 'Stacks and queues' },
      { t: 'p', text: 'These two are rules about **which item comes out next**. A **stack** is a pile of plates: you add and remove at the top, so the last one in is the first out (**LIFO**). A **queue** is a line at a ticket counter: you join at the back and leave from the front, so first in, first out (**FIFO**).' },
      { t: 'diagram', kind: 'cells', title: 'Add A, B, C, then remove one', rows: [
        { label: 'stack', cells: ['A', 'B', 'C'], highlight: [2], pointers: [{ index: 2, label: 'C leaves' }] },
        { label: 'queue', cells: ['A', 'B', 'C'], highlight: [0], pointers: [{ index: 0, label: 'A leaves' }] },
      ] },
      { t: 'cards', items: [
        { title: 'Stack operations', text: '`push` (add), `pop` (remove top), `peek` (look at top). All O(1). A JS array with `push` and `pop` is a ready-made stack.' },
        { title: 'Queue operations', text: '`enqueue` (join), `dequeue` (leave). Should be O(1). `array.shift()` is O(n), so move a head index or use a linked list.' },
        { title: 'Deque', text: 'A double-ended queue (say "deck"): add and remove at both ends. Used for sliding-window maximum below.' },
      ] },
      { t: 'code', lang: 'js', title: 'queue.js', code: `class Queue {
  items = [];
  head = 0;
  enqueue(x) { this.items.push(x); }
  dequeue() {
    if (this.head === this.items.length) return undefined;
    const x = this.items[this.head++];
    if (this.head * 2 > this.items.length) { // reclaim used space
      this.items = this.items.slice(this.head);
      this.head = 0;
    }
    return x;
  }
  get size() { return this.items.length - this.head; }
}
const q = new Queue();
q.enqueue('A'); q.enqueue('B'); q.enqueue('C');
console.log(q.dequeue(), q.dequeue(), q.size);`, output: 'A B 1', notes: [{ line: 7, text: 'Move the head forward instead of shifting every item' }, { line: 8, text: 'Cleaning up only now and then keeps dequeue O(1) on average' }] },
      { t: 'diagram', kind: 'cells', title: 'Dry run of isValid("{[]}"): the stack after each character', rows: [
        { label: 'read {', cells: ['{'] },
        { label: 'read [', cells: ['{', '['], highlight: [1] },
        { label: 'read ] pops [', cells: ['{'] },
        { label: 'read } pops {', cells: ['empty'] },
      ], caption: 'Stack empty at the end means every bracket was matched.' },
      { t: 'code', lang: 'js', title: 'validParentheses.js', code: `function isValid(s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}
console.log(isValid('{[()]}'), isValid('(]'), isValid('(('));`, output: 'true false false', notes: [{ line: 5, text: 'Closing bracket: it must match the MOST RECENT unclosed opener, exactly what a stack gives' }, { line: 6, text: 'pop() on an empty stack returns undefined which will not match → false, no crash' }, { line: 11, text: 'Leftover openers like "((" mean unbalanced' }] },
      { t: 'callout', kind: 'tip', title: 'When is it a stack problem?', text: 'Anything with **nesting** or "most recent unresolved thing": brackets, undo, expression evaluation, depth-first search without recursion (graphs lecture), decode string `3[a2[c]]`, browser back button. If the current item must be matched with the latest pending one, reach for a stack.' },
      { t: 'h3', text: 'Min Stack: the minimum in O(1)' },
      { t: 'code', lang: 'js', title: 'minStack.js', code: `class MinStack {
  items = []; // [value, smallest value up to here]
  push(x) {
    const min = this.items.length ? Math.min(x, this.getMin()) : x;
    this.items.push([x, min]);
  }
  pop() { return this.items.pop()?.[0]; }
  top() { return this.items.at(-1)?.[0]; }
  getMin() { return this.items.at(-1)?.[1]; }
}
const s = new MinStack();
s.push(5); s.push(2); s.push(7);
console.log(s.getMin(), s.top());
s.pop(); s.pop();
console.log(s.getMin());`, output: '2 7\n5', notes: [{ line: 4, text: 'Each level remembers the minimum of everything below it' }, { line: 9, text: 'No scanning: popping automatically brings back the older minimum' }] },
      { t: 'h', text: 'The monotonic stack' },
      { t: 'p', text: 'Question: for each day, how many days until a **warmer** temperature? Brute force: for each day scan right, `O(n²)`. Better: keep a stack of days still **waiting** for a warmer day. Their temperatures are always in decreasing order from bottom to top (that is the "monotonic" part). When a new, warmer day arrives, it answers every waiting colder day on top of the stack.' },
      { t: 'hand', text: 'The stack is a **waiting room**. Each day walks in and first checks who is waiting: "Am I warmer than you? Then your wait is over." It sends those people out, then sits down to wait itself. Nobody enters or leaves twice, which is why it stays fast.' },
      { t: 'diagram', kind: 'cells', title: 'temps = [73, 74, 75, 71, 69, 72, 76, 73]: processing i = 5 (72)', rows: [
        { label: 'temps', cells: [73, 74, 75, 71, 69, 72, 76, 73], highlight: [5], pointers: [{ index: 5, label: 'i' }] },
        { label: 'stack BEFORE (temps)', cells: [75, 71, 69], highlight: [2] },
        { label: 'pop 69 (ans[4]=1), pop 71 (ans[3]=2)', cells: [75], highlight: [0] },
        { label: 'push 72', cells: [75, 72], highlight: [1] },
      ], caption: '72 is warmer than 69 and 71, so both get their answer (distance in days). 75 is not warmer, so the popping stops and 72 joins the waiting line.' },
      { t: 'code', lang: 'js', title: 'dailyTemperatures.js', code: `function dailyTemperatures(temps) {
  const answer = new Array(temps.length).fill(0);
  const stack = []; // indices of days still waiting for a warmer day
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop();
      answer[prev] = i - prev;
    }
    stack.push(i);
  }
  return answer;
}
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));`, output: '[1, 1, 4, 2, 1, 1, 0, 0]', notes: [{ line: 3, text: 'Store INDICES, not values: you need the position to compute the distance' }, { line: 5, text: 'Current day resolves every colder day on top of the stack' }, { line: 6, text: 'Each index is pushed once and popped once → O(n) total even with the inner while' }, { line: 2, text: 'Days left in the stack at the end never find a warmer day, so they keep 0' }] },
      { t: 'table', title: 'Monotonic stack variants', head: ['You want', 'Stack keeps', 'Pop while', 'Classic problems'], rows: [
        ['Next greater element', 'decreasing values', '`cur > top`', 'Daily Temperatures, Next Greater Element'],
        ['Next smaller element', 'increasing values', '`cur < top`', 'Final Prices With a Discount, Remove K Digits'],
        ['Largest rectangle', 'increasing heights', '`cur < top`', 'Largest Rectangle in Histogram, Maximal Rectangle'],
        ['Trapping water (alt.)', 'decreasing heights', '`cur > top`', 'Trapping Rain Water'],
      ] },
      { t: 'h3', text: 'Largest rectangle in a histogram' },
      { t: 'p', text: 'Bars of width 1 stand side by side; find the largest rectangle that fits inside them. Keep a stack of indices with **increasing** heights. When a shorter bar arrives, each taller bar being popped has just found its right limit, and the bar left under it in the stack is its left limit.' },
      { t: 'code', lang: 'js', title: 'largestRectangle.js', code: `function largestRectangle(heights) {
  const stack = []; // indices, heights increasing
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (stack.length && heights[stack.at(-1)] >= h) {
      const height = heights[stack.pop()];
      const left = stack.length ? stack.at(-1) + 1 : 0;
      best = Math.max(best, height * (i - left));
    }
    stack.push(i);
  }
  return best;
}
console.log(largestRectangle([2, 1, 5, 6, 2, 3]), largestRectangle([2, 4]));`, output: '10 4', notes: [{ line: 5, text: 'A final imaginary bar of height 0 flushes everything left in the stack' }, { line: 8, text: 'The rectangle of this height reaches back to just after the next shorter bar' }, { line: 9, text: 'Width runs from left up to i - 1. O(n)' }] },
      { t: 'diagram', kind: 'cells', title: 'heights = [2, 1, 5, 6, 2, 3]', rows: [
        { label: 'index', cells: [0, 1, 2, 3, 4, 5] },
        { label: 'height', cells: [2, 1, 5, 6, 2, 3], highlight: [2, 3] },
      ], caption: 'The best rectangle uses bars 2 and 3 at height 5: 5 x 2 = 10. It is measured when the bar of height 2 at index 4 pops them.' },
      { t: 'h3', text: 'Sliding window maximum with a deque' },
      { t: 'p', text: 'Report the largest value in every window of size `k`. Keep a deque of **indices** whose values are decreasing. A new value removes all smaller ones from the back (they can never be the maximum again), and the front is dropped once it slides out of the window.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [1, 3, -1, -3, 5], k = 3: deque (shown as values)', rows: [
        { label: 'i=0', cells: [1] },
        { label: 'i=1', cells: [3], highlight: [0] },
        { label: 'i=2: max 3', cells: [3, -1], highlight: [0] },
        { label: 'i=3: max 3', cells: [3, -1, -3], highlight: [0] },
        { label: 'i=4: max 5', cells: [5], highlight: [0] },
      ], caption: 'The front of the deque is always the maximum of the current window.' },
      { t: 'code', lang: 'js', title: 'maxSlidingWindow.js', code: `function maxSlidingWindow(nums, k) {
  const dq = []; // indices; their values decrease
  let head = 0;  // front of the deque
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (dq[head] <= i - k) head++;           // slid out of the window
    if (i >= k - 1) out.push(nums[dq[head]]);
  }
  return out;
}
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));`, output: '[3, 3, 5, 5, 6, 7]', notes: [{ line: 7, text: 'Smaller, older values are useless once a bigger one arrives' }, { line: 10, text: 'A head index gives an O(1) removal from the front' }, { line: 11, text: 'Every index enters and leaves once: O(n)' }] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes', text: '(1) Losing the tail of a list because `next` was not saved. (2) Not handling empty list / single node. (3) Using `array.shift()` as a queue in a hot loop (O(n) each). (4) In monotonic stack, popping with `>=` vs `>` incorrectly when duplicates matter. (5) Forgetting to return `dummy.next`.' },
      { t: 'quiz', q: 'Why is the monotonic stack solution O(n) even though there is a while loop inside the for loop?', options: ['The while loop never runs', 'Each element is pushed once and popped at most once', 'Stacks are always O(1)', 'The array is sorted'], answer: 1, why: 'Total pops cannot exceed total pushes (n). So the combined work of all while-loop iterations is at most n, not n per element.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `removeNthFromEnd(head, n)` with a dummy node: move `fast` ahead by `n` nodes, then move both until `fast.next` is null, and skip `slow.next`. Correct result: removing the 2nd from the end of `1,2,3,4,5` gives `1,2,3,5`, and removing the 1st from a one-node list gives an empty list.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Implement a Queue using two Stacks.', a: 'Push goes to `inStack`. For pop/peek, if `outStack` is empty, move everything from `inStack` to `outStack` (reverses order); pop from `outStack`. Each element moves at most once, so operations are O(1) amortized.' },
        { q: 'Min Stack: push/pop/top/getMin all in O(1).', a: 'Store pairs `[value, minSoFar]` or keep a second stack of minimums. Each push computes `min(value, previous min)`.' },
        { q: 'Remove the N-th node from the end.', a: 'Dummy head + two pointers: advance `fast` n+1 steps, then move both until `fast` is null; `slow.next = slow.next.next`. One pass, O(1) space.' },
        { q: 'Find the start of the cycle in a linked list.', a: 'After slow and fast meet, reset one pointer to head; move both one step at a time; they meet again at the cycle start (follows from the distance equations in Floyd\'s algorithm).' },
        { q: 'Interview: LRU Cache design?', a: 'An LRU (least recently used) cache holds a fixed number of items and drops the one untouched for longest. Use a hash map from key to node + a doubly linked list (each node has next and previous) ordered by recency. get/put move the node to the front in O(1); evict from the tail. Classic combination of two structures.' },
      ] },
      { t: 'keypoints', items: ['Linked list: O(1) splice at a known node, O(n) access; arrays are the opposite.', 'Reverse with prev / cur / saved next. Always save next first.', 'Slow/fast pointers find the middle and detect cycles in O(1) space.', 'Use a dummy head whenever the head can change; return dummy.next.', 'Stack = latest unresolved item (brackets, nesting); queue = FIFO, avoid shift() for performance.', 'Monotonic stack finds next greater/smaller in O(n) because each element is pushed and popped once.'] },
    ],
  },
  {
    id: 'sorting-greedy-intervals', title: 'Sorting, greedy & intervals', minutes: 33, part: 'Part 4 · Sorting & trees',
    summary: 'How merge sort and quicksort really work, what stability means, and how "sort first, then be greedy" cracks interval problems.',
    blocks: [
      { t: 'h', text: 'Why learn sorting when sort() exists?' },
      { t: 'p', text: 'In real code you will almost always call the built-in sort. You still learn the algorithms because (1) interviewers ask, (2) merge sort and quicksort teach **divide and conquer**, which shows up everywhere, and (3) knowing *which* property you need (stable? in-place? worst-case guaranteed?) lets you choose well.' },
      { t: 'p', text: 'Start with the simple methods. **Bubble sort** swaps neighbours that are in the wrong order, again and again. **Selection sort** picks the smallest remaining item and puts it next. **Insertion sort** is how you sort playing cards in your hand: take the next card and slide it left into place.' },
      { t: 'diagram', kind: 'cells', title: 'Insertion sort on [5, 2, 4, 1] (highlighted = sorted part)', rows: [
        { label: 'start', cells: [5, 2, 4, 1], highlight: [0] },
        { label: 'insert 2', cells: [2, 5, 4, 1], highlight: [0, 1] },
        { label: 'insert 4', cells: [2, 4, 5, 1], highlight: [0, 1, 2] },
        { label: 'insert 1', cells: [1, 2, 4, 5], highlight: [0, 1, 2, 3] },
      ] },
      { t: 'code', lang: 'js', title: 'insertionSort.js', code: `function insertionSort(a) {
  for (let i = 1; i < a.length; i++) {
    const card = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > card) {
      a[j + 1] = a[j]; // shift the bigger item right
      j--;
    }
    a[j + 1] = card;
  }
  return a;
}
console.log(insertionSort([5, 2, 4, 1]));`, output: '[1, 2, 4, 5]', notes: [{ line: 5, text: 'On sorted input this loop never runs, giving the O(n) best case' }, { line: 9, text: 'Drop the card into the gap' }] },
      { t: 'codetabs', tabs: [
        { label: 'Bubble sort', lang: 'js', code: `function bubbleSort(a) {
  for (let end = a.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }
  return a;
}
console.log(bubbleSort([5, 2, 4, 1]));`, output: '[1, 2, 4, 5]', notes: [{ line: 2, text: 'After each round the largest remaining value has bubbled to position end' }, { line: 10, text: 'This early exit gives O(n) on sorted input' }] },
        { label: 'Selection sort', lang: 'js', code: `function selectionSort(a) {
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[min]) min = j;
    }
    [a[i], a[min]] = [a[min], a[i]];
  }
  return a;
}
console.log(selectionSort([5, 2, 4, 1]));`, output: '[1, 2, 4, 5]', notes: [{ line: 5, text: 'Find the smallest of what is left' }, { line: 7, text: 'At most n - 1 swaps, but always O(n²) comparisons. The long swap can reorder equal items, so it is not stable' }] },
      ] },
      { t: 'table', title: 'Sorting algorithms at a glance', head: ['Algorithm', 'Average / worst time', 'Extra space, stable?', 'Remember it as'], rows: [
        ['Bubble', '`O(n²)` / `O(n²)`', '`O(1)`, stable', 'swap neighbours; teaching only'],
        ['Selection', '`O(n²)` / `O(n²)`', '`O(1)`, not stable', 'pick the minimum each round'],
        ['Insertion', '`O(n²)` / `O(n²)`', '`O(1)`, stable', 'great for tiny or nearly sorted input'],
        ['**Merge**', '`O(n log n)` / `O(n log n)`', '`O(n)`, **stable**', 'split, sort halves, merge'],
        ['**Quick**', '`O(n log n)` / `O(n²)`', '`O(log n)` average, not stable', 'partition around a pivot'],
        ['Heap', '`O(n log n)` / `O(n log n)`', '`O(1)`, not stable', 'repeatedly take the largest (heaps lecture)'],
        ['Counting', '`O(n + k)` / `O(n + k)`', '`O(n + k)`, stable', 'tally small integers (k = value range)'],
      ] },
      { t: 'p', text: '**Stable** means that items with equal keys keep their original order. There is more on that below.' },
      { t: 'callout', kind: 'remember', title: 'Lower bound', text: 'Any algorithm that sorts only by **comparing** elements needs `Ω(n log n)` comparisons in the worst case. Counting/radix sort beat it only by using extra knowledge about the keys (small integer range).' },
      { t: 'h', text: 'Merge sort: divide, conquer, combine' },
      { t: 'p', text: 'Split the array in half, sort each half recursively, then **merge** the two sorted halves (the two-pointer merge from earlier). A one-element array is already sorted: that is the base case.' },
      { t: 'diagram', kind: 'tree', title: 'Merge sort on [5, 2, 4, 1]: split down, merge up', root: { label: '[5,2,4,1]', sub: 'merged → [1,2,4,5]', tone: 'violet', children: [
        { label: '[5,2]', sub: 'merged → [2,5]', tone: 'cyan', children: [{ label: '[5]' }, { label: '[2]' }] },
        { label: '[4,1]', sub: 'merged → [1,4]', tone: 'cyan', children: [{ label: '[4]' }, { label: '[1]' }] },
      ] }, caption: 'log₂(n) levels, and every level does O(n) merge work in total → O(n log n), every time (best = worst).' },
      { t: 'hand', text: 'Where does `n log n` come from? Look at one row of the splitting tree: together the pieces in a row hold all n items, so merging a whole row costs about n. Halving gives about log n rows. Cost per row times number of rows.' },
      { t: 'diagram', kind: 'cells', title: 'Merging [2, 5] and [1, 4]', rows: [
        { label: 'take 1 (right)', cells: [1], highlight: [0] },
        { label: 'take 2 (left)', cells: [1, 2], highlight: [1] },
        { label: 'take 4 (right)', cells: [1, 2, 4], highlight: [2] },
        { label: 'copy rest: 5', cells: [1, 2, 4, 5], highlight: [3] },
      ], caption: 'Compare only the front item of each half and take the smaller one.' },
      { t: 'code', lang: 'js', title: 'mergeSort.js', code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = arr.length >> 1;
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) out.push(left[i++]); // <= keeps it stable
    else out.push(right[j++]);
  }
  while (i < left.length) out.push(left[i++]);
  while (j < right.length) out.push(right[j++]);
  return out;
}
console.log(mergeSort([5, 2, 4, 1, 9, 3]));`, output: '[1, 2, 3, 4, 5, 9]', notes: [{ line: 2, text: 'Base case: 0 or 1 elements are sorted by definition' }, { line: 13, text: 'On ties take from LEFT first. Equal elements keep their original order = stable' }, { line: 16, text: 'Only one of these two loops runs: copy the leftover tail' }] },
      { t: 'h', text: 'Quicksort: partition around a pivot' },
      { t: 'p', text: 'Pick a **pivot**, rearrange so everything smaller is on its left and everything larger on its right (the pivot is now in its final position), then sort the two sides recursively. No extra array needed, and it is usually the fastest in practice thanks to cache-friendly in-place work.' },
      { t: 'diagram', kind: 'cells', title: 'Lomuto partition of [7, 2, 9, 4, 3], pivot = last (3)', rows: [
        { label: 'start (i=0)', cells: [7, 2, 9, 4, 3], pointers: [{ index: 0, label: 'i' }, { index: 4, label: 'pivot' }] },
        { label: 'j=1: 2 < 3 → swap a[i], a[j]; i=1', cells: [2, 7, 9, 4, 3], highlight: [0], pointers: [{ index: 1, label: 'i' }, { index: 4, label: 'pivot' }] },
        { label: 'j=2,3: 9 and 4 are not < 3', cells: [2, 7, 9, 4, 3], pointers: [{ index: 1, label: 'i' }, { index: 4, label: 'pivot' }] },
        { label: 'finish: swap pivot into a[i]', cells: [2, 3, 9, 4, 7], highlight: [1], pointers: [{ index: 1, label: 'pivot is home' }] },
      ], caption: 'Left of index 1: {2} (< 3). Right: {9, 4, 7} (>= 3). Now recurse on both sides.' },
      { t: 'hand', text: 'Quicksort does not sort anything big in one go. It asks one question of every item: "smaller than the pivot, or not?" `i` marks where the next small item should go. At the end the pivot steps in between the two groups, and it never has to move again.' },
      { t: 'code', lang: 'js', title: 'quickSort.js', code: `function quickSort(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return a;
  const p = partition(a, lo, hi);
  quickSort(a, lo, p - 1);
  quickSort(a, p + 1, hi);
  return a;
}

function partition(a, lo, hi) {
  const r = lo + Math.floor(Math.random() * (hi - lo + 1)); // random pivot
  [a[r], a[hi]] = [a[hi], a[r]];
  const pivot = a[hi];
  let i = lo; // boundary of the "< pivot" zone
  for (let j = lo; j < hi; j++) {
    if (a[j] < pivot) {
      [a[i], a[j]] = [a[j], a[i]];
      i++;
    }
  }
  [a[i], a[hi]] = [a[hi], a[i]];
  return i;
}
console.log(quickSort([7, 2, 9, 4, 3, 8, 1]));`, output: '[1, 2, 3, 4, 7, 8, 9]', notes: [{ line: 10, text: 'Random pivot makes the O(n²) worst case (already-sorted input with a last-element pivot) astronomically unlikely' }, { line: 13, text: 'Invariant: a[lo..i-1] are all < pivot' }, { line: 21, text: 'Drop the pivot into its final sorted position and return its index' }] },
      { t: 'callout', kind: 'interview', title: 'Quick vs Merge', text: 'Quicksort: in place, fast in practice, but `O(n²)` worst case and **not stable**. Merge sort: guaranteed `O(n log n)`, stable, but needs `O(n)` extra space. For linked lists merge sort is the natural choice (no random access needed). Quickselect (partition only one side) finds the k-th smallest in `O(n)` average. Note: the partition used in `quickSort.js` slows to `O(n²)` when most values are equal; a three-way partition (less, equal, greater) fixes that.' },
      { t: 'h3', text: 'Quickselect: the k-th smallest without sorting' },
      { t: 'p', text: 'After one partition the pivot is in its final position `p`. If you want position `k`, only **one side** can contain it, so ignore the other. The work is about `n + n/2 + n/4 + ...`, which is `O(n)` on average.' },
      { t: 'code', lang: 'js', title: 'quickSelect.js', code: `// uses partition() from quickSort.js
function kthSmallest(nums, k) {   // k = 1 means the smallest
  const a = [...nums];
  let lo = 0, hi = a.length - 1;
  const target = k - 1;
  while (lo < hi) {
    const p = partition(a, lo, hi);
    if (p === target) break;
    if (p < target) lo = p + 1;
    else hi = p - 1;
  }
  return a[target];
}
console.log(kthSmallest([7, 2, 9, 4, 3], 2), kthSmallest([7, 2, 9, 4, 3], 5));`, output: '3 9', notes: [{ line: 7, text: 'Same partition step as quicksort' }, { line: 9, text: 'Keep only the side that holds the wanted index. For the k-th LARGEST, use target = n - k' }] },
      { t: 'h3', text: 'Heap sort: sort in place with a max-heap' },
      { t: 'p', text: 'A **max-heap** is an array arranged so that every parent at index `i` is at least as big as its children at `2i + 1` and `2i + 2` (the heaps lecture explains it fully). So the biggest value is at index 0. Heap sort arranges the array as a heap, then repeatedly swaps the biggest value to the end and repairs the smaller heap in front of it.' },
      { t: 'code', lang: 'js', title: 'heapSort.js', code: `function siftDown(a, i, size) {
  while (true) {
    let big = i;
    const l = 2 * i + 1, r = l + 1;
    if (l < size && a[l] > a[big]) big = l;
    if (r < size && a[r] > a[big]) big = r;
    if (big === i) return;
    [a[i], a[big]] = [a[big], a[i]];
    i = big;
  }
}
function heapSort(a) {
  for (let i = (a.length >> 1) - 1; i >= 0; i--) siftDown(a, i, a.length);
  for (let end = a.length - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    siftDown(a, 0, end);
  }
  return a;
}
console.log(heapSort([5, 2, 9, 1, 7]));`, output: '[1, 2, 5, 7, 9]', notes: [{ line: 7, text: 'The item is bigger than both children: the heap rule holds' }, { line: 13, text: 'Build the max-heap from the last parent backwards: O(n)' }, { line: 15, text: 'Move the maximum to its final place' }, { line: 16, text: 'The heap is now one smaller. n repairs of O(log n) each' }] },
      { t: 'diagram', kind: 'cells', title: 'heapSort([5, 2, 9, 1, 7]); highlighted = finished', rows: [
        { label: 'after building the max-heap', cells: [9, 7, 5, 1, 2] },
        { label: '9 to the end, repair', cells: [7, 2, 5, 1, 9], highlight: [4] },
        { label: '7 to the end, repair', cells: [5, 2, 1, 7, 9], highlight: [3, 4] },
        { label: '5 to the end, repair', cells: [2, 1, 5, 7, 9], highlight: [2, 3, 4] },
        { label: '2 to the end', cells: [1, 2, 5, 7, 9], highlight: [0, 1, 2, 3, 4] },
      ] },
      { t: 'h3', text: 'Counting sort and radix sort: sorting without comparing' },
      { t: 'p', text: 'If the keys are small whole numbers, **count** how many of each there are and compute where each group must start. No two items are ever compared.' },
      { t: 'code', lang: 'js', title: 'countingAndRadix.js', code: `// stable sort of non-negative integers by key(x), keys 0..k-1
function countingSort(a, k, key = (x) => x) {
  const count = new Array(k).fill(0);
  for (const x of a) count[key(x)]++;

  let start = 0;
  for (let v = 0; v < k; v++) {
    const c = count[v];
    count[v] = start;     // first output index for this key
    start += c;
  }
  const out = new Array(a.length);
  for (const x of a) out[count[key(x)]++] = x;
  return out;
}

function radixSort(a) {
  const max = Math.max(0, ...a);
  for (let place = 1; place <= max; place *= 10) {
    a = countingSort(a, 10, (x) => Math.floor(x / place) % 10);
  }
  return a;
}
console.log(countingSort([4, 1, 3, 1, 4, 0], 5));
console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66]));`, output: '[0, 1, 1, 3, 4, 4]\n[2, 24, 45, 66, 75, 90, 170, 802]', notes: [{ line: 4, text: 'Tally each key' }, { line: 9, text: 'Turn tallies into starting positions (a prefix sum)' }, { line: 13, text: 'Reading in original order keeps equal keys in order: stable' }, { line: 19, text: 'Radix sort: one stable pass per digit, lowest digit first' }] },
      { t: 'table', title: 'Dry run: countingSort([4, 1, 3, 1, 4, 0], 5)', head: ['key v', '0', '1', '2', '3', '4'], rows: [
        ['how many', '1', '2', '0', '1', '2'],
        ['starts at index', '0', '1', '3', '3', '4'],
      ] },
      { t: 'h3', text: 'Three groups in one pass: the Dutch national flag' },
      { t: 'p', text: '*Sort Colors:* the array holds only 0, 1 and 2. Keep three zones: zeroes before `lo`, ones between `lo` and `mid`, twos after `hi`. The unknown part is `mid..hi`. This is also the **three-way partition** that rescues quicksort from many equal values.' },
      { t: 'code', lang: 'js', title: 'sortColors.js', code: `function sortColors(a) {
  let lo = 0, mid = 0, hi = a.length - 1;
  while (mid <= hi) {
    if (a[mid] === 0) {
      [a[lo], a[mid]] = [a[mid], a[lo]];
      lo++;
      mid++;
    } else if (a[mid] === 1) {
      mid++;
    } else {
      [a[mid], a[hi]] = [a[hi], a[mid]];
      hi--;
    }
  }
  return a;
}
console.log(sortColors([2, 0, 2, 1, 1, 0]));`, output: '[0, 0, 1, 1, 2, 2]', notes: [{ line: 3, text: 'Stop when no unknown item is left' }, { line: 7, text: 'What came from lo is a 1 (or mid itself), so it is safe to move on' }, { line: 12, text: 'Do NOT advance mid: the value from hi has not been looked at yet' }] },
      { t: 'h3', text: 'Stability and custom comparators' },
      { t: 'p', text: 'A sort is **stable** if equal keys keep their original relative order. It matters when sorting by several fields: sort by name, then stable-sort by city, and each city stays alphabetical. JavaScript\'s `Array.prototype.sort` is guaranteed stable since ES2019 (V8 uses TimSort). Java sorts primitives with dual-pivot quicksort and objects with TimSort (stable).' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `const students = [
  { name: 'Asha', marks: 90 },
  { name: 'Ravi', marks: 85 },
  { name: 'Meera', marks: 90 },
];
// marks descending; ties keep original order because sort is stable
students.sort((a, b) => b.marks - a.marks);
console.log(students.map((s) => s.name).join(', '));
// multi-key: marks desc, then name A-Z
students.sort((a, b) => b.marks - a.marks || a.name.localeCompare(b.name));`, output: 'Asha, Meera, Ravi', notes: [{ line: 7, text: 'Comparator returns negative (a first), 0 (tie), positive (b first)' }, { line: 10, text: '|| falls to the next key only when the first compares equal (0)' }] },
        { label: 'Java', lang: 'java', code: `students.sort(Comparator
    .comparingInt((Student s) -> s.marks).reversed()
    .thenComparing(s -> s.name));` },
        { label: 'Python', lang: 'python', code: `students.sort(key=lambda s: (-s["marks"], s["name"]))` },
      ] },
      { t: 'quiz', q: 'Which statement about quicksort is correct?', options: ['Always O(n log n)', 'Stable by default', 'Worst case O(n²) with a bad pivot, but average O(n log n)', 'Needs O(n) extra space like merge sort'], answer: 2, why: 'A bad pivot (always the min or max) gives unbalanced splits and n levels, so O(n²). Random or median-of-three pivots make that rare. Recursion uses O(log n) stack on average.' },
      { t: 'h', text: 'Greedy: take the best local choice, never look back' },
      { t: 'p', text: 'A **greedy** algorithm builds the answer step by step, always taking what looks best right now, and never reconsiders. It is fast (usually a sort plus one pass) but it is only correct when the problem has the **greedy-choice property**: a locally optimal choice can always be extended to a global optimum. The usual proof is an **exchange argument**: "if an optimal solution did something else, swapping to my choice does not make it worse".' },
      { t: 'analogy', title: 'Think of it like this', text: 'You need to give change for 87 rupees with notes and coins of 50/20/10/5/2/1: take the biggest one first. That is greedy, and it works for INR. But if the coins are {1, 3, 4} and the amount is 6, greedy gives 4+1+1 (3 coins) while 3+3 (2 coins) is better. So never trust greedy without a proof; that is where DP comes in.' },
      { t: 'code', lang: 'js', title: 'jumpGame.js', code: `// Can you reach the last index? nums[i] = max jump length from i
function canJump(nums) {
  let reach = 0; // farthest index reachable so far
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false; // stuck: i is unreachable
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}
console.log(canJump([2, 3, 1, 1, 4]), canJump([3, 2, 1, 0, 4]));`, output: 'true false', notes: [{ line: 5, text: 'If the farthest reachable index is behind us, no path can continue' }, { line: 6, text: 'Greedy choice: we do not care HOW we got to i, only the best reach so far. O(n) time, O(1) space' }] },
      { t: 'h', text: 'Intervals: sort first, then sweep' },
      { t: 'p', text: 'Interval problems (meetings, bookings, ranges) become easy once the intervals are **sorted by start time** (or sometimes by end time): overlaps can then only happen between *neighbours*.' },
      { t: 'diagram', kind: 'cells', title: 'Merge Intervals: [[1,3],[2,6],[8,10],[15,18]]', rows: [
        { label: 'sorted', cells: ['[1,3]', '[2,6]', '[8,10]', '[15,18]'] },
        { label: '[2,6] overlaps (2 <= 3): extend end to max(3,6)', cells: ['[1,6]', '—', '[8,10]', '[15,18]'], highlight: [0] },
        { label: '[8,10] starts after 6: new interval', cells: ['[1,6]', '[8,10]', '[15,18]'], highlight: [1] },
        { label: 'result', cells: ['[1,6]', '[8,10]', '[15,18]'], highlight: [0, 1, 2] },
      ] },
      { t: 'code', lang: 'js', title: 'mergeIntervals.js', code: `function merge(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (!last || last[1] < start) {
      merged.push([start, end]);          // gap: new interval
    } else {
      last[1] = Math.max(last[1], end);   // overlap: extend
    }
  }
  return merged;
}
console.log(merge([[1, 3], [2, 6], [8, 10], [15, 18]]));`, output: '[[1,6],[8,10],[15,18]]', notes: [{ line: 2, text: 'Copy before sorting so we do not mutate the caller\'s array' }, { line: 6, text: 'Strict < means [1,4] and [4,5] DO merge (they touch). Ask the interviewer which they want' }, { line: 9, text: 'Use max: the new interval may be fully inside the last one, e.g. [1,10] then [2,3]' }] },
      { t: 'h3', text: 'Minimum rooms & non-overlapping intervals' },
      { t: 'codetabs', tabs: [
        { label: 'Meeting Rooms II', lang: 'js', code: `function minMeetingRooms(intervals) {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);
  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let rooms = 0;
  let e = 0; // earliest meeting that finishes
  for (const s of starts) {
    if (s >= ends[e]) e++; // that room is free, reuse it
    else rooms++;          // everyone busy: open a new room
  }
  return rooms;
}
console.log(minMeetingRooms([[0, 30], [5, 10], [15, 20]]));`, output: '2', notes: [{ line: 2, text: 'Sort starts and ends SEPARATELY: we only care how many are active, not which meeting is which' }, { line: 7, text: 'A meeting ending exactly when another starts frees the room (>=)' }] },
        { label: 'Erase overlaps', lang: 'js', code: `// minimum intervals to remove so the rest do not overlap
function eraseOverlapIntervals(intervals) {
  const byEnd = [...intervals].sort((a, b) => a[1] - b[1]);
  let kept = 0;
  let lastEnd = -Infinity;
  for (const [s, e] of byEnd) {
    if (s >= lastEnd) { kept++; lastEnd = e; }
  }
  return intervals.length - kept;
}
console.log(eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]));`, output: '1', notes: [{ line: 3, text: 'Greedy: finishing earliest leaves the most room for later intervals. Sorting by START would be wrong here' }, { line: 7, text: 'Take it if it does not clash with the last kept one' }] },
      ] },
      { t: 'callout', kind: 'mistake', title: 'Pitfalls', text: '(1) `arr.sort()` without comparator on numbers. (2) Sorting by start when the greedy needs end (activity selection). (3) Mutating input intervals. (4) Assuming greedy works because a few examples pass; try the coin-change counterexample {1,3,4} first. (5) Treating touching intervals inconsistently (`<` vs `<=`).' },
      { t: 'hand', text: 'When greedy looks tempting, ask yourself: "Can I build a counter-example?" Only write the greedy solution if you cannot find one in 2 minutes; otherwise think DP.' },
      { t: 'quiz', q: 'Activity selection (max number of non-overlapping meetings): which sort order makes the greedy correct?', options: ['By start time ascending', 'By duration ascending', 'By end time ascending', 'Random'], answer: 2, why: 'Choosing the meeting that ends earliest leaves the largest remaining window. Start-time and duration orders both have simple counter-examples.' },
      { t: 'table', title: 'What the built-in sort really does', head: ['Language', 'Algorithm', 'Stable?'], rows: [
        ['JavaScript (V8)', 'TimSort: merge sort that uses already-sorted runs', 'yes (required since ES2019)'],
        ['Python `sorted` / `list.sort`', 'TimSort family (Powersort merge order since 3.11)', 'yes'],
        ['Java objects', 'TimSort', 'yes'],
        ['Java primitive arrays', 'dual-pivot quicksort', 'does not matter for plain values'],
        ['C++ `std::sort`', 'introsort (quicksort, falls back to heap sort)', 'no; use `std::stable_sort`'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Solve *Assign Cookies* greedily: each child needs a cookie of at least size `greed[i]`, one cookie per child. Sort both lists and give each cookie, smallest first, to the least demanding unserved child if it is big enough. Correct result: greed `[1,2,3]` with cookies `[1,1]` serves 1 child; greed `[1,2]` with cookies `[1,2,3]` serves 2.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Sort Colors (0,1,2) in one pass, O(1) space.', a: 'Dutch national flag: pointers `lo`, `mid`, `hi`. If 0 swap with lo and advance both; if 1 advance mid; if 2 swap with hi and decrement hi (do NOT advance mid, the swapped value is unchecked).' },
        { q: 'Insert Interval into a sorted non-overlapping list.', a: 'Three phases: copy intervals ending before the new one starts; merge all that overlap by taking min start / max end; copy the rest. O(n).' },
        { q: 'Task Scheduler / Gas Station / Assign Cookies / Partition Labels (greedy classics).', a: 'Each has a simple local rule: most frequent task first; reset the start when tank goes negative; give the smallest sufficient cookie to the least greedy child; extend a partition to the last occurrence of every letter seen.' },
        { q: 'Interview: Why is merge sort preferred for linked lists and quicksort for arrays?', a: 'Merge needs sequential access only and merges lists in O(1) extra space; quicksort relies on O(1) random access for in-place partitioning and cache locality.' },
        { q: 'Interview: Counting sort works in O(n + k): when is it a bad idea?', a: 'When the key range k is huge compared with n (e.g. sorting 100 numbers up to 10⁹); memory and time become dominated by k.' },
      ] },
      { t: 'keypoints', items: ['Know the table: merge `O(n log n)` stable `O(n)` space; quick avg `O(n log n)` worst `O(n²)` in place, unstable.', 'Merge sort = split, recurse, two-pointer merge; <= on ties keeps stability.', 'Quicksort = partition around a pivot; randomise the pivot; quickselect gives k-th element in O(n) avg.', 'JS sort is stable but needs a comparator for numbers; chain keys with `||`.', 'Greedy needs the greedy-choice property; test with counter-examples before trusting it.', 'Intervals: sort by start to merge, by end to select non-overlapping; sweep starts/ends for room counts.'] },
    ],
  },
  {
    id: 'trees-bst-heaps', title: 'Trees, binary search trees & traversals', minutes: 26, part: 'Part 4 · Sorting & trees',
    summary: 'What a tree is, how to walk it, why a binary search tree stays sorted, and the recursive habit that solves most tree questions.',
    blocks: [
      { t: 'h', text: 'What a tree is' },
      { t: 'p', text: 'A **tree** stores data in levels, like folders inside folders. It is made of **nodes**. One node sits at the top, and each node can have **children** below it. Every node except the top one has exactly one **parent**, so there are no loops.' },
      { t: 'analogy', title: 'Think of it like this', text: 'A family tree drawn from one grandparent downwards. Pick any person: that person together with all their descendants is again a complete, smaller family tree.' },
      { t: 'p', text: 'A **binary tree** allows at most two children per node, called `left` and `right`. The magic: every **subtree** (a node plus everything under it) is itself a tree. That is why almost every tree problem is a short recursive function that answers "what do I do at this node, given the answers from my children?".' },
      { t: 'list', items: ['**Root**: top node. **Leaf**: node with no children.', '**Depth** of a node: edges from the root. **Height** of a tree: longest root-to-leaf path.', '**Balanced**: height is about `log n` (operations fast). **Skewed**: it degenerates into a linked list, height `n`.', '**Complete**: all levels full except possibly the last, filled left to right (heaps use this).'] },
      { t: 'diagram', kind: 'tree', title: 'A binary search tree (BST) used in all examples below', root: { label: '4', tone: 'violet', children: [
        { label: '2', tone: 'cyan', children: [{ label: '1', tone: 'green' }, { label: '3', tone: 'green' }] },
        { label: '6', tone: 'cyan', children: [{ label: '5', tone: 'green' }, { label: '7', tone: 'green' }] },
      ] }, caption: 'BST rule: for every node, everything in the left subtree is smaller and everything in the right is larger.' },
      { t: 'h', text: 'Four traversals, one tree' },
      { t: 'p', text: 'A **traversal** means visiting every node once. **Depth-first search (DFS)** goes all the way down one branch before trying the next. **Breadth-first search (BFS)** visits the tree one level at a time, using a queue.' },
      { t: 'table', title: 'Traversal orders for the tree above', head: ['Traversal', 'Order of work', 'Result', 'Use it for'], rows: [
        ['**Pre-order** (DFS)', 'node, left, right', '4 2 1 3 6 5 7', 'copying / serialising a tree'],
        ['**In-order** (DFS)', 'left, node, right', '1 2 3 4 5 6 7', '==sorted order== of a BST'],
        ['**Post-order** (DFS)', 'left, right, node', '1 3 2 5 7 6 4', 'children before parent: height, delete, subtree sums'],
        ['**Level-order** (BFS)', 'row by row with a queue', '4 2 6 1 3 5 7', 'shortest path, level problems, right-side view'],
      ] },
      { t: 'code', lang: 'js', title: 'traversals.js', code: `class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
const root = new TreeNode(4,
  new TreeNode(2, new TreeNode(1), new TreeNode(3)),
  new TreeNode(6, new TreeNode(5), new TreeNode(7)));

function inorder(node, out = []) {
  if (!node) return out;        // base case: empty tree
  inorder(node.left, out);
  out.push(node.val);           // "visit" sits between the two recursive calls
  inorder(node.right, out);
  return out;
}

function levelOrder(root) {
  if (!root) return [];
  const levels = [];
  let current = [root];
  while (current.length) {
    levels.push(current.map((n) => n.val));
    const next = [];
    for (const n of current) {
      if (n.left) next.push(n.left);
      if (n.right) next.push(n.right);
    }
    current = next;
  }
  return levels;
}
console.log(inorder(root).join(' '));
console.log(JSON.stringify(levelOrder(root)));`, output: '1 2 3 4 5 6 7\n[[4],[2,6],[1,3,5,7]]', notes: [{ line: 13, text: 'Every tree function starts with the null check, no exceptions' }, { line: 15, text: 'Move this line before/after the calls to get pre-order / post-order. That is the only difference' }, { line: 25, text: 'BFS processes one whole level per loop turn; using arrays per level avoids the O(n) shift() of a plain queue' }, { line: 31, text: 'Children of this level become the next level' }] },
      { t: 'hand', text: 'All three depth-first orders walk the **same path** through the tree. The only difference is *when you call out the node\'s value*: on arrival (pre), after returning from the left (in), or just before leaving (post). The name tells you where the node goes.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: in-order on the tree above', rows: [
        { label: 'visited', cells: [1, 2, 3, 4, 5, 6, 7], highlight: [3], pointers: [{ index: 3, label: 'root' }] },
      ], caption: 'From 4 go left to 2, left again to 1. Visit 1, come back and visit 2, then 3, then 4, then repeat the same on the right side.' },
      { t: 'code', lang: 'js', title: 'preAndPost.js', code: `// uses the "root" tree from above
function preorder(node, out = []) {
  if (!node) return out;
  out.push(node.val);        // visit first
  preorder(node.left, out);
  preorder(node.right, out);
  return out;
}
function postorder(node, out = []) {
  if (!node) return out;
  postorder(node.left, out);
  postorder(node.right, out);
  out.push(node.val);        // visit last
  return out;
}
console.log(preorder(root).join(' '));
console.log(postorder(root).join(' '));`, output: '4 2 1 3 6 5 7\n1 3 2 5 7 6 4', notes: [{ line: 4, text: 'Parent before its children' }, { line: 13, text: 'Parent after its children, useful when the answer depends on them' }] },
      { t: 'p', text: 'Complexity of any full traversal: `O(n)` time (each node visited once). Space is `O(h)` for DFS (recursion stack, `h` = height, `n` in the skewed worst case) and `O(w)` for BFS (`w` = widest level, up to about `n/2`).' },
      { t: 'h3', text: 'Post-order thinking: depth and diameter' },
      { t: 'code', lang: 'js', title: 'depth.js', code: `function maxDepth(node) {
  if (!node) return 0;
  return 1 + Math.max(maxDepth(node.left), maxDepth(node.right));
}

// longest path (in edges) between ANY two nodes
function diameter(root) {
  let best = 0;
  function height(node) {
    if (!node) return 0;
    const l = height(node.left);
    const r = height(node.right);
    best = Math.max(best, l + r); // path bending at this node
    return 1 + Math.max(l, r);    // but only ONE side can continue upward
  }
  height(root);
  return best;
}
console.log(maxDepth(root), diameter(root));`, output: '3 4', notes: [{ line: 3, text: 'Combine the children answers: this is the whole post-order template' }, { line: 13, text: 'Update a global answer while computing something else: a very common tree trick' }, { line: 14, text: 'A path going up to the parent can take only one of the two branches' }] },
      { t: 'quiz', q: 'Which traversal prints a BST in sorted order?', options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'], answer: 1, why: 'In-order visits left (smaller), then node, then right (larger) at every node, which is exactly ascending order.' },
      { t: 'h3', text: 'Depth-first without recursion' },
      { t: 'p', text: 'A very deep tree can overflow the call stack, and interviewers like to ask for the loop version. Keep your own **stack**: push the whole left edge, pop one node, visit it, then move to its right child.' },
      { t: 'code', lang: 'js', title: 'inorderIterative.js', code: `// uses "root" from traversals.js
function inorderIterative(root) {
  const out = [];
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) {          // go as far left as possible
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    out.push(node.val);     // visit
    node = node.right;
  }
  return out;
}
console.log(inorderIterative(root).join(' '));`, output: '1 2 3 4 5 6 7', notes: [{ line: 8, text: 'These ancestors still have to be visited later' }, { line: 11, text: 'The most recent one is next in sorted order' }, { line: 13, text: 'Then repeat the same process in its right subtree' }] },
      { t: 'table', title: 'Dry run on the first nodes', head: ['Stack (top on the right)', 'Visit', 'Next node'], rows: [
        ['4, 2, 1', '1', 'null'],
        ['4, 2', '2', '3'],
        ['4, 3', '3', 'null'],
        ['4', '4', '6'],
        ['6, 5', '5', 'null'],
      ] },
      { t: 'h3', text: 'Lowest common ancestor in any binary tree' },
      { t: 'p', text: 'The **lowest common ancestor (LCA)** of two nodes is the deepest node that has both below it (a node counts as its own ancestor). Without BST order you cannot know which way to go, so ask both subtrees. If each side reports one of the targets, this node is the meeting point.' },
      { t: 'code', lang: 'js', title: 'lca.js', code: `// uses "root" from traversals.js
function lca(node, a, b) {
  if (!node || node.val === a || node.val === b) return node;
  const left = lca(node.left, a, b);
  const right = lca(node.right, a, b);
  if (left && right) return node;
  return left ?? right;
}
console.log(lca(root, 1, 3).val, lca(root, 1, 7).val, lca(root, 6, 5).val);`, output: '2 4 6', notes: [{ line: 3, text: 'Found a target (or fell off): report it upwards' }, { line: 6, text: 'One target on each side: they split here' }, { line: 7, text: 'Otherwise pass up whatever was found. Assumes both values exist; O(n)' }] },
      { t: 'h3', text: 'Information flowing up: balanced check and maximum path sum' },
      { t: 'code', lang: 'js', title: 'upwards.js', code: `// uses TreeNode and "root" from traversals.js
function isBalanced(root) {
  function height(node) {          // -1 means "unbalanced below"
    if (!node) return 0;
    const l = height(node.left);
    const r = height(node.right);
    if (l < 0 || r < 0 || Math.abs(l - r) > 1) return -1;
    return 1 + Math.max(l, r);
  }
  return height(root) >= 0;
}
function maxPathSum(root) {
  let best = -Infinity;
  function gain(node) {
    if (!node) return 0;
    const l = Math.max(0, gain(node.left));
    const r = Math.max(0, gain(node.right));
    best = Math.max(best, node.val + l + r);
    return node.val + Math.max(l, r);
  }
  gain(root);
  return best;
}
const mixed = new TreeNode(-10, new TreeNode(9),
  new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log(isBalanced(root), maxPathSum(mixed));`, output: 'true 42', notes: [{ line: 7, text: 'One special return value avoids computing heights again and again: O(n) instead of O(n²)' }, { line: 16, text: 'A branch with a negative total is simply not taken' }, { line: 18, text: 'A path may bend here: left + node + right' }, { line: 19, text: 'But the parent can only continue down one side' }] },
      { t: 'diagram', kind: 'tree', title: 'maxPathSum: the best path is 15, 20, 7 = 42', root: { label: '-10', sub: 'gain 25', children: [
        { label: '9', sub: 'gain 9' },
        { label: '20', sub: 'gain 35, best bend 42', tone: 'green', children: [{ label: '15', tone: 'green' }, { label: '7', tone: 'green' }] },
      ] } },
      { t: 'h3', text: 'Saving a tree and building it again' },
      { t: 'p', text: '**Serialising** means turning a tree into text so it can be stored or sent. Write it in pre-order and put a marker for every missing child; the markers make the shape unambiguous. A second classic builds a tree from its **pre-order** and **in-order** lists: the first pre-order value is the root, and its position in the in-order list splits left from right.' },
      { t: 'code', lang: 'js', title: 'serializeAndBuild.js', code: `// uses TreeNode, preorder and inorder from above
function serialize(node, out = []) {
  if (!node) { out.push('#'); return out.join(','); }
  out.push(node.val);
  serialize(node.left, out);
  serialize(node.right, out);
  return out.join(',');
}
function deserialize(text) {
  const tokens = text.split(',');
  let i = 0;
  function build() {
    const t = tokens[i++];
    if (t === '#') return null;
    const node = new TreeNode(Number(t));
    node.left = build();
    node.right = build();
    return node;
  }
  return build();
}
function buildTree(pre, ino) {
  const where = new Map(ino.map((v, i) => [v, i]));
  let next = 0;
  function build(lo, hi) {            // builds ino[lo..hi]
    if (lo > hi) return null;
    const val = pre[next++];
    const mid = where.get(val);
    const node = new TreeNode(val);
    node.left = build(lo, mid - 1);
    node.right = build(mid + 1, hi);
    return node;
  }
  return build(0, ino.length - 1);
}
const text = serialize(new TreeNode(1, new TreeNode(2), new TreeNode(3)));
console.log(text, '|', serialize(deserialize(text)));
console.log(serialize(buildTree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])));`, output: '1,2,#,#,3,#,# | 1,2,#,#,3,#,#\n3,9,#,#,20,15,#,#,7,#,#', notes: [{ line: 3, text: 'The # marker records "nothing here"' }, { line: 16, text: 'Rebuild in the same order it was written: left first' }, { line: 23, text: 'A Map avoids searching the in-order list every time: O(n) in total (values must be unique)' }, { line: 30, text: 'Left subtree must be built first, because pre-order lists it first' }] },
      { t: 'h', text: 'Binary Search Trees' },
      { t: 'p', text: 'Because of the BST rule, searching is like binary search: compare, go left or right, discarding a whole subtree each time. Search, insert and delete are `O(h)`: `O(log n)` when balanced, `O(n)` when skewed (inserting sorted data). Self-balancing trees (AVL, Red-Black — Java\'s TreeMap) keep `h ≈ log n`.' },
      { t: 'code', lang: 'js', title: 'bst.js', code: `function searchBST(node, target) {
  while (node && node.val !== target) {
    node = target < node.val ? node.left : node.right;
  }
  return node; // the node, or null
}

function insertBST(node, val) {
  if (!node) return new TreeNode(val);
  if (val < node.val) node.left = insertBST(node.left, val);
  else node.right = insertBST(node.right, val);
  return node;
}

function isValidBST(node, lo = -Infinity, hi = Infinity) {
  if (!node) return true;
  if (node.val <= lo || node.val >= hi) return false;
  return isValidBST(node.left, lo, node.val) &&
         isValidBST(node.right, node.val, hi);
}
console.log(searchBST(root, 5)?.val, isValidBST(root));`, output: '5 true', notes: [{ line: 3, text: 'Each step throws away one entire subtree' }, { line: 9, text: 'Return the (possibly new) subtree root and re-attach it: the standard recursive insert pattern' }, { line: 17, text: 'Each node must be inside a (lo, hi) window inherited from ALL its ancestors' }] },
      { t: 'hand', text: '`lo` and `hi` are the **fence** a value must stay inside. At the root there is no fence. Go left and the parent becomes the upper fence; go right and it becomes the lower fence. The fences only get tighter, so a node remembers every ancestor without looking back.' },
      { t: 'diagram', kind: 'tree', title: 'Dry run: insert 8, 3, 10, 1, 6 into an empty BST', root: { label: '8', tone: 'violet', children: [
        { label: '3', children: [{ label: '1' }, { label: '6', tone: 'green' }] },
        { label: '10' },
      ] }, caption: 'To place 6: 6 < 8 go left, 6 > 3 go right, the spot is empty, so create it there.' },
      { t: 'h3', text: 'Deleting from a BST' },
      { t: 'p', text: 'Three cases. A node with **no children** is simply removed. With **one child**, the child takes its place. With **two children**, copy in the next bigger value (the smallest one in the right subtree), then delete that value from the right subtree.' },
      { t: 'code', lang: 'js', title: 'deleteBST.js', code: `// uses TreeNode, insertBST and inorder from above
function deleteBST(node, val) {
  if (!node) return null;
  if (val < node.val) node.left = deleteBST(node.left, val);
  else if (val > node.val) node.right = deleteBST(node.right, val);
  else {
    if (!node.left) return node.right;
    if (!node.right) return node.left;
    let next = node.right;
    while (next.left) next = next.left;
    node.val = next.val;
    node.right = deleteBST(node.right, next.val);
  }
  return node;
}
let tree = null;
for (const v of [8, 3, 10, 1, 6]) tree = insertBST(tree, v);
tree = deleteBST(tree, 3);
console.log(inorder(tree).join(' '));`, output: '1 6 8 10', notes: [{ line: 7, text: 'Covers both "no children" and "only a right child"' }, { line: 10, text: 'Smallest value in the right subtree: keep going left' }, { line: 12, text: 'That node has at most one child, so deleting it is easy' }] },
      { t: 'h3', text: 'Staying balanced: rotations' },
      { t: 'p', text: 'A **rotation** changes which node is on top while keeping the in-order sequence the same. Self-balancing trees (**AVL** trees and **Red-Black** trees) apply rotations after inserts and deletes so the height stays near `log n`. You rarely code one in an interview, but you should be able to draw it.' },
      { t: 'diagram', kind: 'flow', title: 'Left rotation fixes the chain 1, 2, 3', direction: 'row', steps: [
        { label: 'chain', sub: '1 → right 2 → right 3 (height 3)', tone: 'red' },
        { label: 'rotate left at 1', sub: '2 moves up, 1 becomes its left child', tone: 'amber' },
        { label: 'balanced', sub: '2 with children 1 and 3 (height 2)', tone: 'green' },
      ] },
      { t: 'table', title: 'The two main balanced trees', head: ['', 'AVL', 'Red-Black'], rows: [
        ['Rule', 'child heights differ by at most 1', 'colour rules keep the longest path at most twice the shortest'],
        ['Balance', 'stricter, slightly faster lookups', 'looser, fewer rotations when updating'],
        ['Seen in', 'teaching, lookup-heavy indexes', 'Java `TreeMap`, C++ `std::map`'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'The classic isValidBST bug', text: 'Checking only `node.left.val < node.val < node.right.val` is wrong. A node deep in the right subtree must still be greater than the **root**. Pass down the allowed range (lo, hi) or check that in-order output is strictly increasing.' },
      { t: 'hand', text: 'For a tree question, first write: "I already have the answer for the left and right subtrees, so what do I do at this node?" That is the body of your function.' },
      { t: 'quiz', q: 'You insert 1, 2, 3, 4, 5 in that order into an empty BST. What is the cost of searching it afterwards?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 2, why: 'Every new value is larger, so it always goes right. The tree becomes one long chain, no better than a linked list.' },
      { t: 'table', title: 'Which direction does the information travel?', head: ['Information', 'How to write it', 'Examples'], rows: [
        ['From parent **down**', 'extra parameters', 'valid BST (lo, hi), path sum so far, depth'],
        ['From children **up**', 'return values', 'height, balanced, diameter, LCA'],
        ['Across **one level**', 'BFS level by level', 'right side view, zigzag order, minimum depth'],
        ['In **sorted order** (BST)', 'in-order traversal', 'k-th smallest, closest value, range sum'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `kthSmallest(root, k)` for a BST by stopping the iterative in-order loop after `k` visits. Correct result: on the tree with 1 to 7, `k = 3` gives 3 and `k = 7` gives 7.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Lowest Common Ancestor in a BST.', a: 'Start at the root: if both p and q are smaller go left, if both larger go right, otherwise the current node is the split point and the answer. O(h).' },
        { q: 'Invert Binary Tree / Symmetric Tree / Same Tree.', a: 'All three are one-line recursions: swap children after recursing; mirror compare (left.left with right.right); compare value then both subtrees. O(n).' },
        { q: 'Binary Tree Right Side View.', a: 'Level-order BFS and keep the last node of each level; or DFS visiting right first and recording the first node seen at each new depth.' },
        { q: 'Path Sum / Maximum Path Sum.', a: 'Post-order. Path Sum subtracts node.val going down. Maximum Path Sum computes the best downward gain from each child (ignore negatives with max(0, gain)) and updates a global answer with left + node + right.' },
        { q: 'Interview: BST vs Hash map?', a: 'Hash map: O(1) average lookups, no order. BST: O(log n), sorted order, predecessor/successor and range queries. Choose by whether ordering matters.' },
      ] },
      { t: 'keypoints', items: ['Tree problems = base case null + combine left and right answers.', 'Pre/in/post-order differ only by where the visit happens; in-order of a BST is sorted.', 'BFS (queue, level by level) for shortest paths and level problems; DFS for everything else.', 'BST ops are O(h): log n balanced, n skewed; validate with (lo, hi) bounds, not just children.', 'BST delete: a leaf is removed, one child moves up, two children means copy the next bigger value and delete that.', 'Balanced trees keep the height near log n; plain BSTs do not promise that.'] },
    ],
  },
  {
    id: 'heaps-priority-queues', title: 'Heaps & priority queues', minutes: 20, part: 'Part 4 · Sorting & trees',
    summary: 'Always get the smallest (or largest) item next. Build a heap from scratch and use it for top-K, merging and medians.',
    blocks: [
      { t: 'h', text: 'The problem: "give me the smallest next"' },
      { t: 'p', text: 'A hospital emergency room does not treat people in arrival order. The most urgent patient goes next, and new patients keep arriving. A **priority queue** is that idea as a data structure: you can **add** an item, and you can **take out the smallest** one (or the largest) at any time.' },
      { t: 'analogy', title: 'Think of it like this', text: 'A company pyramid where every manager is "more urgent" than the people below. The most urgent person is always at the top. Nobody cares about the order between two colleagues on the same level.' },
      { t: 'table', title: 'Why not just an array?', head: ['Structure', 'Add', 'Take smallest'], rows: [
        ['Unsorted array', '`O(1)`', '`O(n)` (scan everything)'],
        ['Sorted array', '`O(n)` (shift items)', '`O(1)` from the end'],
        ['**Binary heap**', '`O(log n)`', '`O(log n)`'],
      ] },
      { t: 'p', text: 'A **binary heap** is the usual way to build a priority queue. It is a binary tree (each node has at most two children) with two rules. **Shape:** every level is full, except possibly the last, which fills from the left (a **complete** tree). **Order:** in a **min-heap** every parent is `<=` its children. A max-heap flips that.' },
      { t: 'diagram', kind: 'tree', title: 'Min-heap [1, 3, 2, 7, 5, 4]', root: { label: '1', tone: 'violet', children: [
        { label: '3', children: [{ label: '7' }, { label: '5' }] },
        { label: '2', children: [{ label: '4' }] },
      ] }, caption: 'Every parent is smaller than its children. The heap is NOT fully sorted: 3 sits left of 2, and that is fine.' },
      { t: 'p', text: 'Because the shape has no gaps, we can store it in a **plain array**, level by level, and find relatives with arithmetic instead of pointers.' },
      { t: 'diagram', kind: 'cells', title: 'The same heap as an array', rows: [
        { label: 'index', cells: [0, 1, 2, 3, 4, 5] },
        { label: 'value', cells: [1, 3, 2, 7, 5, 4], highlight: [0], pointers: [{ index: 0, label: 'min' }] },
      ], caption: 'For index i: parent = Math.floor((i - 1) / 2), left child = 2i + 1, right child = 2i + 2.' },
      { t: 'quiz', q: 'In an array-based min-heap, the children of index 2 are at...', options: ['1 and 2', '5 and 6', '4 and 5', '3 and 4'], answer: 1, why: 'left = 2·2 + 1 = 5 and right = 2·2 + 2 = 6.' },
      { t: 'h', text: 'Push and pop, step by step' },
      { t: 'steps', items: [
        { title: 'peek()', text: 'The smallest item is at index 0. Just read it: `O(1)`.' },
        { title: 'push(x)', text: 'Append at the end, then **sift up**: while it is smaller than its parent, swap them. At most `log n` swaps, because that is the height of the tree.' },
        { title: 'pop()', text: 'Save the root, move the **last** item to the root, then **sift down**: swap with the smaller child until the order rule holds again.' },
        { title: 'heapify', text: 'Turning an existing array into a heap by sifting down from the middle backwards costs `O(n)`.' },
      ] },
      { t: 'diagram', kind: 'cells', title: 'Dry run: push 0 into [1, 3, 2, 7, 5, 4]', rows: [
        { label: 'append', cells: [1, 3, 2, 7, 5, 4, 0], highlight: [6], pointers: [{ index: 6, label: 'new' }] },
        { label: '0 < parent 2', cells: [1, 3, 0, 7, 5, 4, 2], highlight: [2] },
        { label: '0 < parent 1', cells: [0, 3, 1, 7, 5, 4, 2], highlight: [0] },
      ], caption: 'Index 6 has parent 2, and index 2 has parent 0. Two swaps and the new minimum is on top.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: pop from [1, 3, 2, 7, 5, 4]', rows: [
        { label: 'remove root 1', cells: [4, 3, 2, 7, 5], highlight: [0], pointers: [{ index: 0, label: 'last' }] },
        { label: 'swap with 2', cells: [2, 3, 4, 7, 5], highlight: [2] },
      ], caption: 'The smaller child of 4 was 2. At index 2 the item has no children left, so we stop.' },
      { t: 'code', lang: 'js', title: 'minHeap.js', code: `class MinHeap {
  constructor(cmp = (a, b) => a - b) {
    this.h = [];
    this.cmp = cmp;
  }
  size() { return this.h.length; }
  peek() { return this.h[0]; }

  push(v) {
    const h = this.h;
    h.push(v);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
  }

  pop() {
    const h = this.h;
    if (!h.length) return undefined;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let s = i;
        if (l < h.length && this.cmp(h[l], h[s]) < 0) s = l;
        if (r < h.length && this.cmp(h[r], h[s]) < 0) s = r;
        if (s === i) break;
        [h[i], h[s]] = [h[s], h[i]];
        i = s;
      }
    }
    return top;
  }
}

const heap = new MinHeap();
[5, 3, 8, 1].forEach((x) => heap.push(x));
console.log(heap.pop(), heap.pop(), heap.pop(), heap.pop());`, output: '1 3 5 8', notes: [{ line: 2, text: 'cmp(a, b) negative means a comes out first. Use (a, b) => b - a for a max-heap' }, { line: 14, text: 'Index math replaces pointers. (i - 1) >> 1 halves and rounds down' }, { line: 27, text: 'Overwriting the root with the last item keeps the tree complete' }, { line: 33, text: 'Pick the SMALLER child, otherwise the order rule breaks on the other side' }] },
      { t: 'callout', kind: 'tip', title: 'JavaScript has no built-in heap', text: 'Python has `heapq`, Java has `PriorityQueue`, C++ has `priority_queue`. In JavaScript interviews you write a small class like the one above. Practise it until you can type it from memory.' },
      { t: 'h3', text: 'Building a heap from an existing array' },
      { t: 'p', text: 'Pushing `n` items one by one costs `O(n log n)`. If you already have all of them, fix the array **from the last parent backwards**, sifting each one down. Half of the nodes are leaves and need no work, a quarter can move at most one level, an eighth at most two: the total stays below `n`.' },
      { t: 'code', lang: 'js', title: 'heapify.js', code: `function heapify(a) {
  for (let i = (a.length >> 1) - 1; i >= 0; i--) {
    let p = i;
    while (true) {
      const l = 2 * p + 1, r = l + 1;
      let s = p;
      if (l < a.length && a[l] < a[s]) s = l;
      if (r < a.length && a[r] < a[s]) s = r;
      if (s === p) break;
      [a[p], a[s]] = [a[s], a[p]];
      p = s;
    }
  }
  return a;
}
console.log(heapify([9, 5, 8, 1, 2, 3]));`, output: '[1, 2, 3, 5, 9, 8]', notes: [{ line: 2, text: 'The last parent is at floor(n / 2) - 1' }, { line: 10, text: 'Sift down: swap with the smaller child until the rule holds' }] },
      { t: 'table', title: 'Dry run: heapify([9, 5, 8, 1, 2, 3])', head: ['Sift index', 'Swap', 'Array after'], rows: [
        ['2 (value 8)', '8 with child 3', '[9, 5, 3, 1, 2, 8]'],
        ['1 (value 5)', '5 with smaller child 1', '[9, 1, 3, 5, 2, 8]'],
        ['0 (value 9)', '9 with 1, then 9 with 2', '[1, 2, 3, 5, 9, 8]'],
      ] },
      { t: 'h', text: 'Pattern: top K' },
      { t: 'p', text: 'To find the k **largest** values, keep a **min**-heap of size k. It holds the best k seen so far, and its root is the weakest of them. When a new value makes the heap too big, drop the root.' },
      { t: 'hand', text: 'A **min**-heap to find the **largest**? Think of a team with only k seats. When someone new squeezes in, the weakest member must leave, so you need the weakest to be easy to find. A min-heap keeps exactly that person at the top.' },
      { t: 'codetabs', tabs: [
        { label: 'K-th largest', lang: 'js', code: `// uses the MinHeap class above
function findKthLargest(nums, k) {
  const heap = new MinHeap();
  for (const x of nums) {
    heap.push(x);
    if (heap.size() > k) heap.pop(); // evict the smallest of k+1
  }
  return heap.peek();
}
console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));`, notes: [{ line: 6, text: 'O(n log k) time, O(k) space. Better than sorting when k is small' }] },
        { label: 'Top K frequent', lang: 'js', code: `// uses the MinHeap class above
function topKFrequent(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const heap = new MinHeap((a, b) => a[1] - b[1]); // [value, count]
  for (const entry of count) {
    heap.push(entry);
    if (heap.size() > k) heap.pop();
  }
  return heap.h.map(([value]) => value);
}
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));`, notes: [{ line: 5, text: 'The heap compares counts, not values' }, { line: 10, text: 'The k survivors are the answer, in no particular order' }] },
      ] },
      { t: 'h', text: 'Pattern: merge K sorted lists' },
      { t: 'p', text: 'You have k sorted arrays and want one sorted result. The next output value is always the smallest of the k current heads, so keep those heads in a heap.' },
      { t: 'code', lang: 'js', title: 'mergeKSorted.js', code: `// uses the MinHeap class above
function mergeK(lists) {
  const heap = new MinHeap((a, b) => a.value - b.value);
  lists.forEach((list, row) => {
    if (list.length) heap.push({ value: list[0], row, col: 0 });
  });
  const out = [];
  while (heap.size()) {
    const { value, row, col } = heap.pop();
    out.push(value);
    if (col + 1 < lists[row].length) {
      heap.push({ value: lists[row][col + 1], row, col: col + 1 });
    }
  }
  return out;
}
console.log(mergeK([[1, 4, 7], [2, 5], [3, 6, 8]]).join(' '));`, output: '1 2 3 4 5 6 7 8', notes: [{ line: 5, text: 'Start with the first item of every list' }, { line: 12, text: 'Replace the item we took with the next one from the same list. N items total: O(N log k)' }] },
      { t: 'h', text: 'Pattern: running median with two heaps' },
      { t: 'p', text: 'The **median** is the middle value of sorted data. For a stream of numbers, keep the smaller half in a max-heap and the larger half in a min-heap. Keep their sizes equal (or the first one bigger by 1). The median is then at the tops.' },
      { t: 'hand', text: 'Line everyone up by value and cut the line in the middle. You only care about the two people standing at the cut: the **biggest of the left half** and the **smallest of the right half**. A max-heap hands you the first and a min-heap the second, without keeping the whole line sorted.' },
      { t: 'code', lang: 'js', title: 'runningMedian.js', code: `// uses the MinHeap class above
class MedianFinder {
  low = new MinHeap((a, b) => b - a); // max-heap: smaller half
  high = new MinHeap();               // min-heap: larger half

  add(x) {
    this.low.push(x);
    this.high.push(this.low.pop());   // biggest of low moves up
    if (this.high.size() > this.low.size()) {
      this.low.push(this.high.pop()); // rebalance
    }
  }
  median() {
    if (this.low.size() > this.high.size()) return this.low.peek();
    return (this.low.peek() + this.high.peek()) / 2;
  }
}
const mf = new MedianFinder();
const seen = [5, 2, 8, 1].map((x) => { mf.add(x); return mf.median(); });
console.log(seen.join(' '));`, output: '5 3.5 5 3.5', notes: [{ line: 8, text: 'Passing through low first guarantees every value in low <= every value in high' }, { line: 15, text: 'Even count: average the two middle values' }] },
      { t: 'table', title: 'Which structure for which job?', head: ['Need', 'Use', 'Cost'], rows: [
        ['Smallest/largest repeatedly, with inserts', 'Heap / priority queue', '`O(log n)` push/pop'],
        ['Top K elements', 'Min-heap of size K (or quickselect)', '`O(n log k)`'],
        ['Ordered iteration + range queries', 'Balanced BST / TreeMap', '`O(log n)`'],
        ['Merge K sorted lists', 'Min-heap of K heads', '`O(N log k)`'],
        ['Running median', 'Two heaps (max-heap low half, min-heap high half)', '`O(log n)` per insert'],
      ] },
      { t: 'hand', text: 'If you hear "k largest", "k closest" or "next most urgent", think heap before you think sort.' },
      { t: 'quiz', q: 'You need the 10 largest values out of 10 million numbers arriving one by one. Best choice?', options: ['Sort everything each time', 'A max-heap of all 10 million', 'A min-heap of size 10', 'A hash map'], answer: 2, why: 'The min-heap of size 10 uses almost no memory and each number costs at most O(log 10). Its root is the weakest of the current top 10.' },
      { t: 'table', title: 'Heaps in other languages', head: ['Language', 'Min-heap', 'Max-heap'], rows: [
        ['Python', '`heapq.heappush(h, x)`, `heapq.heappop(h)`, `heapq.heapify(h)`', 'push `-x` and negate when popping'],
        ['Java', '`new PriorityQueue<>()` with `offer` / `poll`', '`new PriorityQueue<>(Comparator.reverseOrder())`'],
        ['C++', '`priority_queue<int, vector<int>, greater<int>>`', '`priority_queue<int>` (max is the default)'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes and fixes', text: '(1) Expecting the heap array to be sorted: only the top is guaranteed. (2) `new MinHeap()` on objects or pairs: pass a comparator. (3) Using a max-heap for "k largest": use a min-heap of size k. (4) Swapping with the bigger child in a min-heap: choose the smaller. (5) Reading `peek()` of an empty heap: check `size()` first.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `kClosest(points, k)` using `MinHeap` as a **max**-heap on `x*x + y*y` and keeping only `k` points. Correct result: for `[[1,3],[-2,2]]` and `k = 1` you get `[-2,2]` (squared distance 8 beats 10).' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Why is building a heap O(n) while n pushes are O(n log n)?', a: 'Sift-down heapify works from the bottom, where most nodes are and where they can move very few levels. Adding up the work over all levels gives O(n). Each push may travel the whole height.' },
        { q: 'Last Stone Weight.', a: 'Max-heap of all weights. Pop two, push the difference if it is not zero, repeat until one or none remains. O(n log n).' },
        { q: 'K closest points to the origin.', a: 'Max-heap of size k ordered by squared distance (no square root needed). Drop the farthest whenever the size passes k. O(n log k).' },
        { q: 'Interview: Heap vs balanced search tree?', a: 'A heap only gives fast access to one end (min or max) but is a compact array and simple. A balanced search tree keeps everything ordered, so it also answers range and "next bigger" queries.' },
      ] },
      { t: 'keypoints', items: ['A priority queue serves the smallest (or largest) item first.', 'A binary heap is a complete tree stored in an array.', 'peek O(1); push sifts up and pop sifts down, both O(log n).', 'Children of i are 2i + 1 and 2i + 2.', 'Top K largest: min-heap of size K, O(n log K).', 'Two heaps give a running median.'] },
    ],
  },
  {
    id: 'tries', title: 'Tries (prefix trees)', minutes: 17, part: 'Part 4 · Sorting & trees',
    summary: 'The structure behind autocomplete: store words letter by letter so that every shared beginning is stored only once.',
    blocks: [
      { t: 'h', text: 'What a trie is' },
      { t: 'p', text: 'A **trie** (say "try") is a tree for storing words. Each step down the tree adds **one letter**. Words that begin the same way share the same path. A **prefix** is the beginning part of a word: `ca` is a prefix of `car` and `cat`.' },
      { t: 'analogy', title: 'Think of it like this', text: 'The suggestions on your phone keyboard. After you type `ca`, it only has to look at words under the `c` then `a` path. It never looks at words starting with `d`.' },
      { t: 'diagram', kind: 'tree', title: 'Trie holding: car, card, cat, do', root: { label: 'start', children: [
        { label: 'c', children: [
          { label: 'a', children: [
            { label: 'r', sub: 'word', tone: 'green', children: [{ label: 'd', sub: 'word', tone: 'green' }] },
            { label: 't', sub: 'word', tone: 'green' },
          ] },
        ] },
        { label: 'd', children: [{ label: 'o', sub: 'word', tone: 'green' }] },
      ] }, caption: 'Green nodes are marked "a word ends here". "ca" is a path but not a word. "car" is a word AND the prefix of "card".' },
      { t: 'p', text: 'Each node needs just two things: a map from **next letter to child node**, and a flag saying whether a word ends there.' },
      { t: 'hand', text: 'The letter is really on the **step**, not inside the node. A node does not hold "a". Its parent holds a signpost saying "a goes this way". The node itself only knows where you can go next, and whether you may stop here.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: insert "cat" into a trie that holds "car"', rows: [
        { label: 'letters', cells: ['c', 'a', 't'], highlight: [2] },
        { label: 'child exists?', cells: ['yes', 'yes', 'no'], highlight: [2] },
        { label: 'action', cells: ['walk', 'walk', 'create'], highlight: [2] },
      ], caption: 'Only one new node is created. Then the node for "t" is marked as a word end.' },
      { t: 'h', text: 'Build it' },
      { t: 'code', lang: 'js', title: 'trie.js', code: `class TrieNode {
  children = new Map(); // letter -> TrieNode
  isWord = false;
}

class Trie {
  root = new TrieNode();

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
    }
    node.isWord = true;
  }

  walk(text) { // node reached by text, or null
    let node = this.root;
    for (const ch of text) {
      node = node.children.get(ch);
      if (!node) return null;
    }
    return node;
  }

  search(word) { return this.walk(word)?.isWord === true; }
  startsWith(prefix) { return this.walk(prefix) !== null; }
}

const trie = new Trie();
['car', 'card', 'cat', 'do'].forEach((w) => trie.insert(w));
console.log(trie.search('car'), trie.search('ca'), trie.startsWith('ca'));
console.log(trie.search('cow'), trie.startsWith('d'));`, output: 'true false true\nfalse true', notes: [{ line: 12, text: 'Create the child only if it is missing, so shared prefixes are reused' }, { line: 15, text: 'Without this flag you could not tell a real word from a mere prefix' }, { line: 22, text: 'The path breaks: nothing starts with this text' }, { line: 27, text: '?. returns undefined instead of crashing when walk gave null' }] },
      { t: 'table', title: 'Costs (L = length of the word)', head: ['Operation', 'Trie', 'Set of words'], rows: [
        ['Add a word', '`O(L)`', '`O(L)` (must hash it)'],
        ['Exact lookup', '`O(L)`', '`O(L)` average'],
        ['Any word with this prefix?', '`O(L)`', '`O(total letters)` scan'],
        ['Memory', 'one node per distinct prefix', 'one string per word'],
      ] },
      { t: 'p', text: 'So a trie beats a `Set` only when you care about **prefixes**. For plain "is this word present?", a `Set` is simpler and lighter.' },
      { t: 'quiz', q: 'After inserting only "apple", what do search("app") and startsWith("app") return?', options: ['true, true', 'false, true', 'false, false', 'true, false'], answer: 1, why: 'The path a-p-p exists, so startsWith is true. No word was marked as ending at the second p, so search is false.' },
      { t: 'diagram', kind: 'flow', title: 'search("card"): one step per letter', direction: 'row', steps: [
        { label: 'start', tone: 'gray' }, { label: 'c', tone: 'violet' }, { label: 'a', tone: 'violet' }, { label: 'r', sub: 'a word, but keep going', tone: 'cyan' }, { label: 'd', sub: 'isWord: true', tone: 'green' },
      ], caption: 'The work depends only on the length of the word, not on how many words are stored.' },
      { t: 'h', text: 'Deleting a word' },
      { t: 'p', text: 'Removing `card` must not damage `car`. Clear the end flag, then walk back up and remove nodes that are now useless: no children and no word ending there. Recursion does the walking back for you.' },
      { t: 'code', lang: 'js', title: 'trieDelete.js', code: `// uses the Trie class from above
function remove(node, word, i = 0) {
  if (i === word.length) {
    node.isWord = false;
  } else {
    const child = node.children.get(word[i]);
    if (!child) return false;                // word was never there
    if (remove(child, word, i + 1)) node.children.delete(word[i]);
  }
  return node.children.size === 0 && !node.isWord; // "you may delete me"
}
const t = new Trie();
['car', 'card'].forEach((w) => t.insert(w));
remove(t.root, 'card');
console.log(t.search('car'), t.search('card'), t.startsWith('card'));`, output: 'true false false', notes: [{ line: 4, text: 'Step 1: the word no longer ends here' }, { line: 8, text: 'Step 2, on the way back up: drop the child only if it says it is useless' }, { line: 10, text: 'Useless = nothing below and no word ends here' }] },
      { t: 'h', text: 'Autocomplete' },
      { t: 'p', text: 'To list suggestions: walk to the node for the typed prefix, then visit everything below it and collect the paths that end in a word. Visiting everything below a node is a small **recursive** function (the recursion lecture explains the idea).' },
      { t: 'code', lang: 'js', title: 'autocomplete.js', code: `// uses the Trie class and the "trie" object from above
function suggest(trie, prefix, limit = 5) {
  const start = trie.walk(prefix);
  const out = [];
  function collect(node, word) {
    if (out.length >= limit) return;
    if (node.isWord) out.push(word);
    for (const ch of [...node.children.keys()].sort()) {
      collect(node.children.get(ch), word + ch);
    }
  }
  if (start) collect(start, prefix);
  return out;
}
console.log(suggest(trie, 'ca'), suggest(trie, 'z'));`, output: "['car', 'card', 'cat'] []", notes: [{ line: 6, text: 'Stop early once we have enough suggestions' }, { line: 8, text: 'Sorting the letters gives alphabetical suggestions' }, { line: 12, text: 'An unknown prefix gives an empty list' }] },
      { t: 'h', text: 'Wildcard search' },
      { t: 'p', text: 'A common follow-up: `.` can stand for any one letter, so `c.t` should match `cat`. When you hit a `.`, try **every** child.' },
      { t: 'hand', text: 'A normal letter means one door to open. A `.` means "I do not care which letter", so you open the doors one after another until one path reaches the end of the pattern on a real word. One success is enough.' },
      { t: 'code', lang: 'js', title: 'wildcard.js', code: `// uses the "trie" object from above
function matches(node, pattern, i = 0) {
  if (i === pattern.length) return node.isWord;
  const ch = pattern[i];
  if (ch === '.') {
    return [...node.children.values()]
      .some((child) => matches(child, pattern, i + 1));
  }
  const child = node.children.get(ch);
  return child ? matches(child, pattern, i + 1) : false;
}
console.log(matches(trie.root, 'c.t'), matches(trie.root, 'ca.'),
  matches(trie.root, '..'), matches(trie.root, '....x'));`, output: 'true true true false', notes: [{ line: 3, text: 'Pattern used up: it is a match only if a word ends here' }, { line: 7, text: 'some() stops at the first child that works' }] },
      { t: 'h', text: 'Word Search II: many words, one grid' },
      { t: 'p', text: 'Running a grid search once per word repeats the same walking again and again. Put **all words into one trie** and walk the grid and the trie together. As soon as the path on the board is not a prefix of any word, stop.' },
      { t: 'code', lang: 'js', title: 'findWords.js', code: `// uses the Trie class from above
function findWords(board, words) {
  const dict = new Trie();
  words.forEach((w) => dict.insert(w));
  const found = new Set();

  function dfs(r, c, node, text) {
    const ch = board[r]?.[c];
    const next = node.children.get(ch);
    if (!next) return;                     // no word starts like this
    const word = text + ch;
    if (next.isWord) found.add(word);
    board[r][c] = '#';
    dfs(r + 1, c, next, word); dfs(r - 1, c, next, word);
    dfs(r, c + 1, next, word); dfs(r, c - 1, next, word);
    board[r][c] = ch;
  }
  board.forEach((row, r) => row.forEach((_, c) => dfs(r, c, dict.root, '')));
  return [...found].sort();
}
const letters = [['o', 'a', 'a', 'n'], ['e', 't', 'a', 'e'], ['i', 'h', 'k', 'r'], ['i', 'f', 'l', 'v']];
console.log(findWords(letters, ['oath', 'pea', 'eat', 'rain']));`, output: "['eat', 'oath']", notes: [{ line: 8, text: '?. makes a row outside the board give undefined' }, { line: 10, text: 'The pruning that the trie buys. "#" and undefined have no child either' }, { line: 13, text: 'Backtracking: block, explore, restore' }] },
      { t: 'h', text: 'A trie over bits: maximum XOR of two numbers' },
      { t: 'p', text: 'A trie is not only for letters. Store each number as its bits, **highest bit first**. To find the partner that gives the biggest XOR with `x`, walk down choosing the **opposite** bit whenever it exists, because a 1 in a high position beats everything below it.' },
      { t: 'code', lang: 'js', title: 'maxXor.js', code: `function findMaximumXOR(nums, bits = 31) {
  const root = {};
  let best = 0;
  for (const x of nums) {
    let node = root;
    for (let i = bits - 1; i >= 0; i--) {       // insert x
      const b = (x >> i) & 1;
      node = node[b] ??= {};
    }
    let walk = root, value = 0;
    for (let i = bits - 1; i >= 0; i--) {       // best partner for x
      const want = ((x >> i) & 1) ^ 1;
      if (walk[want]) { value |= 1 << i; walk = walk[want]; }
      else walk = walk[want ^ 1];
    }
    best = Math.max(best, value);
  }
  return best;
}
console.log(findMaximumXOR([3, 10, 5, 25, 2, 8]));`, output: '28', notes: [{ line: 8, text: '??= creates the child only when it is missing' }, { line: 12, text: 'The opposite bit would make this position of the XOR a 1' }, { line: 13, text: 'Take it if some stored number has it' }, { line: 18, text: '28 is 5 ^ 25. O(n x 31) instead of trying all pairs. Numbers must be non-negative' }] },
      { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
        ['`search("ca")` returns true', 'end flag not checked', 'return `isWord`, not just "the path exists"'],
        ['Crash on an unknown word', 'followed a missing child', 'return as soon as the child is missing'],
        ['Deleting `card` also loses `car`', 'removed the whole path', 'only remove nodes with no children and no flag'],
        ['Memory grows too large', 'array of 26 slots in every node', 'use a Map, or compress single-child chains (radix tree)'],
        ['Same word reported twice (Word Search II)', 'found along two different paths', 'collect into a Set or clear the flag once found'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add `countPrefix(prefix)` that returns how many inserted words start with the prefix. Keep a counter in each node and increase it during `insert` (insert each word once). Correct result: for car, card, cat, do: `ca` gives 3, `car` gives 2, `z` gives 0.' },
      { t: 'callout', kind: 'interview', title: 'Signals for a trie', text: '"Autocomplete", "starts with", "dictionary of words", "find many words in a grid" (Word Search II), or "longest common prefix of many strings with repeated queries".' },
      { t: 'hand', text: 'The single most common trie bug is forgetting the word-end flag. Test with a word that is a prefix of another, like "car" and "card".' },
      { t: 'quiz', q: 'Two words "team" and "tea" are inserted. How many nodes exist, not counting the start node?', options: ['7', '4', '3', '2'], answer: 1, why: 'They share t, e, a. Only "m" is extra, so there are 4 nodes. Two of them are marked as word ends.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Longest Common Prefix of a list of words using a trie.', a: 'Insert all words, then walk down from the start while the current node has exactly one child and is not a word end. The letters walked form the answer.' },
        { q: 'How would you delete a word?', a: 'Walk to its last node and set isWord to false. Then, going back up, remove any node that has no children and is not a word end.' },
        { q: 'Array of 26 children or a Map?', a: 'An array of 26 is quick for lowercase-only input but wastes space on empty slots. A Map handles any character and stores only what exists.' },
        { q: 'Word Search II: find many words in a letter grid.', a: 'Put all words in one trie and do a single grid search that follows trie children. Branches that match no prefix are abandoned immediately.' },
      ] },
      { t: 'keypoints', items: ['A trie stores words letter by letter; shared prefixes share nodes.', 'Each node = children map + word-end flag.', 'Insert, search and prefix check are all O(L), independent of how many words are stored.', 'Use it for prefix questions and autocomplete; use a Set for exact lookups.', 'The price is memory: many small nodes.'] },
    ],
  },
  {
    id: 'segment-trees-fenwick', title: 'Range queries: Fenwick & segment trees', minutes: 12, part: 'Part 4 · Sorting & trees',
    summary: 'Answer range questions quickly while the values keep changing.',
    blocks: [
      { t: 'h', text: 'When prefix sums stop being enough' },
      { t: 'p', text: 'Prefix sums answer "sum of `l..r`" in `O(1)`, but changing one value means rebuilding the prefixes: `O(n)`. A plain array updates in `O(1)` but sums in `O(n)`. If your program does **both** thousands of times, you want a structure where each costs `O(log n)`.' },
      { t: 'table', title: 'The trade-off', head: ['Structure', 'Update one value', 'Range query', 'Handles'], rows: [
        ['Plain array', '`O(1)`', '`O(n)`', 'anything'],
        ['Prefix sums', '`O(n)`', '`O(1)`', 'sums (data that rarely changes)'],
        ['**Fenwick tree**', '`O(log n)`', '`O(log n)`', 'sums and counts'],
        ['**Segment tree**', '`O(log n)`', '`O(log n)`', 'sum, min, max, GCD...'],
      ] },
      { t: 'analogy', title: 'Think of it like this', text: 'A company counts its money by team, then by department, then in total. When one person\'s figure changes, only the totals **above that person** are updated. To total a group of people, you add a few ready-made subtotals instead of every individual.' },
      { t: 'h', text: 'Segment tree: each node owns a range' },
      { t: 'p', text: 'The root holds the answer for the whole array. Its children hold the left half and the right half, and so on down to single items. Any range can be covered by about `2 log n` of these ready-made pieces.' },
      { t: 'diagram', kind: 'tree', title: 'Sum segment tree for [5, 3, 8, 6]', root: { label: '22', sub: 'indices 0..3', tone: 'violet', children: [
        { label: '8', sub: '0..1', tone: 'cyan', children: [{ label: '5', sub: 'index 0' }, { label: '3', sub: 'index 1', tone: 'green' }] },
        { label: '14', sub: '2..3', tone: 'green', children: [{ label: '8', sub: 'index 2' }, { label: '6', sub: 'index 3' }] },
      ] }, caption: 'Sum of indices 1..3 = the green pieces: 3 + 14 = 17.' },
      { t: 'p', text: 'The compact way to store it is an array of size `2n`. The original values sit at positions `n` to `2n - 1`, and node `i` is the combination of nodes `2i` and `2i + 1`.' },
      { t: 'code', lang: 'js', title: 'segmentTree.js', code: `class SegmentTree {
  constructor(values, combine = (a, b) => a + b, empty = 0) {
    this.n = values.length;
    this.combine = combine;
    this.empty = empty;
    this.t = new Array(2 * this.n).fill(empty);
    for (let i = 0; i < this.n; i++) this.t[this.n + i] = values[i];
    for (let i = this.n - 1; i > 0; i--) {
      this.t[i] = combine(this.t[2 * i], this.t[2 * i + 1]);
    }
  }
  update(index, value) {
    let i = this.n + index;
    this.t[i] = value;
    for (i >>= 1; i >= 1; i >>= 1) {
      this.t[i] = this.combine(this.t[2 * i], this.t[2 * i + 1]);
    }
  }
  query(l, r) {                       // inclusive
    let result = this.empty;
    for (l += this.n, r += this.n + 1; l < r; l >>= 1, r >>= 1) {
      if (l & 1) result = this.combine(result, this.t[l++]);
      if (r & 1) result = this.combine(result, this.t[--r]);
    }
    return result;
  }
}
const sums = new SegmentTree([5, 3, 8, 6]);
console.log(sums.query(1, 3));
sums.update(2, 1);
console.log(sums.query(1, 3), sums.query(0, 3));
const mins = new SegmentTree([5, 3, 8, 6], Math.min, Infinity);
console.log(mins.query(2, 3));`, output: '17\n10 15\n6', notes: [{ line: 2, text: 'Swap the combine function to get min, max or GCD. empty is the value that changes nothing' }, { line: 9, text: 'Build parents from children, bottom up: O(n)' }, { line: 15, text: 'Only the ancestors of the changed leaf are recomputed' }, { line: 22, text: 'l is a right child: take it on its own and step past it. For combine functions where order matters, collect left and right results separately' }, { line: 23, text: 'Same at the right edge' }] },
      { t: 'table', title: 'Dry run: query(1, 3) with n = 4', head: ['l', 'r (exclusive)', 'Taken', 'result'], rows: [
        ['5', '8', '`t[5]` = 3 because l is odd', '3'],
        ['3', '4', '`t[3]` = 14 because l is odd', '17'],
        ['2', '2', 'loop ends', '17'],
      ] },
      { t: 'quiz', q: 'In a segment tree over n values, how many nodes does one point update change?', options: ['All of them', 'About log n', 'Exactly 2', 'About n / 2'], answer: 1, why: 'Only the leaf and its ancestors cover that index, and the tree height is about log n.' },
      { t: 'h', text: 'Fenwick tree (Binary Indexed Tree)' },
      { t: 'p', text: 'For sums only, there is a shorter structure. Using positions starting at 1, cell `i` stores the sum of the last `i & -i` values ending at `i` (`i & -i` is the lowest 1 bit, from the bit manipulation lecture). A prefix sum jumps downwards by removing that bit; an update jumps upwards by adding it.' },
      { t: 'diagram', kind: 'cells', title: 'What each Fenwick cell covers (n = 8)', rows: [
        { label: 'cell i', cells: [1, 2, 3, 4, 5, 6, 7, 8], highlight: [5, 3] },
        { label: 'covers', cells: ['1', '1-2', '3', '1-4', '5', '5-6', '7', '1-8'], highlight: [5, 3] },
      ], caption: 'Prefix sum up to 6 = cell 6 (5-6) + cell 4 (1-4). Two lookups instead of six.' },
      { t: 'code', lang: 'js', title: 'fenwick.js', code: `class Fenwick {
  constructor(n) { this.t = new Array(n + 1).fill(0); }
  add(index, delta) {                 // index is 0-based
    for (let i = index + 1; i < this.t.length; i += i & -i) this.t[i] += delta;
  }
  prefix(count) {                     // sum of the first count values
    let s = 0;
    for (let i = count; i > 0; i -= i & -i) s += this.t[i];
    return s;
  }
  range(l, r) { return this.prefix(r + 1) - this.prefix(l); }
}
const fw = new Fenwick(4);
[5, 3, 8, 6].forEach((v, i) => fw.add(i, v));
console.log(fw.range(1, 3));
fw.add(2, -7);                        // the 8 becomes 1
console.log(fw.range(1, 3), fw.prefix(4));`, output: '17\n10 15', notes: [{ line: 4, text: 'Every cell that covers this position gets the change' }, { line: 8, text: 'Peel off one block at a time' }, { line: 11, text: 'Same subtraction idea as prefix sums' }, { line: 16, text: 'add takes the CHANGE, not the new value' }] },
      { t: 'h', text: 'A classic use: count inversions' },
      { t: 'p', text: 'An **inversion** is a pair that is in the wrong order. Walk the array from the right; for each value ask how many **smaller** values have already been seen, then record this value.' },
      { t: 'code', lang: 'js', title: 'countInversions.js', code: `// uses the Fenwick class above
function countInversions(nums) {
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map(sorted.map((v, i) => [v, i]));
  const seen = new Fenwick(sorted.length);
  let count = 0;
  for (let i = nums.length - 1; i >= 0; i--) {
    const k = rank.get(nums[i]);
    count += seen.prefix(k);   // values smaller than nums[i], to its right
    seen.add(k, 1);
  }
  return count;
}
console.log(countInversions([2, 4, 1, 3, 5]));`, output: '3', notes: [{ line: 4, text: 'Replace values by their rank 0, 1, 2... so they can be used as indices' }, { line: 9, text: 'The three inversions are (2,1), (4,1) and (4,3). O(n log n)' }] },
      { t: 'callout', kind: 'info', title: 'Range updates: lazy propagation', text: 'To add a value to a **whole range** and still query ranges, a segment tree can postpone the work: a node records "add 5 to everything below me" and passes it down only when a later operation needs to go there. It is mostly asked in competitive programming. Know the idea and its `O(log n)` cost.' },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes and fixes', text: '(1) Starting a Fenwick loop at index 0: `0 & -0` is 0, so the loop never moves. Use positions from 1. (2) Passing the new value to `add` instead of the difference. (3) Using 0 as the empty value in a minimum tree: use `Infinity`. (4) Building either structure when the data never changes: prefix sums are simpler.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a max segment tree with `new SegmentTree(values, Math.max, -Infinity)` for `[2, 9, 4, 7]`. Correct result: `query(2, 3)` is 7; after `update(3, 1)` it is 4, and `query(0, 3)` is still 9.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Fenwick tree or segment tree?', a: 'Fenwick: shorter code and half the memory, good for sums and counts where a range is the difference of two prefixes. Segment tree: also handles min and max, and supports range updates with lazy propagation.' },
        { q: 'Range Sum Query - Mutable.', a: 'Either structure. Keep a copy of the current values so a "set" can be turned into a difference for a Fenwick tree.' },
        { q: 'Static range minimum with very many queries?', a: 'A sparse table: precompute the minimum of every block whose length is a power of two (O(n log n)), then answer any range with two overlapping blocks in O(1).' },
      ] },
      { t: 'keypoints', items: ['Use these when updates and range queries are mixed: both O(log n).', 'A segment tree node holds the answer for a range; it works for sum, min, max and more.', 'A Fenwick tree is a tiny array driven by i & -i, ideal for sums and counts.', 'If the data does not change, plain prefix sums are better.'] },
    ],
  },
  {
    id: 'graphs', title: 'Graphs: BFS, DFS, topological sort & Dijkstra', minutes: 34, part: 'Part 5 · Graphs & DP',
    summary: 'Model maps, networks and grids as nodes and edges, then pick the right traversal: BFS for shortest hops, DFS for exploration, Kahn for ordering, Dijkstra for weights.',
    blocks: [
      { t: 'h', text: 'Everything is a graph' },
      { t: 'p', text: 'A **graph** is a set of **nodes** (vertices) connected by **edges**. Cities and roads, people and friendships, web pages and links, courses and prerequisites, even a maze grid. Edges can be **directed** (one-way, like Instagram follow) or **undirected** (friendship), and **weighted** (distance, cost) or not.' },
      { t: 'p', text: 'Graph interview questions look scary only because the graph is often **hidden**: a word ladder where words are nodes and one-letter changes are edges, or a grid where each cell connects to its 4 neighbours. Spot the nodes and edges and the rest is standard. In the table below, `V` is the number of nodes, `E` the number of edges, and the **degree** `deg u` is how many edges leave node u.' },
      { t: 'analogy', title: 'Think of it like this', text: 'A metro map. Stations are the nodes, tracks between neighbouring stations are the edges, and travel times are the weights. The drawing can be stretched any way you like: only **what connects to what** matters.' },
      { t: 'table', title: 'Three ways to store a graph', head: ['Representation', 'Space', 'Edge u→v? / list neighbours', 'Use when'], rows: [
        ['**Adjacency list** (node → array of neighbours)', '`O(V + E)`', '`O(deg u)` / `O(deg u)`', 'the default; most real graphs'],
        ['Adjacency matrix (`V × V` grid)', '`O(V²)`', '`O(1)` / `O(V)`', 'many edges, few nodes'],
        ['Edge list (array of pairs)', '`O(E)`', '`O(E)` / `O(E)`', 'input data, Kruskal (next lecture)'],
      ] },
      { t: 'code', lang: 'js', title: 'buildGraph.js', code: `function buildGraph(edges, directed = false) {
  const graph = new Map();
  const add = (u, v) => {
    if (!graph.has(u)) graph.set(u, []);
    graph.get(u).push(v);
  };
  for (const [u, v] of edges) {
    add(u, v);
    if (!directed) add(v, u);
    else if (!graph.has(v)) graph.set(v, []);
  }
  return graph;
}
const edges = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'F'], ['E', 'F']];
const g = buildGraph(edges);
console.log(g.get('A'), g.get('F'));`, output: "[ 'B', 'C' ] [ 'D', 'E' ]", notes: [{ line: 9, text: 'Undirected: store the edge in BOTH directions' }, { line: 10, text: 'Directed: still register v so sink nodes exist as keys' }] },
      { t: 'diagram', kind: 'graph', title: 'The graph we will explore', nodes: [
        { id: 'A', label: 'A', x: 8, y: 50, tone: 'violet' }, { id: 'B', label: 'B', x: 35, y: 18 }, { id: 'C', label: 'C', x: 35, y: 82 },
        { id: 'D', label: 'D', x: 65, y: 18 }, { id: 'E', label: 'E', x: 65, y: 82 }, { id: 'F', label: 'F', x: 92, y: 50, tone: 'green' },
      ], edges: [{ from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' }, { from: 'D', to: 'F' }, { from: 'E', to: 'F' }] },
      { t: 'h', text: 'BFS: expanding like a ripple' },
      { t: 'p', text: '**Breadth-first search** visits all nodes 1 edge away, then all nodes 2 edges away, and so on, using a **queue**. In an **unweighted** graph the first time BFS reaches a node is via a shortest path. That makes BFS *the* tool for "minimum number of steps/moves/hops".' },
      { t: 'diagram', kind: 'cells', title: 'BFS from A on the graph above', rows: [
        { label: 'queue start', cells: ['A'], highlight: [0] },
        { label: 'pop A → add B, C   (dist 1)', cells: ['B', 'C'], highlight: [0, 1] },
        { label: 'pop B → add D, pop C → add E   (dist 2)', cells: ['D', 'E'], highlight: [0, 1] },
        { label: 'pop D → add F   (dist 3), E would add F but F is visited', cells: ['F'], highlight: [0] },
      ], caption: 'dist(F) = 3. Notice how nodes leave the queue in order of distance: 0, 1, 1, 2, 2, 3.' },
      { t: 'hand', text: 'Why is the first visit the shortest? BFS finishes **everyone 1 step away** before it looks at anyone 2 steps away. So when a node first shows up, no shorter route can be hiding: all shorter distances were already fully checked.' },
      { t: 'code', lang: 'js', title: 'bfs.js', code: `function shortestPath(graph, start, goal) {
  const dist = new Map([[start, 0]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) { // head index = O(1) dequeue
    const node = queue[head];
    if (node === goal) return dist.get(node);
    for (const next of graph.get(node) ?? []) {
      if (!dist.has(next)) {          // visited check
        dist.set(next, dist.get(node) + 1);
        queue.push(next);             // mark visited when ENQUEUED
      }
    }
  }
  return -1; // unreachable
}
console.log(shortestPath(g, 'A', 'F'), shortestPath(g, 'A', 'Z'));`, output: '3 -1', notes: [{ line: 4, text: 'Moving a head index avoids the O(n) cost of queue.shift()' }, { line: 8, text: 'dist doubles as the visited set. Without a visited check a cycle makes BFS loop forever' }, { line: 10, text: 'Mark when you ENQUEUE, not when you dequeue, or a node can be queued many times' }] },
      { t: 'p', text: 'Complexity: every node is enqueued once and every edge examined once (twice if undirected) → **`O(V + E)`** time, `O(V)` space.' },
      { t: 'callout', kind: 'interview', title: 'BFS or DFS?', text: 'Shortest path in an **unweighted** graph, fewest steps, level-by-level, nearest X → **BFS**. Explore all paths, connected components, cycle detection, backtracking, topological order, "does a path exist" → **DFS** (or BFS, both are fine). Weighted shortest path → Dijkstra.' },
      { t: 'h3', text: 'Multi-source BFS: Rotting Oranges' },
      { t: 'p', text: 'In a grid, `2` is a rotten orange, `1` is fresh and `0` is empty. Every minute rot spreads to the four neighbours. How many minutes until nothing is fresh? Put **all rotten cells into the queue at the start**. BFS then spreads from all of them together, and each round of the queue is one minute.' },
      { t: 'code', lang: 'js', title: 'rottingOranges.js', code: `function orangesRotting(grid) {
  let queue = [];
  let fresh = 0;
  grid.forEach((row, r) => row.forEach((v, c) => {
    if (v === 2) queue.push([r, c]);
    if (v === 1) fresh++;
  }));
  let minutes = 0;
  while (queue.length && fresh > 0) {
    const next = [];
    for (const [r, c] of queue) {
      for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (grid[nr]?.[nc] !== 1) continue;
        grid[nr][nc] = 2;
        fresh--;
        next.push([nr, nc]);
      }
    }
    queue = next;
    minutes++;
  }
  return fresh === 0 ? minutes : -1;
}
console.log(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]));
console.log(orangesRotting([[2, 0, 1]]));`, output: '4\n-1', notes: [{ line: 5, text: 'Every rotten orange is a starting point with distance 0' }, { line: 11, text: 'One whole round = one minute' }, { line: 14, text: 'Mark as rotten when queued, which is also the visited marker' }, { line: 22, text: 'A fresh orange that rot can never reach gives -1' }] },
      { t: 'diagram', kind: 'cells', title: 'The minute at which each orange rots (first example)', rows: [
        { label: 'row 0', cells: [0, 1, 2], highlight: [0] },
        { label: 'row 1', cells: [1, 2, '-'] },
        { label: 'row 2', cells: ['-', 3, 4] },
      ], caption: 'Each number is the BFS distance from the nearest source. The answer is the largest one: 4.' },
      { t: 'h', text: 'DFS: go deep, then backtrack' },
      { t: 'p', text: '**Depth-first search** follows one path as far as it can, then backs up and tries the next branch. Implemented with recursion (the call stack acts as the stack). On a **grid**, each cell has up to 4 neighbours. Classic: *Number of Islands* — count connected blobs of `"1"`s.' },
      { t: 'diagram', kind: 'cells', title: 'DFS from A on the graph above: the current path', rows: [
        { label: 'go deep', cells: ['A', 'B', 'D', 'F', 'E', 'C'] },
        { label: 'visit number', cells: [1, 2, 3, 4, 5, 6] },
      ], caption: 'A to B to D to F to E to C. Only when a node has no unvisited neighbour does DFS step back.' },
      { t: 'code', lang: 'js', title: 'dfs.js', code: `// uses "g" from buildGraph.js
function dfsOrder(graph, node, seen = new Set(), order = []) {
  seen.add(node);
  order.push(node);
  for (const next of graph.get(node) ?? []) {
    if (!seen.has(next)) dfsOrder(graph, next, seen, order);
  }
  return order;
}
console.log(dfsOrder(g, 'A').join(' '));`, output: 'A B D F E C', notes: [{ line: 3, text: 'Mark before exploring, otherwise a loop in the graph recurses forever' }, { line: 6, text: 'The recursive call is the "go deeper" step' }] },
      { t: 'code', lang: 'js', title: 'numIslands.js', code: `function numIslands(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function sink(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols) return; // out of bounds
    if (grid[r][c] !== '1') return;                       // water or visited
    grid[r][c] = '0';                                     // mark visited
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        islands++;
        sink(r, c); // erase the whole island
      }
    }
  }
  return islands;
}
const map = [['1', '1', '0', '0'], ['0', '1', '0', '0'], ['0', '0', '1', '1']];
console.log(numIslands(map));`, output: '2', notes: [{ line: 7, text: 'Bounds check FIRST, before indexing the grid' }, { line: 9, text: 'Overwriting the cell is the visited marker. Copy the grid first if the caller needs it intact' }, { line: 17, text: 'Each unvisited land cell starts a new island; sinking removes the rest of it' }] },
      { t: 'callout', kind: 'warn', title: 'Recursion depth', text: 'A 1000 × 1000 all-land grid makes DFS recursion a million frames deep: stack overflow. In that case use an explicit stack or BFS. Also remember grids are `O(rows × cols)` time.' },
      { t: 'quiz', q: 'Where do you mark a node as visited in BFS to avoid duplicates in the queue?', options: ['When you dequeue it', 'When you enqueue it', 'After the whole BFS', 'You do not need to'], answer: 1, why: 'If you wait until dequeue, the same node can be added by several neighbours before it is processed, bloating the queue (and in worst cases blowing up time).' },
      { t: 'h', text: 'Topological sort: order with dependencies' },
      { t: 'p', text: 'You have courses with prerequisites: a **DAG** (directed acyclic graph). A **topological order** lists every node before the nodes that depend on it. **Kahn\'s algorithm**: count each node\'s **in-degree** (incoming edges); repeatedly take nodes with in-degree 0 (nothing left blocking them), output them, and decrement their neighbours. If you cannot output all nodes, there is a **cycle** (e.g. A needs B, B needs A) and no valid order exists.' },
      { t: 'diagram', kind: 'graph', title: 'Course prerequisites (arrow = "must be done before")', nodes: [
        { id: '0', label: 'DSA', x: 10, y: 50, tone: 'violet' }, { id: '1', label: 'DBMS', x: 45, y: 18, tone: 'cyan' },
        { id: '2', label: 'OS', x: 45, y: 82, tone: 'cyan' }, { id: '3', label: 'System Design', x: 85, y: 50, tone: 'green' },
      ], edges: [{ from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true }, { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true }], caption: 'In-degrees: DSA 0, DBMS 1, OS 1, System Design 2. Start with DSA, then DBMS and OS become free, then System Design.' },
      { t: 'code', lang: 'js', title: 'topoSort.js', code: `function findOrder(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course]++;
  }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);

  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    order.push(node);
    for (const next of graph[node]) {
      if (--indegree[next] === 0) queue.push(next);
    }
  }
  return order.length === numCourses ? order : []; // [] means a cycle
}
console.log(findOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]));
console.log(findOrder(2, [[0, 1], [1, 0]]));`, output: '[0, 1, 2, 3]\n[]', notes: [{ line: 5, text: 'Edge direction: prerequisite → course' }, { line: 9, text: 'Start with everything that has no prerequisites' }, { line: 16, text: 'One prerequisite finished: when the count hits 0 the course is unlocked' }, { line: 19, text: 'Fewer nodes output than exist = cycle = impossible. This is "Course Schedule" in one line' }] },
      { t: 'h3', text: 'The same job with DFS, and finding cycles' },
      { t: 'p', text: 'In a directed graph, "visited" is not enough: reaching a finished node is fine, reaching a node that is **still on the current path** means a cycle. So give each node three states. As a bonus, the order in which nodes **finish**, reversed, is a topological order.' },
      { t: 'diagram', kind: 'flow', title: 'The life of a node during DFS', direction: 'row', steps: [
        { label: 'new', sub: 'not seen', tone: 'gray' },
        { label: 'in path', sub: 'exploring its neighbours', tone: 'amber' },
        { label: 'done', sub: 'added to the finish list', tone: 'green' },
      ], edges: ['visit', 'all neighbours done'], caption: 'An edge that points to an "in path" node closes a loop.' },
      { t: 'code', lang: 'js', title: 'topoDfs.js', code: `function topoByDfs(n, edges) {         // edge [u, v] means u before v
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) graph[u].push(v);
  const state = new Array(n).fill(0);   // 0 new, 1 in path, 2 done
  const finished = [];

  function visit(u) {
    if (state[u] === 1) return false;   // back to my own path: cycle
    if (state[u] === 2) return true;    // already handled
    state[u] = 1;
    for (const v of graph[u]) if (!visit(v)) return false;
    state[u] = 2;
    finished.push(u);
    return true;
  }
  for (let u = 0; u < n; u++) if (!visit(u)) return null;
  return finished.reverse();
}
console.log(topoByDfs(4, [[0, 1], [0, 2], [1, 3], [2, 3]]));
console.log(topoByDfs(3, [[0, 1], [1, 2], [2, 0]]));`, output: '[0, 2, 1, 3]\nnull', notes: [{ line: 8, text: 'The test that finds a directed cycle' }, { line: 13, text: 'A node is added only after everything that depends on it' }, { line: 17, text: 'So reversing gives "prerequisites first". Several orders can be valid' }] },
      { t: 'h3', text: 'Two colours: is the graph bipartite?' },
      { t: 'p', text: 'A graph is **bipartite** if its nodes can be split into two teams so that every edge joins different teams. Colour a start node, give every neighbour the other colour, and look for a clash.' },
      { t: 'code', lang: 'js', title: 'isBipartite.js', code: `function isBipartite(graph) {          // graph[u] = list of neighbours
  const colour = new Array(graph.length).fill(0);
  for (let start = 0; start < graph.length; start++) {
    if (colour[start] !== 0) continue;
    colour[start] = 1;
    const queue = [start];
    for (let head = 0; head < queue.length; head++) {
      const u = queue[head];
      for (const v of graph[u]) {
        if (colour[v] === colour[u]) return false;
        if (colour[v] === 0) {
          colour[v] = -colour[u];
          queue.push(v);
        }
      }
    }
  }
  return true;
}
console.log(isBipartite([[1, 3], [0, 2], [1, 3], [0, 2]]));  // square
console.log(isBipartite([[1, 2], [0, 2], [0, 1]]));          // triangle`, output: 'true\nfalse', notes: [{ line: 3, text: 'The graph may have separate pieces, so try every start' }, { line: 10, text: 'Neighbours with the same colour: an odd-length cycle exists' }, { line: 12, text: '1 becomes -1 and back' }] },
      { t: 'h', text: 'Dijkstra: shortest path with weights' },
      { t: 'p', text: 'BFS counts edges, but with **weights** (km, minutes, cost) the path with fewer edges may be longer. **Dijkstra** (non-negative weights only) keeps a **priority queue** of `[distance, node]`: always settle the closest unsettled node, then try to improve its neighbours ("relax" the edges).' },
      { t: 'hand', text: 'Every distance starts as a **guess**. "Relaxing" an edge just means: "Would going through me be cheaper than your current guess? If yes, update it." The closest unfinished node can be locked in: any detour starts from somewhere already farther away, and no road has a negative length.' },
      { t: 'diagram', kind: 'graph', title: 'Weighted graph: shortest A → D?', nodes: [
        { id: 'A', label: 'A', x: 8, y: 50, tone: 'violet' }, { id: 'B', label: 'B', x: 50, y: 18 },
        { id: 'C', label: 'C', x: 40, y: 82 }, { id: 'D', label: 'D', x: 92, y: 50, tone: 'green' },
      ], edges: [{ from: 'A', to: 'B', label: '4', directed: true }, { from: 'A', to: 'C', label: '1', directed: true }, { from: 'C', to: 'B', label: '2', directed: true }, { from: 'B', to: 'D', label: '1', directed: true }, { from: 'C', to: 'D', label: '5', directed: true }], caption: 'A→B directly costs 4, but A→C→B costs 1 + 2 = 3. Best A→D = A→C→B→D = 4.' },
      { t: 'table', title: 'Dry run from A (distances to B, C, D)', head: ['Settle', 'B', 'C', 'D'], rows: [
        ['A (0)', '4', '1', 'unknown'],
        ['C (1)', '3', '1', '6'],
        ['B (3)', '3', '1', '4'],
        ['D (4)', '3', '1', '4'],
      ] },
      { t: 'code', lang: 'js', title: 'dijkstra.js', code: `// uses the MinHeap class from the heaps lecture
function dijkstra(graph, source) {
  const dist = new Map([[source, 0]]);
  const pq = new MinHeap((a, b) => a[0] - b[0]); // [distance, node]
  pq.push([0, source]);
  while (pq.size()) {
    const [d, u] = pq.pop();
    if (d > dist.get(u)) continue;          // stale entry, a better path was found
    for (const [v, w] of graph[u] ?? []) {
      const nd = d + w;
      if (nd < (dist.get(v) ?? Infinity)) { // relax the edge
        dist.set(v, nd);
        pq.push([nd, v]);
      }
    }
  }
  return dist;
}
const roads = { A: [['B', 4], ['C', 1]], B: [['D', 1]], C: [['B', 2], ['D', 5]], D: [] };
console.log(Object.fromEntries(dijkstra(roads, 'A')));`, output: "{ A: 0, B: 3, C: 1, D: 4 }", notes: [{ line: 4, text: 'Heap ordered by distance so the closest node pops first' }, { line: 8, text: 'We push duplicates instead of decreasing keys; skip outdated ones here' }, { line: 11, text: 'Found a cheaper route to v → remember and queue it' }] },
      { t: 'h3', text: 'Getting the path, not just the distance' },
      { t: 'p', text: 'Interviewers often follow up with "which route?". Remember, for every node, **who gave it its best distance** (its parent). Then walk the parents back from the goal and reverse. The same trick works in BFS.' },
      { t: 'code', lang: 'js', title: 'dijkstraPath.js', code: `// uses the MinHeap class from the heaps lecture and "roads" from above
function shortestRoute(graph, source, goal) {
  const dist = new Map([[source, 0]]);
  const parent = new Map();
  const pq = new MinHeap((a, b) => a[0] - b[0]);
  pq.push([0, source]);
  while (pq.size()) {
    const [d, u] = pq.pop();
    if (u === goal) break;
    if (d > dist.get(u)) continue;
    for (const [v, w] of graph[u] ?? []) {
      if (d + w < (dist.get(v) ?? Infinity)) {
        dist.set(v, d + w);
        parent.set(v, u);
        pq.push([d + w, v]);
      }
    }
  }
  if (!dist.has(goal)) return null;
  const path = [goal];
  while (path[0] !== source) path.unshift(parent.get(path[0]));
  return { cost: dist.get(goal), path };
}
console.log(JSON.stringify(shortestRoute(roads, 'A', 'D')));`, output: '{"cost":4,"path":["A","C","B","D"]}', notes: [{ line: 9, text: 'Safe to stop: when the goal is popped its distance is final' }, { line: 14, text: 'Overwritten whenever a cheaper way is found' }, { line: 21, text: 'Follow parents backwards from the goal' }] },
      { t: 'h3', text: 'Negative weights: Bellman-Ford' },
      { t: 'p', text: 'A shortest path visits each node at most once, so it uses at most `V - 1` edges. **Bellman-Ford** simply relaxes **every edge**, `V - 1` times. If an edge can still be improved after that, there is a **negative cycle**: a loop that gets cheaper every time round, so "shortest" has no answer.' },
      { t: 'code', lang: 'js', title: 'bellmanFord.js', code: `function bellmanFord(n, edges, source) {   // edges: [u, v, w], directed
  const dist = new Array(n).fill(Infinity);
  dist[source] = 0;
  for (let round = 1; round < n; round++) {
    let changed = false;
    for (const [u, v, w] of edges) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
      }
    }
    if (!changed) break;
  }
  for (const [u, v, w] of edges) {
    if (dist[u] + w < dist[v]) return null;  // negative cycle
  }
  return dist;
}
console.log(bellmanFord(4, [[0, 1, 4], [0, 2, 5], [2, 1, -3], [1, 3, 1]], 0));
console.log(bellmanFord(2, [[0, 1, 1], [1, 0, -2]], 0));`, output: '[0, 2, 5, 3]\nnull', notes: [{ line: 4, text: 'V - 1 rounds are always enough' }, { line: 7, text: 'The same "relax" step as Dijkstra; Infinity + w stays Infinity' }, { line: 12, text: 'Nothing changed: finished early' }, { line: 15, text: 'Still improving after V - 1 rounds is only possible with a negative cycle' }] },
      { t: 'p', text: 'The "cheapest flight with at most K stops" question is Bellman-Ford with `K + 1` rounds, where each round reads from a **copy** of the previous distances so that one round adds only one flight.' },
      { t: 'h3', text: 'All pairs at once: Floyd-Warshall' },
      { t: 'p', text: 'For a small graph (a few hundred nodes) you can find every shortest distance with three loops. The question asked for each middle node `k` is: "is going from `i` to `j` **through k** shorter than what I have?"' },
      { t: 'code', lang: 'js', title: 'floydWarshall.js', code: `function floydWarshall(n, edges) {
  const d = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
  for (const [u, v, w] of edges) d[u][v] = Math.min(d[u][v], w);

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
      }
    }
  }
  return d;
}
console.log(JSON.stringify(floydWarshall(3, [[0, 1, 4], [1, 2, 1], [0, 2, 7], [2, 0, 2]])));`, output: '[[0,4,5],[3,0,1],[2,6,0]]', notes: [{ line: 6, text: 'The middle node k MUST be the outer loop' }, { line: 9, text: 'DP: best path from i to j using only middle nodes 0..k. O(V³) time, O(V²) space' }] },
      { t: 'table', title: 'Which shortest-path tool?', head: ['Situation', 'Use', 'Time'], rows: [
        ['All edges cost the same', 'BFS', '`O(V + E)`'],
        ['Weights are only 0 or 1', '0-1 BFS: 0-edges go to the front of a deque', '`O(V + E)`'],
        ['Non-negative weights', 'Dijkstra', '`O((V + E) log V)`'],
        ['Negative weights, or a limit on edges', 'Bellman-Ford', '`O(V x E)`'],
        ['Every pair, small V', 'Floyd-Warshall', '`O(V³)`'],
        ['Directed graph with no cycles', 'relax edges in topological order', '`O(V + E)`'],
      ] },
      { t: 'callout', kind: 'remember', title: 'Complexity cheat-sheet', text: 'BFS / DFS: `O(V + E)`. Topological sort: `O(V + E)`. Dijkstra with a binary heap: `O((V + E) log V)`. Bellman-Ford (handles negative edges): `O(V·E)`. Floyd-Warshall (all pairs): `O(V³)`. **Dijkstra fails with negative edge weights.**' },
      { t: 'hand', text: 'For a graph problem, first write down 3 things: what the nodes are, what the edges are, and whether it is directed. After that, choosing BFS or DFS takes 10 seconds.' },
      { t: 'quiz', q: 'Shortest path in a maze where every move costs 1. Best algorithm?', options: ['DFS', 'BFS', 'Dijkstra with a heap (needed)', 'Topological sort'], answer: 1, why: 'All edges have equal weight, so BFS finds shortest paths in O(V + E). Dijkstra works too but is unnecessary overhead.' },
      { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
        ['Search never ends', 'no visited set', 'mark nodes before expanding them'],
        ['Queue becomes huge', 'marked when dequeued', 'mark when enqueued'],
        ['Path found in one direction only', 'undirected edge stored once', 'add both `u to v` and `v to u`'],
        ['Cycle reported where there is none', 'directed graph checked with only "visited"', 'use three states, or Kahn'],
        ['Wrong shortest distance', 'BFS used on weighted edges, or Dijkstra with negative ones', 'pick from the table above'],
      ] },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Using `buildGraph`, write `countComponents(n, edges)` that returns the number of separate pieces of an undirected graph with nodes `0..n-1`. Remember that a node with no edges is still a piece. Correct result: `(5, [[0,1],[1,2],[3,4]])` gives 2 and `(4, [])` gives 4.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Detect a cycle in an undirected graph.', a: 'DFS carrying the parent: if you meet a visited node that is NOT the parent, there is a cycle. Or use Union-Find (next lecture): if an edge joins two nodes already in the same set, it forms a cycle.' },
        { q: 'Detect a cycle in a directed graph.', a: 'Kahn\'s algorithm (fewer than V nodes output), or DFS with three states: unvisited, in current path, done. Reaching an in-path node means a cycle.' },
        { q: 'Rotting Oranges / 01 Matrix / Word Ladder.', a: 'Multi-source BFS: put ALL starting cells in the queue at once with distance 0 and expand in rounds. The number of rounds is the answer. Word Ladder treats words as nodes, one-letter edits as edges.' },
        { q: 'Clone Graph / Number of Provinces / Is Graph Bipartite?', a: 'All traversals with a visited map. Clone: map old node → new node. Provinces: count DFS starts. Bipartite: BFS/DFS 2-colouring; a conflict means odd cycle.' },
        { q: 'Interview: Why does Dijkstra fail with negative edges?', a: 'It assumes once a node is popped its distance is final, because any other route can only add non-negative cost. A negative edge could later reduce it. Use Bellman-Ford instead.' },
        { q: 'What are strongly connected components and bridges?', a: 'In a directed graph, a strongly connected component is a group where every node can reach every other (found with Kosaraju or Tarjan in O(V + E)). A bridge is an undirected edge whose removal disconnects the graph (Tarjan low-link values). Knowing the definitions is usually enough for fresher interviews.' },
        { q: 'Interview: BFS vs DFS memory?', a: 'BFS stores a whole frontier (up to the widest level); DFS stores the current path (up to the depth). For wide, shallow graphs DFS is lighter; for deep, narrow ones BFS is.' },
      ] },
      { t: 'keypoints', items: ['Model the problem: nodes, edges, directed?, weighted?. Grids and word puzzles are hidden graphs.', 'Adjacency list (O(V + E) space) is the default representation.', 'BFS (queue) = fewest edges in unweighted graphs; mark visited when enqueuing; O(V + E).', 'DFS (recursion/stack) = components, paths, cycles; beware deep recursion on big grids.', 'Kahn\'s topological sort: indegree 0 queue; output size < V means a cycle.', 'Dijkstra = priority queue + relaxation, non-negative weights only, O((V + E) log V).'] },
    ],
  },
  {
    id: 'union-find', title: 'Union-Find (disjoint sets)', minutes: 16, part: 'Part 5 · Graphs & DP',
    summary: 'Keep track of which things are connected while connections keep arriving, using one small array and two clever ideas.',
    blocks: [
      { t: 'h', text: 'The question it answers' },
      { t: 'p', text: 'People keep becoming friends, and at any moment you want to know: "Are A and B in the same friend circle?" **Union-Find** (also called **Disjoint Set Union**, DSU) keeps items in non-overlapping groups with two operations: **find(x)** (which group is x in?) and **union(a, b)** (merge the two groups).' },
      { t: 'analogy', title: 'Think of it like this', text: 'Every club has one leader. To check whether two people are in the same club, each asks "who is your leader?" up the chain until someone is their own leader. To merge two clubs, one leader starts reporting to the other.' },
      { t: 'p', text: 'We store this as a `parent` array. `parent[x]` is who x reports to. A **root** (leader) is its own parent. Each group is a small tree, and the root names the group.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run with 6 items (cells show parent[i])', rows: [
        { label: 'index', cells: [0, 1, 2, 3, 4, 5] },
        { label: 'start', cells: [0, 1, 2, 3, 4, 5] },
        { label: 'union(0, 1)', cells: [0, 0, 2, 3, 4, 5], highlight: [1] },
        { label: 'union(2, 3)', cells: [0, 0, 2, 2, 4, 5], highlight: [3] },
        { label: 'union(1, 3)', cells: [0, 0, 0, 2, 4, 5], highlight: [2] },
      ], caption: 'union(1, 3) finds the roots 0 and 2, then makes 2 report to 0. Groups now: {0,1,2,3}, {4}, {5}.' },
      { t: 'hand', text: 'Read `parent` as a list of "who do I report to?". `[0, 0, 0, 2, 4, 5]` says item 3 reports to 2, and 2 reports to 0, and 0 reports to itself, so 0 is the boss. Notice that union moved only the **boss** of the second group. Everyone below came along for free.' },
      { t: 'diagram', kind: 'tree', title: 'The big group as a tree', root: { label: '0', sub: 'root', tone: 'violet', children: [
        { label: '1' },
        { label: '2', children: [{ label: '3' }] },
      ] }, caption: 'find(3) climbs 3 → 2 → 0.' },
      { t: 'h', text: 'Two ideas that make it fast' },
      { t: 'steps', items: [
        { title: 'Union by size', text: 'Always hang the **smaller** tree under the bigger one. This keeps trees short.' },
        { title: 'Path compression', text: 'While climbing to the root, re-point nodes closer to it, so the next find is shorter.' },
      ] },
      { t: 'hand', text: 'Path compression is like saving a phone number. The first time, you ask around: your manager, their manager, up to the head. Along the way you update your contact list so that next time you can skip people. The group does not change, only the route gets shorter.' },
      { t: 'diagram', kind: 'graph', title: 'Path halving: the chain 3, 2, 1, 0 after one find(3)', nodes: [
        { id: '0', label: '0 (root)', x: 50, y: 12, tone: 'violet' }, { id: '1', label: '1', x: 30, y: 52 },
        { id: '2', label: '2', x: 72, y: 52 }, { id: '3', label: '3', x: 30, y: 90, tone: 'green' },
      ], edges: [{ from: '1', to: '0', directed: true }, { from: '3', to: '1', directed: true, label: 'new' }, { from: '2', to: '1', directed: true }], caption: 'Before: 3 pointed to 2. find(3) re-points 3 to its grandparent 1, then jumps to 1, so the walk is shorter now and next time.' },
      { t: 'code', lang: 'js', title: 'unionFind.js', code: `class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.groups = n;
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]]; // compress
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false; // already connected
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.groups--;
    return true;
  }
}
const uf = new UnionFind(6);
uf.union(0, 1); uf.union(2, 3); uf.union(1, 3);
console.log(uf.find(3) === uf.find(0), uf.find(4) === uf.find(0), uf.groups);`, output: 'true false 3', notes: [{ line: 3, text: 'At the start everyone is their own leader' }, { line: 9, text: 'Point x at its grandparent while walking up (path halving, a form of path compression)' }, { line: 17, text: 'Returning false is very useful: this edge would create a loop' }, { line: 18, text: 'Make ra the bigger group, then hang rb under it' }, { line: 21, text: 'Each successful merge reduces the group count by one' }] },
      { t: 'p', text: 'With both ideas, each operation costs **almost `O(1)`** amortized (averaged over many calls). The exact bound is written `O(α(n))`, where α is the inverse Ackermann function: it is at most about 4 for any input you will ever see. Space is `O(n)`.' },
      { t: 'quiz', q: 'union(a, b) returns false. What does that tell you?', options: ['The items do not exist', 'a and b were already in the same group', 'The structure is full', 'a is bigger than b'], answer: 1, why: 'Both finds returned the same root, so there was nothing to merge.' },
      { t: 'h', text: 'Use 1: count groups' },
      { t: 'p', text: 'In graph words (from the previous lecture), items are **nodes**, connections are **edges**, and each group is a **connected component**.' },
      { t: 'code', lang: 'js', title: 'provinces.js', code: `// uses the UnionFind class above
// isConnected[i][j] === 1 means city i has a road to city j
function countProvinces(isConnected) {
  const n = isConnected.length;
  const uf = new UnionFind(n);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (isConnected[i][j] === 1) uf.union(i, j);
    }
  }
  return uf.groups;
}
console.log(countProvinces([[1, 1, 0], [1, 1, 0], [0, 0, 1]]));`, output: '2', notes: [{ line: 7, text: 'Roads work both ways, so check each pair once' }, { line: 11, text: 'The number of groups left is the answer' }] },
      { t: 'h', text: 'Use 2: find the edge that closes a loop' },
      { t: 'p', text: 'Add edges one by one. The first edge whose two ends are **already connected** makes a **cycle** (a loop).' },
      { t: 'code', lang: 'js', title: 'redundantConnection.js', code: `// uses the UnionFind class above. Nodes are numbered from 1
function redundantEdge(edges) {
  const uf = new UnionFind(edges.length + 1);
  for (const [a, b] of edges) {
    if (!uf.union(a, b)) return [a, b];
  }
  return [];
}
console.log(redundantEdge([[1, 2], [1, 3], [2, 3]]));`, output: '[2, 3]', notes: [{ line: 3, text: 'One extra slot so node numbers can be used as indices directly' }, { line: 5, text: 'A failed union is a detected cycle' }] },
      { t: 'h', text: 'Use 3: cheapest way to connect everything (Kruskal)' },
      { t: 'p', text: 'Connect all offices with the least total cable. The result is a **minimum spanning tree**: it links every node, has no loops, and has the smallest total weight (cost). **Kruskal\'s algorithm** is greedy: take edges from cheapest to dearest, and keep an edge only if it joins two different groups.' },
      { t: 'diagram', kind: 'graph', title: 'Five possible cables with costs', nodes: [
        { id: 'A', label: 'A', x: 10, y: 20, tone: 'violet' }, { id: 'B', label: 'B', x: 80, y: 15 },
        { id: 'C', label: 'C', x: 20, y: 85 }, { id: 'D', label: 'D', x: 88, y: 80 },
      ], edges: [{ from: 'A', to: 'B', label: '4' }, { from: 'A', to: 'C', label: '1' }, { from: 'B', to: 'C', label: '2' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'D', label: '8' }], caption: 'Take 1 (A-C), take 2 (B-C), skip 4 (A and B already connected), take 5 (B-D). Total 8.' },
      { t: 'code', lang: 'js', title: 'kruskal.js', code: `// uses the UnionFind class above. edges: [u, v, cost]
function minCostToConnect(n, edges) {
  const uf = new UnionFind(n);
  let total = 0;
  for (const [u, v, cost] of [...edges].sort((a, b) => a[2] - b[2])) {
    if (uf.union(u, v)) total += cost;
  }
  return uf.groups === 1 ? total : -1; // -1: cannot connect all
}
const cables = [[0, 1, 4], [0, 2, 1], [1, 2, 2], [1, 3, 5], [2, 3, 8]];
console.log(minCostToConnect(4, cables), minCostToConnect(3, [[0, 1, 7]]));`, output: '8 -1', notes: [{ line: 5, text: 'Cheapest first. Sorting dominates: O(E log E) for E edges' }, { line: 6, text: 'union refuses edges that would form a loop' }] },
      { t: 'table', title: 'Dry run: Kruskal on the five cables (A=0, B=1, C=2, D=3)', head: ['Edge', 'Cost', 'Already connected?', 'Total', 'Groups left'], rows: [
        ['A-C', '1', 'no, take it', '1', '3'],
        ['B-C', '2', 'no, take it', '3', '2'],
        ['A-B', '4', '**yes**, skip', '3', '2'],
        ['B-D', '5', 'no, take it', '8', '1'],
        ['C-D', '8', '**yes**, skip', '8', '1'],
      ] },
      { t: 'h3', text: 'The other spanning tree method: Prim' },
      { t: 'p', text: '**Prim\'s algorithm** grows one tree from a start node. At each step it adds the **cheapest edge that leaves the tree**, found with a min-heap. It looks like Dijkstra, with one difference: the priority is the cost of the single edge, not the total distance from the start.' },
      { t: 'code', lang: 'js', title: 'prim.js', code: `// uses the MinHeap class from the heaps lecture
function prim(n, edges) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    graph[u].push([w, v]);
    graph[v].push([w, u]);
  }
  const inTree = new Array(n).fill(false);
  const heap = new MinHeap((a, b) => a[0] - b[0]); // [cost, node]
  heap.push([0, 0]);
  let total = 0, count = 0;
  while (heap.size() && count < n) {
    const [cost, u] = heap.pop();
    if (inTree[u]) continue;         // already connected
    inTree[u] = true;
    total += cost;
    count++;
    for (const edge of graph[u]) if (!inTree[edge[1]]) heap.push(edge);
  }
  return count === n ? total : -1;
}
console.log(prim(4, [[0, 1, 4], [0, 2, 1], [1, 2, 2], [1, 3, 5], [2, 3, 8]]));`, output: '8', notes: [{ line: 10, text: 'Start anywhere; joining the first node costs nothing' }, { line: 14, text: 'An old heap entry for a node that is already in the tree' }, { line: 18, text: 'Offer every edge that now leaves the tree. O(E log E)' }] },
      { t: 'table', title: 'Kruskal or Prim?', head: ['', 'Kruskal', 'Prim'], rows: [
        ['Idea', 'cheapest edge anywhere that makes no loop', 'cheapest edge leaving the one growing tree'],
        ['Tools', 'sort + Union-Find', 'adjacency list + min-heap'],
        ['Natural when', 'you are given an edge list', 'you are given neighbours, or the graph is dense'],
      ] },
      { t: 'table', title: 'Union-Find or a graph search?', head: ['Situation', 'Better choice'], rows: [
        ['Edges arrive over time, many "connected?" questions', 'Union-Find'],
        ['One fixed graph, count components once', 'either DFS/BFS or Union-Find'],
        ['You need the actual path between two nodes', 'BFS or DFS'],
        ['Edges get removed', 'plain Union-Find cannot split groups'],
      ] },
      { t: 'hand', text: 'Memorise these two methods. They are short, and typing them quickly frees your head for the real problem.' },
      { t: 'quiz', q: 'Which of these can plain Union-Find NOT do efficiently?', options: ['Merge two groups', 'Count groups', 'Remove a connection and split a group', 'Detect a cycle while adding edges'], answer: 2, why: 'The structure only remembers who leads whom, not which connections caused it, so it cannot undo a merge.' },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes and fixes', text: '(1) Comparing `parent[a] === parent[b]` instead of `find(a) === find(b)`. (2) Linking `a` to `b` directly instead of linking their **roots**. (3) Decreasing the group count even when the union did nothing. (4) Allocating `n` slots when nodes are numbered `1..n`. (5) Using it on a **directed** graph to find cycles: it ignores direction.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add `largestGroup()` to the class: keep a field that is updated inside `union` from `size[ra]`. Correct result: with 6 items, after `union(0,1)`, `union(2,3)`, `union(1,3)` it returns 4.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Accounts Merge: join accounts that share an email.', a: 'Give each account an index. Keep a map from email to the first account that had it; on a repeat, union the two. Finally collect emails by root.' },
        { q: 'Number of Islands II: land is added one cell at a time.', a: 'Each new land cell starts as a new island (count + 1). Union it with each land neighbour, and lower the count for every successful union.' },
        { q: 'Why union by size AND path compression?', a: 'Each alone gives about O(log n) amortized. Together they give the near-constant inverse Ackermann bound.' },
        { q: 'How do you handle string items such as names?', a: 'Map each name to an index first, or use a Map as the parent table.' },
      ] },
      { t: 'keypoints', items: ['Union-Find tracks groups: find returns the leader, union merges.', 'A parent array is enough; a root is its own parent.', 'Union by size plus path compression makes operations nearly O(1) amortized.', 'A failed union means a cycle in an undirected graph.', 'Kruskal = sort edges by cost + Union-Find.'] },
    ],
  },
  {
    id: 'dynamic-programming', title: 'Dynamic programming', minutes: 30, part: 'Part 5 · Graphs & DP',
    summary: 'Not a mystery: recursion plus remembering. Learn the 5-step recipe, memo to tabulation, and the classic patterns (1D, knapsack, grid, strings).',
    blocks: [
      { t: 'h', text: 'DP = recursion that remembers' },
      { t: 'p', text: 'Remember the Fibonacci call tree from the recursion lecture: `fib(2)` was computed twice, and the repeats explode to `O(2ⁿ)`. **Dynamic programming** says: if the same sub-problem appears again, **store the answer the first time** and reuse it. That is all. The exponential tree collapses to `n` distinct sub-problems, so `O(n)`.' },
      { t: 'p', text: 'DP applies when a problem has (1) **overlapping sub-problems** (same smaller questions repeat) and (2) **optimal substructure** (the best answer is built from best answers of smaller pieces). If sub-problems do not overlap you just have divide and conquer.' },
      { t: 'analogy', title: 'Think of it like this', text: 'When preparing for an exam, you write formulas in a notebook so you do not derive them again and again. Memoization is that notebook: solve once, write the answer down, and next time just look it up.' },
      { t: 'diagram', kind: 'tree', title: 'fib(5) with a memo: repeated calls stop at once', root: { label: 'fib(5)', tone: 'violet', children: [
        { label: 'fib(4)', children: [
          { label: 'fib(3)', children: [
            { label: 'fib(2)', children: [{ label: 'fib(1)' }, { label: 'fib(0)' }] },
            { label: 'fib(1)' },
          ] },
          { label: 'fib(2)', sub: 'from memo', tone: 'green' },
        ] },
        { label: 'fib(3)', sub: 'from memo', tone: 'green' },
      ] }, caption: 'Green calls return immediately and grow no branches. Compare this with the full tree in the recursion lecture.' },
      { t: 'h', text: 'The 5-step recipe' },
      { t: 'steps', items: [
        { title: 'Define the state', text: 'What does `dp[i]` (or `dp[i][j]`) MEAN, in one English sentence? e.g. "fewest coins to make amount i". Most DP failures are a vague state.' },
        { title: 'Write the transition', text: 'How is `dp[i]` computed from smaller states? This is the recurrence. Think about the LAST choice you make.' },
        { title: 'Set base cases', text: 'The smallest states you know directly: `dp[0] = 0`, `dp[1] = 1`...' },
        { title: 'Choose the order', text: 'Top-down (recursion + memo) or bottom-up (loops, smaller states first so dependencies are ready).' },
        { title: 'Find the answer & optimise space', text: 'Which cell holds the answer? If `dp[i]` only needs the last 1-2 rows/values, keep only those.' },
      ] },
      { t: 'h', text: 'From recursion to memo to table (Fibonacci)' },
      { t: 'codetabs', tabs: [
        { label: '1. Naive O(2ⁿ)', lang: 'js', code: `function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}` },
        { label: '2. Memoized O(n)', lang: 'js', code: `function fib(n, memo = new Map()) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const result = fib(n - 1, memo) + fib(n - 2, memo);
  memo.set(n, result);
  return result;
}
console.log(fib(50));`, output: '12586269025', notes: [{ line: 3, text: 'Check the cache before doing any work' }, { line: 5, text: 'Store before returning. Time O(n), space O(n) for the map + recursion stack' }] },
        { label: '3. Tabulation O(n)', lang: 'js', code: `function fib(n) {
  if (n < 2) return n;
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;
  for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}` },
        { label: '4. O(1) space', lang: 'js', code: `function fib(n) {
  let a = 0, b = 1;            // dp[i-2], dp[i-1]
  for (let i = 0; i < n; i++) {
    [a, b] = [b, a + b];
  }
  return a;
}` },
        { label: 'Python', lang: 'python', code: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)` },
      ] },
      { t: 'table', title: 'Top-down vs bottom-up', head: ['', 'Memoization (top-down)', 'Tabulation (bottom-up)'], rows: [
        ['Style', 'recursion + cache', 'loops filling a table'],
        ['Computes', 'only needed sub-problems', 'all sub-problems'],
        ['Easier to', 'write from the recurrence', 'optimise space, avoid stack overflow'],
        ['Risk', 'deep recursion (n = 10⁵ may overflow)', 'must get the loop ORDER right'],
      ] },
      { t: 'hand', text: 'In an interview, write the memoized recursion first (the recurrence is easy to see), then say "I can convert this to bottom-up and also reduce the space." Showing both earns you extra credit.' },
      { t: 'h', text: 'Pattern 1: 1D decisions (House Robber)' },
      { t: 'p', text: 'Houses with money `[2, 7, 9, 3, 1]`; you cannot rob two adjacent houses. At house `i` you either **skip** it (keep `dp[i-1]`) or **rob** it (`dp[i-2] + nums[i]`). State: `dp[i]` = best total using houses `0..i`.' },
      { t: 'hand', text: 'Stand at one house and ask only about **this** one. Rob it? Then take its money plus the best you had two houses back. Skip it? Then keep the best you had one house back. Pick the bigger. You never need to remember which houses you chose, only those two totals.' },
      { t: 'diagram', kind: 'cells', title: 'dp[i] = max(dp[i-1], dp[i-2] + nums[i])', rows: [
        { label: 'nums', cells: [2, 7, 9, 3, 1] },
        { label: 'dp', cells: [2, 7, 11, 11, 12], highlight: [4], pointers: [{ index: 4, label: 'answer' }] },
      ], caption: 'dp[2] = max(7, 2 + 9) = 11. dp[3] = max(11, 7 + 3) = 11 (skip house 3). dp[4] = max(11, 11 + 1) = 12.' },
      { t: 'code', lang: 'js', title: 'houseRobber.js', code: `function rob(nums) {
  let prev2 = 0; // best up to i-2
  let prev1 = 0; // best up to i-1
  for (const money of nums) {
    const take = prev2 + money;
    const skip = prev1;
    [prev2, prev1] = [prev1, Math.max(take, skip)];
  }
  return prev1;
}
console.log(rob([2, 7, 9, 3, 1]), rob([5]), rob([]));`, output: '12 5 0', notes: [{ line: 5, text: 'Rob this house: we must have skipped the previous one' }, { line: 7, text: 'Slide the two-value window forward: O(1) space instead of an array' }] },
      { t: 'h', text: 'Pattern 2: coin change (unbounded knapsack)' },
      { t: 'p', text: 'Fewest coins to make `amount` from `coins = [1, 2, 5]`, amount `11`. State: `dp[a]` = fewest coins for amount `a`. Last coin used is `c`, so `dp[a] = 1 + dp[a - c]` for the best `c`. Greedy fails for sets like `[1, 3, 4]` with amount 6 (greedy 4+1+1, optimal 3+3), so DP it is.' },
      { t: 'diagram', kind: 'cells', title: 'coins [1, 2, 5]: dp[a] for a = 0..11', rows: [
        { label: 'amount a', cells: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
        { label: 'min coins', cells: [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3], highlight: [11], pointers: [{ index: 11, label: '5+5+1' }] },
      ], caption: 'dp[11] = 1 + min(dp[10], dp[9], dp[6]) = 1 + min(2, 3, 2) = 3.' },
      { t: 'code', lang: 'js', title: 'coinChange.js', code: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0; // zero coins make amount 0
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a && dp[a - c] + 1 < dp[a]) {
        dp[a] = dp[a - c] + 1;
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
console.log(coinChange([1, 2, 5], 11), coinChange([2], 3));`, output: '3 -1', notes: [{ line: 2, text: 'Infinity = "not reachable yet". Do not use 0 or -1 here, they would corrupt the min' }, { line: 3, text: 'Base case. Every other cell builds on it' }, { line: 6, text: 'Try each coin as the LAST coin used' }, { line: 11, text: 'Still Infinity means impossible. Complexity O(amount × coins)' }] },
      { t: 'quiz', q: 'Why initialise dp with Infinity (not 0) in coin change?', options: ['Style choice', 'So unreachable amounts never look like a valid cheap answer', 'JS requires it', 'To save memory'], answer: 1, why: 'We are minimising. A default of 0 would claim any amount is free. Infinity means "no solution found yet" and loses every min comparison.' },
      { t: 'h3', text: 'Counting ways instead of minimising' },
      { t: 'p', text: '*Coin Change II:* in how many ways can the coins make the amount? Order does not matter (`1+2` and `2+1` are one way). Put the **coin loop outside**: all uses of one coin are decided before the next coin is considered.' },
      { t: 'code', lang: 'js', title: 'coinWays.js', code: `function change(amount, coins) {
  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;                       // one way to make nothing: take nothing
  for (const c of coins) {
    for (let a = c; a <= amount; a++) {
      dp[a] += dp[a - c];
    }
  }
  return dp[amount];
}
console.log(change(5, [1, 2, 5]), change(3, [2]));`, output: '4 0', notes: [{ line: 3, text: 'The base case for counting is 1, not 0' }, { line: 4, text: 'Coins outside: combinations. Swapping the loops would count orderings (permutations)' }, { line: 6, text: 'Add the ways that end with this coin' }] },
      { t: 'table', title: 'Dry run: amount 5, coins [1, 2, 5]', head: ['After coin', 'dp[0]', 'dp[1]', 'dp[2]', 'dp[3]', 'dp[4]', 'dp[5]'], rows: [
        ['none', '1', '0', '0', '0', '0', '0'],
        ['1', '1', '1', '1', '1', '1', '1'],
        ['2', '1', '1', '2', '2', '3', '3'],
        ['5', '1', '1', '2', '2', '3', '4'],
      ] },
      { t: 'h', text: 'Pattern 3: 0/1 knapsack' },
      { t: 'p', text: 'Each item can be used **at most once**. Weights `[1, 3, 4]`, values `[15, 20, 30]`, capacity `4`. For each item and capacity `w`: skip it (`dp[w]`) or take it (`dp[w - weight] + value`). The 1D trick: loop capacity **backwards** so the item is not reused in the same pass.' },
      { t: 'diagram', kind: 'cells', title: 'Dry run: best value for each capacity 0..4', rows: [
        { label: 'capacity', cells: [0, 1, 2, 3, 4] },
        { label: 'no items', cells: [0, 0, 0, 0, 0] },
        { label: '+ w1 v15', cells: [0, 15, 15, 15, 15], highlight: [1, 2, 3, 4] },
        { label: '+ w3 v20', cells: [0, 15, 15, 20, 35], highlight: [3, 4] },
        { label: '+ w4 v30', cells: [0, 15, 15, 20, 35] },
      ], caption: 'At capacity 4, taking the weight-3 item gives 20 + dp[1] = 35, which beats the single weight-4 item (30).' },
      { t: 'code', lang: 'js', title: 'knapsack.js', code: `function knapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0); // dp[w] = best value with capacity w
  for (let i = 0; i < weights.length; i++) {
    for (let w = capacity; w >= weights[i]; w--) { // BACKWARDS
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}
console.log(knapsack([1, 3, 4], [15, 20, 30], 4));`, output: '35', notes: [{ line: 4, text: 'Backwards: dp[w - weight] still holds the value from BEFORE this item, so each item counts once. Forwards would allow reuse (that is unbounded knapsack / coin change)' }, { line: 5, text: 'max(skip, take)' }] },
      { t: 'hand', text: 'One array is doing the job of two: "before this item" and "after this item". Going from right to left, the cells on the left are still the **old** ones when you read them. Go left to right and you would read a cell that already took this item, and take it again.' },
      { t: 'callout', kind: 'tip', title: 'Subset-sum family', text: 'Partition Equal Subset Sum, Target Sum and Last Stone Weight II are all 0/1 knapsack with the same backwards loop. The state just becomes boolean (`dp[s]` = "can we reach sum s?") instead of a max value.' },
      { t: 'h3', text: 'Subset sum: can we make exactly this total?' },
      { t: 'p', text: '*Partition Equal Subset Sum:* can the array be split into two halves with the same sum? That is the same as asking whether some of the numbers add to `total / 2`. Each number is used at most once, so loop backwards.' },
      { t: 'code', lang: 'js', title: 'canPartition.js', code: `function canPartition(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const half = total / 2;
  const can = new Array(half + 1).fill(false);
  can[0] = true;
  for (const x of nums) {
    for (let s = half; s >= x; s--) {
      if (can[s - x]) can[s] = true;
    }
  }
  return can[half];
}
console.log(canPartition([1, 5, 11, 5]), canPartition([1, 2, 3, 5]));`, output: 'true false', notes: [{ line: 3, text: 'An odd total can never split evenly' }, { line: 6, text: 'The empty selection makes 0' }, { line: 8, text: 'Backwards, so x is not used twice' }] },
      { t: 'h', text: 'Grid DP: count the paths' },
      { t: 'p', text: 'A robot starts top-left and may move only **right or down**. How many paths reach the bottom-right? It can enter a cell only from above or from the left, so `paths[r][c]` is the sum of those two. The top row and left column have exactly one path each.' },
      { t: 'diagram', kind: 'cells', title: '3 rows x 4 columns: number of paths to each cell', rows: [
        { label: 'row 0', cells: [1, 1, 1, 1] },
        { label: 'row 1', cells: [1, 2, 3, 4] },
        { label: 'row 2', cells: [1, 3, 6, 10], highlight: [3], pointers: [{ index: 3, label: 'answer' }] },
      ] },
      { t: 'code', lang: 'js', title: 'uniquePaths.js', code: `function uniquePaths(rows, cols) {
  const dp = new Array(cols).fill(1); // first row
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      dp[c] += dp[c - 1];             // above + left
    }
  }
  return dp[cols - 1];
}
console.log(uniquePaths(3, 4), uniquePaths(3, 7));`, output: '10 28', notes: [{ line: 2, text: 'One row of memory is enough: each new row reuses it' }, { line: 5, text: 'Before the update dp[c] is the cell above; dp[c - 1] is already the cell to the left' }] },
      { t: 'h', text: 'Longest Increasing Subsequence' },
      { t: 'p', text: 'A **subsequence** keeps the original order but may skip items. In `[10, 9, 2, 5, 3, 7]` the longest increasing one has length 3, for example `2, 5, 7`. State: `dp[i]` = length of the longest increasing subsequence that **ends at** index `i`.' },
      { t: 'diagram', kind: 'cells', title: 'dp for [10, 9, 2, 5, 3, 7]', rows: [
        { label: 'nums', cells: [10, 9, 2, 5, 3, 7], highlight: [2, 3, 5] },
        { label: 'dp', cells: [1, 1, 1, 2, 2, 3], highlight: [5] },
      ] },
      { t: 'code', lang: 'js', title: 'lis.js', code: `function lengthOfLIS(nums) {
  const dp = new Array(nums.length).fill(1);
  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
  }
  return Math.max(0, ...dp);
}
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7]), lengthOfLIS([7, 7, 7]));`, output: '3 1', notes: [{ line: 5, text: 'Extend any earlier sequence that ends in a smaller value' }, { line: 8, text: 'The best one can end anywhere, so take the maximum. O(n²)' }] },
      { t: 'h3', text: 'LIS in O(n log n)' },
      { t: 'p', text: 'Keep an array `tails`, where `tails[k]` is the **smallest value that can end** an increasing subsequence of length `k + 1`. It is always sorted, so each new number finds its place with a binary search: it either replaces the first value `>= x`, or extends the array. The length of `tails` is the answer.' },
      { t: 'code', lang: 'js', title: 'lisFast.js', code: `function lengthOfLISFast(nums) {
  const tails = [];
  for (const x of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] >= x) hi = mid;
      else lo = mid + 1;
    }
    tails[lo] = x;
  }
  return tails.length;
}
console.log(lengthOfLISFast([10, 9, 2, 5, 3, 7]));`, output: '3', notes: [{ line: 7, text: 'Lower bound: first tail that is >= x' }, { line: 10, text: 'A smaller ending is easier to extend later. If lo equals the length, the sequence just grew' }] },
      { t: 'table', title: 'Dry run: tails for [10, 9, 2, 5, 3, 7]', head: ['x', 'Action', '`tails`'], rows: [
        ['10', 'append', '[10]'],
        ['9', 'replace 10', '[9]'],
        ['2', 'replace 9', '[2]'],
        ['5', 'append', '[2, 5]'],
        ['3', 'replace 5', '[2, 3]'],
        ['7', 'append', '[2, 3, 7]'],
      ] },
      { t: 'p', text: '`tails` has the right **length**, but it is not always a real subsequence of the input, so do not return it as the sequence itself.' },
      { t: 'h', text: 'Pattern 4: two sequences (LCS) with a 2D table' },
      { t: 'p', text: '**Longest Common Subsequence** of `"abcde"` and `"ace"`. State: `dp[i][j]` = LCS length of the first `i` letters of `a` and the first `j` of `b`. If the last letters match, extend the diagonal: `1 + dp[i-1][j-1]`. Otherwise take the better of dropping a letter from either string: `max(dp[i-1][j], dp[i][j-1])`.' },
      { t: 'diagram', kind: 'cells', title: 'LCS table: rows = "abcde", columns = "" a c e', rows: [
        { label: '""', cells: [0, 0, 0, 0] },
        { label: 'a', cells: [0, 1, 1, 1], highlight: [1] },
        { label: 'b', cells: [0, 1, 1, 1] },
        { label: 'c', cells: [0, 1, 2, 2], highlight: [2] },
        { label: 'd', cells: [0, 1, 2, 2] },
        { label: 'e', cells: [0, 1, 2, 3], highlight: [3], pointers: [{ index: 3, label: 'LCS = 3 ("ace")' }] },
      ], caption: 'Highlighted cells are the diagonal "match" moves a, c, e.' },
      { t: 'codetabs', tabs: [
        { label: 'JavaScript', lang: 'js', code: `function lcs(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}
console.log(lcs('abcde', 'ace'), lcs('abc', 'def'));`, output: '3 0', notes: [{ line: 3, text: 'Array.from creates DISTINCT rows. new Array(m).fill(new Array(n)) would share one row (classic bug)' }, { line: 6, text: 'Letters are 0-indexed but the table is 1-indexed, hence i - 1 and j - 1' }, { line: 7, text: 'No match: best of ignoring the last letter of a or of b' }] },
        { label: 'Python', lang: 'python', code: `def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]` },
      ] },
      { t: 'p', text: 'Time and space `O(m × n)`. Since each row needs only the previous row, space can drop to `O(n)`. The same 2D shape solves **Edit Distance**, **Unique Paths** (`dp[i][j] = dp[i-1][j] + dp[i][j-1]`), **Minimum Path Sum** and **Longest Palindromic Subsequence**.' },
      { t: 'h3', text: 'Edit distance' },
      { t: 'p', text: 'What is the smallest number of single-letter **inserts, deletes and replaces** that turns one word into another? Spell checkers use this. `dp[i][j]` = cost of turning the first `i` letters of `a` into the first `j` letters of `b`.' },
      { t: 'code', lang: 'js', title: 'editDistance.js', code: `function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
      else dp[i][j] = 1 + Math.min(
        dp[i - 1][j],      // delete from a
        dp[i][j - 1],      // insert into a
        dp[i - 1][j - 1]); // replace
    }
  }
  return dp[a.length][b.length];
}
console.log(editDistance('horse', 'ros'), editDistance('', 'abc'));`, output: '3 3', notes: [{ line: 3, text: 'Base cases: from or to an empty word costs its length' }, { line: 6, text: 'Same last letter: nothing to pay' }, { line: 7, text: 'Otherwise one operation plus the best of the three smaller problems' }] },
      { t: 'diagram', kind: 'cells', title: 'Edit distance table: "horse" (rows) to "ros" (columns)', rows: [
        { label: '""', cells: [0, 1, 2, 3] },
        { label: 'h', cells: [1, 1, 2, 3] },
        { label: 'o', cells: [2, 2, 1, 2] },
        { label: 'r', cells: [3, 2, 2, 2] },
        { label: 's', cells: [4, 3, 3, 2] },
        { label: 'e', cells: [5, 4, 4, 3], highlight: [3] },
      ], caption: 'Replace h with r, delete r, delete e: 3 operations.' },
      { t: 'table', title: 'DP pattern map', head: ['Pattern', 'State', 'Transition idea', 'Examples'], rows: [
        ['Linear / Fibonacci-like', '`dp[i]` best up to i', 'from `dp[i-1]`, `dp[i-2]`', 'Climbing Stairs, House Robber, Decode Ways'],
        ['Unbounded knapsack', '`dp[amount]`', 'try every item as last', 'Coin Change, Coin Change II, Word Break'],
        ['0/1 knapsack', '`dp[capacity]`, loop backwards', 'take or skip', 'Subset Sum, Partition Equal Subset, Target Sum'],
        ['Grid', '`dp[r][c]`', 'from top and left', 'Unique Paths, Min Path Sum, Maximal Square'],
        ['Two strings', '`dp[i][j]` prefixes', 'match diag, else best of two drops', 'LCS, Edit Distance, Distinct Subsequences'],
        ['Subsequence / LIS', '`dp[i]` best ending at i', 'look at all `j < i`', 'Longest Increasing Subsequence, Russian Dolls'],
        ['Interval', '`dp[l][r]`', 'split point k', 'Burst Balloons, Matrix Chain Multiplication'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'Why people get stuck', text: '(1) State not defined in words. (2) Looping in the wrong order, so a cell reads a value that is not computed yet. (3) Wrong base case (e.g. `dp[0]` for knapsack boolean should be `true`). (4) Shared-row bug from `fill([])`. (5) Reaching for DP when a greedy or sort works (check the counter-example first).' },
      { t: 'callout', kind: 'interview', title: 'How to recognise DP', text: 'Words like "number of ways", "minimum/maximum cost", "can we reach", "longest/shortest ... subsequence" plus a choice at every step. If brute force is recursion with repeated sub-calls, DP is the fix. Always start from the brute-force recursion and add the cache.' },
      { t: 'quiz', q: 'For 0/1 knapsack in 1D, why must the capacity loop go from high to low?', options: ['To save time', 'So each item is counted at most once', 'Because arrays are filled right to left', 'To handle negatives'], answer: 1, why: 'Going downwards, dp[w - weight] has not yet been updated by the current item. Going upwards would let the same item be added repeatedly (unbounded knapsack).' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `wordBreak(s, words)` with a boolean array where `ok[i]` means "the first `i` letters can be split into words". Correct result: `("leetcode", ["leet","code"])` is true, `("applepenapple", ["apple","pen"])` is true and `("catsandog", ["cats","dog","sand","and","cat"])` is false.' },
      { t: 'diagram', kind: 'flow', title: 'From a new problem to working DP', direction: 'row', steps: [
        { label: 'brute-force recursion', tone: 'gray' },
        { label: 'name the state', sub: 'the arguments that change', tone: 'violet' },
        { label: 'add a memo', tone: 'cyan' },
        { label: 'turn into a table', sub: 'smaller states first', tone: 'amber' },
        { label: 'keep only what is read', sub: 'save space', tone: 'green' },
      ] },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Climbing Stairs (1 or 2 steps) and Min Cost Climbing Stairs.', a: 'dp[i] = dp[i-1] + dp[i-2] for the number of ways (it is Fibonacci). For min cost: dp[i] = cost[i] + min(dp[i-1], dp[i-2]).' },
        { q: 'Longest Increasing Subsequence.', a: 'O(n²): dp[i] = 1 + max(dp[j]) for j < i with nums[j] < nums[i]. O(n log n): keep a "tails" array and binary-search the position for each number.' },
        { q: 'Word Break (can s be split into dictionary words?).', a: 'dp[i] = true if some j < i has dp[j] true and s[j..i) in the set. dp[0] = true. O(n²) with a Set.' },
        { q: 'Edit Distance (word1 → word2).', a: 'dp[i][j] = dp[i-1][j-1] if letters equal, else 1 + min(insert dp[i][j-1], delete dp[i-1][j], replace dp[i-1][j-1]). Base: dp[i][0] = i, dp[0][j] = j.' },
        { q: 'Interview: Memoization vs tabulation, and what is the complexity of DP in general?', a: 'Both store sub-problem answers. Complexity = (number of states) × (work per transition). Memo can skip unused states; tabulation avoids recursion limits and allows rolling arrays for space.' },
      ] },
      { t: 'keypoints', items: ['DP = recursion + caching, valid when sub-problems overlap and have optimal substructure.', 'Recipe: define state in words, transition, base cases, order, answer (+ space optimisation).', 'Start with brute-force recursion, add a memo, then optionally convert to a table.', 'Know the families: 1D (robber), unbounded knapsack (coins), 0/1 knapsack (backward loop), grid, two-string (LCS/edit distance), LIS.', 'Time = states × transition cost; rolling variables often cut O(n) space to O(1).', 'Greedy can fail where DP works (coins [1,3,4]); test before choosing.'] },
    ],
  },
  {
    id: 'dp-advanced-patterns', title: 'Advanced DP: states, intervals, trees & bitmasks', minutes: 15, part: 'Part 5 · Graphs & DP',
    summary: 'Four DP shapes that do not look like a simple array: modes, ranges, trees and sets of items.',
    blocks: [
      { t: 'h', text: 'When one index is not enough' },
      { t: 'p', text: 'In the last lecture the state was usually a position or an amount. Harder problems need to remember **something more**: which mode you are in, which range you are solving, which node of a tree you are at, or which items are already used. The recipe does not change. Only the state does.' },
      { t: 'table', title: 'Four state shapes', head: ['Shape', 'State means', 'Typical problems'], rows: [
        ['**State machine**', 'best result at day i while in mode m', 'stock trading with cooldown or fees'],
        ['**Interval**', 'best result for the range l..r', 'palindromes, burst balloons, matrix chain'],
        ['**Tree**', 'best result for the subtree at this node', 'house robber on a tree, tree diameter'],
        ['**Bitmask**', 'best result having used exactly this set', 'visit all cities, assign n jobs to n people'],
      ] },
      { t: 'analogy', title: 'Think of it like this', text: 'Planning a road trip, "I am in Pune" is not enough to decide what to do next. "I am in Pune, with half a tank, having already seen the fort" is. A DP state is exactly the facts that change your future choices, and nothing else.' },
      { t: 'h', text: 'State machine: stock with a cooldown' },
      { t: 'p', text: 'You get a price for each day. You may buy and sell many times, hold at most one share, and after selling you must **rest one day**. Each evening you are in one of three modes. Keep the best money for each mode.' },
      { t: 'diagram', kind: 'graph', title: 'The three modes and the moves between them', nodes: [
        { id: 'r', label: 'rest (free to buy)', x: 15, y: 30, tone: 'green' },
        { id: 'h', label: 'holding', x: 80, y: 30, tone: 'amber' },
        { id: 's', label: 'just sold', x: 48, y: 85, tone: 'pink' },
      ], edges: [{ from: 'r', to: 'h', label: 'buy', directed: true }, { from: 'h', to: 's', label: 'sell', directed: true }, { from: 's', to: 'r', label: 'cooldown', directed: true }], caption: 'You may also stay in "rest" or "holding" by doing nothing.' },
      { t: 'code', lang: 'js', title: 'stockCooldown.js', code: `function maxProfit(prices) {
  let rest = 0;             // no share, allowed to buy
  let hold = -Infinity;     // owning a share
  let sold = -Infinity;     // sold today
  for (const price of prices) {
    const nextRest = Math.max(rest, sold);
    const nextHold = Math.max(hold, rest - price);
    const nextSold = hold + price;
    [rest, hold, sold] = [nextRest, nextHold, nextSold];
  }
  return Math.max(rest, sold);
}
console.log(maxProfit([1, 2, 3, 0, 2]));`, output: '3', notes: [{ line: 3, text: '-Infinity means this mode is impossible so far' }, { line: 7, text: 'Buying is only allowed from rest: that is the cooldown rule' }, { line: 9, text: 'Update all three together, so each reads yesterday' }, { line: 11, text: 'Never end while still holding a share' }] },
      { t: 'table', title: 'Dry run: prices [1, 2, 3, 0, 2]', head: ['price', 'rest', 'hold', 'sold'], rows: [
        ['1', '0', '-1', 'impossible'],
        ['2', '0', '-1', '1'],
        ['3', '1', '-1', '2'],
        ['0', '2', '1', '-1'],
        ['2', '2', '1', '3'],
      ] },
      { t: 'p', text: 'The winning plan is buy at 1, sell at 2, rest, buy at 0, sell at 2: profit 3.' },
      { t: 'quiz', q: 'To add a fee paid on every sale, which line changes?', options: ['nextRest', 'nextHold must add the fee', 'nextSold = hold + price - fee', 'No change is possible'], answer: 2, why: 'The fee is paid at the moment of selling, so it comes off the "sell" move only.' },
      { t: 'h', text: 'Interval DP: solve short ranges first' },
      { t: 'p', text: '*Longest Palindromic Subsequence:* delete as few letters as possible so the rest reads the same both ways, and report the length kept. State: `dp[l][r]` = answer for the letters from `l` to `r`. If the two end letters match, keep both and solve the inside. Otherwise drop one end. Every cell needs **shorter** ranges, so fill by increasing length (or `l` from right to left).' },
      { t: 'code', lang: 'js', title: 'palindromeSubseq.js', code: `function longestPalinSubseq(s) {
  const n = s.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let l = n - 1; l >= 0; l--) {
    dp[l][l] = 1;
    for (let r = l + 1; r < n; r++) {
      if (s[l] === s[r]) dp[l][r] = 2 + dp[l + 1][r - 1];
      else dp[l][r] = Math.max(dp[l + 1][r], dp[l][r - 1]);
    }
  }
  return n ? dp[0][n - 1] : 0;
}
console.log(longestPalinSubseq('bbbab'), longestPalinSubseq('cbbd'));`, output: '4 2', notes: [{ line: 4, text: 'l goes backwards, so row l + 1 is already filled' }, { line: 5, text: 'One letter is a palindrome of length 1' }, { line: 7, text: 'Both ends belong to the palindrome' }, { line: 8, text: 'At least one end is not used' }] },
      { t: 'diagram', kind: 'cells', title: 'dp[l][r] for "bbbab" (rows = l, columns = r)', rows: [
        { label: 'l=0 b', cells: [1, 2, 3, 3, 4], highlight: [4] },
        { label: 'l=1 b', cells: ['-', 1, 2, 2, 3] },
        { label: 'l=2 b', cells: ['-', '-', 1, 1, 3] },
        { label: 'l=3 a', cells: ['-', '-', '-', 1, 1] },
        { label: 'l=4 b', cells: ['-', '-', '-', '-', 1] },
      ], caption: 'The answer sits in the top-right corner: the whole string.' },
      { t: 'h3', text: 'Intervals with a split point: Burst Balloons' },
      { t: 'p', text: 'Bursting balloon `i` earns `left x nums[i] x right`, where left and right are its neighbours at that moment. Choosing which to burst **first** makes the two sides depend on each other. Choose which to burst **last** instead: then both sides are independent ranges.' },
      { t: 'code', lang: 'js', title: 'burstBalloons.js', code: `function maxCoins(nums) {
  const a = [1, ...nums, 1];                 // imaginary edge balloons
  const n = a.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len < n; len++) {
    for (let l = 0; l + len < n; l++) {
      const r = l + len;                     // burst everything strictly between
      for (let k = l + 1; k < r; k++) {      // k is burst LAST
        const coins = dp[l][k] + a[l] * a[k] * a[r] + dp[k][r];
        dp[l][r] = Math.max(dp[l][r], coins);
      }
    }
  }
  return dp[0][n - 1];
}
console.log(maxCoins([3, 1, 5, 8]));`, output: '167', notes: [{ line: 5, text: 'Short ranges first' }, { line: 8, text: 'Try every balloon as the final one in this range' }, { line: 9, text: 'When k is last, its neighbours are the range borders. O(n³)' }] },
      { t: 'h', text: 'Tree DP: return two answers per node' },
      { t: 'p', text: '*House Robber III:* the houses form a binary tree, and a parent and child cannot both be robbed. Each node reports two numbers to its parent: the best total if this node **is** robbed, and the best if it is **not**.' },
      { t: 'diagram', kind: 'tree', title: 'Each node shows [robbed, not robbed]', root: { label: '3', sub: '[7, 6]', tone: 'violet', children: [
        { label: '2', sub: '[2, 3]', children: [{ label: '3', sub: '[3, 0]', tone: 'green' }] },
        { label: '3', sub: '[3, 1]', children: [{ label: '1', sub: '[1, 0]', tone: 'green' }] },
      ] }, caption: 'At the root: robbing gives 3 + 3 + 1 = 7, skipping gives 3 + 3 = 6.' },
      { t: 'code', lang: 'js', title: 'robTree.js', code: `const t = (val, left = null, right = null) => ({ val, left, right });

function robTree(root) {
  function visit(node) {
    if (!node) return [0, 0];
    const [lTake, lSkip] = visit(node.left);
    const [rTake, rSkip] = visit(node.right);
    const take = node.val + lSkip + rSkip;
    const skip = Math.max(lTake, lSkip) + Math.max(rTake, rSkip);
    return [take, skip];
  }
  return Math.max(...visit(root));
}
console.log(robTree(t(3, t(2, null, t(3)), t(3, null, t(1)))));`, output: '7', notes: [{ line: 8, text: 'Robbing this node forces both children to be skipped' }, { line: 9, text: 'Skipping it leaves each child free to choose' }, { line: 10, text: 'Post-order: children first. O(n)' }] },
      { t: 'h', text: 'Bitmask DP: the visited set is part of the state' },
      { t: 'p', text: '*Travelling salesman:* start at city 0, visit every city once and come back as cheaply as possible. Trying all orders is `O(n!)`. But what matters for the rest of the trip is only **which cities are visited** and **where you are now**, not the order you came in. Store the set as a bitmask (bit `i` on = city `i` visited).' },
      { t: 'code', lang: 'js', title: 'tsp.js', code: `function shortestTour(dist) {
  const n = dist.length;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity));
  dp[1][0] = 0;                              // only city 0 visited, standing on it
  for (let mask = 1; mask < (1 << n); mask++) {
    for (let u = 0; u < n; u++) {
      if (dp[mask][u] === Infinity) continue;
      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue;       // already visited
        const next = mask | (1 << v);
        dp[next][v] = Math.min(dp[next][v], dp[mask][u] + dist[u][v]);
      }
    }
  }
  const all = (1 << n) - 1;
  return Math.min(...dp[all].map((d, u) => d + dist[u][0]));
}
const dist = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]];
console.log(shortestTour(dist));`, output: '80', notes: [{ line: 5, text: 'Adding a city always makes the mask bigger, so increasing order is safe' }, { line: 11, text: 'Extend the route from u to v' }, { line: 16, text: 'Finally return to city 0. O(2ⁿ x n²), fine up to about n = 18' }] },
      { t: 'table', title: 'How big can each shape go?', head: ['Shape', 'States', 'Typical time', 'Comfortable n'], rows: [
        ['State machine', 'n x modes', '`O(n)`', '10⁶'],
        ['Interval (ends only)', 'n²', '`O(n²)`', '5,000'],
        ['Interval with split point', 'n²', '`O(n³)`', '500'],
        ['Tree', 'one or two per node', '`O(n)`', '10⁶ (watch recursion depth)'],
        ['Bitmask', '2ⁿ x n', '`O(2ⁿ x n²)`', 'about 18'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes and fixes', text: '(1) Overwriting a mode before the others have read it: compute all new values first. (2) Filling an interval table with `l` going upwards: shorter ranges are not ready. (3) Returning only one value from a tree node when the parent needs two. (4) Writing `mask & (1 << v) === 0` without brackets. (5) Using bitmasks for large `n`: 2⁴⁰ states will never finish.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write the stock problem with **no cooldown** but a fee per sale, using only two modes, `cash` and `hold`. Correct result: prices `[1, 3, 2, 8, 4, 9]` with fee 2 give 8.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'How do you decide what goes into the state?', a: 'Ask which facts about the past change what you may do next or what it is worth. Everything else is left out. If two histories give the same state, their futures must be identical.' },
        { q: 'Matrix Chain Multiplication.', a: 'Interval DP over the matrices l..r: try each split k, cost = best(l, k) + best(k+1, r) + rows(l) x cols(k) x cols(r). O(n³).' },
        { q: 'Best Time to Buy and Sell Stock with at most K transactions.', a: 'State (day, transactions used, holding or not). Keep two arrays of size K + 1 and update them for each price: O(n x K).' },
        { q: 'Longest path in a tree.', a: 'Tree DP: each node returns its longest downward path; the answer bends at some node and joins the two longest child paths. This is the diameter from the trees lecture.' },
      ] },
      { t: 'keypoints', items: ['The state holds exactly the facts that affect future choices.', 'State machine: one variable per mode, update all together.', 'Interval DP: solve short ranges first; for split problems choose what happens last.', 'Tree DP: post-order, return a small tuple.', 'Bitmask DP turns O(n!) orderings into O(2ⁿ x n²) states, for small n only.'] },
    ],
  },
  {
    id: 'pattern-cheat-sheet', title: 'Pattern cheat-sheet & 30 must-do problems', minutes: 21, part: 'Part 6 · Interview toolkit',
    summary: 'Map any problem to its pattern in seconds, keep reusable templates in your head, and follow a focused list of 30 problems that cover almost every fresher interview.',
    blocks: [
      { t: 'h', text: 'Why 30 good problems beat 300 random ones' },
      { t: 'p', text: 'Interview questions are not infinite. They are about 15 patterns wearing different costumes. Solving 300 problems without reflection builds familiarity; solving 30 carefully, then asking "which pattern was that and what was the trigger?" builds **transfer**. The list at the end of this lecture is chosen so each problem teaches a different idea.' },
      { t: 'analogy', title: 'Think of it like this', text: 'In cricket, a batsman does not memorise every ball from every bowler; he recognises patterns of line, length and swing. Coding is the same: "sorted array + pair" means two pointers, "minimum steps" means BFS. Recognise the pattern and you will know how to play the ball.' },
      { t: 'h', text: 'The trigger table' },
      { t: 'table', title: 'If you see this... think this', head: ['Clue in the problem', 'Pattern', 'Typical complexity', 'Lecture'], rows: [
        ['Pair/triplet with a target, unsorted', 'Hash map (complement)', '`O(n)`', 'Hashing'],
        ['Pair/triplet, sorted or sortable', 'Sort + two pointers', '`O(n²)` / `O(n)`', 'Two pointers'],
        ['Longest/shortest **contiguous** subarray or substring with a condition', 'Sliding window', '`O(n)`', 'Sliding window'],
        ['Many range-sum queries; subarray sum equals k', 'Prefix sums (+ hash map)', '`O(n)`', 'Prefix sums'],
        ['Sorted input, or "find smallest x such that..."', 'Binary search / on answer', '`O(log n)` / `O(n log range)`', 'Binary search'],
        ['Matching brackets, "most recent", undo', 'Stack', '`O(n)`', 'Stacks'],
        ['Next greater / smaller element', 'Monotonic stack', '`O(n)`', 'Stacks'],
        ['Cycle in linked list, middle node', 'Fast & slow pointers', '`O(n)`, `O(1)` space', 'Linked lists'],
        ['Count / frequency / duplicates / anagrams', 'Frequency map or Set', '`O(n)`', 'Hashing'],
        ['Top K, K-th largest, merge K lists, running median', 'Heap', '`O(n log k)`', 'Heaps'],
        ['All subsets / permutations / combinations / generate all', 'Backtracking', '`O(2ⁿ)` / `O(n!)`', 'Backtracking'],
        ['Tree: depth, path, validate, compare', 'DFS recursion (post-order)', '`O(n)`', 'Trees'],
        ['Tree/graph: level, nearest, minimum steps', 'BFS', '`O(V + E)`', 'Graphs'],
        ['Grid: islands, flood fill, regions', 'DFS / BFS on grid', '`O(rows × cols)`', 'Graphs'],
        ['Dependencies, ordering, "can finish all"', 'Topological sort', '`O(V + E)`', 'Graphs'],
        ['Weighted shortest path, non-negative', 'Dijkstra', '`O((V + E) log V)`', 'Graphs'],
        ['Intervals: merge, overlap, rooms', 'Sort + sweep / greedy', '`O(n log n)`', 'Greedy'],
        ['"Number of ways", min/max cost, with choices; overlapping sub-calls', 'Dynamic programming', 'states × transition', 'DP'],
        ['Local best choice provably extends (jump game, scheduling)', 'Greedy', '`O(n)` / `O(n log n)`', 'Greedy'],
        ['Rotate, spiral or search a 2D grid of numbers', 'Index rules and boundaries', '`O(rows × cols)` or less', 'Matrix'],
        ['"Appears twice except one", flags, subsets of at most ~20 items', 'XOR / bitmask', '`O(n)` / `O(n·2ⁿ)`', 'Bits'],
        ['Prefix of words, autocomplete', 'Trie', '`O(word length)`', 'Tries'],
        ['"Are these connected?" while links keep arriving', 'Union-Find', 'near `O(1)` each', 'Union-Find'],
      ] },
      { t: 'hand', text: 'Two words to read very carefully. **Subarray** or substring means neighbours with no gaps, so think window or prefix sums. **Subsequence** means you may skip items while keeping the order, so think DP. One word sends you to a completely different pattern.' },
      { t: 'diagram', kind: 'flow', title: 'Your 60-second thinking pipeline', direction: 'row', steps: [
        { label: 'Constraints', sub: 'n decides complexity', tone: 'violet' },
        { label: 'Brute force', sub: 'say it + its cost', tone: 'cyan' },
        { label: 'Find waste', sub: 'repeated work?', tone: 'amber' },
        { label: 'Pick pattern', sub: 'trigger table', tone: 'pink' },
        { label: 'Code + test', sub: 'edge cases', tone: 'green' },
      ], edges: ['10⁵ → n log n', 'slow part', 'map / sort / window', 'dry run'] },
      { t: 'diagram', kind: 'tree', title: 'A first split when you are stuck', root: { label: 'What is the input?', tone: 'violet', children: [
        { label: 'Array or string', tone: 'cyan', children: [{ label: 'sorted', sub: 'binary search, two pointers' }, { label: 'contiguous', sub: 'window, prefix sums' }, { label: 'lookups', sub: 'hash map' }] },
        { label: 'Tree or graph', tone: 'amber', children: [{ label: 'fewest steps', sub: 'BFS' }, { label: 'explore', sub: 'DFS' }, { label: 'order', sub: 'topological' }] },
        { label: 'Choices', tone: 'pink', children: [{ label: 'list all', sub: 'backtracking' }, { label: 'best or count', sub: 'DP or greedy' }] },
      ] } },
      { t: 'table', title: 'Design and "harder follow-up" clues', head: ['Clue', 'Answer with', 'Lecture'], rows: [
        ['"Get and put in O(1), evict the least recently used"', 'Map + doubly linked list (LRU)', 'Linked lists'],
        ['"Stack that also returns the minimum"', 'store (value, min so far)', 'Stacks'],
        ['Maximum of every window; largest rectangle', 'monotonic deque / stack', 'Stacks'],
        ['Find a pattern inside a long text', 'KMP or rolling hash', 'String matching'],
        ['Connect everything as cheaply as possible', 'minimum spanning tree: Kruskal or Prim', 'Union-Find'],
        ['Shortest path with negative edges or at most K stops', 'Bellman-Ford', 'Graphs'],
        ['Buy and sell with rules; palindrome ranges; visit all of few cities', 'state machine / interval / bitmask DP', 'Advanced DP'],
        ['Maximum XOR of two numbers', 'bit trie', 'Tries'],
        ['Sort 0s, 1s and 2s; keys in a small range', 'Dutch flag / counting sort', 'Sorting'],
      ] },
      { t: 'h', text: 'Templates worth memorising' },
      { t: 'p', text: 'You are not memorising solutions, only the **skeletons**. Under pressure, a skeleton gets you 80% there and you fill in the problem-specific condition.' },
      { t: 'codetabs', tabs: [
        { label: 'Sliding window', lang: 'js', code: `let left = 0;
for (let right = 0; right < n; right++) {
  // 1. add nums[right] to the window state
  while (/* window is invalid */) {
    // 2. remove nums[left] from the state
    left++;
  }
  // 3. update the answer with window size right - left + 1
}`, notes: [{ line: 4, text: 'Use "invalid" for longest-window problems; for minimum-window problems loop while the window is VALID' }, { line: 6, text: 'Each pointer only moves forward, so total work is O(n)' }] },
        { label: 'Binary search (first true)', lang: 'js', code: `let lo = 0, hi = n; // hi = n means "no answer in range"
while (lo < hi) {
  const mid = lo + ((hi - lo) >> 1);
  if (isTrue(mid)) hi = mid;
  else lo = mid + 1;
}
return lo;`, notes: [{ line: 4, text: 'isTrue must flip from false to true exactly once across the range' }] },
        { label: 'BFS', lang: 'js', code: `const queue = [start];
const seen = new Set([start]);
for (let head = 0; head < queue.length; head++) {
  const node = queue[head];
  for (const next of neighbours(node)) {
    if (seen.has(next)) continue;
    seen.add(next);        // mark on enqueue
    queue.push(next);
  }
}`, notes: [{ line: 3, text: 'Index pointer = O(1) dequeue. For level-by-level answers, snapshot queue.length at the start of each round' }] },
        { label: 'Backtracking', lang: 'js', code: `function dfs(start) {
  if (/* path is a full answer */) {
    result.push([...path]);
    return;
  }
  for (let i = start; i < choices.length; i++) {
    // if (invalid choice) continue;   // prune
    path.push(choices[i]);   // choose
    dfs(i + 1);              // explore
    path.pop();              // un-choose
  }
}`, notes: [{ line: 3, text: 'Always store a copy of path' }, { line: 7, text: 'Prune BEFORE recursing; this decides whether your solution passes time limits' }] },
        { label: 'DP (bottom-up)', lang: 'js', code: `const dp = new Array(n + 1).fill(INIT);
dp[0] = BASE;
for (let i = 1; i <= n; i++) {
  for (const choice of choices) {
    if (valid(i, choice)) {
      dp[i] = best(dp[i], dp[i - cost(choice)] + gain(choice));
    }
  }
}
return dp[n];`, notes: [{ line: 1, text: 'INIT is Infinity for min problems, 0 or -Infinity for max / count problems' }, { line: 6, text: 'The recurrence: solve it in words first, code second' }] },
      ] },
      { t: 'hand', text: '`isTrue` is a question whose answers look like `no no no yes yes yes` as you move right. The loop hunts for the **first yes**. To use this template on a new problem, you only have to invent the right yes/no question.' },
      { t: 'quiz', q: '"Return the length of the longest subarray with sum exactly k; the array can contain negative numbers." Best pattern?', options: ['Sliding window', 'Prefix sum + hash map (first index of each prefix)', 'Binary search', 'Two pointers on a sorted copy'], answer: 1, why: 'Negatives break the monotonic behaviour sliding windows need. Store the earliest index of each prefix sum; at each j look up prefix - k and take j - index.' },
      { t: 'table', title: 'Costs to know by heart (average case)', head: ['Structure', 'Find', 'Add', 'Remove', 'Special power'], rows: [
        ['Array', '`O(n)`; by index `O(1)`', 'end `O(1)`, middle `O(n)`', 'end `O(1)`, middle `O(n)`', 'index access'],
        ['Hash map / Set', '`O(1)`', '`O(1)`', '`O(1)`', 'instant lookup'],
        ['Linked list', '`O(n)`', '`O(1)` at a known node', '`O(1)` at a known node (doubly)', 'cheap rewiring'],
        ['Stack / queue', 'top or front `O(1)`', '`O(1)`', '`O(1)`', 'order of arrival'],
        ['Balanced BST', '`O(log n)`', '`O(log n)`', '`O(log n)`', 'sorted order, ranges'],
        ['Heap', 'min/max `O(1)`', '`O(log n)`', 'top `O(log n)`', 'next most urgent'],
        ['Trie', '`O(L)`', '`O(L)`', '`O(L)`', 'prefixes'],
      ] },
      { t: 'h3', text: 'One problem through the whole pipeline' },
      { t: 'p', text: '"Given `n` up to 100,000 meeting times, what is the largest number running at once?" Here is the thinking, line by line.' },
      { t: 'steps', items: [
        { title: 'Constraints', text: '`n = 10⁵`, so `O(n log n)` is the target and `O(n²)` is out.' },
        { title: 'Brute force', text: 'For every meeting, count how many others overlap its start: `O(n²)`.' },
        { title: 'Find the waste', text: 'We recount from scratch each time. Only **changes** matter: +1 at a start, -1 at an end.' },
        { title: 'Pick the pattern', text: 'Intervals: sort the events and sweep (Meeting Rooms II).' },
        { title: 'Test', text: '`[[0,30],[5,10],[15,20]]` gives 2. Meetings that only touch, `[1,2]` and `[2,3]`, give 1.' },
      ] },
      { t: 'table', title: 'Two more clues', head: ['Clue', 'Answer with', 'Lecture'], rows: [
        ['Range queries mixed with updates', 'Fenwick or segment tree', 'Range queries'],
        ['Divisors, primes, "answer modulo 1,000,000,007", fair shuffle', 'Euclid, sieve, fast power, Fisher-Yates', 'Math basics'],
      ] },
      { t: 'h', text: 'The 30 must-do problems' },
      { t: 'p', text: 'Work them in this order. Time-box each to 25–30 minutes; if stuck, read the hint (pattern), retry, then study a solution and **re-solve it from scratch the next day**. Tick them off as you go.' },
      { t: 'table', title: 'A. Arrays, hashing, prefix sums (1–6)', head: ['#', 'Problem', 'Pattern', 'Target'], rows: [
        ['1', 'Two Sum', 'hash map complement', '`O(n)`'],
        ['2', 'Group Anagrams', 'canonical key in map', '`O(n·k log k)`'],
        ['3', 'Longest Consecutive Sequence', 'set, start only at run starts', '`O(n)`'],
        ['4', 'Subarray Sum Equals K', 'prefix sum + map', '`O(n)`'],
        ['5', 'Best Time to Buy and Sell Stock', 'running minimum', '`O(n)`'],
        ['6', 'Maximum Subarray', 'Kadane', '`O(n)`'],
      ] },
      { t: 'table', title: 'B. Two pointers, windows, binary search (7–12)', head: ['#', 'Problem', 'Pattern', 'Target'], rows: [
        ['7', '3Sum', 'sort + two pointers, skip duplicates', '`O(n²)`'],
        ['8', 'Container With Most Water', 'opposite pointers, move the shorter', '`O(n)`'],
        ['9', 'Longest Substring Without Repeating Characters', 'variable window + last index', '`O(n)`'],
        ['10', 'Minimum Size Subarray Sum', 'variable window, shrink while valid', '`O(n)`'],
        ['11', 'Search in Rotated Sorted Array', 'binary search, one half sorted', '`O(log n)`'],
        ['12', 'Koko Eating Bananas', 'binary search on answer', '`O(n log max)`'],
      ] },
      { t: 'table', title: 'C. Stacks, lists, intervals, trees, heap (13–22)', head: ['#', 'Problem', 'Pattern', 'Target'], rows: [
        ['13', 'Valid Parentheses', 'stack', '`O(n)`'],
        ['14', 'Daily Temperatures', 'monotonic stack', '`O(n)`'],
        ['15', 'Reverse Linked List', 'prev / cur / next', '`O(n)`, `O(1)`'],
        ['16', 'Linked List Cycle', 'fast & slow', '`O(n)`, `O(1)`'],
        ['17', 'Merge Intervals', 'sort by start + sweep', '`O(n log n)`'],
        ['18', 'Maximum Depth of Binary Tree', 'post-order recursion', '`O(n)`'],
        ['19', 'Validate Binary Search Tree', 'recursion with (lo, hi)', '`O(n)`'],
        ['20', 'Binary Tree Level Order Traversal', 'BFS by levels', '`O(n)`'],
        ['21', 'Lowest Common Ancestor of a BST/Tree', 'tree recursion', '`O(h)` / `O(n)`'],
        ['22', 'Kth Largest Element in an Array', 'min-heap of size k', '`O(n log k)`'],
      ] },
      { t: 'table', title: 'D. Graphs, backtracking, DP (23–30)', head: ['#', 'Problem', 'Pattern', 'Target'], rows: [
        ['23', 'Number of Islands', 'grid DFS/BFS', '`O(R·C)`'],
        ['24', 'Course Schedule (I and II)', 'topological sort / cycle detection', '`O(V + E)`'],
        ['25', 'Rotting Oranges', 'multi-source BFS', '`O(R·C)`'],
        ['26', 'Subsets', 'backtracking with start index', '`O(n·2ⁿ)`'],
        ['27', 'Combination Sum', 'backtracking + pruning', 'exponential'],
        ['28', 'House Robber', '1D DP', '`O(n)`, `O(1)`'],
        ['29', 'Coin Change', 'unbounded knapsack DP', '`O(amount × coins)`'],
        ['30', 'Longest Common Subsequence', '2D DP on two strings', '`O(m·n)`'],
      ] },
      { t: 'callout', kind: 'tip', title: 'After the 30: where next?', text: 'Add by weakness: Top K Frequent Elements, LRU Cache, Word Ladder, Clone Graph, Rotate Image, Spiral Matrix, Single Number, Implement Trie, Redundant Connection, Longest Increasing Subsequence, Edit Distance, Word Break, Trapping Rain Water, Median of Two Sorted Arrays, Serialize/Deserialize Tree. Then do 2 timed mock interviews a week (45 minutes, talk aloud).' },
      { t: 'h', text: 'A practice routine that actually works' },
      { t: 'steps', items: [
        { title: 'Week 1-2: arrays, hashing, windows, search', text: 'Problems 1-12, plus Rotate Image and Single Number. Goal: spot "sorted/contiguous/pair" clues instantly and write each template without looking.' },
        { title: 'Week 3: stacks, lists, intervals, trees', text: 'Problems 13-22. Draw the pointers or the tree on paper before coding. Write MinHeap from scratch once.' },
        { title: 'Week 4: graphs and recursion', text: 'Problems 23-27, plus Implement Trie and Redundant Connection. Practise explaining visited sets, queue order and why you undo state.' },
        { title: 'Week 5: DP and revision', text: 'Problems 28-30 plus re-solving every problem you needed a hint for. DP only clicks after 8-10 examples.' },
        { title: 'Ongoing: mocks', text: 'Timed, spoken, no autocomplete if possible. Record yourself once; you will be shocked how often you go silent.' },
      ] },
      { t: 'callout', kind: 'interview', title: 'What interviewers actually score', text: '1) Did you clarify the problem and constraints? 2) Did you propose brute force first and state its cost? 3) Did you optimise with a named idea and justify the complexity? 4) Is the code clean (good names, no hacks)? 5) Did you test with an edge case and fix bugs calmly? A correct but silent solution scores lower than an almost-correct, well-communicated one.' },
      { t: 'hand', text: 'Solve each problem 3 times: the first time to learn, the second time the next day without looking, and the third time a week later against a timer. Whatever you can solve on the third attempt is truly yours.' },
      { t: 'callout', kind: 'mistake', title: 'Habits that sink candidates', text: '(1) Jumping into code without examples. (2) Memorising solutions instead of patterns, then freezing on a variation. (3) Ignoring edge cases: empty input, one element, duplicates, negatives, overflow. (4) Never stating complexity unprompted. (5) Giving up silently instead of saying "my brute force is O(n²), let me look for repeated work".' },
      { t: 'quiz', q: 'You see: "Given a grid, find the minimum number of minutes until all fresh oranges rot." Which pattern?', options: ['DP on the grid', 'Multi-source BFS (all rotten cells start in the queue)', 'Backtracking', 'Binary search'], answer: 1, why: '"Minimum time/steps" in an unweighted spread is BFS. Starting from all rotten oranges at once makes each BFS round equal to one minute.' },
      { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Cover the "Pattern" column of the trigger table with your hand and go down the clues, saying the pattern and its complexity aloud. A correct result is 20 out of the 23 rows without peeking. Note the ones you miss and re-read only those lectures.' },
      { t: 'qa', title: 'Rapid-fire self-test (answer aloud before revealing)', items: [
        { q: 'Sorted array, find two numbers summing to target in O(1) extra space?', a: 'Two pointers from both ends: move left if sum is too small, right if too big. O(n).' },
        { q: 'Longest substring with at most k distinct characters?', a: 'Variable sliding window with a frequency map; shrink from the left while distinct count > k. O(n).' },
        { q: 'Find the k-th smallest in a stream / the top 10 of a billion items?', a: 'Heap of size k (max-heap for k smallest, min-heap for k largest). O(n log k), O(k) memory. Quickselect if all data fits in memory and order is irrelevant.' },
        { q: 'Minimum number of coins / ways to climb stairs / longest common subsequence?', a: 'Dynamic programming. Define state in words, write recurrence, base case, loop order.' },
        { q: 'Order tasks with dependencies, or detect that it is impossible?', a: 'Topological sort (Kahn). If fewer than V nodes are output, there is a cycle.' },
        { q: 'Generate all valid configurations (subsets, parentheses, N-Queens)?', a: 'Backtracking: choose, explore, un-choose, with pruning for invalid partial states.' },
        { q: 'Which two numbers should you always state at the end of your solution?', a: 'Time complexity and space complexity, plus the trade-off you made (e.g. memory for speed).' },
      ] },
      { t: 'keypoints', items: ['Interviews recycle ~15 patterns; learn the trigger clue for each, not individual answers.', 'Pipeline: constraints → brute force (with cost) → find repeated work → pick pattern → code → test edges.', 'Keep five skeletons ready: sliding window, binary search, BFS, backtracking, DP.', 'Work the 30 problems in order, time-boxed, and re-solve each from scratch a day later.', 'Communication is scored: clarify, think aloud, state complexity, test your own code.', 'Consistency beats cramming: 1-2 problems daily for five weeks beats 40 in one weekend.'] },
    ],
  },
  ],
};
