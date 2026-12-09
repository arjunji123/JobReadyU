// DSA basics, part 1: arrays, strings, hashing, pointers, stacks, linked lists, searching, bits and backtracking.
// T() builds the JavaScript / Python / Java tabs. A note is [text to find in a line of the JS code, explanation].
const T = (js, py, java, notes = []) => ({
  t: 'codetabs',
  tabs: [
    { label: 'JavaScript', lang: 'js', code: js, notes: notes.map(([key, text]) => { const line = js.split('\n').findIndex((l) => l.includes(key)) + 1; if (!line) throw new Error('note key not found: ' + key); return { line, text }; }) },
    { label: 'Python', lang: 'python', code: py },
    { label: 'Java', lang: 'java', code: java },
  ],
});
const Q = (o) => ({ topic: 'dsa-essentials', kind: 'coding', ...o });
const SERVICE = ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'capgemini', 'hcltech', 'techmahindra'];

export default [
  Q({
    id: 'dsa-fizzbuzz', lecture: 'framework-big-o',
    q: 'Print the numbers from 1 to n. For multiples of 3 print "Fizz", for multiples of 5 print "Buzz", and for multiples of both print "FizzBuzz".',
    level: 'easy', round: 'online-test',
    companies: [...SERVICE, 'growth-startup'],
    mins: 3,
    short: 'Loop from 1 to n and test divisibility. Check the combined case (divisible by 15) first, because a multiple of 15 also passes the tests for 3 and for 5. Anything else prints the number itself. One loop, so O(n) time.',
    answer: [
      { t: 'p', text: 'There is no clever algorithm here. The question checks that you can write a clean loop and that you notice **the order of the conditions**. If you test "divisible by 3" first, the number 15 prints "Fizz" and never reaches the "FizzBuzz" branch.' },
      { t: 'table', title: 'What each number should print', head: ['i', 'i % 3', 'i % 5', 'Output'], rows: [['3', '0', '3', 'Fizz'], ['5', '2', '0', 'Buzz'], ['7', '1', '2', '7'], ['15', '0', '0', 'FizzBuzz']] },
      T(`function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push('FizzBuzz');
    else if (i % 3 === 0) out.push('Fizz');
    else if (i % 5 === 0) out.push('Buzz');
    else out.push(String(i));
  }
  return out;
}

console.log(fizzBuzz(15).join(' '));`,
`def fizz_buzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out

print(" ".join(fizz_buzz(15)))`,
`import java.util.*;

class Solution {
    static List<String> fizzBuzz(int n) {
        List<String> out = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) out.add("FizzBuzz");
            else if (i % 3 == 0) out.add("Fizz");
            else if (i % 5 == 0) out.add("Buzz");
            else out.add(String.valueOf(i));
        }
        return out;
    }

    public static void main(String[] args) {
        System.out.println(String.join(" ", fizzBuzz(15)));
    }
}`, [['i % 15', 'The combined case must come first. Putting it last means it can never run.'], ['out.push(String(i))', 'Convert to a string so the result array has one type.']]),
      { t: 'callout', kind: 'interview', title: 'A cleaner way to extend it', text: 'If the interviewer adds "7 prints Bazz", a growing if-else chain becomes messy. Build the word instead: start with an empty string, append "Fizz" when i % 3 is 0, append "Buzz" when i % 5 is 0, and print the number only if the string is still empty.' },
    ],
    followups: ['How would you add a third rule without rewriting the whole loop?', 'Can you do it without the modulo operator?', 'What changes if n is very large and you must stream the output?'],
    complexity: { time: 'O(n)', space: 'O(1) extra, O(n) if you store the output' },
    tags: ['loops', 'warm-up'],
  }),
  Q({
    id: 'dsa-palindrome-number', lecture: 'math-number-theory',
    q: 'Check whether an integer is a palindrome (it reads the same forwards and backwards) without converting it to a string.',
    level: 'easy', round: 'online-test',
    companies: [...SERVICE, 'amazon'],
    mins: 6,
    short: 'Negative numbers and numbers ending in 0 (except 0 itself) are never palindromes. Otherwise peel digits off the end of the number and build a reversed copy of the second half. Stop when the reversed half is at least as large as the remaining half, then compare the two.',
    answer: [
      { t: 'p', text: 'The easy answer is to turn the number into a string and compare it with its reverse. Many tests forbid that, and it costs extra memory. The arithmetic version uses `x % 10` to read the last digit and `x / 10` to drop it.' },
      { t: 'p', text: 'You could reverse the whole number, but a big value can overflow in languages with fixed-size integers. Reversing **only half** of the digits avoids that, and the loop ends as soon as the halves meet.' },
      { t: 'diagram', kind: 'cells', title: 'x = 1221', rows: [{ label: 'start', cells: ['x=1221', 'rev=0'], highlight: [0] }, { label: 'step 1', cells: ['x=122', 'rev=1'], highlight: [1] }, { label: 'step 2', cells: ['x=12', 'rev=12'], highlight: [0, 1] }, { label: 'stop', cells: ['x=12', 'rev=12'], highlight: [0, 1] }] },
      T(`function isPalindrome(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let rev = 0;
  while (x > rev) {
    rev = rev * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return x === rev || x === Math.floor(rev / 10);
}

console.log([121, -121, 1221, 10, 12321, 0].map(isPalindrome));`,
`def is_palindrome(x):
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    rev = 0
    while x > rev:
        rev = rev * 10 + x % 10
        x //= 10
    return x == rev or x == rev // 10

print([is_palindrome(v) for v in [121, -121, 1221, 10, 12321, 0]])`,
`import java.util.*;

class Solution {
    static boolean isPalindrome(int x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        int rev = 0;
        while (x > rev) {
            rev = rev * 10 + x % 10;
            x /= 10;
        }
        return x == rev || x == rev / 10;
    }

    public static void main(String[] args) {
        int[] tests = { 121, -121, 1221, 10, 12321, 0 };
        List<Boolean> out = new ArrayList<>();
        for (int v : tests) out.add(isPalindrome(v));
        System.out.println(out);
    }
}`, [['x < 0', 'Negative numbers have a minus sign in front, so they cannot be palindromes. A trailing zero would need a leading zero.'], ['while (x > rev)', 'Stop at the middle. After the loop, rev holds the reversed second half.'], ['rev / 10', 'For an odd number of digits the middle digit ends up in rev, so drop it before comparing.']]),
      { t: 'callout', kind: 'tip', title: 'Test these inputs', text: 'Always try 0, a single digit, a negative number, 10 (trailing zero) and an odd-length case such as 12321. Those are the inputs that break a half-reversal.' },
    ],
    followups: ['What is the time complexity in terms of the number of digits?', 'How would you check if a string is a palindrome ignoring punctuation?', 'Why can reversing the full number overflow?'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    tags: ['math', 'warm-up'],
  }),
  Q({
    id: 'dsa-prime-check', lecture: 'math-number-theory',
    q: 'Write a function to check whether a number is prime. Then make it fast enough for n up to 10^9.',
    level: 'easy', round: 'online-test',
    companies: [...SERVICE, 'amazon'],
    mins: 5,
    short: 'A prime has no divisor other than 1 and itself. If n has a divisor larger than its square root, it also has a matching one smaller than the square root, so you only need to test divisors up to the square root. That is O(sqrt n) instead of O(n).',
    answer: [
      { t: 'p', text: 'Testing every number from 2 to n-1 works but takes O(n) steps, which is too slow for large inputs. Divisors come in pairs: if `a * b = n` then one of them is at most `sqrt(n)`. So if nothing up to `sqrt(n)` divides n, nothing will.' },
      { t: 'table', title: 'Divisor pairs of 36 (sqrt is 6)', head: ['Small divisor', 'Large divisor', 'Product'], rows: [['1', '36', '36'], ['2', '18', '36'], ['3', '12', '36'], ['4', '9', '36'], ['6', '6', '36']] },
      T(`function isPrime(n) {
  if (n < 2) return false;
  if (n < 4) return true;            // 2 and 3
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

console.log([1, 2, 17, 18, 97, 1000000007].map(isPrime));`,
`def is_prime(n):
    if n < 2:
        return False
    if n < 4:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

print([is_prime(v) for v in [1, 2, 17, 18, 97, 1000000007]])`,
`import java.util.*;

class Solution {
    static boolean isPrime(long n) {
        if (n < 2) return false;
        if (n < 4) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (long i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        long[] tests = { 1, 2, 17, 18, 97, 1000000007L };
        List<Boolean> out = new ArrayList<>();
        for (long v : tests) out.add(isPrime(v));
        System.out.println(out);
    }
}`, [['n < 2', '0, 1 and negatives are not prime.'], ['n % 2', 'Remove multiples of 2 and 3 up front. Every other prime has the form 6k plus or minus 1.'], ['i * i <= n', 'Compare i * i with n instead of calling sqrt. It avoids floating point errors.'], ['i += 6', 'Test only 6k-1 and 6k+1, which cuts the work to a third of the plain loop.']]),
      { t: 'callout', kind: 'interview', title: 'If they ask for all primes up to n', text: 'Do not call this function n times. Use the Sieve of Eratosthenes: mark multiples of each prime as composite. It runs in O(n log log n).' },
    ],
    followups: ['Print all primes up to n efficiently.', 'How do you count primes below 10 million?', 'How do you find the prime factors of a number?'],
    complexity: { time: 'O(sqrt n)', space: 'O(1)' },
    tags: ['math', 'primes', 'warm-up'],
  }),
  Q({
    id: 'dsa-second-largest', lecture: 'arrays-strings',
    q: 'Find the second largest distinct element in an array without sorting it.',
    level: 'easy', round: 'online-test',
    companies: [...SERVICE, 'amazon'],
    mins: 6,
    short: 'Sorting works but costs O(n log n). Instead walk the array once and track the largest and second largest values seen so far. A new maximum pushes the old maximum down to second place. A value that is smaller than the maximum but larger than the second replaces the second.',
    answer: [
      { t: 'p', text: 'Sorting and picking index n-2 breaks when the largest value is repeated, for example `[5, 5, 3]`, and it does more work than needed. A single pass with two variables is both correct and O(n).' },
      { t: 'diagram', kind: 'flow', title: 'Update rule for each value x', steps: [{ label: 'x > first?', sub: 'second = first, first = x', tone: 'green' }, { label: 'x < first and x > second?', sub: 'second = x', tone: 'cyan' }, { label: 'otherwise', sub: 'ignore x (smaller or a duplicate)', tone: 'gray' }] },
      T(`function secondLargest(arr) {
  let first = null, second = null;
  for (const x of arr) {
    if (first === null || x > first) {
      second = first;
      first = x;
    } else if (x !== first && (second === null || x > second)) {
      second = x;
    }
  }
  return second;
}

console.log(secondLargest([12, 35, 1, 10, 34, 1]));
console.log(secondLargest([5, 5, 5]));`,
`def second_largest(arr):
    first = second = None
    for x in arr:
        if first is None or x > first:
            second = first
            first = x
        elif x != first and (second is None or x > second):
            second = x
    return second

print(second_largest([12, 35, 1, 10, 34, 1]))
print(second_largest([5, 5, 5]))`,
`class Solution {
    static Integer secondLargest(int[] arr) {
        Integer first = null, second = null;
        for (int x : arr) {
            if (first == null || x > first) {
                second = first;
                first = x;
            } else if (x != first && (second == null || x > second)) {
                second = x;
            }
        }
        return second;
    }

    public static void main(String[] args) {
        System.out.println(secondLargest(new int[] { 12, 35, 1, 10, 34, 1 }));
        System.out.println(secondLargest(new int[] { 5, 5, 5 }));
    }
}`, [['first === null', 'Using null instead of a number like 0 or -1 keeps negative inputs working.'], ['second = first', 'The old maximum becomes the runner-up before it is overwritten.'], ['x !== first', 'This skips duplicates of the maximum, so the answer is the second distinct value.']]),
      { t: 'callout', kind: 'warn', title: 'Clarify before coding', text: 'Ask what to return when there is no second distinct value (all equal, or fewer than two elements). Say clearly that you return null in that case. Also ask whether "second largest" means distinct or counts duplicates.' },
    ],
    followups: ['How do you find the k-th largest element?', 'What if the array arrives as a stream and does not fit in memory?', 'What is the time complexity if you sort first?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['arrays', 'warm-up'],
  }),
  Q({
    id: 'dsa-reverse-words', lecture: 'arrays-strings',
    q: 'Reverse a string in place, then reverse the order of the words in a sentence while ignoring extra spaces.',
    level: 'easy', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'capgemini', 'amazon', 'microsoft'],
    mins: 8,
    short: 'To reverse a string use two pointers that swap characters and move toward the middle. To reverse words, trim the sentence, split it on runs of spaces, reverse the list of words and join them back. The in-place trick is to reverse the whole string and then reverse each word.',
    answer: [
      { t: 'p', text: 'A string reversal is the classic two-pointer warm-up. Put one pointer at each end, swap, and move inward until they cross. It is O(n) time and, on a character array, O(1) extra space.' },
      { t: 'diagram', kind: 'cells', title: 'Reverse "hello" with two pointers', rows: [{ label: 'start', cells: ['h', 'e', 'l', 'l', 'o'], pointers: [{ index: 0, label: 'i' }, { index: 4, label: 'j' }] }, { label: 'swap 1', cells: ['o', 'e', 'l', 'l', 'h'], highlight: [0, 4], pointers: [{ index: 1, label: 'i' }, { index: 3, label: 'j' }] }, { label: 'swap 2', cells: ['o', 'l', 'l', 'e', 'h'], highlight: [1, 3] }] },
      { t: 'p', text: 'For words, extra spaces are the trap. Splitting on a single space gives empty strings, so split on **one or more** spaces after trimming. In a language where strings are immutable (JavaScript, Python, Java) the "in place" version needs a character array.' },
      T(`function reverseString(chars) {
  let i = 0, j = chars.length - 1;
  while (i < j) {
    [chars[i], chars[j]] = [chars[j], chars[i]];
    i++;
    j--;
  }
  return chars;
}

function reverseWords(s) {
  return s.trim().split(/\\s+/).reverse().join(' ');
}

console.log(reverseString(['h', 'e', 'l', 'l', 'o']).join(''));
console.log(reverseWords('  the sky   is blue '));`,
`def reverse_string(chars):
    i, j = 0, len(chars) - 1
    while i < j:
        chars[i], chars[j] = chars[j], chars[i]
        i += 1
        j -= 1
    return chars

def reverse_words(s):
    return " ".join(reversed(s.split()))

print("".join(reverse_string(list("hello"))))
print(reverse_words("  the sky   is blue "))`,
`class Solution {
    static char[] reverseString(char[] chars) {
        int i = 0, j = chars.length - 1;
        while (i < j) {
            char tmp = chars[i];
            chars[i] = chars[j];
            chars[j] = tmp;
            i++;
            j--;
        }
        return chars;
    }

    static String reverseWords(String s) {
        String[] words = s.trim().split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int k = words.length - 1; k >= 0; k--) {
            sb.append(words[k]);
            if (k > 0) sb.append(' ');
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(new String(reverseString("hello".toCharArray())));
        System.out.println(reverseWords("  the sky   is blue "));
    }
}`, [['while (i < j)', 'Stop when the pointers meet. The middle character of an odd-length string stays where it is.'], ['[chars[i], chars[j]]', 'Destructuring swap. No temporary variable needed.'], ['trim()', 'Remove leading and trailing spaces first, or split gives empty strings at the ends.'], ['\\s+', 'Split on one or more whitespace characters, so repeated spaces collapse.']]),
      { t: 'callout', kind: 'interview', title: 'The in-place follow-up', text: 'To reverse words without extra arrays, reverse the whole character array first ("eulb si yks eht"), then reverse each word back to normal. That is O(n) time and O(1) extra space on a mutable array.' },
    ],
    followups: ['Reverse the characters of each word but keep the word order.', 'How do you reverse the words in place in a character array?', 'How would you check if one string is a rotation of another?'],
    complexity: { time: 'O(n)', space: 'O(n) for the word split, O(1) for the character swap' },
    tags: ['strings', 'two-pointers'],
  }),
  Q({
    id: 'dsa-valid-palindrome', lecture: 'two-pointers-sliding-window',
    q: 'Given a string, check whether it is a palindrome after ignoring case and every character that is not a letter or digit.',
    level: 'easy', round: 'screening',
    companies: ['meta', 'amazon', 'microsoft', 'adobe', 'tcs', 'infosys', 'cognizant', 'accenture'],
    mins: 8,
    short: 'Use two pointers, one at each end. Skip any character that is not a letter or digit, compare the two remaining characters in lower case and move both pointers inward. If every pair matches, it is a palindrome. This is O(n) time with no extra string.',
    answer: [
      { t: 'p', text: 'You can clean the string first (remove symbols, lower-case it) and compare it with its reverse. That is correct but allocates two new strings. Two pointers do the cleaning **while** they compare, so the extra space is O(1).' },
      { t: 'diagram', kind: 'cells', title: 'Input "a,b a" (punctuation and space are skipped)', rows: [{ label: 'start', cells: ['a', ',', 'b', ' ', 'a'], pointers: [{ index: 0, label: 'i' }, { index: 4, label: 'j' }] }, { label: 'a = a, move in', cells: ['a', ',', 'b', ' ', 'a'], highlight: [0, 4], pointers: [{ index: 1, label: 'i' }, { index: 3, label: 'j' }] }, { label: 'skip , and space', cells: ['a', ',', 'b', ' ', 'a'], highlight: [2], pointers: [{ index: 2, label: 'i = j' }] }] },
      T(`function isPalindrome(s) {
  let i = 0, j = s.length - 1;
  const isAlnum = (c) => /[a-z0-9]/i.test(c);
  while (i < j) {
    if (!isAlnum(s[i])) { i++; continue; }
    if (!isAlnum(s[j])) { j--; continue; }
    if (s[i].toLowerCase() !== s[j].toLowerCase()) return false;
    i++;
    j--;
  }
  return true;
}

console.log(isPalindrome('A man, a plan, a canal: Panama'));
console.log(isPalindrome('race a car'));
console.log(isPalindrome(' '));`,
`def is_palindrome(s):
    i, j = 0, len(s) - 1
    while i < j:
        if not s[i].isalnum():
            i += 1
        elif not s[j].isalnum():
            j -= 1
        elif s[i].lower() != s[j].lower():
            return False
        else:
            i += 1
            j -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))
print(is_palindrome("race a car"))
print(is_palindrome(" "))`,
`class Solution {
    static boolean isPalindrome(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            char a = s.charAt(i), b = s.charAt(j);
            if (!Character.isLetterOrDigit(a)) i++;
            else if (!Character.isLetterOrDigit(b)) j--;
            else if (Character.toLowerCase(a) != Character.toLowerCase(b)) return false;
            else { i++; j--; }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("A man, a plan, a canal: Panama"));
        System.out.println(isPalindrome("race a car"));
        System.out.println(isPalindrome(" "));
    }
}`, [['while (i < j)', 'The loop ends when the pointers meet or cross. A single middle character always matches itself.'], ['!isAlnum(s[i])', 'Skip noise on the left without comparing. Do the same on the right in the next line.'], ['toLowerCase', 'Compare in one case so "A" and "a" count as equal.']]),
      { t: 'callout', kind: 'tip', title: 'Edge cases to say out loud', text: 'An empty string or a string with only symbols (for example " ") is a palindrome, because there is nothing to mismatch. Also confirm that digits count, and that you only need to handle ASCII.' },
    ],
    followups: ['Valid Palindrome II: can you delete at most one character to make it a palindrome?', 'Find the longest palindromic substring.', 'How do you check if a linked list is a palindrome?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['two-pointers', 'strings'],
  }),
  Q({
    id: 'dsa-group-anagrams', lecture: 'hashing',
    q: 'Check if two strings are anagrams. Then group a list of words so that all anagrams end up together.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'flipkart', 'uber', 'growth-startup'],
    mins: 12,
    short: 'Two words are anagrams if they have the same letters with the same counts, so they share a canonical form. Use the sorted word as a hash map key, and append each word to the list under its key. To check one pair, compare letter counts in an array of size 26. Grouping is O(n * k log k) for n words of length k.',
    answer: [
      { t: 'p', text: 'Comparing every pair of words is O(n squared) and clumsy. Instead give each word a **signature** that is identical for all its anagrams, and let a hash map do the grouping. Sorting the letters is the simplest signature: "eat", "tea" and "ate" all become "aet".' },
      { t: 'diagram', kind: 'flow', title: 'Words flow into buckets by signature', steps: [{ label: 'eat, tea, ate', sub: 'key aet', tone: 'green' }, { label: 'tan, nat', sub: 'key ant', tone: 'cyan' }, { label: 'bat', sub: 'key abt', tone: 'amber' }] },
      T(`function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < a.length; i++) {
    count[a.charCodeAt(i) - 97]++;
    count[b.charCodeAt(i) - 97]--;
  }
  return count.every((c) => c === 0);
}

function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
}

console.log(isAnagram('anagram', 'nagaram'), isAnagram('rat', 'car'));
console.log(JSON.stringify(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])));`,
`def is_anagram(a, b):
    if len(a) != len(b):
        return False
    count = [0] * 26
    for x, y in zip(a, b):
        count[ord(x) - 97] += 1
        count[ord(y) - 97] -= 1
    return all(c == 0 for c in count)

def group_anagrams(words):
    groups = {}
    for w in words:
        key = "".join(sorted(w))
        groups.setdefault(key, []).append(w)
    return list(groups.values())

print(is_anagram("anagram", "nagaram"), is_anagram("rat", "car"))
print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,
`import java.util.*;

class Solution {
    static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        for (int c : count) if (c != 0) return false;
        return true;
    }

    static List<List<String>> groupAnagrams(String[] words) {
        Map<String, List<String>> groups = new LinkedHashMap<>();
        for (String w : words) {
            char[] chars = w.toCharArray();
            Arrays.sort(chars);
            groups.computeIfAbsent(new String(chars), k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }

    public static void main(String[] args) {
        System.out.println(isAnagram("anagram", "nagaram") + " " + isAnagram("rat", "car"));
        System.out.println(groupAnagrams(new String[] { "eat", "tea", "tan", "ate", "nat", "bat" }));
    }
}`, [['new Array(26)', 'One counter per lowercase letter. Add for the first word, subtract for the second.'], ['.sort().join', 'The sorted letters are the signature shared by every anagram of the word.'], ['groups.has(key)', 'Create the bucket the first time a signature appears.'], ['[...groups.values()]', 'Map keeps insertion order, so groups come out in the order first seen.']]),
      { t: 'callout', kind: 'interview', title: 'Beat the sort', text: 'Sorting each word costs O(k log k). For lowercase words you can build the key from the 26 letter counts instead (for example "1#0#0#...") and get O(n * k). Mention it, then ask whether the input is only lowercase letters before relying on it.' },
    ],
    followups: ['What if the strings contain Unicode characters?', 'Find all anagrams of a pattern inside a longer string.', 'How would you group anagrams if the data does not fit in memory?'],
    complexity: { time: 'O(n * k log k)', space: 'O(n * k)' },
    tags: ['hashing', 'strings', 'anagram'],
  }),
  Q({
    id: 'dsa-best-time-to-buy-sell-stock', lecture: 'arrays-strings',
    q: 'Given daily stock prices, find the maximum profit from buying on one day and selling on a later day. Return 0 if no profit is possible.',
    level: 'easy', round: 'online-test',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'flipkart', 'tcs', 'infosys'],
    mins: 8,
    short: 'Trying every buy and sell pair is O(n squared). Instead scan once while remembering the lowest price seen so far. At each day, the best profit if you sell today is today price minus that minimum, so keep the largest such value.',
    answer: [
      { t: 'p', text: 'The key idea is that for a fixed selling day, the best buying day is simply the **cheapest day before it**. You never need to look back at the whole history, only at one number that you update as you go.' },
      { t: 'diagram', kind: 'cells', title: 'prices = [7, 1, 5, 3, 6, 4]', rows: [{ label: 'min so far', cells: [7, 1, 1, 1, 1, 1], highlight: [1] }, { label: 'price', cells: [7, 1, 5, 3, 6, 4], highlight: [4] }, { label: 'best profit', cells: [0, 0, 4, 4, 5, 5], highlight: [4] }] },
      T(`function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const p of prices) {
    if (p < minPrice) minPrice = p;
    else best = Math.max(best, p - minPrice);
  }
  return best;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));
console.log(maxProfit([7, 6, 4, 3, 1]));`,
`def max_profit(prices):
    min_price = float("inf")
    best = 0
    for p in prices:
        if p < min_price:
            min_price = p
        else:
            best = max(best, p - min_price)
    return best

print(max_profit([7, 1, 5, 3, 6, 4]))
print(max_profit([7, 6, 4, 3, 1]))`,
`class Solution {
    static int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int best = 0;
        for (int p : prices) {
            if (p < minPrice) minPrice = p;
            else best = Math.max(best, p - minPrice);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxProfit(new int[] { 7, 1, 5, 3, 6, 4 }));
        System.out.println(maxProfit(new int[] { 7, 6, 4, 3, 1 }));
    }
}`, [['Infinity', 'Start with a huge minimum so the first price becomes the minimum.'], ['p < minPrice', 'A cheaper day is a better place to buy. We cannot sell on the same day we update it.'], ['p - minPrice', 'The profit if we sell today, having bought at the cheapest earlier day.']]),
      { t: 'callout', kind: 'tip', title: 'Say the no-profit case', text: 'For a falling list like [7, 6, 4, 3, 1] the answer is 0, because you may choose not to trade. Starting best at 0 handles it. For many transactions (Stock II) add up every positive day-to-day rise.' },
    ],
    followups: ['What if you can buy and sell as many times as you like?', 'What if you may make at most two transactions?', 'How does this relate to the maximum subarray problem?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['arrays', 'greedy'],
  }),
  Q({
    id: 'dsa-move-zeroes', lecture: 'two-pointers-sliding-window',
    q: 'Move all zeroes in an array to the end while keeping the order of the other elements. Do it in place.',
    level: 'easy', round: 'online-test',
    companies: ['meta', 'amazon', 'google', 'microsoft', 'adobe', 'tcs', 'infosys', 'wipro', 'capgemini'],
    mins: 7,
    short: 'Keep a write pointer for the next position that should hold a non-zero value. Scan the array with a read pointer, and whenever you see a non-zero value swap it into the write position and advance the write pointer. Zeroes drift to the end, order is preserved, and it is O(n) in one pass.',
    answer: [
      { t: 'p', text: 'Making a new array of non-zeroes and padding with zeroes works but uses O(n) extra space, and the question says in place. The two-pointer version treats the array as two zones: everything before `write` is already finished non-zero values, everything from `write` to `read` is zeroes.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [0, 1, 0, 3, 12]', rows: [{ label: 'start', cells: [0, 1, 0, 3, 12], pointers: [{ index: 0, label: 'write' }, { index: 0, label: 'read' }] }, { label: 'swap 1', cells: [1, 0, 0, 3, 12], highlight: [0, 1], pointers: [{ index: 1, label: 'write' }] }, { label: 'swap 3', cells: [1, 3, 0, 0, 12], highlight: [1, 3], pointers: [{ index: 2, label: 'write' }] }, { label: 'swap 12', cells: [1, 3, 12, 0, 0], highlight: [2, 4] }] },
      T(`function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}

console.log(moveZeroes([0, 1, 0, 3, 12]));`,
`def move_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums

print(move_zeroes([0, 1, 0, 3, 12]))`,
`import java.util.*;

class Solution {
    static int[] moveZeroes(int[] nums) {
        int write = 0;
        for (int read = 0; read < nums.length; read++) {
            if (nums[read] != 0) {
                int tmp = nums[write];
                nums[write] = nums[read];
                nums[read] = tmp;
                write++;
            }
        }
        return nums;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(moveZeroes(new int[] { 0, 1, 0, 3, 12 })));
    }
}`, [['let write', 'Everything before this index is the finished, non-zero part of the answer.'], ['!== 0', 'Only non-zero values are moved forward.'], ['[nums[write]', 'Swapping (not copying) leaves the zero behind, so no second loop to fill zeroes is needed.']]),
      { t: 'callout', kind: 'tip', title: 'Small optimisation', text: 'When the array has no zeroes before a value, write equals read and the swap does nothing. You can skip it with `if (write !== read)`. Mention that the number of writes can also be minimised if the interviewer cares about write cost.' },
    ],
    followups: ['What if you must minimise the number of writes?', 'Move all occurrences of a given value to the end.', 'Remove duplicates from a sorted array in place.'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['two-pointers', 'arrays', 'in-place'],
  }),
  Q({
    id: 'dsa-valid-parentheses', lecture: 'linked-lists-stacks-queues',
    q: 'Given a string of brackets ()[]{}, determine whether it is valid: every bracket is closed by the same type, in the correct order.',
    level: 'easy', round: 'screening',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'tcs', 'infosys', 'cognizant', 'flipkart'],
    mins: 8,
    short: 'Use a stack. Push every opening bracket. When you meet a closing bracket, the top of the stack must be its matching opener, so pop it; otherwise the string is invalid. At the end the stack must be empty. It runs in O(n) time.',
    answer: [
      { t: 'p', text: 'Counting brackets is not enough, because "([)]" has the right counts but the wrong order. The **most recent** unclosed opener must be closed first, which is exactly the last-in, first-out behaviour of a stack.' },
      { t: 'steps', items: [{ title: 'Read "{"', text: 'Opening bracket. Push. Stack: {' }, { title: 'Read "["', text: 'Opening bracket. Push. Stack: { [' }, { title: 'Read "]"', text: 'Closing bracket. Top is "[", a match. Pop. Stack: {' }, { title: 'Read "}"', text: 'Top is "{", a match. Pop. Stack is empty, so the string is valid.' }] },
      T(`function isValid(s) {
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

console.log(isValid('()[]{}'), isValid('{[]}'), isValid('([)]'), isValid('(('));`,
`def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack

print(is_valid("()[]{}"), is_valid("{[]}"), is_valid("([)]"), is_valid("(("))`,
`import java.util.*;

class Solution {
    static boolean isValid(String s) {
        Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{');
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : s.toCharArray()) {
            if (pairs.containsKey(ch)) {
                if (stack.isEmpty() || !stack.pop().equals(pairs.get(ch))) return false;
            } else {
                stack.push(ch);
            }
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        System.out.println(isValid("()[]{}") + " " + isValid("{[]}") + " " + isValid("([)]") + " " + isValid("(("));
    }
}`, [['const pairs', 'Map each closer to its opener, so one lookup tells us what must be on top.'], ['stack.pop() !==', 'Popping an empty array returns undefined, which never equals an opener. That covers a closer with nothing open.'], ['stack.length === 0', 'Leftover openers such as "((" mean the string is invalid.']]),
      { t: 'callout', kind: 'mistake', title: 'Two bugs people ship', text: 'Forgetting the empty-stack check on a closing bracket (the string ")" crashes in some languages) and forgetting to check that the stack is empty at the end (the string "(" would wrongly pass).' },
    ],
    followups: ['Find the length of the longest valid parentheses substring.', 'Generate all valid combinations of n pairs.', 'What is the minimum number of insertions to make the string valid?'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    tags: ['stack', 'strings'],
  }),
  Q({
    id: 'dsa-reverse-linked-list', lecture: 'linked-lists-stacks-queues',
    q: 'Reverse a singly linked list and return the new head. Do it iteratively, then recursively.',
    level: 'easy', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'apple', 'tcs', 'infosys', 'wipro'],
    mins: 10,
    short: 'Walk the list with three pointers: previous, current and next. At each node save current.next, point current.next back at previous, then step both pointers forward. When current falls off the end, previous is the new head. It is O(n) time and O(1) space.',
    answer: [
      { t: 'p', text: 'Nothing is copied: you only **flip the direction of each arrow**. The trap is losing the rest of the list. The moment you overwrite `current.next`, the link to the remaining nodes is gone, so save it in a temporary variable first.' },
      { t: 'diagram', kind: 'cells', title: 'Reversing 1 -> 2 -> 3', rows: [{ label: 'before', cells: ['null', '1', '2', '3'], pointers: [{ index: 0, label: 'prev' }, { index: 1, label: 'curr' }] }, { label: 'after node 1', cells: ['null <- 1', '2', '3'], pointers: [{ index: 0, label: 'prev' }, { index: 1, label: 'curr' }] }, { label: 'after node 3', cells: ['null <- 1 <- 2 <- 3', 'null'], pointers: [{ index: 0, label: 'prev = new head' }, { index: 1, label: 'curr' }] }] },
      T(`class ListNode {
  constructor(val, next = null) { this.val = val; this.next = next; }
}
const build = (arr) => arr.reduceRight((next, v) => new ListNode(v, next), null);
const toArray = (head) => { const out = []; for (; head; head = head.next) out.push(head.val); return out; };

function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;   // save the rest of the list
    curr.next = prev;         // flip the arrow
    prev = curr;
    curr = next;
  }
  return prev;
}

function reverseRecursive(head) {
  if (!head || !head.next) return head;
  const newHead = reverseRecursive(head.next);
  head.next.next = head;
  head.next = null;
  return newHead;
}

console.log(toArray(reverseList(build([1, 2, 3, 4, 5]))));
console.log(toArray(reverseRecursive(build([1, 2, 3, 4, 5]))));`,
`class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(arr):
    head = None
    for v in reversed(arr):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

def reverse_recursive(head):
    if not head or not head.next:
        return head
    new_head = reverse_recursive(head.next)
    head.next.next = head
    head.next = None
    return new_head

print(to_array(reverse_list(build([1, 2, 3, 4, 5]))))
print(to_array(reverse_recursive(build([1, 2, 3, 4, 5]))))`,
`import java.util.*;

class Solution {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val, ListNode next) { this.val = val; this.next = next; }
    }

    static ListNode build(int[] arr) {
        ListNode head = null;
        for (int i = arr.length - 1; i >= 0; i--) head = new ListNode(arr[i], head);
        return head;
    }

    static List<Integer> toList(ListNode head) {
        List<Integer> out = new ArrayList<>();
        for (; head != null; head = head.next) out.add(head.val);
        return out;
    }

    static ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }

    static ListNode reverseRecursive(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode newHead = reverseRecursive(head.next);
        head.next.next = head;
        head.next = null;
        return newHead;
    }

    public static void main(String[] args) {
        System.out.println(toList(reverseList(build(new int[] { 1, 2, 3, 4, 5 }))));
        System.out.println(toList(reverseRecursive(build(new int[] { 1, 2, 3, 4, 5 }))));
    }
}`, [['const next = curr.next', 'Save the rest of the list before you break the link.'], ['curr.next = prev', 'The actual reversal: this node now points backwards.'], ['return prev', 'When curr is null, prev is the last node of the old list, which is the new head.'], ['head.next.next = head', 'Recursive version: after the tail is reversed, make the next node point back at this one.']]),
      { t: 'callout', kind: 'interview', title: 'Compare the two versions', text: 'The iterative version is O(1) space. The recursive version uses O(n) stack space and can overflow on a very long list. Prefer iteration in production, but be able to explain the recursion, because interviewers often ask for both.' },
    ],
    followups: ['Reverse only the nodes between positions left and right.', 'Reverse the list in groups of k nodes.', 'How would you check if a linked list is a palindrome using this?'],
    complexity: { time: 'O(n)', space: 'O(1) iterative, O(n) recursive' },
    tags: ['linked-list', 'pointers'],
  }),
  Q({
    id: 'dsa-linked-list-cycle', lecture: 'linked-lists-stacks-queues',
    q: 'Detect whether a linked list has a cycle using constant extra space. Then show how to find the middle node with the same idea.',
    level: 'easy', round: 'technical',
    companies: ['amazon', 'microsoft', 'google', 'adobe', 'meta', 'flipkart', 'tcs', 'infosys', 'accenture'],
    mins: 10,
    short: 'Use Floyd cycle detection: move a slow pointer one step and a fast pointer two steps at a time. If there is a cycle the fast pointer eventually laps the slow one and they meet. If fast reaches null there is no cycle. When fast reaches the end, slow is at the middle of the list.',
    answer: [
      { t: 'p', text: 'A hash set of visited nodes works in O(n) time but also O(n) space. The two-speed trick needs no memory. Picture two runners on a circular track: the faster one must catch the slower one, because it closes the gap by one node every step.' },
      { t: 'diagram', kind: 'cells', title: 'List 3, 2, 0, -4 with the tail pointing back to 2', rows: [{ label: 'step 0', cells: [3, 2, 0, -4], pointers: [{ index: 0, label: 'slow, fast' }] }, { label: 'step 1', cells: [3, 2, 0, -4], pointers: [{ index: 1, label: 'slow' }, { index: 2, label: 'fast' }] }, { label: 'step 2', cells: [3, 2, 0, -4], pointers: [{ index: 2, label: 'slow' }, { index: 1, label: 'fast' }] }, { label: 'step 3', cells: [3, 2, 0, -4], highlight: [3], pointers: [{ index: 3, label: 'slow = fast' }] }] },
      T(`class ListNode {
  constructor(val, next = null) { this.val = val; this.next = next; }
}
const build = (arr) => arr.reduceRight((next, v) => new ListNode(v, next), null);

