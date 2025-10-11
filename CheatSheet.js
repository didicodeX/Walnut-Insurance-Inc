// ==================== JAVASCRIPT INTERVIEW CHEAT SHEET ====================
// Print this and keep it handy while practicing!

// ==================== MAP METHODS ====================
/*
MAP - Key-value pairs, any type as key, maintains insertion order

CREATION:
  new Map()
  new Map([[key1, val1], [key2, val2]])
  new Map(Object.entries(obj))

ESSENTIAL METHODS:
  map.set(key, value)           // Add/update, returns map (chainable)
  map.get(key)                  // Returns value or undefined
  map.has(key)                  // Returns boolean
  map.delete(key)               // Returns boolean
  map.clear()                   // Remove all
  map.size                      // Property, NOT method!

ITERATION:
  map.keys()                    // Iterator of keys
  map.values()                  // Iterator of values
  map.entries()                 // Iterator of [key, value]
  for (let [key, val] of map)   // Direct iteration
  map.forEach((val, key) => {}) // Note: val before key!

COMMON PATTERNS:
  // Frequency counter
  map.set(key, (map.get(key) || 0) + 1)
  
  // Get with default
  map.get(key) || defaultValue
  map.has(key) ? map.get(key) : defaultValue
*/

// ==================== SET METHODS ====================
/*
SET - Unique values only, any type, maintains insertion order

CREATION:
  new Set()
  new Set([1, 2, 3, 2])         // Duplicates removed: {1, 2, 3}
  new Set(string)               // Set of characters

ESSENTIAL METHODS:
  set.add(value)                // Returns set (chainable)
  set.has(value)                // Returns boolean - O(1)!
  set.delete(value)             // Returns boolean
  set.clear()                   // Remove all
  set.size                      // Property, NOT method!

ITERATION:
  set.values()                  // Same as set.keys()
  set.keys()                    // Same as set.values()
  set.entries()                 // [value, value] for compatibility
  for (let val of set)          // Direct iteration
  set.forEach(val => {})

COMMON PATTERNS:
  // Array to Set to remove duplicates
  [...new Set(arr)]
  
  // Intersection
  [...setA].filter(x => setB.has(x))
  
  // Difference
  [...setA].filter(x => !setB.has(x))
  
  // Union
  new Set([...setA, ...setB])
*/

// ==================== ARRAY METHODS ====================
/*
TRANSFORMATION:
  arr.map(fn)                   // Transform each element
  arr.filter(fn)                // Keep elements where fn returns true
  arr.reduce(fn, initial)       // Reduce to single value
  arr.flat(depth)               // Flatten nested arrays
  arr.flatMap(fn)               // map + flat(1)

SEARCH:
  arr.find(fn)                  // First element where fn returns true
  arr.findIndex(fn)             // Index of first match, -1 if none
  arr.indexOf(val)              // First index of val, -1 if none
  arr.lastIndexOf(val)          // Last index of val
  arr.includes(val)             // Boolean, has value?

TESTING:
  arr.some(fn)                  // True if ANY element passes
  arr.every(fn)                 // True if ALL elements pass

SORTING:
  arr.sort()                    // Alphabetical, MUTATES array!
  arr.sort((a,b) => a - b)      // Numeric ascending
  arr.sort((a,b) => b - a)      // Numeric descending
  arr.reverse()                 // MUTATES array!

MODIFICATION (MUTATE):
  arr.push(val)                 // Add to end, returns new length
  arr.pop()                     // Remove from end, returns element
  arr.shift()                   // Remove from start, returns element
  arr.unshift(val)              // Add to start, returns new length
  arr.splice(start, deleteCount, ...items) // Remove/add, returns removed

NON-MUTATING:
  arr.slice(start, end)         // Copy portion
  arr.concat(arr2)              // Merge arrays
  [...arr]                      // Shallow copy
  
ITERATION:
  arr.forEach((val, idx, arr) => {})
  for (let val of arr)          // Values
  for (let idx in arr)          // Indices (avoid, use for...of)
  for (let i = 0; i < arr.length; i++)

COMMON PATTERNS:
  // Count occurrences
  arr.reduce((map, val) => map.set(val, (map.get(val) || 0) + 1), new Map())
  
  // Group by property
  arr.reduce((map, obj) => {
    const key = obj.property;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(obj);
    return map;
  }, new Map())
  
  // Sum
  arr.reduce((sum, val) => sum + val, 0)
  
  // Max/Min
  Math.max(...arr)
  Math.min(...arr)
*/

