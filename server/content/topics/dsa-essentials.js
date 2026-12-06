export default {
  id: 'dsa-essentials', title: 'DSA Essentials', icon: '🧩', color: '#c084fc', desc: 'Complexity, arrays, hashing, recursion, trees, graphs, DP.', level: 'Beginner to Intermediate',
  lectures: [
  {
    id: 'framework-big-o', title: 'Problem-solving framework & Big-O', minutes: 18, part: 'Part 1 · Foundations',
    summary: 'A repeatable way to attack any coding question, and how to judge your solution before you even run it.',
    blocks: [
      { t: 'h', text: 'DSA is not memorising — it is a method' },
      { t: 'p', text: 'Most freshers fail coding rounds not because they do not know arrays or maps, but because they **start typing too early**. They see a problem, panic, and write the first thing that comes to mind. Strong candidates do something boring and repeatable: they clarify, try an example by hand, find a slow solution, and *then* make it fast.' },
      { t: 'p', text: 'This whole topic is built around that habit. Every later lecture teaches one **pattern** (hashing, two pointers, DP...) — but the pattern only helps if you can recognise when to use it. That recognition comes from the framework below and from knowing how to measure a solution with ==Big-O==.' },
      { t: 'analogy', title: 'Real life me aise samjho', text: 'Socho tum Delhi se Jaipur jaa rahe ho. Pehle map dekhte ho (understand), ek route soch lete ho jo pakka kaam kare (brute force), phir dekhte ho kahan toll ya traffic bachaya ja sakta hai (optimise). Seedha gaadi start karke "jo hoga dekha jayega" nahi karte. Coding problem bhi same hai.' },
      { t: 'h', text: 'The 6-step framework' },
      { t: 'steps', items: [
        { title: 'Understand', text: 'Restate the problem in your own words. Ask: input size? Can values be negative or duplicate? Sorted or not? What to return if there is no answer? Empty input?' },
        { title: 'Examples', text: 'Work one normal case and one edge case by hand. Writing the answer yourself often reveals the algorithm.' },
        { title: 'Brute force', text: 'Say the obvious solution aloud and its complexity. Even if it is slow, it proves you understand the problem and gives you a correctness baseline.' },
        { title: 'Optimise', text: 'Ask: what work is repeated? What information can I store? Is there order I can exploit? This is where patterns come in.' },
        { title: 'Code', text: 'Write clean code with meaningful names. Talk while coding — the interviewer is grading your thinking, not just the output.' },
        { title: 'Test', text: 'Dry-run your own code on the example, then on edge cases: empty, single element, all same, max size, negatives.' },
      ] },
      { t: 'hand', text: 'Interview me chup ho kar code mat likhna. 30 seconds ki silence bhi lambi lagti hai. Bolte raho: "Brute force O(n²) hai, hash map se O(n) ho sakta hai."', tone: 'amber' },
      { t: 'h', text: 'What Big-O actually means' },
      { t: 'p', text: '**Big-O describes how the work grows as the input grows** — not how many seconds it takes. We drop constants and smaller terms because for large `n` only the fastest-growing term matters. `3n² + 50n + 7` is simply `O(n²)`.' },
      { t: 'p', text: 'Also remember: Big-O is usually quoted for the **worst case**. Linear search is `O(n)` even though it might find the item at index 0. Interviewers also love **space complexity** — the extra memory you allocate beyond the input.' },
      { t: 'table', title: 'How fast do these grow? (approx. operations)', head: ['Class', 'Name', 'n = 10', 'n = 1,000', 'n = 1,000,000', 'Typical example'], rows: [
        ['`O(1)`', 'constant', '1', '1', '1', 'array index, hash lookup'],
        ['`O(log n)`', 'logarithmic', '3', '10', '20', 'binary search, heap push'],
        ['`O(n)`', 'linear', '10', '1,000', '1,000,000', 'single loop, scan'],
        ['`O(n log n)`', 'linearithmic', '33', '10,000', '20,000,000', 'merge sort, sort()'],
        ['`O(n²)`', 'quadratic', '100', '1,000,000', '10¹² (too slow)', 'nested loops, bubble sort'],
        ['`O(2ⁿ)`', 'exponential', '1,024', '~10³⁰¹ (never)', 'never', 'all subsets, naive Fibonacci'],
        ['`O(n!)`', 'factorial', '3,628,800', 'never', 'never', 'all permutations'],
      ] },
      { t: 'callout', kind: 'remember', title: 'The 10⁸ rule', text: 'A modern machine does roughly **10⁷ to 10⁸ simple operations per second**. So if `n = 10⁵`, an `O(n²)` solution (10¹⁰) will time out, but `O(n log n)` (~1.7 million) is a breeze. Use the constraints in the problem to guess the intended complexity.' },
      { t: 'table', title: 'Constraint → expected complexity', head: ['n is up to', 'Aim for', 'Likely technique'], rows: [
        ['≤ 10', '`O(n!)`', 'brute-force permutations, backtracking'],
        ['≤ 20', '`O(2ⁿ)`', 'subsets, bitmask, backtracking'],
        ['≤ 500', '`O(n³)`', 'triple loops, Floyd-Warshall'],
        ['≤ 5,000', '`O(n²)`', 'nested loops, 2D DP'],
        ['≤ 100,000', '`O(n log n)`', 'sorting, heap, binary search, segment ideas'],
        ['≤ 1,000,000', '`O(n)`', 'hash map, two pointers, prefix sums'],
        ['≤ 10⁹ or more', '`O(log n)` / `O(1)`', 'binary search, math formula'],
      ] },
      { t: 'h', text: 'Reading complexity off real code' },
      { t: 'p', text: 'Here is the classic **Two Sum** problem: given an array and a target, return the indices of two numbers that add up to the target. Look at two solutions to the same problem and count the work.' },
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
      { t: 'callout', kind: 'mistake', title: 'Common mistakes', text: '(1) Calling `str.slice()`, `arr.includes()`, `indexOf`, or spread `[...arr]` inside a loop as if they were free — each is `O(n)`, so the loop silently becomes `O(n²)`. (2) Forgetting recursion uses stack memory: depth `n` means `O(n)` space. (3) Saying "O(2n)" — drop the constant, say `O(n)`.' },
      { t: 'quiz', q: 'You must process n = 200,000 numbers inside a 1-second limit. Which complexity is safe?', options: ['O(n²)', 'O(n log n)', 'O(2ⁿ)', 'O(n³)'], answer: 1, why: 'n² = 4×10¹⁰ is far above ~10⁸. n log n ≈ 3.5 million operations is trivial.' },
      { t: 'hand', text: 'Practice ke time hamesha pehle brute force likho aur uski complexity bolo. Optimise karna tab hi aata hai jab dikhe ki kaunsa kaam baar-baar ho raha hai.', tone: 'green' },
      { t: 'qa', title: 'Interview questions', items: [
        { q: 'Difference between O(n) and Θ(n) and Ω(n)?', a: 'O is an upper bound, Ω a lower bound, Θ a tight bound (both). In interviews people say "O" when they mean the tight worst-case bound. Knowing Θ exists is a bonus, not a requirement.' },
        { q: 'What is amortized analysis? Example?', a: 'Averaging the cost over a sequence of operations. Dynamic array push is O(1) amortized: rare O(n) resizes are paid for by many cheap pushes. Same idea for hash map inserts with rehashing.' },
        { q: 'Practice: What is the complexity of checking whether a string has duplicate characters (a) with nested loops, (b) with a Set, (c) if the alphabet is only lowercase a-z?', a: '(a) O(n²) time, O(1) space. (b) O(n) time, O(n) space. (c) A string longer than 26 must contain a duplicate (pigeonhole), so the Set version is O(min(n, 26)) = O(1) space and the check is effectively O(1).' },
        { q: 'Practice: Which is faster for n = 10⁶: 100·n or n·log₂(n)? Does Big-O tell you?', a: 'log₂(10⁶) ≈ 20, so n log n ≈ 20n which is smaller than 100n. Big-O hides constants, so a "worse" class can win on small n. Big-O only guarantees the ordering as n grows toward infinity.' },
      ] },
      { t: 'keypoints', items: ['Follow the framework: understand → examples → brute force → optimise → code → test. Do not start typing blind.', 'Big-O = growth rate, constants and lower terms dropped, usually worst case. Always state time AND space.', 'Use constraints to guess the target complexity: 10⁵ means O(n log n), 10⁶ means O(n).', 'Halving or doubling a value each step gives log n; nested full loops give n².', 'Hidden O(n) calls (slice, includes, indexOf, spread) inside loops are the #1 accidental slowdown.', 'Optimisation is usually a trade: spend memory (map, array) to save time.'] },
    ],
  },
  {
    id: 'arrays-strings', title: 'Arrays & strings', minutes: 17, part: 'Part 1 · Foundations',
    summary: 'The two structures behind 40% of interview questions: how they sit in memory, what is cheap, what is not, and the in-place tricks.',
    blocks: [
      { t: 'h', text: 'Why arrays are fast (and where they hurt)' },
      { t: 'p', text: 'An array is a **contiguous block of memory**. Element `i` lives at `start + i × size`, so the computer jumps straight to it — that is why `arr[i]` is `O(1)`. The same layout is also friendly to the CPU cache, which is a big reason arrays beat linked lists in practice.' },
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
        ['`sort()`', '`O(n log n)`', 'JS default sorts as STRINGS, pass a comparator'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'The JS sort trap', text: '`[10, 9, 1].sort()` gives `[1, 10, 9]` because it compares as strings. Always write `arr.sort((a, b) => a - b)` for numbers. Also `sort` **mutates** the original array.' },
      { t: 'h', text: 'Pattern 1: work in-place with a write pointer' },
      { t: 'p', text: 'A lot of array questions say "do it in `O(1)` extra space". The trick: use one index to **read** and another to **write**. The reader scans everything; the writer only advances when we keep an element. Example: move all zeroes to the end while keeping the order of the others.' },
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
      { t: 'p', text: 'Complexity: one pass → `O(n)` time, `O(1)` space. The same read/write idea solves *remove duplicates from sorted array*, *remove element*, and *partition around a pivot*.' },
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
}`, notes: [{ line: 2, text: 'Initialise with nums[0], NOT 0, otherwise an all-negative array wrongly returns 0' }, { line: 5, text: 'Extend the previous slice or restart at nums[i]' }, { line: 6, text: 'cur is only a candidate; best remembers the maximum' }], output: '6 for the example above  (O(n) time, O(1) space)' },
      { t: 'hand', text: 'Kadane yaad rakhne ka tareeka: "Peeche ka sum negative hai? Usse chhodo, naya start karo."', tone: 'pink' },
      { t: 'h', text: 'Strings: arrays of characters with a catch' },
      { t: 'p', text: 'In JavaScript, Java and Python, strings are **immutable**: you cannot change one character in place. `s[0] = "x"` silently does nothing in JS. Every "modification" builds a new string, which is `O(n)`. So to edit characters, convert to an array, change, and join back.' },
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
      { t: 'callout', kind: 'tip', title: 'Always ask about the alphabet', text: 'Lowercase only? ASCII? Full Unicode? If it is 26 letters, use an array of size 26; if it can be anything, use a `Map`. This single question shows maturity in interviews.' },
      { t: 'callout', kind: 'mistake', title: 'Off-by-one and empty input', text: 'Check `n = 0` and `n = 1` before you trust your loop bounds. Typical bugs: `i <= n` instead of `i < n`, `k` larger than length, accessing `nums[-1]`, and comparing strings with `==` in Java (use `.equals`).' },
      { t: 'quiz', q: 'Why is building a string with `s += ch` inside a loop considered risky in interviews?', options: ['It does not work in JS', 'In many languages each += copies the string, making total work O(n²)', 'It changes the original string', 'It uses recursion'], answer: 1, why: 'Immutable strings mean each concatenation may copy all previous characters. JS engines optimise it, but Java and others do not, so use StringBuilder / array + join.' },
      { t: 'qa', title: 'Practice problems', items: [
        { q: 'Merge two sorted arrays into one sorted array.', a: 'Use three pointers (i, j, k) and always take the smaller head. O(n + m) time. This is the heart of merge sort. If merging into the first array that has trailing space, fill from the BACK to avoid overwriting.' },
        { q: 'Best Time to Buy and Sell Stock (one transaction).', a: 'Scan once, track `minPrice` so far, and at each day candidate profit = price - minPrice. O(n) time, O(1) space. It is Kadane in disguise.' },
        { q: 'Longest Common Prefix of an array of strings.', a: 'Take the first string as prefix; for each other string shrink the prefix until it matches the start. Or compare column by column. O(total characters).' },
        { q: 'Interview: Why is arr.shift() inside a loop dangerous?', a: 'Each shift is O(n), so a loop doing it n times is O(n²). Use an index pointer (head) or a real queue instead.' },
      ] },
      { t: 'keypoints', items: ['Arrays are contiguous: index access O(1), middle insert/delete O(n), end push/pop O(1) amortized.', 'Read/write pointer = in-place filtering in O(1) space (move zeroes, remove duplicates).', 'Reverse-all-then-reverse-parts rotates in place; always take k % n.', 'Kadane: cur = max(x, cur + x); initialise from nums[0] to handle all-negative input.', 'Strings are immutable, so edit via arrays and join once at the end.', 'Fixed alphabet = frequency array of size 26, not a map.'] },
    ],
  },
  {
    id: 'hashing', title: 'Hashing: maps, sets & frequency patterns', minutes: 18, part: 'Part 2 · Core patterns',
    summary: 'The single most useful trick in interviews: trade memory for O(1) lookups. Learn how a hash map really works inside.',
    blocks: [
      { t: 'h', text: 'The big idea: turn a search into a lookup' },
      { t: 'p', text: 'Searching an unsorted array costs `O(n)` every time. A **hash map** answers "have I seen this?" or "what is stored under this key?" in `O(1)` *on average*. That is why the standard fix for a slow nested loop is: "put things in a map first, then look up instead of loop".' },
      { t: 'analogy', title: 'Real life me aise samjho', text: 'Library me har kitaab ko ek rack number mil jaata hai kitaab ke naam se (formula se). Kitaab dhoondhni ho toh formula lagao, seedha us rack par jao — poori library nahi chhaanni padti. Hash function wahi formula hai, rack = bucket.' },
      { t: 'h', text: 'How a hash map works inside' },
      { t: 'steps', items: [
        { title: 'Hash the key', text: 'A hash function turns any key (string, number, object) into a big integer, deterministically. Same key, same number, always.' },
        { title: 'Compress to an index', text: '`index = hash % capacity`. Now we have a slot in an internal array of **buckets**.' },
        { title: 'Store / fetch', text: 'Put `(key, value)` in that bucket, or look in that bucket when reading.' },
        { title: 'Handle collisions', text: 'Two different keys can land on the same index (pigeonhole: infinite keys, finite slots). The bucket must cope with it.' },
        { title: 'Resize when crowded', text: 'When `size / capacity` (the **load factor**) passes about 0.75, double the array and re-insert everything so buckets stay short.' },
      ] },
      { t: 'diagram', kind: 'cells', title: 'Separate chaining: capacity 5, a collision in bucket 2', rows: [
        { label: 'bucket 0', cells: ['-'] },
        { label: 'bucket 1', cells: ['"ravi"→21'] },
        { label: 'bucket 2', cells: ['"asha"→19', '"meera"→23'], highlight: [0, 1] },
        { label: 'bucket 3', cells: ['-'] },
        { label: 'bucket 4', cells: ['"kabir"→20'] },
      ], caption: '"asha" and "meera" hash to the same index. Lookup of "meera" goes to bucket 2 and scans its tiny chain comparing keys.' },
      { t: 'table', title: 'Two ways to resolve collisions', head: ['Strategy', 'How', 'Used by', 'Weak spot'], rows: [
        ['**Chaining**', 'each bucket holds a list (or tree) of entries', 'Java HashMap (list → tree when long), classic textbooks', 'extra pointers, cache-unfriendly'],
        ['**Open addressing**', 'on collision probe the next free slot (linear / quadratic / double hashing)', 'Python dict (compact, probing), many C++/Rust maps', 'deletes need tombstones, degrades near full'],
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
      { t: 'callout', kind: 'remember', title: 'O(1) is average, not guaranteed', text: 'If every key collides into one bucket, the map degrades to an `O(n)` list. Good hash functions + resizing make that extremely unlikely. In an interview say: "O(1) average, O(n) worst case." Java 8+ converts long chains into balanced trees so worst case becomes `O(log n)`.' },
      { t: 'quiz', q: 'Which keys can safely be used in a hash map?', options: ['Any key whose hash and equality never change while stored', 'Only strings', 'Only numbers', 'Any mutable object, even if you change it later'], answer: 0, why: 'If a key mutates after insertion, its hash changes and the entry becomes unreachable. That is why JS Map with object keys uses identity, and Python only allows immutable (hashable) keys.' },
      { t: 'h', text: 'Map, Set and plain objects in JavaScript' },
      { t: 'table', title: 'Which one do I reach for?', head: ['', '`Map`', '`Set`', 'Plain `{}`'], rows: [
        ['Stores', 'key → value', 'unique values only', 'string/symbol key → value'],
        ['Key types', 'anything (numbers stay numbers)', 'anything', 'coerced to strings (`1` and `"1"` clash)'],
        ['Order', 'insertion order', 'insertion order', 'integer-like keys first, ascending (surprise!)'],
        ['Size', '`map.size`', '`set.size`', '`Object.keys(o).length`'],
        ['Danger', 'none', 'none', 'prototype keys like `constructor`; use `Object.create(null)` or Map'],
        ['Best for', 'counting, caches, index maps', 'dedupe, visited, membership', 'fixed-shape records'],
      ] },
      { t: 'hand', text: 'DSA problems me default Map ya Set use karo, plain object nahi. Keys number ho aur order matter kare toh object tumhe confuse kar dega.', tone: 'violet' },
      { t: 'h', text: 'Pattern 1: frequency counting' },
      { t: 'p', text: 'Whenever the problem talks about *counts*, *duplicates*, *majority*, *top-k*, or *anagrams*, count with a map first. The idiom is a single line: `count.set(x, (count.get(x) ?? 0) + 1)`.' },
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
console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']));`, notes: [{ line: 4, text: 'The canonical form of a word is the group id' }, { line: 5, text: 'Create the bucket lazily the first time we see the key' }, { line: 8, text: 'Total O(n · k log k) where k is the word length' }] },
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
      { t: 'callout', kind: 'interview', title: 'Spot the hashing problem', text: 'Trigger phrases: "find a pair/triplet with...", "count occurrences", "first non-repeating", "contains duplicate", "two arrays have common elements", "subarray with sum k" (map of prefix sums). If your first idea is a nested loop searching for a partner, a hash map is probably the fix.' },
      { t: 'callout', kind: 'mistake', title: 'Pitfalls', text: '(1) Using an array `.includes` inside a loop and calling it `O(n)`. (2) Using objects as maps when keys look like numbers. (3) Forgetting that `map.get(k)` returns `undefined` for missing keys, so `if (map.get(k))` fails when the stored value is `0`. Use `has`. (4) Hashing floats or mutable objects as keys.' },
      { t: 'quiz', q: 'You need to check if any two numbers in an unsorted array sum to a target, in O(n) time. Best tool?', options: ['Sort + binary search', 'Hash set of numbers seen so far', 'Nested loop', 'Stack'], answer: 1, why: 'For each x check if (target - x) is already in the set; O(n) time, O(n) space. Sorting costs O(n log n).' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Contains Duplicate: any value appears twice?', a: 'Put into a Set; if `set.has(x)` return true. Or compare `new Set(nums).size !== nums.length`. O(n) time and space.' },
        { q: 'Subarray Sum Equals K (count subarrays).', a: 'Keep a running prefix sum and a map of prefix → how many times seen. At each step add `map.get(prefix - k)` to the answer. Seed map with `{0: 1}`. O(n). (Revisited in the prefix-sum lecture.)' },
        { q: 'Top K Frequent Elements.', a: 'Count with a Map, then either use a min-heap of size k (O(n log k)) or bucket sort by frequency (O(n)).' },
        { q: 'Interview: How does a HashMap handle resizing and why is insert O(1) amortized?', a: 'When load factor exceeds ~0.75 it doubles capacity and rehashes all keys. That O(n) cost happens rarely (after n/2 inserts), so spread across all inserts it averages to O(1).' },
        { q: 'Interview: HashMap vs TreeMap?', a: 'HashMap: O(1) average, no ordering. TreeMap (balanced BST): O(log n), keys kept sorted, supports floor/ceiling/range queries. Pick TreeMap when you need ordered iteration or nearest-key queries.' },
      ] },
      { t: 'keypoints', items: ['Hash map = array of buckets + hash function + collision handling + resizing at ~0.75 load.', 'Lookup/insert O(1) average, O(n) worst case; amortized because of occasional rehash.', 'Collisions are normal: chaining (lists in buckets) or open addressing (probing).', 'In JS prefer Map/Set over {} for algorithmic work; check existence with has, not truthiness.', 'Frequency map, seen-set and "choose a canonical key" cover most hashing problems.', 'Trade O(n) memory to remove an inner loop and drop O(n²) to O(n).'] },
    ],
  },
  {
    id: 'two-pointers-sliding-window', title: 'Two pointers & sliding window', minutes: 19, part: 'Part 2 · Core patterns',
    summary: 'Turn O(n²) pair and subarray searches into a single pass by moving two indices intelligently.',
    blocks: [
      { t: 'h', text: 'Stop re-doing work' },
      { t: 'p', text: 'Look at a brute-force subarray problem: for every start `i`, for every end `j`, compute something. Neighbouring windows overlap almost completely, yet we recompute from scratch. **Two pointers** and **sliding window** fix exactly this: keep two indices, move them in a controlled way, and reuse what you already know. Result: `O(n²)` → `O(n)`.' },
      { t: 'analogy', title: 'Real life me aise samjho', text: 'Train ki window seat se bahar dekho — jaise train chalti hai, naya scene aata hai aur purana peeche chhoot jaata hai. Tum poora scene dobara nahi dekhte, bas ek taraf se naya add hota hai aur doosri taraf se purana nikalta hai. Sliding window yehi hai.' },
      { t: 'table', title: 'Three flavours', head: ['Flavour', 'Pointers start', 'Move rule', 'Needs', 'Examples'], rows: [
        ['**Opposite ends**', 'left = 0, right = n-1', 'move the one that improves the answer', 'usually sorted, or symmetric structure', 'Two Sum II, palindrome, container with most water, 3Sum'],
        ['**Same direction (read/write)**', 'both at 0', 'fast scans, slow marks the result', 'in-place edits', 'remove duplicates, move zeroes'],
        ['**Sliding window**', 'left = right = 0', 'expand right, shrink left while invalid', 'contiguous subarray/substring', 'longest substring without repeats, min subarray sum'],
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
      { t: 'h3', text: '3Sum: sort, fix one, two-pointer the rest' },
      { t: 'p', text: 'Find all unique triplets summing to 0. Sort first (`O(n log n)`). Fix `nums[i]`, then solve Two Sum II on the rest with target `-nums[i]`. Total `O(n²)`. The tricky part is **skipping duplicates** so triplets are unique.' },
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
      { t: 'callout', kind: 'remember', title: 'The variable-window template', text: 'for right in range: add nums[right] to state → while window invalid (or while still valid, for minimising): remove nums[left] from state, left++ → update answer. Each pointer only moves forward, so total work is `O(n)` even though there is a loop inside a loop.' },
      { t: 'callout', kind: 'mistake', title: 'Where it breaks', text: 'Sliding window with shrinking needs the window property to be **monotonic**. With **negative numbers**, adding an element can decrease the sum, so "shrink while sum >= target" fails. For those, use prefix sums + hash map (next lecture).' },
      { t: 'hand', text: 'Window ka state hamesha chhota rakho (ek sum, ek map). Agar har step pe poori window scan kar rahe ho toh tum sliding window nahi, brute force kar rahe ho.', tone: 'amber' },
      { t: 'quiz', q: 'Longest substring with at most 2 distinct characters. Which approach fits?', options: ['Sorting', 'Variable sliding window + frequency map', 'Binary search on index', 'Recursion'], answer: 1, why: 'Contiguous substring + a condition on window contents = variable window. Track counts in a map, shrink from the left when distinct count exceeds 2.' },
      { t: 'qa', title: 'Practice problems', items: [
        { q: 'Valid Palindrome (ignore non-alphanumerics and case).', a: 'Opposite-end pointers: skip non-alphanumeric characters on each side, compare lowercase, move inward. O(n) time, O(1) space.' },
        { q: 'Remove Duplicates from Sorted Array in place.', a: 'Same-direction pointers: `slow` marks the last unique position; when `nums[fast] !== nums[slow]` do `nums[++slow] = nums[fast]`. Return `slow + 1`.' },
        { q: 'Longest Repeating Character Replacement (replace at most k letters).', a: 'Variable window with a count map and `maxFreq`; window is valid while `len - maxFreq <= k`, otherwise left++. O(n). It is fine that maxFreq is not decreased when shrinking.' },
        { q: 'Interview: How can nested loops still be O(n) in a sliding window?', a: 'Because left and right each only move forward and never exceed n. The inner while advances `left` and the total number of left moves across the whole run is at most n. So total is at most 2n steps.' },
      ] },
      { t: 'keypoints', items: ['Two pointers: opposite ends (sorted/symmetric), same direction (in-place), fast/slow (next lectures).', 'Opposite-end rule: decide the move by comparing the current value with the goal, discarding one element per step.', 'Sliding window = contiguous subarray/substring; fixed uses add-new-drop-old, variable uses expand then shrink.', 'Both pointers only move forward so the nested-looking loop is still O(n).', 'Sort first when order is not given (3Sum), and skip duplicates on both anchor and pointers.', 'Negative numbers break shrink-based windows; switch to prefix sums.'] },
    ],
  },
  {
    id: 'prefix-binary-search', title: 'Prefix sums & binary search', minutes: 19, part: 'Part 2 · Core patterns',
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
      { t: 'callout', kind: 'tip', title: 'Same trick, other costumes', text: 'Difference arrays (range add updates), 2D prefix sums for matrix rectangle sums, "product of array except self" (prefix and suffix products), and XOR prefix. Whenever you see **many range queries**, precompute.' },
      { t: 'quiz', q: 'prefix = [0, 2, 5, 6, 10]. What is nums[1..3] (inclusive)?', options: ['6', '8', '4', '10'], answer: 1, why: 'prefix[3 + 1] - prefix[1] = 10 - 2 = 8. (nums is [2, 3, 1, 4]; 3 + 1 + 4 = 8.)' },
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
      { t: 'hand', text: 'Binary search ka asli sawaal: "Mere paas aisa kya hai jo pehle False, phir True ho jaata hai?" Wo boundary dhoondhna hi binary search hai.', tone: 'violet' },
      { t: 'h', text: 'Search on the answer' },
      { t: 'p', text: 'The most powerful upgrade: you are not searching an array, you are searching the **range of possible answers**. If you can write a function `feasible(x)` that is false for small `x` and true for large `x` (**monotonic**), binary search finds the smallest feasible `x`.' },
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
      { t: 'table', title: 'Recognise "binary search on answer"', head: ['Problem', 'Search space', 'feasible(x) means'], rows: [
        ['Koko eating bananas', 'speed 1..max pile', 'finish within h hours'],
        ['Ship packages in D days', 'capacity max(w)..sum(w)', 'can split into <= D days'],
        ['Split array largest sum', 'max(a)..sum(a)', 'can split into <= m parts, each sum <= x'],
        ['Integer square root', '0..x', '`mid * mid <= x` (find the largest, mirror the template)'],
        ['Aggressive cows / min-max distance', '1..max gap', 'can place all items at least x apart'],
      ] },
      { t: 'callout', kind: 'interview', title: 'Trigger words', text: '"Minimise the maximum...", "maximise the minimum...", "smallest x such that...", "kth smallest" with a sorted structure. Whenever the answer is a number in a range and checking a candidate is easy, think binary search on answer. Total complexity: `O(log(range) × cost of feasible)`.' },
      { t: 'callout', kind: 'mistake', title: 'Bugs that cost people offers', text: '(1) Infinite loop: `lo = mid` with `mid` rounded down. (2) Using `<=` with the half-open template, or `<` with the closed template. (3) `(lo + hi) / 2` overflow in Java/C++. (4) Applying binary search when the condition is not monotonic. (5) Forgetting that the array must be sorted, or the answer space must be ordered.' },
      { t: 'quiz', q: 'In lowerBound, why is `hi = nums.length` and not `nums.length - 1`?', options: ['Typo', 'Because the answer could be "insert at the end"', 'To make the loop run once more', 'It does not matter'], answer: 1, why: 'If every element is smaller than the target, the first index with nums[i] >= target is nums.length. The search range must include that possibility.' },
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
    id: 'recursion-backtracking', title: 'Recursion & backtracking', minutes: 20, part: 'Part 3 · Structures & recursion',
    summary: 'Trust the function to solve a smaller version of itself, then use the same idea to explore every possibility without losing track.',
    blocks: [
      { t: 'h', text: 'Recursion in one sentence' },
      { t: 'p', text: 'A recursive function solves a problem by **solving a smaller copy of the same problem** and combining the answer. It needs exactly two things: a **base case** (so small that we answer directly, which stops the recursion) and a **recursive case** (reduce the problem and call yourself).' },
      { t: 'analogy', title: 'Real life me aise samjho', text: 'Line me khade ho aur jaanna hai ki tum kaunse number pe ho. Tum aage wale se poochte ho "tum kaunse number pe ho?" — wo uske aage wale se. Sabse aage wala bolta hai "1". Phir har koi +1 karke jawab peeche bhejta hai. Sabse aage wala = base case.' },
      { t: 'code', lang: 'js', title: 'factorial.js', code: `function factorial(n) {
  if (n <= 1) return 1;          // base case
  return n * factorial(n - 1);   // trust the smaller call
}
console.log(factorial(4));`, output: '24', notes: [{ line: 2, text: 'Without this the function calls itself forever → "Maximum call stack size exceeded"' }, { line: 3, text: 'The problem shrinks by one every call, so we always move toward the base case' }] },
      { t: 'diagram', kind: 'layers', title: 'Call stack while computing factorial(3) (top = running now)', layers: [
        { label: 'factorial(1)', sub: 'base case → returns 1', tone: 'green' },
        { label: 'factorial(2)', sub: 'waiting: 2 * factorial(1)', tone: 'cyan' },
        { label: 'factorial(3)', sub: 'waiting: 3 * factorial(2)', tone: 'violet' },
        { label: 'main', sub: 'calls factorial(3)', tone: 'gray' },
      ], caption: 'Each call gets its own stack frame holding its own n. When the base case returns, frames unwind one by one: 1 → 2 → 6. Depth n means O(n) space.' },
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
      { t: 'p', text: 'Complexity: there are `2ⁿ` subsets and copying each costs up to `n`, so `O(n · 2ⁿ)`. That is unavoidable because the output itself has that size.' },
      { t: 'h3', text: 'Permutations' },
      { t: 'p', text: 'Here order matters, so at each position we may pick **any unused** element. We track which ones are in `path` with a `used` array.' },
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
      { t: 'callout', kind: 'mistake', title: 'Top backtracking bugs', text: '(1) Pushing `path` itself instead of a copy. (2) Forgetting to undo state (`pop`, `used[i] = false`). (3) Duplicates in the input: sort, then `if (i > start && nums[i] === nums[i - 1]) continue;`. (4) No pruning so a 15-element input takes forever. (5) Missing base case → stack overflow.' },
      { t: 'hand', text: 'Backtracking me dimaag me ek decision tree banao pehle. Har node pe poocho: "Kaunse choices hain? Kab ruk jaana hai? Kya undo karna hai?" Code uske baad apne-aap likha jaata hai.', tone: 'amber' },
      { t: 'table', title: 'Backtracking cheat-sheet', head: ['Problem', 'Loop starts at', 'Reuse allowed?', 'Result size / time'], rows: [
        ['Subsets', '`start`, recurse `i + 1`', 'no', '`2ⁿ`'],
        ['Permutations', '`0`, skip `used`', 'no', '`n!`'],
        ['Combinations (n choose k)', '`start`, stop when `path.length === k`', 'no', '`C(n, k)`'],
        ['Combination Sum', '`start`, recurse `i`', 'yes', 'depends on target'],
        ['N-Queens / Sudoku', 'row by row, check conflicts first', 'no', 'heavy pruning needed'],
        ['Generate Parentheses', 'choose `(` if open < n, `)` if close < open', 'n/a', 'Catalan number'],
      ] },
      { t: 'quiz', q: 'Why do we write result.push([...path]) instead of result.push(path)?', options: ['Spread is faster', 'path is mutated later, so we must store a snapshot', 'To sort the path', 'JS requires it'], answer: 1, why: 'Arrays are references. Without copying, every stored answer points to the same array, which ends up empty after all pops.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Generate Parentheses (n = 3 → 5 strings).', a: 'dfs(open, close, current): add "(" if open < n; add ")" if close < open; when length is 2n record it. The two conditions prune every invalid string, no checking needed.' },
        { q: 'Word Search in a grid.', a: 'For each cell matching word[0], dfs in 4 directions. Mark the cell visited (e.g. temporarily set it to "#"), recurse for the next character, then restore it (backtrack).' },
        { q: 'Palindrome Partitioning.', a: 'dfs(start): for each end index where s[start..end] is a palindrome, choose that piece, recurse from end + 1, then pop. Precompute palindromes with DP to speed up.' },
        { q: 'Interview: Recursion vs iteration, when does recursion hurt?', a: 'Deep recursion can overflow the stack (JS ~10k frames, Python default 1000) and each frame has overhead. Convert to a loop with an explicit stack, or use tail-friendly rewriting where the language supports it (JS does not guarantee TCO).' },
        { q: 'Interview: How do you analyse recursion complexity?', a: 'Draw the call tree: time = (number of nodes) × (work per node); space = max depth (plus any extra structures). For branching b and depth d that is about b^d.' },
      ] },
      { t: 'keypoints', items: ['Recursion needs a base case and a call that moves toward it; trust the smaller call.', 'Each call has its own stack frame; recursion depth n costs O(n) space.', 'Draw the call tree: naive fib is O(2ⁿ) time but O(n) space, and repeats work (DP motivation).', 'Backtracking template: choose → explore → un-choose, record a COPY at the leaf.', 'Subsets use a start index, permutations use a used[] array, combination sum reuses by passing i.', 'Prune early (sorting + break, constraint checks) and skip duplicates after sorting.'] },
    ],
  },
  {
    id: 'linked-lists-stacks-queues', title: 'Linked lists, stacks & queues', minutes: 20, part: 'Part 3 · Structures & recursion',
    summary: 'Pointer manipulation without fear, plus the monotonic stack: the trick behind "next greater element" style questions.',
    blocks: [
      { t: 'h', text: 'Linked list: a chain of boxes' },
      { t: 'p', text: 'A linked list stores each value in a **node** that also holds a pointer to the next node. Nodes can live anywhere in memory. You only keep the **head**. That gives the opposite trade-off from arrays: `O(1)` insert/delete **if you already hold the node**, but no random access — reaching index `i` costs `O(i)`.' },
      { t: 'diagram', kind: 'flow', title: 'Singly linked list 1 → 2 → 3', direction: 'row', steps: [{ label: 'head', sub: 'pointer', tone: 'gray' }, { label: '1', sub: 'next →', tone: 'violet' }, { label: '2', sub: 'next →', tone: 'violet' }, { label: '3', sub: 'next → null', tone: 'violet' }] },
      { t: 'table', title: 'Array vs linked list', head: ['', 'Array', 'Linked list'], rows: [
        ['Access `i`-th', '`O(1)`', '`O(n)`'],
        ['Insert/delete at front', '`O(n)`', '`O(1)`'],
        ['Insert/delete at known node', '`O(n)` (shift)', '`O(1)` (rewire, doubly linked for delete)'],
        ['Search', '`O(n)`', '`O(n)`'],
        ['Memory / cache', 'compact, cache-friendly', 'pointer overhead, scattered'],
        ['Use it when', 'almost always', 'frequent splicing, LRU cache, building other structures'],
      ] },
      { t: 'hand', text: 'Linked list ke 90% bugs null check se aate hain. Har `.next.next` likhne se pehle poocho: "kya ye null ho sakta hai?"', tone: 'amber' },
      { t: 'h', text: 'Reversing a list (the question everyone gets)' },
      { t: 'p', text: 'Walk through the list and flip each arrow to point backwards. You need **three names**: `prev` (the already-reversed part), `cur` (node being flipped) and a saved `next` — save it *before* you overwrite `cur.next`, or the rest of the list is lost.' },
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
      { t: 'quiz', q: 'You are deleting a node and holding only a pointer to the node BEFORE it. Cost?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], answer: 1, why: 'prev.next = prev.next.next rewires one pointer. The expensive part of linked-list deletion is FINDING the node, not removing it.' },
      { t: 'h', text: 'Stacks and queues' },
      { t: 'cards', items: [
        { icon: '📚', title: 'Stack (LIFO)', text: 'Last in, first out. `push`, `pop`, `peek` all O(1). Use a JS array with `push/pop` at the END.' },
        { icon: '🚶', title: 'Queue (FIFO)', text: 'First in, first out. `enqueue`, `dequeue` O(1). In JS, `array.shift()` is O(n), so use a head index or a linked list.' },
        { icon: '↔️', title: 'Deque', text: 'Insert/remove at both ends in O(1). Powers sliding-window maximum.' },
      ] },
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
      { t: 'callout', kind: 'tip', title: 'When is it a stack problem?', text: 'Anything with **nesting** or "most recent unresolved thing": brackets, undo, expression evaluation, DFS without recursion, decode string `3[a2[c]]`, browser back button. If the current item must be matched with the latest pending one, reach for a stack.' },
      { t: 'h', text: 'The monotonic stack' },
      { t: 'p', text: 'Question: for each day, how many days until a **warmer** temperature? Brute force: for each day scan right, `O(n²)`. Better: keep a stack of days still **waiting** for a warmer day. Their temperatures are always in decreasing order from bottom to top (that is the "monotonic" part). When a new, warmer day arrives, it answers every waiting colder day on top of the stack.' },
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
        ['Next smaller element', 'increasing values', '`cur < top`', 'Stock Span (previous greater), Remove K Digits'],
        ['Largest rectangle', 'increasing heights', '`cur < top`', 'Largest Rectangle in Histogram, Maximal Rectangle'],
        ['Trapping water (alt.)', 'decreasing heights', '`cur > top`', 'Trapping Rain Water'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'Common mistakes', text: '(1) Losing the tail of a list because `next` was not saved. (2) Not handling empty list / single node. (3) Using `array.shift()` as a queue in a hot loop (O(n) each). (4) In monotonic stack, popping with `>=` vs `>` incorrectly when duplicates matter. (5) Forgetting to return `dummy.next`.' },
      { t: 'quiz', q: 'Why is the monotonic stack solution O(n) even though there is a while loop inside the for loop?', options: ['The while loop never runs', 'Each element is pushed once and popped at most once', 'Stacks are always O(1)', 'The array is sorted'], answer: 1, why: 'Total pops cannot exceed total pushes (n). So the combined work of all while-loop iterations is at most n, not n per element.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Implement a Queue using two Stacks.', a: 'Push goes to `inStack`. For pop/peek, if `outStack` is empty, move everything from `inStack` to `outStack` (reverses order); pop from `outStack`. Each element moves at most once, so operations are O(1) amortized.' },
        { q: 'Min Stack: push/pop/top/getMin all in O(1).', a: 'Store pairs `[value, minSoFar]` or keep a second stack of minimums. Each push computes `min(value, previous min)`.' },
        { q: 'Remove the N-th node from the end.', a: 'Dummy head + two pointers: advance `fast` n+1 steps, then move both until `fast` is null; `slow.next = slow.next.next`. One pass, O(1) space.' },
        { q: 'Find the start of the cycle in a linked list.', a: 'After slow and fast meet, reset one pointer to head; move both one step at a time; they meet again at the cycle start (follows from the distance equations in Floyd\'s algorithm).' },
        { q: 'Interview: LRU Cache design?', a: 'HashMap from key to node + doubly linked list ordered by recency. get/put move the node to the front in O(1); evict from the tail. Classic combination of two structures.' },
      ] },
      { t: 'keypoints', items: ['Linked list: O(1) splice at a known node, O(n) access; arrays are the opposite.', 'Reverse with prev / cur / saved next. Always save next first.', 'Slow/fast pointers find the middle and detect cycles in O(1) space.', 'Use a dummy head whenever the head can change; return dummy.next.', 'Stack = latest unresolved item (brackets, nesting); queue = FIFO, avoid shift() for performance.', 'Monotonic stack finds next greater/smaller in O(n) because each element is pushed and popped once.'] },
    ],
  },
  {
    id: 'sorting-greedy-intervals', title: 'Sorting, greedy & intervals', minutes: 22, part: 'Part 4 · Sorting & trees',
    summary: 'How merge sort and quicksort really work, what stability means, and how "sort first, then be greedy" cracks interval problems.',
    blocks: [
      { t: 'h', text: 'Why learn sorting when sort() exists?' },
      { t: 'p', text: 'In real code you will almost always call the built-in sort. You still learn the algorithms because (1) interviewers ask, (2) merge sort and quicksort teach **divide and conquer**, which shows up everywhere, and (3) knowing *which* property you need (stable? in-place? worst-case guaranteed?) lets you choose well.' },
      { t: 'table', title: 'Sorting algorithms at a glance', head: ['Algorithm', 'Best', 'Average', 'Worst', 'Space', 'Stable?', 'Remember it as'], rows: [
        ['Bubble', '`O(n)`', '`O(n²)`', '`O(n²)`', '`O(1)`', 'yes', 'swap neighbours; teaching only'],
        ['Selection', '`O(n²)`', '`O(n²)`', '`O(n²)`', '`O(1)`', 'no', 'pick min each round'],
        ['Insertion', '`O(n)`', '`O(n²)`', '`O(n²)`', '`O(1)`', 'yes', 'great for tiny / nearly sorted input'],
        ['**Merge**', '`O(n log n)`', '`O(n log n)`', '`O(n log n)`', '`O(n)`', '**yes**', 'split, sort halves, merge'],
        ['**Quick**', '`O(n log n)`', '`O(n log n)`', '`O(n²)`', '`O(log n)`', 'no', 'partition around a pivot'],
        ['Heap', '`O(n log n)`', '`O(n log n)`', '`O(n log n)`', '`O(1)`', 'no', 'build max-heap, pop repeatedly'],
        ['Counting', '`O(n + k)`', '`O(n + k)`', '`O(n + k)`', '`O(k)`', 'yes', 'small integer range, not comparison-based'],
      ] },
      { t: 'callout', kind: 'remember', title: 'Lower bound', text: 'Any algorithm that sorts only by **comparing** elements needs `Ω(n log n)` comparisons in the worst case. Counting/radix sort beat it only by using extra knowledge about the keys (small integer range).' },
      { t: 'h', text: 'Merge sort: divide, conquer, combine' },
      { t: 'p', text: 'Split the array in half, sort each half recursively, then **merge** the two sorted halves (the two-pointer merge from earlier). A one-element array is already sorted: that is the base case.' },
      { t: 'diagram', kind: 'tree', title: 'Merge sort on [5, 2, 4, 1]: split down, merge up', root: { label: '[5,2,4,1]', sub: 'merged → [1,2,4,5]', tone: 'violet', children: [
        { label: '[5,2]', sub: 'merged → [2,5]', tone: 'cyan', children: [{ label: '[5]' }, { label: '[2]' }] },
        { label: '[4,1]', sub: 'merged → [1,4]', tone: 'cyan', children: [{ label: '[4]' }, { label: '[1]' }] },
      ] }, caption: 'log₂(n) levels, and every level does O(n) merge work in total → O(n log n), every time (best = worst).' },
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
      { t: 'callout', kind: 'interview', title: 'Quick vs Merge', text: 'Quicksort: in place, fast in practice, but `O(n²)` worst case and **not stable**. Merge sort: guaranteed `O(n log n)`, stable, but needs `O(n)` extra space. For linked lists merge sort is the natural choice (no random access needed). Quickselect (partition only one side) finds the k-th smallest in `O(n)` average.' },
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
      { t: 'analogy', title: 'Real life me aise samjho', text: 'Chhutte paise dene hain 87 rupaye ke, notes 50/20/10/5/2/1 hain: sabse bada note pehle lo. Ye greedy hai aur INR me sahi chalta hai. Lekin agar coins {1, 3, 4} hon aur amount 6 ho, greedy 4+1+1 (3 coins) deta hai jabki 3+3 (2 coins) behtar hai. Isliye greedy pe bina proof ke bharosa mat karo; wahan DP lagta hai.' },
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
  intervals.sort((a, b) => a[1] - b[1]); // by END time
  let kept = 0;
  let lastEnd = -Infinity;
  for (const [s, e] of intervals) {
    if (s >= lastEnd) { kept++; lastEnd = e; }
  }
  return intervals.length - kept;
}
console.log(eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]));`, output: '1', notes: [{ line: 3, text: 'Greedy: finishing earliest leaves the most room for later intervals. Sorting by START would be wrong here' }, { line: 7, text: 'Take it if it does not clash with the last kept one' }] },
      ] },
      { t: 'callout', kind: 'mistake', title: 'Pitfalls', text: '(1) `arr.sort()` without comparator on numbers. (2) Sorting by start when the greedy needs end (activity selection). (3) Mutating input intervals. (4) Assuming greedy works because a few examples pass; try the coin-change counterexample {1,3,4} first. (5) Treating touching intervals inconsistently (`<` vs `<=`).' },
      { t: 'hand', text: 'Greedy dikhe toh khud se poocho: "Ek counter-example bana sakta hoon?" 2 minute me nahi mila toh hi greedy likho, warna DP socho.', tone: 'pink' },
      { t: 'quiz', q: 'Activity selection (max number of non-overlapping meetings): which sort order makes the greedy correct?', options: ['By start time ascending', 'By duration ascending', 'By end time ascending', 'Random'], answer: 2, why: 'Choosing the meeting that ends earliest leaves the largest remaining window. Start-time and duration orders both have simple counter-examples.' },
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
    id: 'trees-bst-heaps', title: 'Trees, BST, traversals & heaps', minutes: 22, part: 'Part 4 · Sorting & trees',
    summary: 'Recursion on tree shapes, BFS vs DFS, why a BST gives sorted output, and a priority queue you can write from scratch.',
    blocks: [
      { t: 'h', text: 'A tree is recursion made visible' },
      { t: 'p', text: 'A **binary tree** node has a value and up to two children: `left` and `right`. The magic: every subtree is itself a tree. That is why almost every tree problem is a short recursive function that answers "what do I do at this node, given the answers from my children?".' },
      { t: 'list', items: ['**Root**: top node. **Leaf**: node with no children.', '**Depth** of a node: edges from the root. **Height** of a tree: longest root-to-leaf path.', '**Balanced**: height is about `log n` (operations fast). **Skewed**: it degenerates into a linked list, height `n`.', '**Complete**: all levels full except possibly the last, filled left to right (heaps use this).'] },
      { t: 'diagram', kind: 'tree', title: 'A binary search tree (BST) used in all examples below', root: { label: '4', tone: 'violet', children: [
        { label: '2', tone: 'cyan', children: [{ label: '1', tone: 'green' }, { label: '3', tone: 'green' }] },
        { label: '6', tone: 'cyan', children: [{ label: '5', tone: 'green' }, { label: '7', tone: 'green' }] },
      ] }, caption: 'BST rule: for every node, everything in the left subtree is smaller and everything in the right is larger.' },
      { t: 'h', text: 'Four traversals, one tree' },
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
console.log(JSON.stringify(levelOrder(root)));`, output: '1 2 3 4 5 6 7\n[[4],[2,6],[1,3,5,7]]', notes: [{ line: 14, text: 'Every tree function starts with the null check, no exceptions' }, { line: 16, text: 'Move this line before/after the calls to get pre-order / post-order. That is the only difference' }, { line: 25, text: 'BFS processes one whole level per loop turn; using arrays per level avoids the O(n) shift() of a plain queue' }, { line: 32, text: 'Children of this level become the next level' }] },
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
      { t: 'callout', kind: 'mistake', title: 'The classic isValidBST bug', text: 'Checking only `node.left.val < node.val < node.right.val` is wrong. A node deep in the right subtree must still be greater than the **root**. Pass down the allowed range (lo, hi) or check that in-order output is strictly increasing.' },
      { t: 'hand', text: 'Tree question me pehle likho: "Mere paas left aur right ka answer aa gaya, ab is node pe kya karun?" Bas wahi function ka body hai.', tone: 'green' },
      { t: 'h', text: 'Heaps and priority queues' },
      { t: 'p', text: 'A **priority queue** always gives you the smallest (or largest) item next. It is implemented by a **binary heap**: a complete binary tree where each parent is `<=` its children (min-heap). The min is always at the root, `peek` is `O(1)`, `push` and `pop` are `O(log n)`. Because the tree is complete, it is stored in a plain **array** with no pointers.' },
      { t: 'diagram', kind: 'tree', title: 'Min-heap [1, 3, 2, 7, 5, 4]', root: { label: '1', tone: 'violet', children: [
        { label: '3', children: [{ label: '7' }, { label: '5' }] },
        { label: '2', children: [{ label: '4' }] },
      ] }, caption: 'For index i: parent = (i - 1) >> 1, left = 2i + 1, right = 2i + 2. No pointers needed.' },
      { t: 'diagram', kind: 'cells', title: 'Same heap as an array', rows: [{ label: 'index', cells: [0, 1, 2, 3, 4, 5] }, { label: 'value', cells: [1, 3, 2, 7, 5, 4], highlight: [0], pointers: [{ index: 0, label: 'min' }] }] },
      { t: 'steps', items: [
        { title: 'push(x)', text: 'Append at the end, then **sift up**: while smaller than its parent, swap with it. At most `log n` swaps.' },
        { title: 'pop()', text: 'Save the root, move the last element to the root, then **sift down**: swap with the smaller child until the heap rule holds.' },
        { title: 'heapify', text: 'Building a heap from n items by sifting down from the middle backwards is `O(n)`, not `O(n log n)`.' },
      ] },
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
console.log(heap.pop(), heap.pop(), heap.pop(), heap.pop());`, output: '1 3 5 8', notes: [{ line: 2, text: 'Pass a comparator to get a max-heap or to order objects, e.g. (a, b) => b - a' }, { line: 14, text: 'Index math replaces pointers: parent of i is (i - 1) >> 1' }, { line: 27, text: 'Remove the root by overwriting it with the last element, which keeps the tree complete' }, { line: 33, text: 'Pick the SMALLER child, otherwise the heap rule breaks on the other side' }] },
      { t: 'callout', kind: 'tip', title: 'JavaScript has no built-in heap', text: 'Python has `heapq`, Java has `PriorityQueue`, C++ has `priority_queue`. In JS interviews you write a small class like the one above. Practise it until you can type it in 4 minutes.' },
      { t: 'code', lang: 'js', title: 'kthLargest.js', code: `// Kth largest element: keep a min-heap of the k biggest seen so far
