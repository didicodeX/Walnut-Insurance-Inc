// ==================== ADDITIONAL INTERVIEW PATTERNS ====================

// PROBLEM 11: Valid Anagram
// Given two strings s and t, return true if t is an anagram of s.
// An anagram uses all original letters exactly once.
// Examples:
//   "anagram", "nagaram" → true
//   "rat", "car" → false
//   "listen", "silent" → true
function isAnagram(s, t) {
  // Your code here
}

console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car")); // false
console.log(isAnagram("listen", "silent")); // true

// ====================

// PROBLEM 12: Happy Number
// A happy number is defined by:
// Starting with any positive integer, replace with sum of squares of digits.
// Repeat until the number equals 1 (happy), or loops endlessly (not happy).
// Examples:
//   19 → true (1² + 9² = 82, 8² + 2² = 68, ... eventually reaches 1)
//   2 → false (loops endlessly)
function isHappy(n) {
  // Your code here
}

console.log(isHappy(19)); // true
console.log(isHappy(2)); // false

// ====================

// PROBLEM 13: Isomorphic Strings
// Two strings are isomorphic if characters in s can be replaced to get t.
// All occurrences must be replaced with same character, preserving order.
// No two characters may map to same character.
// Examples:
//   "egg", "add" → true (e→a, g→d)
//   "foo", "bar" → false (o can't map to both a and r)
//   "paper", "title" → true
function isIsomorphic(s, t) {
  // Your code here
}

console.log(isIsomorphic("egg", "add")); // true
console.log(isIsomorphic("foo", "bar")); // false
console.log(isIsomorphic("paper", "title")); // true

// ====================

// PROBLEM 14: Word Pattern
// Given a pattern and a string s, find if s follows the same pattern.
// "Follow" means full match, one-to-one mapping between pattern letter and word.
// Examples:
//   pattern="abba", s="dog cat cat dog" → true
//   pattern="abba", s="dog cat cat fish" → false
//   pattern="aaaa", s="dog cat cat dog" → false
function wordPattern(pattern, s) {
  // Your code here
}

console.log(wordPattern("abba", "dog cat cat dog")); // true
console.log(wordPattern("abba", "dog cat cat fish")); // false
console.log(wordPattern("aaaa", "dog cat cat dog")); // false

// ====================

// PROBLEM 15: Find All Anagrams in a String
// Given strings s and p, return array of all start indices of p's anagrams in s.
// Examples:
//   s="cbaebabacd", p="abc" → [0,6]
//   s="abab", p="ab" → [0,1,2]
function findAnagrams(s, p) {
  // Your code here
}

console.log(findAnagrams("cbaebabacd", "abc")); // [0,6]
console.log(findAnagrams("abab", "ab")); // [0,1,2]

// ====================

// PROBLEM 16: Minimum Window Substring
// Given strings s and t, return the minimum window substring of s
// such that every character in t is included. If none, return "".
// Examples:
//   s="ADOBECODEBANC", t="ABC" → "BANC"
//   s="a", t="a" → "a"
//   s="a", t="aa" → ""
function minWindow(s, t) {
  // Your code here
}

console.log(minWindow("ADOBECODEBANC", "ABC")); // "BANC"
console.log(minWindow("a", "a")); // "a"
console.log(minWindow("a", "aa")); // ""

// ====================

// PROBLEM 17: 4Sum II
// Given four integer arrays, compute how many tuples (i,j,k,l) exist
// such that nums1[i] + nums2[j] + nums3[k] + nums4[l] == 0.
// Examples:
//   nums1=[1,2], nums2=[-2,-1], nums3=[-1,2], nums4=[0,2] → 2
//   Explanation: (0,0,0,1) and (1,1,0,0)
function fourSumCount(nums1, nums2, nums3, nums4) {
  // Your code here
}

console.log(fourSumCount([1, 2], [-2, -1], [-1, 2], [0, 2])); // 2

// ====================

// PROBLEM 18: Ransom Note
// Given strings ransomNote and magazine, return true if ransomNote
// can be constructed using letters from magazine.
// Each letter in magazine can only be used once.
// Examples:
//   "a", "b" → false
//   "aa", "ab" → false
//   "aa", "aab" → true
function canConstruct(ransomNote, magazine) {
  // Your code here
}

console.log(canConstruct("a", "b")); // false
console.log(canConstruct("aa", "ab")); // false
console.log(canConstruct("aa", "aab")); // true

// ====================