function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

const cyclic = build([3, 2, 0, -4]);
cyclic.next.next.next.next = cyclic.next;   // tail points back to the node with value 2
console.log(hasCycle(cyclic));
console.log(hasCycle(build([1, 2, 3])));
console.log(middleNode(build([1, 2, 3, 4, 5])).val);
console.log(middleNode(build([1, 2, 3, 4])).val);`,
`class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(arr):
    head = None
    for v in reversed(arr):
        head = ListNode(v, head)
    return head

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

cyclic = build([3, 2, 0, -4])
cyclic.next.next.next.next = cyclic.next
print(has_cycle(cyclic))
print(has_cycle(build([1, 2, 3])))
print(middle_node(build([1, 2, 3, 4, 5])).val)
print(middle_node(build([1, 2, 3, 4])).val)`,
`class Solution {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val, ListNode next) { this.val = val; this.next = next; }
    }

    static ListNode build(int[] arr) {
        ListNode head = null;
        for (int i = arr.length - 1; i >= 0; i--) head = new ListNode(arr[i], head);
        return head;
    }

    static boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    static ListNode middleNode(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    public static void main(String[] args) {
        ListNode cyclic = build(new int[] { 3, 2, 0, -4 });
        cyclic.next.next.next.next = cyclic.next;
        System.out.println(hasCycle(cyclic));
        System.out.println(hasCycle(build(new int[] { 1, 2, 3 })));
        System.out.println(middleNode(build(new int[] { 1, 2, 3, 4, 5 })).val);
        System.out.println(middleNode(build(new int[] { 1, 2, 3, 4 })).val);
    }
}`, [['while (fast && fast.next)', 'Check fast and fast.next, so jumping two nodes never dereferences null.'], ['fast = fast.next.next', 'Fast moves two steps for every one step of slow.'], ['slow === fast', 'Compare node identity, not values. Different nodes can hold equal values.'], ['function middleNode', 'Same loop without the meeting check. For an even length this returns the second middle node.']]),
      { t: 'callout', kind: 'tip', title: 'Where does the cycle start?', text: 'After slow and fast meet, put one pointer back at the head and move both one step at a time. They meet again exactly at the first node of the cycle. Knowing this follow-up (and why it works) separates strong answers from average ones.' },
    ],
    followups: ['Find the node where the cycle begins.', 'Find the length of the cycle.', 'Why does the fast pointer never skip over the slow one inside the cycle?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['linked-list', 'two-pointers', 'floyd'],
  }),
  Q({
    id: 'dsa-merge-two-sorted-lists', lecture: 'linked-lists-stacks-queues',
    q: 'Merge two sorted linked lists into one sorted list by splicing together the existing nodes.',
    level: 'easy', round: 'technical',
    companies: ['amazon', 'microsoft', 'google', 'meta', 'adobe', 'apple', 'tcs', 'infosys'],
    mins: 10,
    short: 'Create a dummy head node and a tail pointer. Compare the front nodes of both lists, attach the smaller one to the tail and advance that list. When one list runs out, attach the rest of the other. Return dummy.next. It is O(n + m) time and O(1) extra space.',
    answer: [
      { t: 'p', text: 'This is the merge step of merge sort, done on pointers. The dummy node removes the special case of "which node is the head": you always append to `tail`, and the real head is whatever came after the dummy.' },
      { t: 'diagram', kind: 'cells', title: 'Merging [1, 2, 4] and [1, 3, 4]', rows: [{ label: 'a', cells: [1, 2, 4], highlight: [0] }, { label: 'b', cells: [1, 3, 4], highlight: [0] }, { label: 'result', cells: [1, 1, 2, 3, 4, 4], highlight: [0, 1] }] },
      T(`class ListNode {
  constructor(val, next = null) { this.val = val; this.next = next; }
}
const build = (arr) => arr.reduceRight((next, v) => new ListNode(v, next), null);
const toArray = (head) => { const out = []; for (; head; head = head.next) out.push(head.val); return out; };

