// ==================== PATTERNS ESSENTIELS POUR TEST LUNDI ====================
// Ces 12 patterns couvrent 80% des tests Coderbyte junior
// Objectif: Maîtriser aujourd'hui (dimanche), repos demain matin
// ==================================================================================

// ==================== 1. TWO SUM (★★★★★ ULTRA IMPORTANT) ====================
// Pattern: Map pour lookup O(1)
// Retourne les INDICES de deux nombres qui somment à target
// twoSum([2, 7, 11, 15], 9) → [0, 1]
// twoSum([3, 2, 4], 6) → [1, 2]

function twoSum(nums, target) {
  // TON CODE ICI
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log("=== TWO SUM ===");
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 2, 4], 6)); // [1, 2]

/* SOLUTION:
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
Time: O(n), Space: O(n)
*/

// ==================== 2. FIRST NON-REPEATING CHARACTER (★★★★★) ====================
// Pattern: Frequency Map
// Trouve le premier caractère qui n'apparaît qu'une fois
// firstUnique("leetcode") → "l"
// firstUnique("loveleetcode") → "v"
// firstUnique("aabb") → null

function firstUnique(str) {
  // TON CODE ICI
  const frequencies = new Map();

  for (const char of str) {
    frequencies.set(char, (frequencies.get(char) ?? 0) + 1);
  }

  for (const [char, frequency] of frequencies) {
    if (frequency === 1) return char;
  }

  return null;
}

console.log("=== FIRST UNIQUE ===");
console.log(firstUnique("leetcode")); // "l"
console.log(firstUnique("loveleetcode")); // "v"
console.log(firstUnique("aabb")); // null

/* SOLUTION:
function firstUnique(str) {
  const count = new Map();
  
  for (const char of str) {
    count.set(char, (count.get(char) || 0) + 1);
  }
  
  for (const char of str) {  // ← parcours str, pas map!
    if (count.get(char) === 1) return char;
  }
  
  return null;
}
Time: O(n), Space: O(1) - charset limité
*/

// ==================== 3. GROUP ANAGRAMS (★★★★★) ====================
// Pattern: Map + sorting
// Groupe les anagrammes ensemble
// groupAnagrams(["eat","tea","tan","ate","nat","bat"])
// → [["eat","tea","ate"], ["tan","nat"], ["bat"]]

function groupAnagrams(strs) {
  // TON CODE ICI
  const groups = new Map();
  for (const str of strs) {
    const sorted = str.split("").sort().join("");
    if (!groups.has(sorted)) {
      groups.set(sorted, []);
    }
    groups.get(sorted).push(str);
  }
  console.log(groups);
  return [...groups.values()];
}

console.log("=== GROUP ANAGRAMS ===");
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

/* SOLUTION:
function groupAnagrams(strs) {
  const groups = new Map();
  
  for (const str of strs) {
    const sorted = str.split('').sort().join('');
    
    if (!groups.has(sorted)) {
      groups.set(sorted, []);
    }
    groups.get(sorted).push(str);
  }
  
  return [...groups.values()];
}
Time: O(n * k log k) où k = longueur moyenne
Space: O(n * k)
*/

// ==================== 4. REMOVE DUPLICATES (★★★★★) ====================
// Pattern: Set
// Retourne array sans doublons (garde l'ordre)
// removeDuplicates([1, 2, 2, 3, 4, 4, 5]) → [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
  // TON CODE ICI
  return [...new Set(arr)];
}

console.log("=== REMOVE DUPLICATES ===");
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

/* SOLUTION:
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
Time: O(n), Space: O(n)
*/

// ==================== 5. LONGEST SUBSTRING WITHOUT REPEATING (★★★★★) ====================
// Pattern: Set + Sliding Window
// Trouve la longueur de la plus longue substring sans caractères répétés
// longestUnique("abcabcbb") → 3 ("abc")
// longestUnique("bbbbb") → 1 ("b")
// longestUnique("pwwkew") → 3 ("wke")

function longestUnique(str) {
  // TON CODE ICI
  const seen = new Set();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < str.length; right++) {
    const char = str[right];

    while (seen.has(char)) {
      seen.delete(str[left]);
      left++;
    }

    seen.add(char);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}