// ==================== STRING METHODS ====================
/*
COMMON OPERATIONS:
  str.length                    // Property
  str.charAt(idx)               // Character at index
  str[idx]                      // Same, but returns undefined if out of bounds
  str.charCodeAt(idx)           // ASCII/Unicode value
  str.split(separator)          // String to array
  str.slice(start, end)         // Extract substring
  str.substring(start, end)     // Similar to slice
  str.includes(substr)          // Boolean
  str.indexOf(substr)           // First occurrence, -1 if none
  str.startsWith(substr)        // Boolean
  str.endsWith(substr)          // Boolean
  str.toLowerCase()             // New string
  str.toUpperCase()             // New string
  str.trim()                    // Remove whitespace from both ends
  str.replace(old, new)         // First occurrence
  str.replaceAll(old, new)      // All occurrences
  
ITERATION:
  for (let char of str)
  [...str]                      // String to array of characters
  str.split('')                 // Same

COMMON PATTERNS:
  // Reverse string
  str.split('').reverse().join('')
  
  // Check palindrome
  str === str.split('').reverse().join('')
  
  // Count characters
  [...str].reduce((map, char) => map.set(char, (map.get(char) || 0) + 1), new Map())
*/

// ==================== OBJECT METHODS ====================
/*
Object.keys(obj)                // Array of keys
Object.values(obj)              // Array of values
Object.entries(obj)             // Array of [key, value] pairs
Object.fromEntries(entries)     // Convert entries back to object
Object.assign(target, source)   // Merge objects, mutates target
{...obj1, ...obj2}              // Spread, creates new object

COMMON PATTERNS:
  // Object to Map
  new Map(Object.entries(obj))
  
  // Map to Object
  Object.fromEntries(map)
  
  // Clone object (shallow)
  {...obj}
  Object.assign({}, obj)
*/

// ==================== MATH HELPERS ====================
/*
Math.floor(x)                   // Round down
Math.ceil(x)                    // Round up
Math.round(x)                   // Round to nearest
Math.abs(x)                     // Absolute value
Math.max(a, b, c)               // Maximum
Math.min(a, b, c)               // Minimum
Math.max(...arr)                // Max in array
Math.pow(base, exp)             // Power
base ** exp                     // Power (ES6)
Math.sqrt(x)                    // Square root
*/

// ==================== COMMON ALGORITHM PATTERNS ====================
/*
1. FREQUENCY COUNTER
   Use Map to count occurrences: map.set(key, (map.get(key) || 0) + 1)

2. TWO POINTERS
   One pointer at start, one at end, move inward
   Good for: sorted arrays, palindromes

3. SLIDING WINDOW
   Maintain a "window" of elements using two pointers
   Good for: substrings, subarrays with constraints

4. PREFIX SUM
   Store cumulative sums: prefixSum[i] = sum of arr[0...i]
   Good for: range queries, subarray sums

5. HASH LOOKUP
   Store seen values in Map/Set for O(1) lookup
   Good for: finding pairs, duplicates, complements

6. STACK/QUEUE
   Use array with push/pop (stack) or push/shift (queue)
   Good for: matching brackets, BFS/DFS

7. SORT FIRST
   Sometimes sorting makes problem trivial
   Watch out: O(n log n) complexity

8. GREEDY
   Make locally optimal choice at each step
   Good for: interval scheduling, coin change
*/

// ==================== BIG O COMPLEXITY ====================
/*
O(1)      - Constant         - map.get(), array[i], arithmetic
O(log n)  - Logarithmic      - Binary search, balanced tree operations
O(n)      - Linear           - Single loop, map.set() n times
O(n log n)- Linearithmic     - Efficient sorting (merge, quick)
O(n²)     - Quadratic        - Nested loops
O(2^n)    - Exponential      - Recursive fibonacci (bad!)
O(n!)     - Factorial        - Generate all permutations

SPACE COMPLEXITY:
- In-place: O(1) extra space
- New data structure: usually O(n)
- Recursion: O(depth) for call stack
*/

// ==================== QUICK TIPS ====================
/*
✓ Map vs Object:
  - Use Map for: dynamic keys, non-string keys, frequent add/delete
  - Use Object for: static structure, JSON compatibility

✓ Set vs Array:
  - Use Set for: uniqueness, O(1) lookup, no order matters
  - Use Array for: duplicates ok, order matters, indexed access

✓ for...of vs forEach:
  - for...of: can break/continue/return
  - forEach: cannot break early

✓ Common gotchas:
  - arr.sort() is alphabetical by default! Use (a,b) => a-b for numbers
  - map.size is a property, NOT map.size()
  - Array.includes() vs String.includes() - both exist!
  - map.forEach((val, key) => {}) - value comes first!

✓ Interview tips:
  - Always ask about edge cases (empty input, single element, duplicates)
  - State your approach before coding
  - Think aloud
  - Start with brute force, then optimize
  - Test with examples
  - Discuss time/space complexity
*/