function mergeTwoLists(a, b) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}

console.log(toArray(mergeTwoLists(build([1, 2, 4]), build([1, 3, 4]))));`,
`class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(arr):
    head = None
    for v in reversed(arr):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def merge_two_lists(a, b):
    dummy = ListNode(0)
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

print(to_array(merge_two_lists(build([1, 2, 4]), build([1, 3, 4]))))`,
`import java.util.*;

class Solution {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val, ListNode next) { this.val = val; this.next = next; }
    }

    static ListNode build(int[] arr) {
        ListNode head = null;
        for (int i = arr.length - 1; i >= 0; i--) head = new ListNode(arr[i], head);
        return head;
    }

    static List<Integer> toList(ListNode head) {
        List<Integer> out = new ArrayList<>();
        for (; head != null; head = head.next) out.add(head.val);
        return out;
    }

    static ListNode mergeTwoLists(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0, null);
        ListNode tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(toList(mergeTwoLists(build(new int[] { 1, 2, 4 }), build(new int[] { 1, 3, 4 }))));
    }
}`, [['const dummy', 'A throwaway node so the first real node is not a special case.'], ['a.val <= b.val', 'Using <= keeps the merge stable: equal values from list a stay before those from b.'], ['tail.next = a || b', 'One list is empty here. Attach whatever is left of the other in one step, no loop needed.'], ['return dummy.next', 'Skip the dummy and return the real head.']]),
      { t: 'callout', kind: 'interview', title: 'The natural next question', text: 'Merge k sorted lists. Either merge pairs repeatedly (divide and conquer, O(N log k)) or keep the k current heads in a min-heap. Say which one you would pick and why before you code.' },
    ],
    followups: ['Merge k sorted linked lists.', 'Write the recursive version. What is its space cost?', 'Sort a linked list in O(n log n) time.'],
    complexity: { time: 'O(n + m)', space: 'O(1)' },
    tags: ['linked-list', 'merge'],
  }),
  Q({
    id: 'dsa-missing-number', lecture: 'bit-manipulation',
    q: 'An array holds n distinct numbers taken from 0 to n. Find the one number in that range that is missing.',
    level: 'easy', round: 'online-test',
    companies: ['amazon', 'microsoft', 'google', 'adobe', 'tcs', 'infosys', 'wipro', 'cognizant', 'hcltech'],
    mins: 6,
    short: 'XOR every index from 0 to n with every array value. Equal numbers cancel out, so only the missing number is left. The alternative is the sum formula n(n+1)/2 minus the array sum. Both run in O(n) time and O(1) space, with no sorting and no hash set.',
    answer: [
      { t: 'p', text: 'You could sort and look for a gap (O(n log n)) or put everything in a set (O(n) space). The XOR trick uses a useful fact: `a ^ a = 0` and `a ^ 0 = a`. If you XOR all numbers from 0 to n and then XOR all array values, every present number appears twice and vanishes.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [3, 0, 1], n = 3', rows: [{ label: 'range 0..3', cells: [0, 1, 2, 3] }, { label: 'array', cells: [3, 0, 1], highlight: [0, 1, 2] }, { label: 'unpaired', cells: ['2'], highlight: [0] }] },
      T(`function missingNumber(nums) {
  let x = nums.length;            // start with n
  for (let i = 0; i < nums.length; i++) {
    x ^= i ^ nums[i];
  }
  return x;
}