console.log("=== LONGEST SUBSTRING ===");
console.log(longestUnique("abcabcbb")); // 3
console.log(longestUnique("bbbbb")); // 1
console.log(longestUnique("pwwkew")); // 3

/* SOLUTION:
function longestUnique(str) {
  const seen = new Set();
  let left = 0;
  let maxLen = 0;
  
  for (let right = 0; right < str.length; right++) {
    const char = str[right];
    
    while (seen.has(char)) {
      seen.delete(str[left]);
      left++;
    }
    
    seen.add(char);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  
  return maxLen;
}
Time: O(n), Space: O(min(n, charset))
*/

// ==================== 6. ARRAY INTERSECTION (★★★★) ====================
// Pattern: Set lookup
// Trouve les éléments communs à deux arrays
// intersection([1, 2, 3], [2, 3, 4]) → [2, 3]

function intersection(arr1, arr2) {
  // TON CODE ICI
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);

  return [...set1].filter((x) => set2.has(x));
}

console.log("=== INTERSECTION ===");
console.log(intersection([3, 1, 2, 3], [2, 3, 2, 4])); // [2, 3]

/* SOLUTION:
function intersection(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  return [...set1].filter(x => set2.has(x));
}
Time: O(n + m), Space: O(min(n, m))
*/

// ==================== 7. MOST FREQUENT ELEMENT (★★★★) ====================
// Pattern: Map + max
// Trouve l'élément qui apparaît le plus souvent
// mostFrequent([1, 2, 2, 3, 3, 3]) → 3

function mostFrequent(arr) {
  // TON CODE ICI
  const frequencies = new Map();
  let maxFrequency = arr[0];
  let maxNum = 0;
  for (const num of arr) {
    frequencies.set(num, (frequencies.get(num) ?? 0) + 1);
  }

  for (const [num, frequency] of frequencies) {
    if (frequency > maxFrequency) {
      maxFrequency = frequency;
      maxNum = num;
    }
  }
  return maxNum;
}

console.log("=== MOST FREQUENT ===");
console.log(mostFrequent([1, 2, 2, 3, 3, 3])); // 3

/* SOLUTION:
function mostFrequent(arr) {
  const count = new Map();
  
  for (const num of arr) {
    count.set(num, (count.get(num) || 0) + 1);
  }
  
  let maxNum = arr[0];
  let maxCount = 0;
  
  for (const [num, freq] of count) {
    if (freq > maxCount) {
      maxCount = freq;
      maxNum = num;
    }
  }
  
  return maxNum;
}
Time: O(n), Space: O(n)
*/

// ==================== 8. VALID ANAGRAM (★★★★) ====================
// Pattern: Frequency Map
// Vérifie si deux strings sont anagrammes
// isAnagram("listen", "silent") → true
// isAnagram("rat", "car") → false

function isAnagram(s, t) {
  // TON CODE ICI
  if (s.length !== t.length) return false;

  const count = new Map();
  for (const char of s) {
    count.set(char, (count.get(char) ?? 0) + 1);
  }

  for (const char of t) {
    if (!count.has(char)) return false;
    count.set(char, count.get(char) - 1);
    if (count.get(char) === 0) count.delete(char);
  }

  return count.size === 0;
}

console.log("=== VALID ANAGRAM ===");
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("rat", "car")); // false

/* SOLUTION:
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  
  const count = new Map();
  
  for (const char of s) {
    count.set(char, (count.get(char) || 0) + 1);
  }
  
  for (const char of t) {
    if (!count.has(char)) return false;
    count.set(char, count.get(char) - 1);
    if (count.get(char) === 0) count.delete(char);
  }
  
  return count.size === 0;
}
Time: O(n), Space: O(1) - charset limité

ALTERNATIVE (plus simple):
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  return s.split('').sort().join('') === t.split('').sort().join('');
}
Time: O(n log n), Space: O(n)
*/

// ==================== 9. PALINDROME CHECK (★★★★) ====================
// Pattern: String manipulation
// Vérifie si une string est un palindrome (ignore espaces/ponctuation/casse)
// isPalindrome("A man a plan a canal Panama") → true
// isPalindrome("hello") → false