// PROBLEM 19: Logger Rate Limiter
// Design a logger system that receives stream of messages with timestamps.
// Should return true if message should be printed, false otherwise.
// Message printed if not printed in last 10 seconds.
// Examples:
//   logger.shouldPrintMessage(1, "foo") → true
//   logger.shouldPrintMessage(2, "bar") → true
//   logger.shouldPrintMessage(3, "foo") → false (foo printed at t=1)
//   logger.shouldPrintMessage(11, "foo") → true (10 seconds passed)
class Logger {
  constructor() {
    // Your code here
  }

  shouldPrintMessage(timestamp, message) {
    // Your code here
  }
}

const logger = new Logger();
console.log(logger.shouldPrintMessage(1, "foo")); // true
console.log(logger.shouldPrintMessage(2, "bar")); // true
console.log(logger.shouldPrintMessage(3, "foo")); // false
console.log(logger.shouldPrintMessage(8, "bar")); // false
console.log(logger.shouldPrintMessage(10, "foo")); // false
console.log(logger.shouldPrintMessage(11, "foo")); // true

// ====================

// PROBLEM 20: LRU Cache
// Design a Least Recently Used (LRU) cache.
// Implement get(key) and put(key, value):
// - get(key): return value if exists, -1 otherwise
// - put(key, value): update value or add. If over capacity, evict LRU item.
// Both operations should run in O(1) average time.
// Example:
//   cache = new LRUCache(2) // capacity 2
//   cache.put(1, 1)
//   cache.put(2, 2)
//   cache.get(1) → 1
//   cache.put(3, 3) → evicts key 2
//   cache.get(2) → -1
class LRUCache {
  constructor(capacity) {
    // Your code here
  }

  get(key) {
    // Your code here
  }

  put(key, value) {
    // Your code here
  }
}

const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1)); // 1
cache.put(3, 3); // evicts key 2
console.log(cache.get(2)); // -1
cache.put(4, 4); // evicts key 1
console.log(cache.get(1)); // -1
console.log(cache.get(3)); // 3
console.log(cache.get(4)); // 4

// ====================
// HINTS & COMPLEXITY ANALYSIS
// ====================

/*
PROBLEM 11: Valid Anagram
Pattern: Frequency counting
Optimal: Time O(n), Space O(1) - limited charset
Insight: Count characters in both strings, compare counts
Alternative: Sort both strings and compare

PROBLEM 12: Happy Number
Pattern: Cycle detection
Optimal: Time O(log n), Space O(log n)
Insight: Use Set to detect cycles, or Floyd's cycle detection (two pointers)

PROBLEM 13: Isomorphic Strings
Pattern: Bidirectional mapping
Optimal: Time O(n), Space O(1) - limited charset
Insight: Need two Maps - one for s→t mapping, one for t→s to ensure bijection

PROBLEM 14: Word Pattern
Pattern: Bidirectional mapping
Optimal: Time O(n), Space O(n)
Insight: Similar to isomorphic, but map chars to words

PROBLEM 15: Find All Anagrams
Pattern: Sliding window + frequency counting
Optimal: Time O(n), Space O(1) - limited charset
Insight: Maintain window of size p.length, compare frequency maps

PROBLEM 16: Minimum Window Substring
Pattern: Sliding window (variable size)
Optimal: Time O(n + m), Space O(m) where m = t.length
Insight: Expand window until valid, contract while valid, track minimum
This is HARD - one of the toughest sliding window problems

PROBLEM 17: 4Sum II
Pattern: Hash table optimization
Optimal: Time O(n²), Space O(n²)
Insight: Split into two 2-sum problems. Store all sums of first two arrays,
         then check if -(sum of last two) exists

PROBLEM 18: Ransom Note
Pattern: Frequency counting
Optimal: Time O(m + n), Space O(1) - limited charset
Insight: Count magazine letters, decrement for each ransom letter

PROBLEM 19: Logger Rate Limiter
Pattern: Hash table with timestamps
Optimal: Time O(1), Space O(n) where n = unique messages
Insight: Map message → last printed timestamp

PROBLEM 20: LRU Cache
Pattern: Hash table + doubly linked list
Optimal: Time O(1) for both operations, Space O(capacity)
Insight: Map for O(1) lookup, doubly linked list for O(1) removal/insertion
JavaScript hack: Map maintains insertion order, can use map.keys().next().value
This is HARD - classic system design question

KEY PATTERNS COVERED:
✓ Anagram detection (sort vs frequency count)
✓ Cycle detection (happy number)
✓ Bidirectional mapping (isomorphic, word pattern)
✓ Variable-size sliding window (minimum window)
✓ Optimizing brute force with hash (4sum)
✓ Design questions (logger, LRU cache)
*/