console.log(missingNumber([3, 0, 1]));
console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]));`,
`def missing_number(nums):
    x = len(nums)
    for i, v in enumerate(nums):
        x ^= i ^ v
    return x

print(missing_number([3, 0, 1]))
print(missing_number([9, 6, 4, 2, 3, 5, 7, 0, 1]))`,
`class Solution {
    static int missingNumber(int[] nums) {
        int x = nums.length;
        for (int i = 0; i < nums.length; i++) {
            x ^= i ^ nums[i];
        }
        return x;
    }

    public static void main(String[] args) {
        System.out.println(missingNumber(new int[] { 3, 0, 1 }));
        System.out.println(missingNumber(new int[] { 9, 6, 4, 2, 3, 5, 7, 0, 1 }));
    }
}`, [['let x = nums.length', 'The loop covers indices 0 to n-1, so n itself is added up front.'], ['x ^= i ^ nums[i]', 'XOR the expected number i and the actual number. Matching pairs cancel.']]),
      { t: 'callout', kind: 'tip', title: 'Sum formula and overflow', text: 'The sum approach is n * (n + 1) / 2 minus the array sum. It is just as fast, but for a very large n the product can overflow a 32-bit integer in Java. XOR never overflows, which is a nice point to make.' },
    ],
    followups: ['What if two numbers are missing?', 'What if the array is sorted? Can you do better than O(n)?', 'Find the duplicate number in an array of n+1 values from 1 to n.'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['bit-manipulation', 'math'],
  }),
  Q({
    id: 'dsa-count-set-bits', lecture: 'bit-manipulation',
    q: 'Count the number of 1 bits in an integer. Then use the same trick to check whether a number is a power of two.',
    level: 'easy', round: 'online-test',
    companies: ['amazon', 'google', 'microsoft', 'adobe', 'tcs', 'infosys', 'capgemini', 'techmahindra'],
    mins: 6,
    short: 'The expression n & (n - 1) clears the lowest set bit of n. Repeat it until n becomes 0 and count the steps: that is the number of 1 bits, in time proportional to the number of set bits. A power of two has exactly one set bit, so n > 0 and n & (n - 1) == 0 tests it in O(1).',
    answer: [
      { t: 'p', text: 'The obvious loop shifts the number right 32 times and checks the last bit. It works, but Brian Kernighan trick is shorter: subtracting 1 flips the lowest 1 bit to 0 and all the zeroes below it to 1, so AND-ing with the original wipes out exactly that one bit.' },
      { t: 'table', title: 'n = 12 (binary 1100)', head: ['Step', 'n', 'n - 1', 'n & (n - 1)'], rows: [['1', '1100', '1011', '1000'], ['2', '1000', '0111', '0000'], ['count', '', '', '2 set bits']] },
      T(`function countBits(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;       // drop the lowest set bit
    count++;
  }
  return count;
}

const isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0;

console.log(countBits(13), countBits(255), countBits(0));
console.log(isPowerOfTwo(16), isPowerOfTwo(18), isPowerOfTwo(0), isPowerOfTwo(1));`,
`def count_bits(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count

def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0

print(count_bits(13), count_bits(255), count_bits(0))
print(is_power_of_two(16), is_power_of_two(18), is_power_of_two(0), is_power_of_two(1))`,
`class Solution {
    static int countBits(int n) {
        int count = 0;
        while (n != 0) {
            n &= n - 1;
            count++;
        }
        return count;
    }

    static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static void main(String[] args) {
        System.out.println(countBits(13) + " " + countBits(255) + " " + countBits(0));
        System.out.println(isPowerOfTwo(16) + " " + isPowerOfTwo(18) + " " + isPowerOfTwo(0) + " " + isPowerOfTwo(1));
    }
}`, [['n &= n - 1', 'Clears the lowest set bit. The loop runs once per 1 bit, not once per bit position.'], ['n > 0', 'Zero and negative numbers are never powers of two. Without this check, 0 would wrongly pass.']]),
      { t: 'callout', kind: 'mistake', title: 'Negative numbers', text: 'Python integers have no fixed size, so n &= n - 1 on a negative number never reaches 0 and the loop runs forever. Mask first with `n & 0xFFFFFFFF`, or say that you assume a non-negative input. Java and JavaScript use 32-bit integers, so they terminate.' },
    ],
    followups: ['Count the set bits for every number from 0 to n in O(n) total.', 'Check if a number is a power of four.', 'Find the single number that appears once when all others appear twice.'],
    complexity: { time: 'O(k) for k set bits, O(1) for the power-of-two check', space: 'O(1)' },
    tags: ['bit-manipulation'],
  }),
  Q({
    id: 'dsa-longest-substring-without-repeating', lecture: 'two-pointers-sliding-window',
    q: 'Find the length of the longest substring of a string that has no repeating characters.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'flipkart', 'uber', 'swiggy', 'growth-startup'],
    mins: 15,
    short: 'Use a sliding window with two pointers. Move the right end forward one character at a time, and store the last index where each character was seen. If the new character is already inside the window, jump the left end just past its previous position. Track the largest window size. This is O(n) time.',
    answer: [
      { t: 'p', text: 'Checking every substring for duplicates is O(n cubed), or O(n squared) with a set. The window idea avoids restarting: the window `[left, right]` always holds distinct characters, and each character is added once and the left edge only moves forward, so the work is linear.' },
      { t: 'diagram', kind: 'cells', title: 's = "abcabcbb" (window shown by highlight)', rows: [{ label: 'right = 2', cells: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlight: [0, 1, 2], pointers: [{ index: 0, label: 'left' }, { index: 2, label: 'right' }] }, { label: 'right = 3 sees a again', cells: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlight: [1, 2, 3], pointers: [{ index: 1, label: 'left jumps to 1' }, { index: 3, label: 'right' }] }, { label: 'best', cells: ['abc', 'length 3'], highlight: [1] }] },
      T(`function lengthOfLongestSubstring(s) {
  const last = new Map();   // char -> most recent index
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (last.has(ch) && last.get(ch) >= left) {
      left = last.get(ch) + 1;     // shrink past the duplicate
    }
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(lengthOfLongestSubstring('abcabcbb'));
console.log(lengthOfLongestSubstring('bbbbb'));
console.log(lengthOfLongestSubstring('pwwkew'));
console.log(lengthOfLongestSubstring(''));`,
`def length_of_longest_substring(s):
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best

print(length_of_longest_substring("abcabcbb"))
print(length_of_longest_substring("bbbbb"))
print(length_of_longest_substring("pwwkew"))
print(length_of_longest_substring(""))`,
`import java.util.*;

class Solution {
    static int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> last = new HashMap<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (last.containsKey(ch) && last.get(ch) >= left) {
                left = last.get(ch) + 1;
            }
            last.put(ch, right);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(lengthOfLongestSubstring("abcabcbb"));
        System.out.println(lengthOfLongestSubstring("bbbbb"));
        System.out.println(lengthOfLongestSubstring("pwwkew"));
        System.out.println(lengthOfLongestSubstring(""));
    }
}`, [['const last', 'Remember the latest index of every character, so the left edge can jump in one move.'], ['>= left', 'Only a duplicate inside the current window matters. An old occurrence before left is ignored.'], ['left = last.get(ch) + 1', 'Move left just past the earlier copy. Never move it backwards.'], ['right - left + 1', 'Current window size. Keep the maximum.']]),
      { t: 'callout', kind: 'mistake', title: 'The classic off-by-one', text: 'Forgetting the check `last.get(ch) >= left` lets left jump backwards on input like "abba": at the second "a" the old index 0 is before left (2), and moving left to 1 would wrongly bring the window back over a repeated "b".' },
    ],
    followups: ['Return the substring itself, not just the length.', 'Longest substring with at most k distinct characters.', 'How do you solve it with a Set and a while loop instead of a Map?'],
    complexity: { time: 'O(n)', space: 'O(min(n, alphabet size))' },
    tags: ['sliding-window', 'hashing', 'strings'],
  }),
  Q({
    id: 'dsa-maximum-subarray', lecture: 'arrays-strings',
    q: 'Find the contiguous subarray with the largest sum in an array of integers (which may contain negatives) and return that sum.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'microsoft', 'meta', 'adobe', 'apple', 'flipkart', 'tcs', 'infosys'],
    mins: 10,
    short: 'This is Kadane algorithm. Walk the array keeping the best sum of a subarray that ends at the current element: either extend the previous subarray or start fresh at this element, whichever is larger. Track the maximum over all positions. It is O(n) time and O(1) space.',
    answer: [
      { t: 'p', text: 'Trying all subarrays is O(n squared). The insight: a running sum that has gone **negative** can only hurt whatever comes next, so throw it away and start again from the current element. At each index, `cur = max(x, cur + x)`.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', rows: [{ label: 'value', cells: [-2, 1, -3, 4, -1, 2, 1, -5, 4] }, { label: 'best ending here', cells: [-2, 1, -2, 4, 3, 5, 6, 1, 5], highlight: [3, 4, 5, 6] }, { label: 'answer', cells: ['6 from [4, -1, 2, 1]'], highlight: [0] }] },
      T(`function maxSubArray(nums) {
  let cur = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);   // extend or restart
    best = Math.max(best, cur);
  }
  return best;
}

console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
console.log(maxSubArray([5, 4, -1, 7, 8]));
console.log(maxSubArray([-3, -1, -2]));`,
`def max_sub_array(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

print(max_sub_array([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
print(max_sub_array([5, 4, -1, 7, 8]))
print(max_sub_array([-3, -1, -2]))`,
`class Solution {
    static int maxSubArray(int[] nums) {
        int cur = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxSubArray(new int[] { -2, 1, -3, 4, -1, 2, 1, -5, 4 }));
        System.out.println(maxSubArray(new int[] { 5, 4, -1, 7, 8 }));
        System.out.println(maxSubArray(new int[] { -3, -1, -2 }));
    }
}`, [['let cur = nums[0]', 'Start from the first element, not 0. That makes all-negative arrays work.'], ['Math.max(nums[i], cur + nums[i])', 'The whole algorithm: extend the old subarray, or begin a new one here.'], ['best = Math.max', 'The best subarray may end anywhere, so keep a separate global maximum.']]),
      { t: 'callout', kind: 'interview', title: 'The follow-up everyone asks', text: 'Return the indices too: remember a start index that resets whenever you restart, and record start and end when best improves. Also mention that the all-negative case returns the largest single element, not 0.' },
    ],
    followups: ['Return the start and end indices of the best subarray.', 'Maximum sum of a circular subarray.', 'Maximum product subarray. What changes?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['kadane', 'arrays', 'dynamic-programming'],
  }),
  Q({
    id: 'dsa-three-sum', lecture: 'two-pointers-sliding-window',
    q: 'Find all unique triplets in an array that add up to zero. The answer must not contain duplicate triplets.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'uber', 'flipkart', 'growth-startup'],
    mins: 18,
    short: 'Sort the array. Fix one number at a time, then use two pointers on the rest of the array to find pairs that sum to its negative. Skip repeated values for the fixed number and for the pointers, so no duplicate triplet appears. This is O(n squared) time, much better than the O(n cubed) brute force.',
    answer: [
      { t: 'p', text: 'Three nested loops cost O(n cubed) and produce duplicates that you must filter. Sorting first gives you two things at once: two pointers can search a sorted range in linear time, and equal values sit next to each other, so skipping duplicates is easy.' },
      { t: 'diagram', kind: 'cells', title: 'Sorted: [-4, -1, -1, 0, 1, 2], fixed = -1 at index 1', rows: [{ label: 'anchor -1 at index 1, lo = 2, hi = 5', cells: [-4, -1, -1, 0, 1, 2], highlight: [1], pointers: [{ index: 2, label: 'lo' }, { index: 5, label: 'hi' }] }, { label: '-1 + -1 + 2 = 0, record', cells: [-4, -1, -1, 0, 1, 2], highlight: [1, 2, 5] }, { label: 'then lo = 3, hi = 4: -1 + 0 + 1 = 0', cells: [-4, -1, -1, 0, 1, 2], highlight: [1, 3, 4], pointers: [{ index: 3, label: 'lo' }, { index: 4, label: 'hi' }] }] },
      T(`function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;                      // all later values are positive
    if (i > 0 && nums[i] === nums[i - 1]) continue;   // skip duplicate anchors
    let lo = i + 1, hi = nums.length - 1;
    while (lo < hi) {
      const sum = nums[i] + nums[lo] + nums[hi];
      if (sum < 0) lo++;
      else if (sum > 0) hi--;
      else {
        out.push([nums[i], nums[lo], nums[hi]]);
        lo++;
        hi--;
        while (lo < hi && nums[lo] === nums[lo - 1]) lo++;   // skip duplicate pairs
      }
    }
  }
  return out;
}

console.log(JSON.stringify(threeSum([-1, 0, 1, 2, -1, -4])));
console.log(JSON.stringify(threeSum([0, 0, 0, 0])));`,
`def three_sum(nums):
    nums.sort()
    out = []
    for i in range(len(nums) - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, len(nums) - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                out.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                hi -= 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1
    return out

print(three_sum([-1, 0, 1, 2, -1, -4]))
print(three_sum([0, 0, 0, 0]))`,
`import java.util.*;

class Solution {
    static List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int lo = i + 1, hi = nums.length - 1;
            while (lo < hi) {
                int sum = nums[i] + nums[lo] + nums[hi];
                if (sum < 0) lo++;
                else if (sum > 0) hi--;
                else {
                    out.add(Arrays.asList(nums[i], nums[lo], nums[hi]));
                    lo++;
                    hi--;
                    while (lo < hi && nums[lo] == nums[lo - 1]) lo++;
                }
            }
        }
        return out;
    }

    public static void main(String[] args) {
        System.out.println(threeSum(new int[] { -1, 0, 1, 2, -1, -4 }));
        System.out.println(threeSum(new int[] { 0, 0, 0, 0 }));
    }
}`, [['nums.sort', 'Sorting is the enabler: it allows two pointers and puts duplicates side by side.'], ['nums[i] > 0', 'If the smallest of the three is positive, no sum can be zero. Stop early.'], ['nums[i - 1]', 'Do not use the same anchor value twice, or the same triplet repeats.'], ['sum < 0', 'Too small: move the left pointer to a bigger value. Too big: move the right one down.'], ['nums[lo - 1]', 'After recording a triplet, skip equal values so the same pair is not recorded again.']]),
      { t: 'callout', kind: 'interview', title: 'Explain the duplicate handling', text: 'Most failed attempts get the pointer logic right and the duplicate skipping wrong. State the rule up front: skip a repeated anchor, and after a hit skip repeated left values. Then run the example [0, 0, 0, 0] to show you return exactly one triplet.' },
    ],
    followups: ['3Sum Closest: find the triplet sum nearest to a target.', 'Extend it to 4Sum. What is the complexity?', 'Why can you not simply use a hash set of triplets and call it done?'],
    complexity: { time: 'O(n squared)', space: 'O(1) extra, ignoring the sort and the output' },
    tags: ['two-pointers', 'sorting', 'arrays'],
  }),
  Q({
    id: 'dsa-container-with-most-water', lecture: 'two-pointers-sliding-window',
    q: 'Given an array of heights of vertical lines, pick two lines that together with the x-axis hold the most water. Return that amount.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'flipkart', 'tcs', 'growth-startup'],
    mins: 12,
    short: 'The water between two lines is the smaller height times the distance between them. Start with the widest pair (both ends) and always move the pointer at the shorter line inward, because moving the taller one can never help: the width shrinks and the height is still capped by the short line. Track the best area. O(n) time.',
    answer: [
      { t: 'p', text: 'Checking every pair is O(n squared). Start from the widest container and ask what could possibly improve it. Width only shrinks as pointers move inward, so the only way to gain area is a **taller limiting line**. The limiting line is the shorter one, so that is the one to discard.' },
      { t: 'diagram', kind: 'cells', title: 'heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]', rows: [{ label: 'start: area = min(1, 7) * 8 = 8', cells: [1, 8, 6, 2, 5, 4, 8, 3, 7], pointers: [{ index: 0, label: 'left' }, { index: 8, label: 'right' }] }, { label: 'left was shorter, move it', cells: [1, 8, 6, 2, 5, 4, 8, 3, 7], highlight: [1, 8], pointers: [{ index: 1, label: 'left' }, { index: 8, label: 'right' }] }, { label: 'area = min(8, 7) * 7 = 49', cells: [1, 8, 6, 2, 5, 4, 8, 3, 7], highlight: [1, 8] }] },
      T(`function maxArea(height) {
  let left = 0, right = height.length - 1, best = 0;
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));
console.log(maxArea([1, 1]));`,
`def max_area(height):
    left, right, best = 0, len(height) - 1, 0
    while left < right:
        area = min(height[left], height[right]) * (right - left)
        best = max(best, area)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best