function isPalindrome(str) {
  // TON CODE ICI
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

console.log("=== PALINDROME ===");
console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false

/* SOLUTION:
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}
Time: O(n), Space: O(n)

ALTERNATIVE (two pointers, plus efficace):
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = cleaned.length - 1;
  
  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}
Time: O(n), Space: O(n) pour cleaned
*/

// ==================== 10. FIZZBUZZ (★★★★) ====================
// Pattern: Logic
// Pour 1 à n: divisible par 3→"Fizz", par 5→"Buzz", par 3 et 5→"FizzBuzz"
// fizzBuzz(15) → [1, 2, "Fizz", 4, "Buzz", ..., "FizzBuzz"]

function fizzBuzz(n) {
  // TON CODE ICI
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) result.push("fizzBuzz");
    else if (i % 3 === 0) result.push("fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i);
  }
  return result;
}

console.log("=== FIZZBUZZ ===");
console.log(fizzBuzz(15));

/* SOLUTION:
function fizzBuzz(n) {
  const result = [];
  
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(i);
    }
  }
  
  return result;
}
Time: O(n), Space: O(n)

TIPS: Vérifie % 15 en premier, OU % 3 && % 5
*/

// ==================== 11. CHUNK ARRAY (★★★) ====================
// Pattern: Array manipulation
// Divise un array en sous-arrays de taille size
// chunkArray([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]

function chunkArray(arr, size) {
  // TON CODE ICI
  const chunk = [];
  for (let i = 0; i < arr.length; i += size) {
    chunk.push(arr.slice(i, i + size));
  }
  return chunk;
}