function findKthLargest(nums, k) {
  const heap = new MinHeap();
  for (const x of nums) {
    heap.push(x);
    if (heap.size() > k) heap.pop(); // evict the smallest of the k+1
  }
  return heap.peek();
}
console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));`, output: '5', notes: [{ line: 1, text: 'Counter-intuitive but standard: a MIN-heap of size k tracks the k LARGEST; its root is the k-th largest' }, { line: 6, text: 'O(n log k) time, O(k) space. Better than sorting O(n log n) when k is small' }] },
      { t: 'table', title: 'Which structure for which job?', head: ['Need', 'Use', 'Cost'], rows: [
        ['Smallest/largest repeatedly, with inserts', 'Heap / priority queue', '`O(log n)` push/pop'],
        ['Top K elements', 'Min-heap of size K (or quickselect)', '`O(n log k)`'],
        ['Ordered iteration + range queries', 'Balanced BST / TreeMap', '`O(log n)`'],
        ['Merge K sorted lists', 'Min-heap of K heads', '`O(N log k)`'],
        ['Running median', 'Two heaps (max-heap low half, min-heap high half)', '`O(log n)` per insert'],
      ] },
      { t: 'quiz', q: 'In an array-based min-heap, the children of index 2 are at...', options: ['1 and 2', '5 and 6', '4 and 5', '3 and 4'], answer: 1, why: 'left = 2·2 + 1 = 5 and right = 2·2 + 2 = 6.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Lowest Common Ancestor in a BST.', a: 'Start at the root: if both p and q are smaller go left, if both larger go right, otherwise the current node is the split point and the answer. O(h).' },
        { q: 'Invert Binary Tree / Symmetric Tree / Same Tree.', a: 'All three are one-line recursions: swap children after recursing; mirror compare (left.left with right.right); compare value then both subtrees. O(n).' },
        { q: 'Binary Tree Right Side View.', a: 'Level-order BFS and keep the last node of each level; or DFS visiting right first and recording the first node seen at each new depth.' },
        { q: 'Path Sum / Maximum Path Sum.', a: 'Post-order. Path Sum subtracts node.val going down. Maximum Path Sum computes the best downward gain from each child (ignore negatives with max(0, gain)) and updates a global answer with left + node + right.' },
        { q: 'Interview: Why is heap build O(n) but n pushes O(n log n)?', a: 'In sift-down heapify most nodes are near the bottom and move very few levels; summing height-weighted work over all levels gives O(n). Individual pushes always pay up to log n each.' },
        { q: 'Interview: BST vs Hash map?', a: 'Hash map: O(1) average lookups, no order. BST: O(log n), sorted order, predecessor/successor and range queries. Choose by whether ordering matters.' },
      ] },
      { t: 'keypoints', items: ['Tree problems = base case null + combine left and right answers.', 'Pre/in/post-order differ only by where the visit happens; in-order of a BST is sorted.', 'BFS (queue, level by level) for shortest paths and level problems; DFS for everything else.', 'BST ops are O(h): log n balanced, n skewed; validate with (lo, hi) bounds, not just children.', 'Heap = complete tree in an array; push sifts up, pop sifts down, both O(log n).', 'Top-K problems: a min-heap of size K, O(n log k).'] },
    ],
  },
  {
    id: 'graphs', title: 'Graphs: BFS, DFS, topological sort & Dijkstra', minutes: 23, part: 'Part 5 · Graphs & DP',
    summary: 'Model maps, networks and grids as nodes and edges, then pick the right traversal: BFS for shortest hops, DFS for exploration, Kahn for ordering, Dijkstra for weights.',
    blocks: [
      { t: 'h', text: 'Everything is a graph' },
      { t: 'p', text: 'A **graph** is a set of **nodes** (vertices) connected by **edges**. Cities and roads, people and friendships, web pages and links, courses and prerequisites, even a maze grid. Edges can be **directed** (one-way, like Instagram follow) or **undirected** (friendship), and **weighted** (distance, cost) or not.' },
      { t: 'p', text: 'Graph interview questions look scary only because the graph is often **hidden**: a word ladder where words are nodes and one-letter changes are edges, or a grid where each cell connects to its 4 neighbours. Spot the nodes and edges and the rest is standard.' },
      { t: 'table', title: 'Representing a graph with V nodes and E edges', head: ['Representation', 'Space', 'Check edge u→v', 'List neighbours of u', 'Use when'], rows: [
        ['**Adjacency list** (`Map` node → array)', '`O(V + E)`', '`O(deg u)`', '`O(deg u)`', 'default; sparse graphs (most real ones)'],
        ['Adjacency matrix (`V × V` grid)', '`O(V²)`', '`O(1)`', '`O(V)`', 'dense graphs, small V, Floyd-Warshall'],
        ['Edge list (array of pairs)', '`O(E)`', '`O(E)`', '`O(E)`', 'Kruskal, union-find, input format'],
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
      { t: 'h', text: 'DFS: go deep, then backtrack' },
      { t: 'p', text: '**Depth-first search** follows one path as far as it can, then backs up and tries the next branch. Implemented with recursion (the call stack acts as the stack). On a **grid**, each cell has up to 4 neighbours. Classic: *Number of Islands* — count connected blobs of `"1"`s.' },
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
      { t: 'h', text: 'Dijkstra: shortest path with weights' },
      { t: 'p', text: 'BFS counts edges, but with **weights** (km, minutes, cost) the path with fewer edges may be longer. **Dijkstra** (non-negative weights only) keeps a **priority queue** of `[distance, node]`: always settle the closest unsettled node, then try to improve its neighbours ("relax" the edges).' },
      { t: 'diagram', kind: 'graph', title: 'Weighted graph: shortest A → D?', nodes: [
        { id: 'A', label: 'A', x: 8, y: 50, tone: 'violet' }, { id: 'B', label: 'B', x: 50, y: 18 },
        { id: 'C', label: 'C', x: 40, y: 82 }, { id: 'D', label: 'D', x: 92, y: 50, tone: 'green' },
      ], edges: [{ from: 'A', to: 'B', label: '4', directed: true }, { from: 'A', to: 'C', label: '1', directed: true }, { from: 'C', to: 'B', label: '2', directed: true }, { from: 'B', to: 'D', label: '1', directed: true }, { from: 'C', to: 'D', label: '5', directed: true }], caption: 'A→B directly costs 4, but A→C→B costs 1 + 2 = 3. Best A→D = A→C→B→D = 4.' },
      { t: 'code', lang: 'js', title: 'dijkstra.js', code: `// uses the MinHeap class from the previous lecture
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
      { t: 'callout', kind: 'remember', title: 'Complexity cheat-sheet', text: 'BFS / DFS: `O(V + E)`. Topological sort: `O(V + E)`. Dijkstra with a binary heap: `O((V + E) log V)`. Bellman-Ford (handles negative edges): `O(V·E)`. Floyd-Warshall (all pairs): `O(V³)`. **Dijkstra fails with negative edge weights.**' },
      { t: 'hand', text: 'Graph problem me pehle 3 cheezein likho: nodes kya hain, edges kya hain, directed hai ya nahi. Uske baad BFS/DFS choose karna 10 second ka kaam hai.', tone: 'violet' },
      { t: 'quiz', q: 'Shortest path in a maze where every move costs 1. Best algorithm?', options: ['DFS', 'BFS', 'Dijkstra with a heap (needed)', 'Topological sort'], answer: 1, why: 'All edges have equal weight, so BFS finds shortest paths in O(V + E). Dijkstra works too but is unnecessary overhead.' },
      { t: 'qa', title: 'Practice & interview', items: [
        { q: 'Detect a cycle in an undirected graph.', a: 'DFS carrying the parent: if you meet a visited node that is NOT the parent, there is a cycle. Or use Union-Find: if an edge joins two nodes already in the same set, it forms a cycle.' },
        { q: 'Detect a cycle in a directed graph.', a: 'Kahn\'s algorithm (fewer than V nodes output), or DFS with three states: unvisited, in current path, done. Reaching an in-path node means a cycle.' },
        { q: 'Rotting Oranges / 01 Matrix / Word Ladder.', a: 'Multi-source BFS: put ALL starting cells in the queue at once with distance 0 and expand in rounds. The number of rounds is the answer. Word Ladder treats words as nodes, one-letter edits as edges.' },
        { q: 'Clone Graph / Number of Provinces / Is Graph Bipartite?', a: 'All traversals with a visited map. Clone: map old node → new node. Provinces: count DFS starts. Bipartite: BFS/DFS 2-colouring; a conflict means odd cycle.' },
        { q: 'Interview: Why does Dijkstra fail with negative edges?', a: 'It assumes once a node is popped its distance is final, because any other route can only add non-negative cost. A negative edge could later reduce it. Use Bellman-Ford instead.' },
        { q: 'Interview: BFS vs DFS memory?', a: 'BFS stores a whole frontier (up to the widest level); DFS stores the current path (up to the depth). For wide, shallow graphs DFS is lighter; for deep, narrow ones BFS is.' },
      ] },
      { t: 'keypoints', items: ['Model the problem: nodes, edges, directed?, weighted?. Grids and word puzzles are hidden graphs.', 'Adjacency list (O(V + E) space) is the default representation.', 'BFS (queue) = fewest edges in unweighted graphs; mark visited when enqueuing; O(V + E).', 'DFS (recursion/stack) = components, paths, cycles; beware deep recursion on big grids.', 'Kahn\'s topological sort: indegree 0 queue; output size < V means a cycle.', 'Dijkstra = priority queue + relaxation, non-negative weights only, O((V + E) log V).'] },
    ],
  },
  {
    id: 'dynamic-programming', title: 'Dynamic programming', minutes: 24, part: 'Part 5 · Graphs & DP',
    summary: 'Not a mystery: recursion plus remembering. Learn the 5-step recipe, memo to tabulation, and the classic patterns (1D, knapsack, grid, strings).',
    blocks: [
      { t: 'h', text: 'DP = recursion that remembers' },
      { t: 'p', text: 'Remember the Fibonacci call tree from the recursion lecture: `fib(2)` was computed twice, and the repeats explode to `O(2ⁿ)`. **Dynamic programming** says: if the same sub-problem appears again, **store the answer the first time** and reuse it. That is all. The exponential tree collapses to `n` distinct sub-problems, so `O(n)`.' },
      { t: 'p', text: 'DP applies when a problem has (1) **overlapping sub-problems** (same smaller questions repeat) and (2) **optimal substructure** (the best answer is built from best answers of smaller pieces). If sub-problems do not overlap you just have divide and conquer.' },
      { t: 'analogy', title: 'Real life me aise samjho', text: 'Exam ki taiyari me tum formulas ek copy me likh lete ho taaki baar-baar derive na karna pade. Memoization wahi copy hai: pehli baar solve karo, answer likh lo, agli baar seedha dekho.' },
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
      { t: 'hand', text: 'Interview me pehle memoized recursion likho (recurrence seedha dikhta hai), phir bolo "isse bottom-up me convert karke space bhi kam kar sakte hain". Dono dikhane se marks milte hain.', tone: 'amber' },
      { t: 'h', text: 'Pattern 1: 1D decisions (House Robber)' },
      { t: 'p', text: 'Houses with money `[2, 7, 9, 3, 1]`; you cannot rob two adjacent houses. At house `i` you either **skip** it (keep `dp[i-1]`) or **rob** it (`dp[i-2] + nums[i]`). State: `dp[i]` = best total using houses `0..i`.' },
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
      { t: 'h', text: 'Pattern 3: 0/1 knapsack' },
      { t: 'p', text: 'Each item can be used **at most once**. Weights `[1, 3, 4]`, values `[15, 20, 30]`, capacity `4`. For each item and capacity `w`: skip it (`dp[w]`) or take it (`dp[w - weight] + value`). The 1D trick: loop capacity **backwards** so the item is not reused in the same pass.' },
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
      { t: 'callout', kind: 'tip', title: 'Subset-sum family', text: 'Partition Equal Subset Sum, Target Sum and Last Stone Weight II are all 0/1 knapsack with the same backwards loop. The state just becomes boolean (`dp[s]` = "can we reach sum s?") instead of a max value.' },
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
      { t: 'table', title: 'DP pattern map', head: ['Pattern', 'State', 'Transition idea', 'Examples'], rows: [
        ['Linear / Fibonacci-like', '`dp[i]` best up to i', 'from `dp[i-1]`, `dp[i-2]`', 'Climbing Stairs, House Robber, Decode Ways'],
        ['Unbounded knapsack', '`dp[amount]`', 'try every item as last', 'Coin Change, Coin Change II, Word Break'],
        ['0/1 knapsack', '`dp[capacity]`, loop backwards', 'take or skip', 'Subset Sum, Partition Equal Subset, Target Sum'],
        ['Grid', '`dp[r][c]`', 'from top and left', 'Unique Paths, Min Path Sum, Maximal Square'],
        ['Two strings', '`dp[i][j]` prefixes', 'match diag, else best of two drops', 'LCS, Edit Distance, Distinct Subsequences'],
        ['Subsequence / LIS', '`dp[i]` best ending at i', 'look at all `j < i`', 'Longest Increasing Subsequence, Russian Dolls'],
        ['Interval', '`dp[l][r]`', 'split point k', 'Burst Balloons, Palindrome Partitioning II'],
      ] },
      { t: 'callout', kind: 'mistake', title: 'Why people get stuck', text: '(1) State not defined in words. (2) Looping in the wrong order, so a cell reads a value that is not computed yet. (3) Wrong base case (e.g. `dp[0]` for knapsack boolean should be `true`). (4) Shared-row bug from `fill([])`. (5) Reaching for DP when a greedy or sort works (check the counter-example first).' },
      { t: 'callout', kind: 'interview', title: 'How to recognise DP', text: 'Words like "number of ways", "minimum/maximum cost", "can we reach", "longest/shortest ... subsequence" plus a choice at every step. If brute force is recursion with repeated sub-calls, DP is the fix. Always start from the brute-force recursion and add the cache.' },
      { t: 'quiz', q: 'For 0/1 knapsack in 1D, why must the capacity loop go from high to low?', options: ['To save time', 'So each item is counted at most once', 'Because arrays are filled right to left', 'To handle negatives'], answer: 1, why: 'Going downwards, dp[w - weight] has not yet been updated by the current item. Going upwards would let the same item be added repeatedly (unbounded knapsack).' },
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
    id: 'pattern-cheat-sheet', title: 'Pattern cheat-sheet & 30 must-do problems', minutes: 20, part: 'Part 6 · Interview toolkit',
    summary: 'Map any problem to its pattern in seconds, keep reusable templates in your head, and follow a focused list of 30 problems that cover almost every fresher interview.',
    blocks: [
      { t: 'h', text: 'Why 30 good problems beat 300 random ones' },
      { t: 'p', text: 'Interview questions are not infinite. They are about 15 patterns wearing different costumes. Solving 300 problems without reflection builds familiarity; solving 30 carefully, then asking "which pattern was that and what was the trigger?" builds **transfer**. The list at the end of this lecture is chosen so each problem teaches a different idea.' },
      { t: 'analogy', title: 'Real life me aise samjho', text: 'Cricket me batsman har bowler ki har gend yaad nahi rakhta; wo line, length aur swing ke patterns pehchanta hai. Coding me bhi: "sorted array + pair" dekha toh two pointers, "minimum steps" dekha toh BFS. Pattern pehchano, gend khud khelni aa jaati hai.' },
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
      ] },
      { t: 'diagram', kind: 'flow', title: 'Your 60-second thinking pipeline', direction: 'row', steps: [
        { label: 'Constraints', sub: 'n decides complexity', tone: 'violet' },
        { label: 'Brute force', sub: 'say it + its cost', tone: 'cyan' },
        { label: 'Find waste', sub: 'repeated work?', tone: 'amber' },
        { label: 'Pick pattern', sub: 'trigger table', tone: 'pink' },
        { label: 'Code + test', sub: 'edge cases', tone: 'green' },
      ], edges: ['10⁵ → n log n', 'slow part', 'map / sort / window', 'dry run'] },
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
      { t: 'quiz', q: '"Return the length of the longest subarray with sum exactly k; the array can contain negative numbers." Best pattern?', options: ['Sliding window', 'Prefix sum + hash map (first index of each prefix)', 'Binary search', 'Two pointers on a sorted copy'], answer: 1, why: 'Negatives break the monotonic behaviour sliding windows need. Store the earliest index of each prefix sum; at each j look up prefix - k and take j - index.' },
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
      { t: 'callout', kind: 'tip', title: 'After the 30: where next?', text: 'Add by weakness: Top K Frequent Elements, LRU Cache, Word Ladder, Clone Graph, Longest Increasing Subsequence, Edit Distance, Word Break, Trapping Rain Water, Median of Two Sorted Arrays, Serialize/Deserialize Tree. Then do 2 timed mock interviews a week (45 minutes, talk aloud).' },
      { t: 'h', text: 'A practice routine that actually works' },
      { t: 'steps', items: [
        { title: 'Week 1-2: arrays, hashing, windows, search', text: 'Problems 1-12. Goal: spot "sorted/contiguous/pair" clues instantly and write each template without looking.' },
        { title: 'Week 3: stacks, lists, intervals, trees', text: 'Problems 13-22. Draw the pointers or the tree on paper before coding. Write MinHeap from scratch once.' },
        { title: 'Week 4: graphs and recursion', text: 'Problems 23-27. Practise explaining visited sets, queue order and why you undo state.' },
        { title: 'Week 5: DP and revision', text: 'Problems 28-30 plus re-solving every problem you needed a hint for. DP only clicks after 8-10 examples.' },
        { title: 'Ongoing: mocks', text: 'Timed, spoken, no autocomplete if possible. Record yourself once; you will be shocked how often you go silent.' },
      ] },
      { t: 'callout', kind: 'interview', title: 'What interviewers actually score', text: '1) Did you clarify the problem and constraints? 2) Did you propose brute force first and state its cost? 3) Did you optimise with a named idea and justify the complexity? 4) Is the code clean (good names, no hacks)? 5) Did you test with an edge case and fix bugs calmly? A correct but silent solution scores lower than an almost-correct, well-communicated one.' },
      { t: 'hand', text: 'Ek problem 3 baar solve karo: pehli baar seekhne ke liye, doosri baar agle din bina dekhe, teesri baar 1 hafte baad timer ke saath. Teesri baar jo nikal gaya, wahi tumhara hai.', tone: 'green' },
      { t: 'callout', kind: 'mistake', title: 'Habits that sink candidates', text: '(1) Jumping into code without examples. (2) Memorising solutions instead of patterns, then freezing on a variation. (3) Ignoring edge cases: empty input, one element, duplicates, negatives, overflow. (4) Never stating complexity unprompted. (5) Giving up silently instead of saying "my brute force is O(n²), let me look for repeated work".' },
      { t: 'quiz', q: 'You see: "Given a grid, find the minimum number of minutes until all fresh oranges rot." Which pattern?', options: ['DP on the grid', 'Multi-source BFS (all rotten cells start in the queue)', 'Backtracking', 'Binary search'], answer: 1, why: '"Minimum time/steps" in an unweighted spread is BFS. Starting from all rotten oranges at once makes each BFS round equal to one minute.' },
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