print(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))
print(max_area([1, 1]))`,
`class Solution {
    static int maxArea(int[] height) {
        int left = 0, right = height.length - 1, best = 0;
        while (left < right) {
            int area = Math.min(height[left], height[right]) * (right - left);
            best = Math.max(best, area);
            if (height[left] < height[right]) left++;
            else right--;
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxArea(new int[] { 1, 8, 6, 2, 5, 4, 8, 3, 7 }));
        System.out.println(maxArea(new int[] { 1, 1 }));
    }
}`, [['let left = 0', 'Begin with the widest container: the two ends.'], ['Math.min(', 'Water level is set by the shorter line, never the taller one.'], ['height[left] < height[right]', 'Move the shorter side. Moving the taller side cannot raise the water level, and the width gets smaller.']]),
      { t: 'callout', kind: 'tip', title: 'Be ready to justify the greedy move', text: 'Interviewers rarely accept "it works on the examples". Say: any container using the short line with a narrower width is no better than the one we already measured, so the short line can be safely discarded.' },
    ],
    followups: ['Trapping Rain Water: how much water is held between all the bars?', 'What if the lines had a thickness?', 'Why is moving the taller pointer never useful?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['two-pointers', 'greedy'],
  }),
  Q({
    id: 'dsa-product-except-self', lecture: 'prefix-binary-search',
    q: 'Given an array nums, return an array where each element is the product of all other elements. Do not use division and aim for O(n) time.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'uber', 'flipkart', 'growth-startup'],
    mins: 14,
    short: 'The product of everything except index i equals the product of everything to its left times the product of everything to its right. Fill the result with left products in a first pass, then multiply in a running right product in a second pass going backwards. No division, O(n) time, and O(1) extra space apart from the output.',
    answer: [
      { t: 'p', text: 'Dividing the total product by each element fails when the array contains zeroes, and the problem usually bans it anyway. Split the product into a **prefix** and a **suffix**: `result[i] = (nums[0] * ... * nums[i-1]) * (nums[i+1] * ... * nums[n-1])`.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [1, 2, 3, 4]', rows: [{ label: 'nums', cells: [1, 2, 3, 4] }, { label: 'left products', cells: [1, 1, 2, 6], highlight: [0, 1, 2, 3] }, { label: 'right products', cells: [24, 12, 4, 1] }, { label: 'result', cells: [24, 12, 8, 6], highlight: [0, 1, 2, 3] }] },
      T(`function productExceptSelf(nums) {
  const n = nums.length;
  const out = new Array(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) {
    out[i] = left;          // product of everything before i
    left *= nums[i];
  }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    out[i] *= right;        // multiply by the product of everything after i
    right *= nums[i];
  }
  return out;
}

console.log(productExceptSelf([1, 2, 3, 4]));
console.log(productExceptSelf([1, 2, 0, 4]));`,
`def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out

print(product_except_self([1, 2, 3, 4]))
print(product_except_self([1, 2, 0, 4]))`,
`import java.util.*;

class Solution {
    static int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] out = new int[n];
        int left = 1;
        for (int i = 0; i < n; i++) {
            out[i] = left;
            left *= nums[i];
        }
        int right = 1;
        for (int i = n - 1; i >= 0; i--) {
            out[i] *= right;
            right *= nums[i];
        }
        return out;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(productExceptSelf(new int[] { 1, 2, 3, 4 })));
        System.out.println(Arrays.toString(productExceptSelf(new int[] { 1, 2, 0, 4 })));
    }
}`, [['out[i] = left', 'First pass stores the prefix product directly in the answer array.'], ['left *= nums[i]', 'Update after storing, so index i is excluded from its own product.'], ['out[i] *= right', 'Second pass folds in the suffix product, using one variable instead of a second array.']]),
      { t: 'callout', kind: 'interview', title: 'Zero handling is free', text: 'With one zero, only the zero position gets a non-zero result. With two zeroes, everything is 0. Because this method never divides, you do not need to special-case any of that. Point it out: it is the reason this approach is preferred over the division trick.' },
    ],
    followups: ['How would you solve it with division, and what breaks?', 'What if the numbers are large and the product overflows? (Return modulo a prime.)', 'How do prefix sums help with range sum queries?'],
    complexity: { time: 'O(n)', space: 'O(1) extra (output not counted)' },
    tags: ['prefix', 'arrays'],
  }),
  Q({
    id: 'dsa-subarray-sum-equals-k', lecture: 'prefix-binary-search',
    q: 'Count the contiguous subarrays of an integer array (which can include negatives) whose sum equals k.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'uber', 'flipkart', 'swiggy'],
    mins: 15,
    short: 'Use prefix sums with a hash map. A subarray from i+1 to j sums to k when prefix[j] minus prefix[i] equals k. So while scanning, for each running sum look up how many earlier prefix sums equal running sum minus k, and add that count. Start the map with sum 0 seen once. It is O(n) time and works with negative numbers.',
    answer: [
      { t: 'p', text: 'Brute force tries all start and end pairs, O(n squared). A sliding window fails here because **negative numbers** break the rule that growing the window grows the sum. Prefix sums are the right tool: if the running total now is `S` and an earlier running total was `S - k`, the stretch between them adds up to exactly `k`.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [1, 2, 3], k = 3', rows: [{ label: 'nums', cells: [1, 2, 3] }, { label: 'running sum', cells: [1, 3, 6], highlight: [1, 2] }, { label: 'sum - k seen before?', cells: ['-2 no', '0 yes (the empty prefix)', '3 yes'], highlight: [1, 2] }, { label: 'answer', cells: ['2 subarrays: [1, 2] and [3]'] }] },
      T(`function subarraySum(nums, k) {
  const seen = new Map([[0, 1]]);   // prefix sum -> how many times seen
  let sum = 0, count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) || 0;
    seen.set(sum, (seen.get(sum) || 0) + 1);
  }
  return count;
}

console.log(subarraySum([1, 1, 1], 2));
console.log(subarraySum([1, 2, 3], 3));
console.log(subarraySum([1, -1, 0], 0));`,
`def subarray_sum(nums, k):
    seen = {0: 1}
    total = count = 0
    for x in nums:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count

print(subarray_sum([1, 1, 1], 2))
print(subarray_sum([1, 2, 3], 3))
print(subarray_sum([1, -1, 0], 0))`,
`import java.util.*;

class Solution {
    static int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            count += seen.getOrDefault(sum - k, 0);
            seen.put(sum, seen.getOrDefault(sum, 0) + 1);
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(subarraySum(new int[] { 1, 1, 1 }, 2));
        System.out.println(subarraySum(new int[] { 1, 2, 3 }, 3));
        System.out.println(subarraySum(new int[] { 1, -1, 0 }, 0));
    }
}`, [['new Map([[0, 1]])', 'Seed the map with sum 0 once. It represents the empty prefix, so subarrays that start at index 0 are counted.'], ['seen.get(sum - k)', 'How many earlier prefixes make a subarray ending here add up to k.'], ['seen.set(sum', 'Record the current sum after the lookup, so an element is not paired with itself when k is 0.']]),
      { t: 'callout', kind: 'mistake', title: 'Two common slips', text: 'Forgetting to seed the map with {0: 1} misses every subarray that starts at the beginning. Updating the map before the lookup breaks the k = 0 case. Also note the answer counts subarrays, not distinct sums, so you need a count in the map, not a set.' },
    ],
    followups: ['What if all numbers are positive? Can a sliding window do it with O(1) space?', 'Find the longest subarray with sum k.', 'Count subarrays whose sum is divisible by k.'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    tags: ['prefix-sum', 'hashing'],
  }),
  Q({
    id: 'dsa-longest-consecutive-sequence', lecture: 'hashing',
    q: 'Given an unsorted array of integers, find the length of the longest run of consecutive values (like 1, 2, 3, 4) in O(n) time.',
    level: 'medium', round: 'technical',
    companies: ['google', 'amazon', 'meta', 'microsoft', 'uber', 'flipkart', 'swiggy', 'growth-startup'],
    mins: 14,
    short: 'Put all numbers in a hash set. For each number, only start counting if number minus one is not in the set, because then it is the start of a run. From a start, walk up while the next number exists and track the longest run. Each number is visited at most twice, so it is O(n) time.',
    answer: [
      { t: 'p', text: 'Sorting solves it in O(n log n), but the problem asks for O(n). A set gives O(1) membership checks. The subtle part is avoiding repeated work: if you walk a run from **every** element you get O(n squared) on a long run, so you walk only from the first element of each run.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [100, 4, 200, 1, 3, 2]', rows: [{ label: 'set', cells: [100, 4, 200, 1, 3, 2] }, { label: 'is it a run start?', cells: ['100 yes', '4 no (3 exists)', '200 yes', '1 yes', '3 no', '2 no'], highlight: [0, 2, 3] }, { label: 'walk from 1', cells: ['1, 2, 3, 4', 'length 4'], highlight: [0] }] },
      T(`function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const x of set) {
    if (set.has(x - 1)) continue;     // not the start of a run
    let end = x;
    while (set.has(end + 1)) end++;
    best = Math.max(best, end - x + 1);
  }
  return best;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));
console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));
console.log(longestConsecutive([]));`,
`def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 in values:
            continue
        end = x
        while end + 1 in values:
            end += 1
        best = max(best, end - x + 1)
    return best

print(longest_consecutive([100, 4, 200, 1, 3, 2]))
print(longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]))
print(longest_consecutive([]))`,
`import java.util.*;

class Solution {
    static int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int best = 0;
        for (int x : set) {
            if (set.contains(x - 1)) continue;
            int end = x;
            while (set.contains(end + 1)) end++;
            best = Math.max(best, end - x + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(longestConsecutive(new int[] { 100, 4, 200, 1, 3, 2 }));
        System.out.println(longestConsecutive(new int[] { 0, 3, 7, 2, 5, 8, 4, 6, 0, 1 }));
        System.out.println(longestConsecutive(new int[] {}));
    }
}`, [['new Set(nums)', 'Duplicates vanish here, and lookups become O(1).'], ['set.has(x - 1)', 'This single check is what makes it O(n). Only run starts do the inner walk.'], ['while (set.has(end + 1))', 'Each element is walked once in total, across all starts.']]),
      { t: 'callout', kind: 'interview', title: 'Why is this still O(n)?', text: 'The inner while loop looks like it nests inside the for loop. But every number belongs to exactly one run, and only that run start walks over it. The total number of inner steps is at most n. Say this out loud, because it is the main thing the interviewer is waiting for.' },
    ],
    followups: ['Can you solve it without extra space if sorting is allowed?', 'Return the actual sequence, not just its length.', 'How does Union-Find solve the same problem?'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    tags: ['hashing', 'sets'],
  }),
  Q({
    id: 'dsa-top-k-frequent-elements', lecture: 'hashing',
    q: 'Given an integer array and a number k, return the k most frequent elements. Aim for better than O(n log n).',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'uber', 'flipkart', 'growth-startup'],
    mins: 14,
    short: 'Count frequencies with a hash map. Then use bucket sort: make an array where index i holds all numbers that occur exactly i times, and read the buckets from the highest index down until you have k numbers. That is O(n) time. A min-heap of size k gives O(n log k).',
    answer: [
      { t: 'p', text: 'Counting is easy. The question is how to pick the top k counts. Sorting all distinct values by count costs O(n log n). Notice that a count can never exceed `n`, so you can **bucket by frequency** instead of comparing.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [1, 1, 1, 2, 2, 3], k = 2', rows: [{ label: 'counts', cells: ['1 -> 3', '2 -> 2', '3 -> 1'] }, { label: 'buckets by frequency (index = count)', cells: ['0: -', '1: [3]', '2: [2]', '3: [1]', '4: -', '5: -', '6: -'], highlight: [1, 2, 3] }, { label: 'read from the end', cells: ['[1, 2]'], highlight: [0] }] },
      T(`function topKFrequent(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [value, freq] of count) buckets[freq].push(value);