console.log("=== CHUNK ARRAY ===");
console.log(chunkArray([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]

/* SOLUTION:
function chunkArray(arr, size) {
  const chunks = [];
  
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  
  return chunks;
}
Time: O(n), Space: O(n)

ERREUR COMMUNE: i++ au lieu de i += size
*/

// ==================== 12. FIND MISSING NUMBER (★★★) ====================
// Pattern: Set lookup
// Dans [1...n] avec un nombre manquant, trouve lequel
// findMissing([1, 2, 4, 5]) → 3

function findMissing(arr) {
  // TON CODE ICI
  const set = new Set(arr);
  const n = arr.length;
  console.log(set);

  for (let i = 1; i < n; i++) {
    if (!set.has(i)) return i;
  }

  return null;
}

console.log("=== FIND MISSING ===");
console.log(findMissing([1, 2, 4, 5])); // 3

/* SOLUTION:
function findMissing(arr) {
  const set = new Set(arr);
  const n = arr.length + 1; // car il manque 1 nombre
  
  for (let i = 1; i <= n; i++) {
    if (!set.has(i)) return i;
  }
  
  return null;
}
Time: O(n), Space: O(n)

ALTERNATIVE (math, plus efficace):
function findMissing(arr) {
  const n = arr.length + 1;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((sum, num) => sum + num, 0);
  return expectedSum - actualSum;
}
Time: O(n), Space: O(1)
*/

// ==================================================================================
// ==================== QUICK REFERENCE GUIDE ====================
// ==================================================================================

/*
STRATÉGIE D'INTERVIEW LUNDI:

1. LIS LE PROBLÈME 2x
   - Comprends input/output
   - Note les edge cases mentionnés

2. IDENTIFIE LE PATTERN
   ✓ Compter/Grouper → Map
   ✓ Duplicates/Lookup → Set
   ✓ Deux éléments qui somment → Map (complement lookup)
   ✓ Substring sans répétition → Set + sliding window
   ✓ String manipulation → split/join/reverse/sort
   ✓ Array basique → filter/map/reduce

3. EXPLIQUE TON APPROCHE (si interview verbale)
   "Je vais utiliser un Map pour compter les fréquences..."

4. CODE
   - Commence simple, optimise après
   - Gère edge cases: [], "", null, 0

5. TESTE
   - Avec les exemples donnés
   - Edge cases

COMPLEXITÉS COMMUNES:
✓ O(1) - map.get(), set.has(), array[i]
✓ O(n) - single loop, map/filter/reduce
✓ O(n log n) - sort
✓ O(n²) - nested loops (éviter!)

ERREURS À ÉVITER:
❌ Oublier de return
❌ map.size() au lieu de map.size
❌ arr.sort() sans comparator pour nombres
❌ Off-by-one errors (i < length vs i <= length)
❌ Modifier l'input sans faire de copie

QUICK WINS:
✅ [...new Set(arr)] - remove duplicates
✅ map.get(key) || 0 - default value
✅ Math.max(...arr) - find max
✅ str.split('').reverse().join('') - reverse string
✅ arr.slice(i, i + size) - chunk
✅ str.toLowerCase().replace(/[^a-z0-9]/g, '') - clean string

BON COURAGE LUNDI! 🚀
Tu connais ces patterns = 80% des questions junior!
*/

// ==================================================================================
// ==================== BONUS: PATTERNS INTERMÉDIAIRES (Safety Net) ====================
// ==================================================================================
// Si leur test a quelques questions intermédiaires, ces 4 patterns te couvrent.
// NE FAIS CES 4 QUE SI TU MAÎTRISES LES 12 PREMIERS!

// ==================== 13. SUBARRAY SUM EQUALS K (★★★★ Intermédiaire) ====================
// Pattern: Prefix Sum + Map
// Compte le nombre de subarrays dont la somme = k
// subarraySum([1, 1, 1], 2) → 2 (subarrays: [1,1] à index 0-1 et [1,1] à index 1-2)
// subarraySum([1, 2, 3], 3) → 2 (subarrays: [1,2] et [3])

function subarraySum(nums, k) {
  // TON CODE ICI
}

console.log("=== SUBARRAY SUM ===");
console.log(subarraySum([1, 1, 1], 2)); // 2
console.log(subarraySum([1, 2, 3], 3)); // 2

/* SOLUTION:
function subarraySum(nums, k) {
  const sumCount = new Map();
  sumCount.set(0, 1); // somme 0 existe 1 fois au début
  
  let count = 0;
  let currentSum = 0;
  
  for (const num of nums) {
    currentSum += num;
    
    // Si (currentSum - k) existe dans Map, on a trouvé des subarrays
    // Car: currentSum - (currentSum - k) = k
    if (sumCount.has(currentSum - k)) {
      count += sumCount.get(currentSum - k);
    }
    
    // Ajouter la somme actuelle au Map
    sumCount.set(currentSum, (sumCount.get(currentSum) || 0) + 1);
  }
  
  return count;
}
Time: O(n), Space: O(n)

EXPLICATION:
Si tu as [1, 2, 3] et k=3:
- i=0: sum=1, map={0:1, 1:1}
- i=1: sum=3, (3-3)=0 existe! count=1, map={0:1, 1:1, 3:1}
- i=2: sum=6, (6-3)=3 existe! count=2, map={0:1, 1:1, 3:1, 6:1}

Pattern compliqué mais revient souvent en intermédiaire!
*/

// ==================== 14. LONGEST CONSECUTIVE SEQUENCE (★★★★ Intermédiaire) ====================
// Pattern: Set + Smart Iteration
// Trouve la longueur de la plus longue séquence consécutive
// IMPORTANT: Doit être O(n), pas O(n log n)!
// longestConsecutive([100, 4, 200, 1, 3, 2]) → 4 (séquence: [1,2,3,4])
// longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]) → 9

function longestConsecutive(nums) {
  // TON CODE ICI
}

console.log("=== LONGEST CONSECUTIVE ===");
console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // 4
console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])); // 9

/* SOLUTION:
function longestConsecutive(nums) {
  const set = new Set(nums);
  let maxLength = 0;
  
  for (const num of set) {
    // ASTUCE: commence seulement si c'est le début d'une séquence
    if (set.has(num - 1)) continue; // pas le début, skip
    
    let currentNum = num;
    let currentLength = 1;
    
    // Compte combien de nombres consécutifs suivent
    while (set.has(currentNum + 1)) {
      currentNum++;
      currentLength++;
    }
    
    maxLength = Math.max(maxLength, currentLength);
  }
  
  return maxLength;
}
Time: O(n), Space: O(n)

POURQUOI O(n)?
Chaque nombre est visité max 2 fois (une fois dans le for, une fois dans le while).
La condition "if (set.has(num - 1)) continue" est LA CLÉ!

ERREUR COMMUNE:
Ne pas skip les non-débuts → devient O(n²)
*/