  const out = [];
  for (let f = buckets.length - 1; f >= 0 && out.length < k; f--) {
    for (const value of buckets[f]) {
      if (out.length < k) out.push(value);
    }
  }
  return out;
}

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
console.log(topKFrequent([1], 1));`,
`def top_k_frequent(nums, k):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1

    buckets = [[] for _ in range(len(nums) + 1)]
    for value, freq in count.items():
        buckets[freq].append(value)

    out = []
    for f in range(len(buckets) - 1, -1, -1):
        for value in buckets[f]:
            if len(out) < k:
                out.append(value)
    return out

print(top_k_frequent([1, 1, 1, 2, 2, 3], 2))
print(top_k_frequent([1], 1))`,
`import java.util.*;

class Solution {
    static int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int x : nums) count.merge(x, 1, Integer::sum);

        List<List<Integer>> buckets = new ArrayList<>();
        for (int i = 0; i <= nums.length; i++) buckets.add(new ArrayList<>());
        for (Map.Entry<Integer, Integer> e : count.entrySet()) {
            buckets.get(e.getValue()).add(e.getKey());
        }

        int[] out = new int[k];
        int idx = 0;
        for (int f = buckets.size() - 1; f >= 0 && idx < k; f--) {
            for (int value : buckets.get(f)) {
                if (idx < k) out[idx++] = value;
            }
        }
        return out;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(topKFrequent(new int[] { 1, 1, 1, 2, 2, 3 }, 2)));
        System.out.println(Arrays.toString(topKFrequent(new int[] { 1 }, 1)));
    }
}`, [['count.set', 'One pass builds value -> frequency.'], ['nums.length + 1', 'A value can appear at most n times, so n + 1 buckets always suffice.'], ['buckets[freq].push', 'Group values by how often they appear. No comparisons needed.'], ['f >= 0 && out.length < k', 'Walk from the most frequent bucket down and stop as soon as k values are collected.']]),
      { t: 'compare', left: { title: 'Bucket sort', tone: 'good', items: ['O(n) time, O(n) space.', 'Best when k is large or unknown.', 'Needs the bound that frequency is at most n.'] }, right: { title: 'Min-heap of size k', tone: 'neutral', items: ['O(n log k) time, O(n) for the counts.', 'Best for streaming data or very small k.', 'Easy to write with a priority queue.'] } },
      { t: 'callout', kind: 'tip', title: 'Say the tie rule', text: 'Ask what to do when two values have the same frequency. The usual answer is that any order is fine, as long as exactly k values are returned and the problem guarantees a unique answer.' },
    ],
    followups: ['Solve it with a min-heap and explain the complexity.', 'Find the k most frequent words, ties broken alphabetically.', 'How would you do it on a stream that never ends?'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    tags: ['hashing', 'bucket-sort', 'heap'],
  }),
  Q({
    id: 'dsa-min-stack', lecture: 'linked-lists-stacks-queues',
    q: 'Design a stack that supports push, pop, top and retrieving the minimum element, each in constant time.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'microsoft', 'google', 'adobe', 'flipkart', 'phonepe', 'tcs', 'infosys'],
    mins: 12,
    short: 'Keep a second stack, or store pairs, that records the minimum so far. On every push, save the new value together with the smaller of that value and the previous minimum. Pop removes both together, so the current minimum is always the top of the minimum record. Every operation is O(1).',
    answer: [
      { t: 'p', text: 'Scanning the stack for the minimum is O(n). A single `min` variable breaks when you pop the minimum, because you do not know the next smallest. The fix is to remember **the minimum at every depth** of the stack, so popping just reveals the older minimum underneath.' },
      { t: 'table', title: 'Pushing -2, 0, -3 (each entry stores value and min so far)', head: ['After', 'Stack (bottom to top)', 'getMin()'], rows: [['push -2', '(-2, -2)', '-2'], ['push 0', '(-2, -2) (0, -2)', '-2'], ['push -3', '(-2, -2) (0, -2) (-3, -3)', '-3'], ['pop', '(-2, -2) (0, -2)', '-2']] },
      T(`class MinStack {
  constructor() { this.stack = []; }          // each entry is [value, minSoFar]
  push(x) {
    const min = this.stack.length ? Math.min(x, this.getMin()) : x;
    this.stack.push([x, min]);
  }
  pop() { return this.stack.pop()[0]; }
  top() { return this.stack[this.stack.length - 1][0]; }
  getMin() { return this.stack[this.stack.length - 1][1]; }
}

const s = new MinStack();
s.push(-2); s.push(0); s.push(-3);
console.log(s.getMin());
s.pop();
console.log(s.top());
console.log(s.getMin());`,
`class MinStack:
    def __init__(self):
        self.stack = []  # each entry is (value, min so far)

    def push(self, x):
        low = min(x, self.stack[-1][1]) if self.stack else x
        self.stack.append((x, low))

    def pop(self):
        return self.stack.pop()[0]

    def top(self):
        return self.stack[-1][0]

    def get_min(self):
        return self.stack[-1][1]

s = MinStack()
s.push(-2)
s.push(0)
s.push(-3)
print(s.get_min())
s.pop()
print(s.top())
print(s.get_min())`,
`import java.util.*;

class Solution {
    static class MinStack {
        private final Deque<int[]> stack = new ArrayDeque<>();  // each entry is {value, minSoFar}

        void push(int x) {
            int min = stack.isEmpty() ? x : Math.min(x, stack.peek()[1]);
            stack.push(new int[] { x, min });
        }

        int pop() { return stack.pop()[0]; }
        int top() { return stack.peek()[0]; }
        int getMin() { return stack.peek()[1]; }
    }

    public static void main(String[] args) {
        MinStack s = new MinStack();
        s.push(-2);
        s.push(0);
        s.push(-3);
        System.out.println(s.getMin());
        s.pop();
        System.out.println(s.top());
        System.out.println(s.getMin());
    }
}`, [['this.stack.length ? Math.min', 'The new minimum is the smaller of the new value and the minimum below it.'], ['this.stack.push([x, min])', 'Store the value and the running minimum as one entry, so they always pop together.'], ['getMin()', 'The answer is simply stored on top. No scan, so O(1).']]),
      { t: 'callout', kind: 'interview', title: 'Saving memory', text: 'The pair version uses twice the space. A variant keeps a second stack that gets a value only when it is less than or equal to the current minimum, and pops it only when the popped value equals the minimum. Mention the use of "less than or equal" so duplicate minimums are handled.' },
    ],
    followups: ['Can you do it with O(1) extra space by encoding the minimum in the values?', 'Design a max stack that also supports popMax.', 'Implement a queue using two stacks.'],
    complexity: { time: 'O(1) per operation', space: 'O(n)' },
    tags: ['stack', 'design'],
  }),
  Q({
    id: 'dsa-remove-nth-from-end', lecture: 'linked-lists-stacks-queues',
    q: 'Remove the n-th node from the end of a singly linked list in a single pass and return the head.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'microsoft', 'google', 'meta', 'adobe', 'apple', 'tcs', 'infosys'],
    mins: 12,
    short: 'Use two pointers with a gap of n nodes. Start both at a dummy node before the head, move the fast pointer n steps ahead, then move both together until fast reaches the last node. The slow pointer now sits just before the node to delete, so skip it. One pass, O(n) time, O(1) space.',
    answer: [
      { t: 'p', text: 'The two-pass solution counts the length first, then walks to position length minus n. The one-pass version keeps a fixed **gap** between two pointers. When the front pointer hits the end, the back pointer is exactly n nodes behind it.' },
      { t: 'diagram', kind: 'cells', title: 'List 1, 2, 3, 4, 5 and n = 2 (dummy is before 1)', rows: [{ label: 'gap of 2 created', cells: ['d', 1, 2, 3, 4, 5], pointers: [{ index: 0, label: 'slow' }, { index: 2, label: 'fast' }] }, { label: 'fast reaches the last node', cells: ['d', 1, 2, 3, 4, 5], highlight: [4], pointers: [{ index: 3, label: 'slow' }, { index: 5, label: 'fast' }] }, { label: 'slow.next = slow.next.next', cells: ['d', 1, 2, 3, 5], highlight: [3] }] },
      T(`class ListNode {
  constructor(val, next = null) { this.val = val; this.next = next; }
}
const build = (arr) => arr.reduceRight((next, v) => new ListNode(v, next), null);
const toArray = (head) => { const out = []; for (; head; head = head.next) out.push(head.val); return out; };

function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let slow = dummy, fast = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;      // create the gap
  while (fast.next) {
    slow = slow.next;
    fast = fast.next;
  }
  slow.next = slow.next.next;                        // skip the target node
  return dummy.next;
}

console.log(toArray(removeNthFromEnd(build([1, 2, 3, 4, 5]), 2)));
console.log(toArray(removeNthFromEnd(build([1]), 1)));
console.log(toArray(removeNthFromEnd(build([1, 2]), 2)));`,
`class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(arr):
    head = None
    for v in reversed(arr):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next

print(to_array(remove_nth_from_end(build([1, 2, 3, 4, 5]), 2)))
print(to_array(remove_nth_from_end(build([1]), 1)))
print(to_array(remove_nth_from_end(build([1, 2]), 2)))`,
`import java.util.*;

class Solution {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val, ListNode next) { this.val = val; this.next = next; }
    }

    static ListNode build(int[] arr) {
        ListNode head = null;
        for (int i = arr.length - 1; i >= 0; i--) head = new ListNode(arr[i], head);
        return head;
    }

    static List<Integer> toList(ListNode head) {
        List<Integer> out = new ArrayList<>();
        for (; head != null; head = head.next) out.add(head.val);
        return out;
    }

    static ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode slow = dummy, fast = dummy;
        for (int i = 0; i < n; i++) fast = fast.next;
        while (fast.next != null) {
            slow = slow.next;
            fast = fast.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(toList(removeNthFromEnd(build(new int[] { 1, 2, 3, 4, 5 }), 2)));
        System.out.println(toList(removeNthFromEnd(build(new int[] { 1 }), 1)));
        System.out.println(toList(removeNthFromEnd(build(new int[] { 1, 2 }), 2)));
    }
}`, [['const dummy', 'The dummy node lets you delete the head without a special case.'], ['fast = fast.next;', 'Move fast n steps ahead to build the gap.'], ['while (fast.next)', 'Stop when fast is on the last node. Then slow is right before the node to remove.'], ['slow.next = slow.next.next', 'The deletion. The removed node is no longer reachable.']]),
      { t: 'callout', kind: 'mistake', title: 'Removing the head', text: 'Without the dummy node, deleting the first node (n equal to the list length) needs a separate branch, and that branch is where most bugs appear. The dummy makes the head behave like any other node. Also confirm that n is always valid.' },
    ],
    followups: ['What changes if n can be larger than the length of the list?', 'Find the middle node of the list.', 'Rotate the list to the right by k places.'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['linked-list', 'two-pointers'],
  }),
  Q({
    id: 'dsa-search-rotated-sorted-array', lecture: 'prefix-binary-search',
    q: 'A sorted array of distinct numbers was rotated at an unknown pivot, like [4, 5, 6, 7, 0, 1, 2]. Search for a target in O(log n).',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'uber', 'flipkart', 'swiggy', 'phonepe'],
    mins: 15,
    short: 'Run binary search, but at each step decide which half is properly sorted. Compare the left end with the middle: if left is not greater than mid, the left half is sorted. Check whether the target lies inside the sorted half and keep that half, otherwise keep the other half. This stays O(log n).',
    answer: [
      { t: 'p', text: 'A plain binary search assumes the whole array is sorted, and the rotation breaks that. But after any split at the middle, **at least one half is still sorted**. A sorted half is easy to test: the target is inside it only if it lies between its two ends.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', rows: [{ label: 'lo = 0, hi = 6, mid = 3', cells: [4, 5, 6, 7, 0, 1, 2], highlight: [0, 1, 2, 3], pointers: [{ index: 3, label: 'mid' }] }, { label: 'left sorted (4..7), 0 not in it, go right', cells: [4, 5, 6, 7, 0, 1, 2], highlight: [4, 5, 6], pointers: [{ index: 5, label: 'mid' }] }, { label: 'right half 0 is found', cells: [4, 5, 6, 7, 0, 1, 2], highlight: [4] }] },
      T(`function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {                       // left half is sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                                           // right half is sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}

console.log(search([4, 5, 6, 7, 0, 1, 2], 0));
console.log(search([4, 5, 6, 7, 0, 1, 2], 3));
console.log(search([1], 0));`,
`def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1

print(search([4, 5, 6, 7, 0, 1, 2], 0))
print(search([4, 5, 6, 7, 0, 1, 2], 3))
print(search([1], 0))`,
`class Solution {
    static int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(search(new int[] { 4, 5, 6, 7, 0, 1, 2 }, 0));
        System.out.println(search(new int[] { 4, 5, 6, 7, 0, 1, 2 }, 3));
        System.out.println(search(new int[] { 1 }, 0));
    }
}`, [['nums[lo] <= nums[mid]', 'Use <= so a one-element left half (lo equals mid) counts as sorted.'], ['nums[lo] <= target', 'Range test on the sorted half: is the target between its two ends?'], ['lo = mid + 1', 'If the target is not in the sorted half, it can only be in the other half.']]),
      { t: 'callout', kind: 'warn', title: 'Duplicates change the rules', text: 'This works only for distinct values. With duplicates (for example [1, 1, 1, 0, 1]) you cannot tell which half is sorted when lo, mid and hi are equal, so you shrink both ends by one, and the worst case becomes O(n).' },
    ],
    followups: ['Find the minimum element in a rotated sorted array.', 'How does the solution change if the array has duplicates?', 'Find the rotation count of the array.'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    tags: ['binary-search', 'arrays'],
  }),
  Q({
    id: 'dsa-binary-search-variants', lecture: 'prefix-binary-search',
    q: 'Find the first and last position of a target in a sorted array with duplicates. Then compute the integer square root of x without using sqrt.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'flipkart', 'tcs', 'infosys'],
    mins: 14,
    short: 'Write one reusable lower-bound search that returns the first index whose value is at least the target. The first position is lower_bound(target), and the last position is lower_bound(target + 1) minus one. For the square root, binary search the answer itself: find the largest m with m times m at most x. Both are O(log n).',
    answer: [
      { t: 'p', text: 'Most binary search bugs come from the loop boundaries. A reliable habit is to search for a **boundary** instead of an exact value: the lowest index where a condition becomes true. The condition for lower bound is `nums[i] >= target`, and it is false, false, ..., true, true.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [5, 7, 7, 8, 8, 10], target = 8', rows: [{ label: 'lower_bound(8)', cells: [5, 7, 7, 8, 8, 10], highlight: [3], pointers: [{ index: 3, label: 'first = 3' }] }, { label: 'lower_bound(9) - 1', cells: [5, 7, 7, 8, 8, 10], highlight: [4], pointers: [{ index: 4, label: 'last = 4' }] }] },
      T(`function lowerBound(nums, target) {
  let lo = 0, hi = nums.length;        // hi is exclusive
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function searchRange(nums, target) {
  const first = lowerBound(nums, target);
  if (first === nums.length || nums[first] !== target) return [-1, -1];
  return [first, lowerBound(nums, target + 1) - 1];
}

function mySqrt(x) {
  let lo = 0, hi = x;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);   // round up so the loop always shrinks
    if (mid * mid <= x) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

console.log(JSON.stringify(searchRange([5, 7, 7, 8, 8, 10], 8)));
console.log(JSON.stringify(searchRange([5, 7, 7, 8, 8, 10], 6)));
console.log(mySqrt(8), mySqrt(16), mySqrt(2147395599));`,
`def lower_bound(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo

def search_range(nums, target):
    first = lower_bound(nums, target)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, lower_bound(nums, target + 1) - 1]

def my_sqrt(x):
    lo, hi = 0, x
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * mid <= x:
            lo = mid
        else:
            hi = mid - 1
    return lo

print(search_range([5, 7, 7, 8, 8, 10], 8))
print(search_range([5, 7, 7, 8, 8, 10], 6))
print(my_sqrt(8), my_sqrt(16), my_sqrt(2147395599))`,
`import java.util.*;

class Solution {
    static int lowerBound(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int[] searchRange(int[] nums, int target) {
        int first = lowerBound(nums, target);
        if (first == nums.length || nums[first] != target) return new int[] { -1, -1 };
        return new int[] { first, lowerBound(nums, target + 1) - 1 };
    }

    static int mySqrt(int x) {
        long lo = 0, hi = x;
        while (lo < hi) {
            long mid = (lo + hi + 1) / 2;
            if (mid * mid <= x) lo = mid;
            else hi = mid - 1;
        }
        return (int) lo;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(searchRange(new int[] { 5, 7, 7, 8, 8, 10 }, 8)));
        System.out.println(Arrays.toString(searchRange(new int[] { 5, 7, 7, 8, 8, 10 }, 6)));
        System.out.println(mySqrt(8) + " " + mySqrt(16) + " " + mySqrt(2147395599));
    }
}`, [['hi = nums.length', 'The answer can be one past the end, so hi is exclusive and starts at n.'], ['nums[mid] < target', 'Mid is too small to be the first match, so discard it and everything left of it.'], ['else hi = mid', 'Mid could be the first match, so keep it in range.'], ['lowerBound(nums, target + 1) - 1', 'The index just before the first larger value is the last copy of the target.'], ['lo + hi + 1', 'Round the middle up when the update is lo = mid, otherwise the loop can get stuck.']]),
      { t: 'callout', kind: 'mistake', title: 'Overflow and infinite loops', text: 'In Java and C++ compute the middle as lo + (hi - lo) / 2, because (lo + hi) can overflow. For square root, mid * mid overflows an int for large x, so use long. And whenever you write lo = mid, round mid up, or the loop never ends.' },
    ],
    followups: ['Find the insertion position of a target in a sorted array.', 'Find the peak element in an array in O(log n).', 'Allocate books or split array: binary search on the answer.'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    tags: ['binary-search', 'math'],
  }),
  Q({
    id: 'dsa-merge-intervals', lecture: 'sorting-greedy-intervals',
    q: 'Given a list of intervals [start, end], merge all the overlapping intervals and return the resulting list.',
    level: 'medium', round: 'technical',
    companies: ['google', 'amazon', 'meta', 'microsoft', 'uber', 'flipkart', 'swiggy', 'atlassian', 'growth-startup'],
    mins: 12,
    short: 'Sort the intervals by start time. Keep a result list, and for each interval compare its start with the end of the last merged interval. If it starts at or before that end they overlap, so extend the end to the larger of the two ends. Otherwise append it as a new interval. O(n log n) because of the sort.',
    answer: [
      { t: 'p', text: 'Without sorting, you would compare every pair, O(n squared). After sorting by start, two intervals can only overlap with their **neighbour** in the list, so one left-to-right pass is enough and you only ever look at the last merged interval.' },
      { t: 'diagram', kind: 'cells', title: 'Sorted: [1,3] [2,6] [8,10] [15,18]', rows: [{ label: 'take [1,3]', cells: ['[1,3]'], highlight: [0] }, { label: '[2,6] starts at 2 <= 3, merge', cells: ['[1,6]'], highlight: [0] }, { label: '[8,10] starts at 8 > 6, new', cells: ['[1,6]', '[8,10]'], highlight: [1] }, { label: '[15,18] new', cells: ['[1,6]', '[8,10]', '[15,18]'], highlight: [2] }] },
      T(`function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [start, end] of intervals) {
    const last = out[out.length - 1];
    if (last && start <= last[1]) {
      last[1] = Math.max(last[1], end);    // overlap: extend the end
    } else {
      out.push([start, end]);
    }
  }
  return out;
}