// ==================== 15. ISOMORPHIC STRINGS (★★★ Intermédiaire) ====================
// Pattern: Bidirectional Mapping
// Deux strings sont isomorphes si on peut mapper chaque char de s vers t
// IMPORTANT: Mapping doit être bidirectionnel (1-to-1)
// isIsomorphic("egg", "add") → true (e→a, g→d)
// isIsomorphic("foo", "bar") → false (o ne peut pas mapper vers a ET r)
// isIsomorphic("paper", "title") → true (p→t, a→i, e→l, r→e)

function isIsomorphic(s, t) {
  // TON CODE ICI
}

console.log("=== ISOMORPHIC ===");
console.log(isIsomorphic("egg", "add")); // true
console.log(isIsomorphic("foo", "bar")); // false
console.log(isIsomorphic("paper", "title")); // true

/* SOLUTION:
function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  
  const mapST = new Map(); // s → t
  const mapTS = new Map(); // t → s
  
  for (let i = 0; i < s.length; i++) {
    const charS = s[i];
    const charT = t[i];
    
    // Vérifier si mapping existe et est différent
    if (mapST.has(charS) && mapST.get(charS) !== charT) return false;
    if (mapTS.has(charT) && mapTS.get(charT) !== charS) return false;
    
    // Créer les mappings
    mapST.set(charS, charT);
    mapTS.set(charT, charS);
  }
  
  return true;
}
Time: O(n), Space: O(1) - charset limité

POURQUOI DEUX MAPS?
"foo" → "bar":
- f→b ok, o→a ok, o→r ??? 
- Avec une seule Map, tu détectes pas que 'a' et 'r' mappent tous deux vers 'o'
- La deuxième Map (t→s) catch ce cas!
*/

// ==================== 16. TOP K FREQUENT ELEMENTS (★★★ Intermédiaire) ====================
// Pattern: Map + Sort (ou Bucket Sort pour O(n))
// Retourne les K éléments les plus fréquents
// topKFrequent([1, 1, 1, 2, 2, 3], 2) → [1, 2]
// topKFrequent([1], 1) → [1]

function topKFrequent(nums, k) {
  // TON CODE ICI
  const freq = new Map();

  for (const num of nums) {
    freq.set(num, (freq.get(num) ?? 0) + 1);
  }

  return [...freq]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num);
}

console.log("=== TOP K FREQUENT ===");
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequent([1], 1)); // [1]

/* SOLUTION:
function topKFrequent(nums, k) {
  // 1. Compter les fréquences
  const freq = new Map();
  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1);
  }
  
  // 2. Convertir en array, trier par fréquence, prendre top k
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1]) // trie par fréquence décroissante
    .slice(0, k)
    .map(([num]) => num); // garde juste les nombres
}
Time: O(n log n), Space: O(n)

ALTERNATIVE O(n) avec Bucket Sort (avancé):
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1);
  }
  
  // Créer des buckets: index = fréquence, value = nombres avec cette fréquence
  const buckets = Array.from({length: nums.length + 1}, () => []);
  for (const [num, count] of freq) {
    buckets[count].push(num);
  }
  
  // Parcourir buckets de la fin (plus haute fréquence)
  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    result.push(...buckets[i]);
  }
  
  return result.slice(0, k);
}
Time: O(n), Space: O(n)

Pour junior: première solution suffit!
Pour intermédiaire: si demandé O(n), utilise bucket sort
*/

// ==================================================================================
// ==================== RÉCAP FINAL ====================
// ==================================================================================

/*
PRIORITÉS POUR TON TEST LUNDI:

🔥 CRITIQUE (100% maîtrise):
1-5. Two Sum, First Unique, Group Anagrams, Remove Duplicates, Longest Substring

⭐ ESSENTIEL (80% maîtrise):
6-12. Intersection, Most Frequent, Anagram, Palindrome, FizzBuzz, Chunk, Missing

🎯 BONUS SI TEMPS (50% reconnaissance):
13-16. Subarray Sum, Consecutive, Isomorphic, Top K

TEMPS AUJOURD'HUI:
- 3-4h sur les 12 premiers ✅
- 30-45min sur les 4 bonus si tu te sens solide
- Repos ce soir!

DEMAIN MATIN:
- Révise vite les 5 critiques (15 min)
- Lis le Quick Reference
- CONFIANCE: t'es prêt! 💪

Le CTO t'a déjà validé - ce test est juste une formalité.
Tu vas le crusher! 🚀
*/