console.log(JSON.stringify(merge([[1, 3], [8, 10], [2, 6], [15, 18]])));
console.log(JSON.stringify(merge([[1, 4], [4, 5]])));
console.log(JSON.stringify(merge([[1, 10], [2, 3]])));`,
`def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    out = []
    for start, end in intervals:
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out

print(merge([[1, 3], [8, 10], [2, 6], [15, 18]]))
print(merge([[1, 4], [4, 5]]))
print(merge([[1, 10], [2, 3]]))`,
`import java.util.*;

class Solution {
    static int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> out = new ArrayList<>();
        for (int[] cur : intervals) {
            if (!out.isEmpty() && cur[0] <= out.get(out.size() - 1)[1]) {
                int[] last = out.get(out.size() - 1);
                last[1] = Math.max(last[1], cur[1]);
            } else {
                out.add(new int[] { cur[0], cur[1] });
            }
        }
        return out.toArray(new int[0][]);
    }

    public static void main(String[] args) {
        System.out.println(Arrays.deepToString(merge(new int[][] { { 1, 3 }, { 8, 10 }, { 2, 6 }, { 15, 18 } })));
        System.out.println(Arrays.deepToString(merge(new int[][] { { 1, 4 }, { 4, 5 } })));
        System.out.println(Arrays.deepToString(merge(new int[][] { { 1, 10 }, { 2, 3 } })));
    }
}`, [['sort((a, b)', 'Sorting by start is the whole trick. Never skip it unless the input is already sorted.'], ['start <= last[1]', 'Use <= so intervals that only touch, like [1,4] and [4,5], merge. Ask if touching counts.'], ['Math.max(last[1], end)', 'The new interval may be fully inside the last one, so take the larger end, not just the new end.']]),
      { t: 'callout', kind: 'interview', title: 'Recognise the pattern', text: 'Sort by start, then sweep. The same skeleton solves Insert Interval, Meeting Rooms (any overlap?), Non-overlapping Intervals and Minimum Meeting Rooms (use a heap of end times). Name these variants to show you see the pattern.' },
    ],
    followups: ['Insert a new interval into a sorted, non-overlapping list.', 'Meeting Rooms II: what is the minimum number of rooms needed?', 'Find the total length covered by the union of intervals.'],
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    tags: ['intervals', 'sorting'],
  }),
  Q({
    id: 'dsa-sort-colors', lecture: 'sorting-greedy-intervals',
    q: 'An array contains only 0, 1 and 2 (red, white, blue). Sort it in place in a single pass without using a library sort.',
    level: 'medium', round: 'technical',
    companies: ['microsoft', 'amazon', 'google', 'meta', 'adobe', 'flipkart', 'tcs', 'infosys'],
    mins: 12,
    short: 'This is the Dutch national flag algorithm. Keep three regions with pointers low, mid and high: zeroes before low, ones between low and mid, twos after high. Look at nums[mid]: swap a 0 to the low side, leave a 1, swap a 2 to the high side. One pass, O(n) time and O(1) space.',
    answer: [
      { t: 'p', text: 'Counting zeroes, ones and twos and rewriting the array is a fine two-pass answer. The interview version asks for **one pass**. Maintain the invariant that everything left of `low` is 0, everything from `low` to `mid - 1` is 1, and everything right of `high` is 2. The unknown part is `mid` to `high`.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [2, 0, 2, 1, 1, 0]', rows: [{ label: 'start', cells: [2, 0, 2, 1, 1, 0], pointers: [{ index: 0, label: 'low, mid' }, { index: 5, label: 'high' }] }, { label: 'a 2 goes right, mid stays', cells: [0, 0, 2, 1, 1, 2], highlight: [0, 5], pointers: [{ index: 0, label: 'low, mid' }, { index: 4, label: 'high' }] }, { label: 'done', cells: [0, 0, 1, 1, 2, 2], highlight: [0, 1, 2, 3, 4, 5] }] },
      T(`function sortColors(nums) {
  let low = 0, mid = 0, high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;                      // do not advance mid: the swapped value is unchecked
    }
  }
  return nums;
}

console.log(sortColors([2, 0, 2, 1, 1, 0]));
console.log(sortColors([2, 0, 1]));`,
`def sort_colors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
    return nums

print(sort_colors([2, 0, 2, 1, 1, 0]))
print(sort_colors([2, 0, 1]))`,
`import java.util.*;

class Solution {
    static int[] sortColors(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                int t = nums[low]; nums[low] = nums[mid]; nums[mid] = t;
                low++;
                mid++;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                int t = nums[mid]; nums[mid] = nums[high]; nums[high] = t;
                high--;
            }
        }
        return nums;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(sortColors(new int[] { 2, 0, 2, 1, 1, 0 })));
        System.out.println(Arrays.toString(sortColors(new int[] { 2, 0, 1 })));
    }
}`, [['mid <= high', 'Use <=, because the element at high has not been examined yet.'], ['nums[mid] === 0', 'A 0 belongs on the left. Swap it with low. The value that comes back from low is always a 1, so mid can advance.'], ['nums[mid] === 1', 'A 1 is already in the middle region. Just move on.'], ['do not advance mid', 'A 2 is swapped with whatever was at high, which we have not looked at yet, so mid must stay and check it.']]),
      { t: 'callout', kind: 'mistake', title: 'The one-line bug', text: 'Advancing mid after swapping with high skips the new value. If it is a 0 or a 2, it ends up in the wrong place. This is the most common mistake in this problem, so explain it before the interviewer finds it.' },
    ],
    followups: ['What if there are k different colours instead of 3?', 'Do the counting version. How many passes does it need?', 'How is this partitioning idea used in quicksort?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['two-pointers', 'sorting', 'dutch-flag'],
  }),
  Q({
    id: 'dsa-subsets-permutations-backtracking', lecture: 'recursion-backtracking',
    q: 'Generate all subsets of a list of distinct numbers, and all permutations of it. Explain the backtracking pattern you use.',
    level: 'medium', round: 'technical',
    companies: ['amazon', 'google', 'meta', 'microsoft', 'adobe', 'uber', 'flipkart', 'growth-startup'],
    mins: 15,
    short: 'Backtracking builds an answer one choice at a time: choose an element, recurse, then undo the choice and try the next one. For subsets, record the current path at every call and loop over the remaining elements to extend it. For permutations, pick any unused element at each position. Subsets give 2^n results, permutations n factorial.',
    answer: [
      { t: 'p', text: 'There is no way to avoid producing every answer, so the goal is a clean systematic walk through them. Every backtracking solution has the same three steps: **choose** an option, **explore** by recursing, **un-choose** by removing it again so the next option starts from a clean state.' },
      { t: 'diagram', kind: 'tree', title: 'Subsets of [1, 2] as a decision tree', root: { label: '[]', children: [{ label: '[1]', children: [{ label: '[1, 2]' }] }, { label: '[2]' }] } },
      T(`function subsets(nums) {
  const out = [];
  const path = [];
  function go(start) {
    out.push([...path]);                 // every path is a valid subset
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);                // choose
      go(i + 1);                         // explore
      path.pop();                        // un-choose
    }
  }
  go(0);
  return out;
}

function permutations(nums) {
  const out = [];
  const path = [];
  const used = new Array(nums.length).fill(false);
  function go() {
    if (path.length === nums.length) { out.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      go();
      path.pop();
      used[i] = false;
    }
  }
  go();
  return out;
}

console.log(JSON.stringify(subsets([1, 2, 3])));
console.log(JSON.stringify(permutations([1, 2, 3])));`,
`def subsets(nums):
    out, path = [], []

    def go(start):
        out.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            go(i + 1)
            path.pop()

    go(0)
    return out

def permutations(nums):
    out, path = [], []
    used = [False] * len(nums)

    def go():
        if len(path) == len(nums):
            out.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            go()
            path.pop()
            used[i] = False

    go()
    return out

print(subsets([1, 2, 3]))
print(permutations([1, 2, 3]))`,
`import java.util.*;

class Solution {
    static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> out = new ArrayList<>();
        goSubsets(nums, 0, new ArrayList<>(), out);
        return out;
    }

    static void goSubsets(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {
        out.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            goSubsets(nums, i + 1, path, out);
            path.remove(path.size() - 1);
        }
    }

    static List<List<Integer>> permutations(int[] nums) {
        List<List<Integer>> out = new ArrayList<>();
        goPerms(nums, new boolean[nums.length], new ArrayList<>(), out);
        return out;
    }

    static void goPerms(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {
        if (path.size() == nums.length) {
            out.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]);
            goPerms(nums, used, path, out);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        System.out.println(subsets(new int[] { 1, 2, 3 }));
        System.out.println(permutations(new int[] { 1, 2, 3 }));
    }
}`, [['out.push([...path])', 'Copy the path. Pushing the shared array itself would leave every result pointing at one list that keeps changing.'], ['path.push(nums[i])', 'Choose: add one element to the partial answer.'], ['go(i + 1)', 'Start from i + 1 so an element is not reused and each subset is built in one order only.'], ['path.pop()', 'Un-choose: restore the state before trying the next element.'], ['used[i]', 'Permutations may use any element at any position, so track which are taken.']]),
      { t: 'callout', kind: 'interview', title: 'Do not forget these', text: 'Say the counts: n elements give 2^n subsets and n! permutations, so the time is O(n * 2^n) and O(n * n!) because each answer is copied. If the input has duplicates, sort first and skip an element equal to the previous one at the same level. Generate Parentheses uses the same skeleton: add "(" while fewer than n are used, and ")" while it does not exceed the opens.' },
    ],
    followups: ['Subsets II: the input contains duplicates. How do you avoid repeated subsets?', 'Generate all valid combinations of n pairs of parentheses.', 'Solve N-Queens. Where do you prune?'],
    complexity: { time: 'O(n * 2^n) for subsets, O(n * n!) for permutations', space: 'O(n) recursion depth, plus the output' },
    tags: ['backtracking', 'recursion'],
  }),
  Q({
    id: 'dsa-trapping-rain-water', lecture: 'two-pointers-sliding-window',
    q: 'Given non-negative bar heights where each bar has width 1, compute how much rain water is trapped between the bars.',
    level: 'hard', round: 'technical',
    companies: ['google', 'amazon', 'meta', 'microsoft', 'uber', 'atlassian', 'flipkart', 'apple'],
    mins: 20,
    short: 'The water above a bar is the smaller of the tallest bar to its left and the tallest bar to its right, minus the bar height. Do this in one pass with two pointers: always process the side with the smaller maximum, because that side is limited by its own maximum, not by the other side. O(n) time, O(1) space.',
    answer: [
      { t: 'p', text: 'For each position, water level = `min(maxLeft, maxRight)`, and trapped = level - height. Computing both maxima with two extra arrays works in O(n) time and O(n) space. The two-pointer version removes the arrays by noticing that **you only need to know which side is lower**.' },
      { t: 'diagram', kind: 'cells', title: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]', rows: [{ label: 'height', cells: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] }, { label: 'water on top', cells: [0, 0, 1, 0, 1, 2, 1, 0, 0, 1, 0, 0], highlight: [2, 4, 5, 6, 9] }, { label: 'total', cells: ['6'], highlight: [0] }] },
      T(`function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];     // right side is taller, so leftMax decides
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }
  return water;
}

console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]));
console.log(trap([4, 2, 0, 3, 2, 5]));`,
`def trap(height):
    left, right = 0, len(height) - 1
    left_max = right_max = water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water

print(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))
print(trap([4, 2, 0, 3, 2, 5]))`,
`class Solution {
    static int trap(int[] height) {
        int left = 0, right = height.length - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                leftMax = Math.max(leftMax, height[left]);
                water += leftMax - height[left];
                left++;
            } else {
                rightMax = Math.max(rightMax, height[right]);
                water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }

    public static void main(String[] args) {
        System.out.println(trap(new int[] { 0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1 }));
        System.out.println(trap(new int[] { 4, 2, 0, 3, 2, 5 }));
    }
}`, [['height[left] < height[right]', 'The lower side is the bottleneck. Everything on the other side is at least as tall, so it cannot lower the water level.'], ['leftMax - height[left]', 'Water above this bar is exactly leftMax minus its height. It is never negative because leftMax includes this bar.'], ['rightMax = Math.max', 'Same logic mirrored for the right side.']]),
      { t: 'callout', kind: 'interview', title: 'Offer the ladder of solutions', text: 'Start with brute force O(n squared) (scan left and right for each bar), then prefix and suffix max arrays in O(n) time and space, then the two-pointer answer. A monotonic stack is a fourth valid approach. Showing the progression is what a strong candidate does here.' },
    ],
    followups: ['Solve it with a monotonic stack. How is the water counted?', 'Trapping Rain Water II: the same problem on a 2D grid.', 'How is this different from Container With Most Water?'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['two-pointers', 'arrays', 'hard'],
  }),
  Q({
    id: 'dsa-minimum-window-substring', lecture: 'two-pointers-sliding-window',
    q: 'Given strings s and t, find the smallest substring of s that contains every character of t (with the right counts). Return "" if none exists.',
    level: 'hard', round: 'technical',
    companies: ['google', 'amazon', 'meta', 'microsoft', 'uber', 'atlassian', 'flipkart', 'swiggy'],
    mins: 25,
    short: 'Use a variable-size sliding window with a count of what is still needed from t. Expand the right end until the window covers all of t, then shrink the left end as far as the window stays valid, recording the smallest one. Each character enters and leaves the window once, so it is O(n + m).',
    answer: [
      { t: 'p', text: 'Checking every substring is O(n cubed). The sliding window keeps two pieces of state: `need[c]`, how many of each character the window still lacks, and `missing`, the total number of characters still lacking. When `missing` hits 0 the window is **valid**, and you try to shrink it.' },
      { t: 'diagram', kind: 'cells', title: 's = "ADOBECODEBANC", t = "ABC"', rows: [{ label: 'first valid window', cells: ['A', 'D', 'O', 'B', 'E', 'C', 'O', 'D', 'E', 'B', 'A', 'N', 'C'], highlight: [0, 1, 2, 3, 4, 5], pointers: [{ index: 0, label: 'left' }, { index: 5, label: 'right' }] }, { label: 'shrunk and slid', cells: ['A', 'D', 'O', 'B', 'E', 'C', 'O', 'D', 'E', 'B', 'A', 'N', 'C'], highlight: [9, 10, 11, 12], pointers: [{ index: 9, label: 'left' }, { index: 12, label: 'right' }] }, { label: 'smallest', cells: ['BANC'], highlight: [0] }] },
      T(`function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length;
  let left = 0, bestStart = 0, bestLen = Infinity;

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (need.has(c)) {
      if (need.get(c) > 0) missing--;          // this character was really needed
      need.set(c, need.get(c) - 1);
    }
    while (missing === 0) {                    // valid window: shrink it
      if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
      const l = s[left];
      if (need.has(l)) {
        need.set(l, need.get(l) + 1);
        if (need.get(l) > 0) missing++;        // we just lost a required character
      }
      left++;
    }
  }
  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);
}

console.log(minWindow('ADOBECODEBANC', 'ABC'));
console.log(minWindow('a', 'a'));
console.log(JSON.stringify(minWindow('a', 'aa')));`,
`def min_window(s, t):
    need = {}
    for c in t:
        need[c] = need.get(c, 0) + 1
    missing = len(t)
    left = best_start = 0
    best_len = float("inf")

    for right, c in enumerate(s):
        if c in need:
            if need[c] > 0:
                missing -= 1
            need[c] -= 1
        while missing == 0:
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            l = s[left]
            if l in need:
                need[l] += 1
                if need[l] > 0:
                    missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_start:best_start + best_len]

print(min_window("ADOBECODEBANC", "ABC"))
print(min_window("a", "a"))
print(repr(min_window("a", "aa")))`,
`import java.util.*;

class Solution {
    static String minWindow(String s, String t) {
        Map<Character, Integer> need = new HashMap<>();
        for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);
        int missing = t.length();
        int left = 0, bestStart = 0, bestLen = Integer.MAX_VALUE;

        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (need.containsKey(c)) {
                if (need.get(c) > 0) missing--;
                need.put(c, need.get(c) - 1);
            }
            while (missing == 0) {
                if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
                char l = s.charAt(left);
                if (need.containsKey(l)) {
                    need.put(l, need.get(l) + 1);
                    if (need.get(l) > 0) missing++;
                }
                left++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }

    public static void main(String[] args) {
        System.out.println(minWindow("ADOBECODEBANC", "ABC"));
        System.out.println(minWindow("a", "a"));
        System.out.println("\\"" + minWindow("a", "aa") + "\\"");
    }
}`, [['let missing', 'How many required characters are still absent from the window. Zero means the window is valid.'], ['need.get(c) > 0', 'Only count a character toward the target if we still needed it. Extra copies make the count go negative, not the missing total.'], ['while (missing === 0)', 'Shrink while still valid, to find the smallest window ending at this right.'], ['missing++', 'Dropping a required character makes the window invalid again, so the shrink loop stops.']]),
      { t: 'callout', kind: 'interview', title: 'Why the negative counts are fine', text: 'need[c] below zero means the window has extra copies of c, which is allowed. When the left side removes a character, only a count that climbs back above zero signals a real loss. If you can explain that line, you have understood the problem and not just memorised it.' },
    ],
    followups: ['Find all anagrams of t inside s.', 'Permutation in String: does s contain a permutation of t?', 'Longest substring with at most two distinct characters.'],
    complexity: { time: 'O(n + m)', space: 'O(m) for the counts of t' },
    tags: ['sliding-window', 'hashing', 'strings'],
  }),
  Q({
    id: 'dsa-sliding-window-maximum', lecture: 'two-pointers-sliding-window',
    q: 'Given an array and a window size k, return the maximum value in every window of size k as it slides from left to right.',
    level: 'hard', round: 'technical',
    companies: ['google', 'amazon', 'meta', 'microsoft', 'uber', 'atlassian', 'flipkart', 'razorpay'],
    mins: 25,
    short: 'Keep a deque of indices whose values are in decreasing order. For each new element, pop smaller values from the back (they can never be a maximum again), push the new index, and pop the front if it has left the window. The front of the deque is always the window maximum. Each index enters and leaves once, so it is O(n).',
    answer: [
      { t: 'p', text: 'Scanning each window for its maximum is O(n * k). A heap gives O(n log n). The monotonic deque gets O(n) with one observation: if a newer element is **larger** than an older one in the same window, the older one can never be the answer again, because the newer one stays in the window at least as long.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', rows: [{ label: 'window values', cells: ['[1 3 -1]', '[3 -1 -3]', '[-1 -3 5]', '[-3 5 3]', '[5 3 6]', '[3 6 7]'] }, { label: 'deque front (the maximum)', cells: [3, 3, 5, 5, 6, 7], highlight: [0, 1, 2, 3, 4, 5] }] },
      T(`function maxSlidingWindow(nums, k) {
  const dq = [];            // indices, values decreasing from front to back
  let head = 0;             // front of the deque, so we avoid slow shift()
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[head] <= i - k) head++;                // front fell out of the window
    if (i >= k - 1) out.push(nums[dq[head]]);
  }
  return out;
}

console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));
console.log(maxSlidingWindow([1], 1));`,
`from collections import deque

def max_sliding_window(nums, k):
    dq = deque()  # indices, values decreasing from front to back
    out = []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out

print(max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3))
print(max_sliding_window([1], 1))`,
`import java.util.*;

class Solution {
    static int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();   // indices, values decreasing front to back
        int[] out = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) dq.pollFirst();
            if (i >= k - 1) out[i - k + 1] = nums[dq.peekFirst()];
        }
        return out;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(maxSlidingWindow(new int[] { 1, 3, -1, -3, 5, 3, 6, 7 }, 3)));
        System.out.println(Arrays.toString(maxSlidingWindow(new int[] { 1 }, 1)));
    }
}`, [['const dq', 'Store indices, not values, so you can tell when the front has left the window.'], ['<= nums[i]) dq.pop()', 'Remove smaller (or equal) values from the back. They are dominated by the new element.'], ['i - k', 'If the front index is outside the window, drop it. At most one index expires per step.'], ['out.push(nums[dq[head]])', 'The front of the deque is always the largest value in the current window.']]),
      { t: 'callout', kind: 'tip', title: 'Name the pattern', text: 'This is a monotonic queue. The same idea gives Next Greater Element (monotonic stack) and many sliding-window problems. Mention the amortised argument: each index is pushed once and popped at most once, so the while loop does not make it O(n * k).' },
    ],
    followups: ['Solve it with a max-heap. What is the complexity and what is the catch?', 'Find the minimum in every window instead.', 'Next Greater Element: how does a monotonic stack solve it?'],
    complexity: { time: 'O(n)', space: 'O(k)' },
    tags: ['sliding-window', 'deque', 'monotonic'],
  }),
  Q({
    id: 'dsa-first-missing-positive', lecture: 'arrays-strings',
    q: 'Find the smallest missing positive integer in an unsorted array in O(n) time using only constant extra space.',
    level: 'hard', round: 'technical',
    companies: ['amazon', 'google', 'microsoft', 'meta', 'uber', 'adobe', 'flipkart', 'stripe'],
    mins: 22,
    short: 'The answer is always between 1 and n + 1. Use the array as its own hash table: place each value v in the range 1 to n at index v - 1 by swapping. After that, the first index i where nums[i] is not i + 1 gives the answer i + 1, or n + 1 if every slot is right. Each swap puts a value home for good, so it is O(n).',
    answer: [
      { t: 'p', text: 'A hash set gives O(n) time but O(n) space, and sorting costs O(n log n). The constraint of O(1) space hints at **cyclic placement**: the array has n slots, and only values 1 to n can matter, so each such value has a natural home at index `value - 1`.' },
      { t: 'diagram', kind: 'cells', title: 'nums = [3, 4, -1, 1]', rows: [{ label: 'start', cells: [3, 4, -1, 1] }, { label: 'after placing 3 at index 2', cells: [-1, 4, 3, 1], highlight: [2] }, { label: 'after placing 4 and 1', cells: [1, -1, 3, 4], highlight: [0, 2, 3] }, { label: 'index 1 should hold 2, so the answer is 2', cells: [1, -1, 3, 4], highlight: [1] }] },
      T(`function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const j = nums[i] - 1;
      [nums[i], nums[j]] = [nums[j], nums[i]];     // send nums[i] to its home slot
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
}

console.log(firstMissingPositive([3, 4, -1, 1]));
console.log(firstMissingPositive([1, 2, 0]));
console.log(firstMissingPositive([7, 8, 9, 11, 12]));`,
`def first_missing_positive(nums):
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1

print(first_missing_positive([3, 4, -1, 1]))
print(first_missing_positive([1, 2, 0]))
print(first_missing_positive([7, 8, 9, 11, 12]))`,
`class Solution {
    static int firstMissingPositive(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
                int j = nums[i] - 1;
                int tmp = nums[i];
                nums[i] = nums[j];
                nums[j] = tmp;
            }
        }
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) return i + 1;
        }
        return n + 1;
    }

    public static void main(String[] args) {
        System.out.println(firstMissingPositive(new int[] { 3, 4, -1, 1 }));
        System.out.println(firstMissingPositive(new int[] { 1, 2, 0 }));
        System.out.println(firstMissingPositive(new int[] { 7, 8, 9, 11, 12 }));
    }
}`, [['nums[i] >= 1 && nums[i] <= n', 'Ignore zero, negatives and values larger than n. They cannot be the answer.'], ['nums[nums[i] - 1] !== nums[i]', 'Stop when the home slot already holds the right value. This also prevents an infinite loop on duplicates.'], ['[nums[i], nums[j]]', 'Each swap places one value permanently, so the total number of swaps is at most n.'], ['return n + 1', 'If 1 to n are all present, the first missing positive is n + 1.']]),
      { t: 'callout', kind: 'mistake', title: 'The duplicate trap', text: 'If you swap without checking that the target slot already holds the same value, an input like [1, 1] loops forever. The comparison with nums[nums[i] - 1] is what guarantees progress. Also note this mutates the input, so say so, and mention that you would copy it if the caller needs the original.' },
    ],
    followups: ['What if you are not allowed to modify the input?', 'Find the duplicate number in an array of n + 1 values between 1 and n.', 'Find all numbers missing from an array of values between 1 and n.'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    tags: ['arrays', 'cyclic-sort', 'in-place'],
  }),
];
