// ========== EXERCICES MAP ==========

// Exo 1: Compter les occurrences de chaque lettre
// countLetters("hello") → Map { 'h' => 1, 'e' => 1, 'l' => 2, 'o' => 1 }
function countLetters(str) {
  // TON CODE ICI
  const count = new Map();
  for (const char of str) {
    count.set(char, (count.get(char) ?? 0) + 1);
  }
  return count;
}
console.log(countLetters("hello"));

//======================================================
// Exo 2: Trouver la première lettre qui apparaît 2 fois
// firstDuplicate("abcda") → "a"
// firstDuplicate("abcdef") → null
function firstDuplicate(str) {
  // TON CODE ICI
  const count = new Map();
  for (const char of str) {
    count.set(char, (count.get(char) ?? 0) + 1);
  }

  for (const [key, value] of count) {
    if (value === 2) return key;
  }
  return null;
}
console.log(firstDuplicate("abcda"));
console.log(firstDuplicate("abcdef"));

//======================================================
// Exo 3: Grouper des personnes par âge
// Input: [{name: "Bob", age: 25}, {name: "Alice", age: 25}, {name: "Tom", age: 30}]
// Output: Map { 25 => ["Bob", "Alice"], 30 => ["Tom"] }
function groupByAge(people) {
  // TON CODE ICI
  const count = new Map();
  for (const person of people) {
    if (count.has(person.age)) count.get(person.age).push(person.name);
    else count.set(person.age, [person.name]);
  }
  return count;
}
console.log(
  groupByAge([
    { name: "Bob", age: 25 },
    { name: "Alice", age: 25 },
    { name: "Tom", age: 30 },
  ])
);

//======================================================
// Exo 4: Trouver l'élément le plus fréquent
// mostFrequent([1, 2, 2, 3, 3, 3]) → 3
function mostFrequent(arr) {
  // TON CODE ICI
  const count = new Map();

  for (const num of arr) {
    count.set(num, (count.get(num) ?? 0) + 1);
  }

  let frequentNum = 0;
  let frequency = 0;

  for (const [key, value] of count) {
    if (value > frequency) {
      frequentNum = key;
      frequency = value;
    }
  }

  return frequentNum;
}
console.log(mostFrequent([1, 2, 2, 2, 2, 3, 3, 3]));

//======================================================
// Exo 5: Compter les mots avec au moins N occurrences
// wordsWithMinCount("hello world hello test test test", 2) → ["hello", "test"]
function wordsWithMinCount(str, minCount) {
  // TON CODE ICI
  const words = new Map();
  const sentence = str.split(" ");
  const wordOcc = [];

  for (const word of sentence) {
    words.set(word, (words.get(word) ?? 0) + 1);
  }

  for (const [word, count] of words) {
    if (count >= minCount) wordOcc.push(word);
  }

  return wordOcc;
}
console.log(wordsWithMinCount("hello world hello test test test", 2));

//======================================================
// Exo 6: Two Sum (retourne les indices)
// Trouve deux indices dont les valeurs somment à target
// twoSum([2, 7, 11, 15], 9) → [0, 1] (car 2 + 7 = 9)
// twoSum([3, 2, 4], 6) → [1, 2] (car 2 + 4 = 6)
function twoSum(nums, target) {
  // TON CODE ICI (utilise Map pour stocker valeur → index)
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
console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));

function twoSumPairs(nums, target) {
  const seen = new Set();  // ← Set!
  const pairs = [];
  
  for (const num of nums) {
    const complement = target - num;
    
    if (seen.has(complement)) {
      pairs.push([complement, num]);  // ← Pas besoin d'index
    }
    
    seen.add(num);  // ← Juste "j'ai vu ce nombre"
  }
  
  return pairs;
}

console.log(twoSumPairs([2, 7, 11, 15], 9));      // [[2, 7]]
console.log(twoSumPairs([3, 2, 4], 6));           // [[2, 4]]
console.log(twoSumPairs([1, 5, 3, 2, 4], 6));     // [[1, 5], [2, 4]]
console.log(twoSumPairs([3, 3], 6));              // [[3, 3]]

function twoSumPairsUnique(nums, target) {
  const seen = new Set();
  const pairs = new Set();
  
  for (const num of nums) {
    const complement = target - num;
    
    if (seen.has(complement)) {
      // Toujours mettre le plus petit en premier
      const pair = [Math.min(num, complement), Math.max(num, complement)].join(',');
      pairs.add(pair);
    }
    
    seen.add(num);
  }
  
  return [...pairs].map(p => p.split(',').map(Number));
}

console.log(twoSumPairsUnique([2, 7, 7, 2, 11], 9));  // [[2, 7]] - pas de duplicatas

//======================================================
// Exo 7: First Non-Repeating Character
// Trouve le premier caractère qui n'apparaît qu'une seule fois
// firstNonRepeating("leetcode") → "l"
// firstNonRepeating("loveleetcode") → "v"
// firstNonRepeating("aabb") → null
function firstNonRepeating(str) {
  // TON CODE ICI
  const repeated = new Map();

  for (const char of str) {
    repeated.set(char, (repeated.get(char) ?? 0) + 1);
  }

  for (const [char, count] of repeated) {
    if (count === 1) return char;
  }

  return null;
}
console.log(firstNonRepeating("leetcode"));
console.log(firstNonRepeating("loveleetcode"));
console.log(firstNonRepeating("aabb"));

//======================================================
// Exo 8: Isomorphic Strings
// Vérifie si deux strings sont isomorphes (même pattern)
// isIsomorphic("egg", "add") → true (e→a, g→d)
// isIsomorphic("foo", "bar") → false
// isIsomorphic("paper", "title") → true
function isIsomorphic(s, t) {
  // TON CODE ICI (utilise deux Maps pour mapper s→t et t→s)
  const mapST = new Map();
  const mapTS = new Map();

  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    const b = t[i];

    if (
      (mapST.has(a) && mapST.get(a) !== b) ||
      (mapTS.has(b) && mapTS.get(b) !== a)
    )
      return false;

    mapST.set(a, b);
    mapTS.set(b, a);
  }

  return true;
}
console.log(isIsomorphic("egg", "add"));
console.log(isIsomorphic("foo", "bar"));
console.log(isIsomorphic("paper", "title"));

//======================================================
// Exo 9: Group Anagrams
// Groupe les anagrammes ensemble
// groupAnagrams(["eat","tea","tan","ate","nat","bat"])
// → [["eat","tea","ate"], ["tan","nat"], ["bat"]]
function groupAnagrams(strs) {
  // TON CODE ICI (utilise Map avec clé = string triée)
  const anagram = new Map();

  for (const str of strs) {
    const sorted = str.split("").sort().join("");

    if (anagram.has(sorted)) {
      anagram.get(sorted).push(str);
    } else {
      anagram.set(sorted, [str]);
    }
  }

  return [...anagram.values()];
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

//======================================================
// Exo 10: Top K Frequent Elements
// Retourne les K éléments les plus fréquents
// topKFrequent([1,1,1,2,2,3], 2) → [1, 2]
// topKFrequent([1], 1) → [1]
function topKFrequent(nums, k) {
  // TON CODE ICI (compte avec Map, puis trie)
  const frequent = new Map();

  for (const num of nums) {
    frequent.set(num, (frequent.get(num) ?? 0) + 1);
  }

  // Convertir en array, trier par fréquence décroissante, prendre les k premiers
  return [...frequent.entries()]
    .sort((a, b) => b[1] - a[1]) // trie par fréquence décroissante
    .slice(0, k) // prend les k premiers
    .map(([num]) => num); // garde seulement les nombres
}
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
console.log(topKFrequent([1], 1));

//======================================================
// Exo 11: Valid Anagram avec caractères spéciaux
// Vérifie si t est un anagramme de s
// isAnagram("anagram", "nagaram") → true
// isAnagram("rat", "car") → false
function isAnagram(s, t) {
  // TON CODE ICI (utilise Map pour compter)
  if (s.length !== t.length) return false;

  const countS = new Map();

  // Compter les caractères de s
  for (const char of s) {
    countS.set(char, (countS.get(char) ?? 0) + 1);
  }

  // Décrémenter avec les caractères de t
  for (const char of t) {
    if (!countS.has(char)) return false;
    countS.set(char, countS.get(char) - 1);
    if (countS.get(char) === 0) countS.delete(char);
  }

  return countS.size === 0;
}
console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("rat", "car"));

//======================================================
// Exo 12: Subarray Sum Equals K
// Compte le nombre de subarrays dont la somme = k
// subarraySum([1,1,1], 2) → 2 (subarrays: [1,1] et [1,1])
// subarraySum([1,2,3], 3) → 2 (subarrays: [1,2] et [3])
function subarraySum(nums, k) {
  // TON CODE ICI (utilise Map pour stocker les sommes cumulatives)
  const sumCount = new Map();
  sumCount.set(0, 1); // somme 0 apparaît 1 fois (début)

  let count = 0;
  let currentSum = 0;

  for (const num of nums) {
    currentSum += num;

    // Si (currentSum - k) existe, on a trouvé des subarrays
    if (sumCount.has(currentSum - k)) {
      count += sumCount.get(currentSum - k);
    }

    // Ajouter la somme actuelle au Map
    sumCount.set(currentSum, (sumCount.get(currentSum) || 0) + 1);
  }

  return count;
}
console.log(subarraySum([1, 1, 1], 2));
console.log(subarraySum([1, 2, 3], 3));

//======================================================
// Exo 13: Longest Substring with At Most K Distinct Characters
// Trouve la longueur de la plus longue substring avec au max K caractères distincts
// lengthOfLongestSubstringKDistinct("eceba", 2) → 3 ("ece")
// lengthOfLongestSubstringKDistinct("aa", 1) → 2 ("aa")
function lengthOfLongestSubstringKDistinct(s, k) {
  // TON CODE ICI (utilise Map avec sliding window)
  if (k === 0) return 0;

  const charCount = new Map();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    charCount.set(char, (charCount.get(char) || 0) + 1);

    // Si on a plus de k caractères distincts, réduire la fenêtre
    while (charCount.size > k) {
      const leftChar = s[left];
      charCount.set(leftChar, charCount.get(leftChar) - 1);
      if (charCount.get(leftChar) === 0) {
        charCount.delete(leftChar);
      }
      left++;
    }

    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
console.log(lengthOfLongestSubstringKDistinct("eceba", 2));
console.log(lengthOfLongestSubstringKDistinct("aa", 1));

//======================================================
// Exo 14: Word Pattern
// Vérifie si pattern match avec str (même structure)
// wordPattern("abba", "dog cat cat dog") → true
// wordPattern("abba", "dog cat cat fish") → false
// wordPattern("aaaa", "dog cat cat dog") → false
function wordPattern(pattern, str) {
  // TON CODE ICI (utilise deux Maps pour bijection)
  const words = str.split(" ");

  if (pattern.length !== words.length) return false;

  const map1 = new Map();
  const map2 = new Map();

  for (let i = 0; i < pattern.length; i++) {
    const char = pattern[i];
    const word = words[i];

    if (
      (map1.has(char) && map1.get(char) !== word) ||
      (map2.has(word) && map2.get(word) !== char)
    ) {
      return false;
    }

    map1.set(char, word);
    map2.set(word, char);
  }

  return true;
}
console.log(wordPattern("abba", "dog cat cat dog"));
console.log(wordPattern("abba", "dog cat cat fish"));
console.log(wordPattern("aaaa", "dog cat cat dog"));

//======================================================
// Exo 15: LRU Cache (Least Recently Used)
// Implémente un cache LRU avec capacité limitée
// Quand plein, supprime l'élément le moins récemment utilisé
class LRUCache {
  constructor(capacity) {
    // TON CODE ICI (utilise Map car préserve l'ordre d'insertion)
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    // TON CODE ICI
    if (!this.cache.has(key)) return null;

    // Récupérer la valeur et la remettre à la fin (plus récente)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  put(key, value) {
    // TON CODE ICI
    // Si la clé existe déjà, la supprimer (on va la remettre à la fin)
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    // Si capacité dépassée, supprimer le plus ancien (premier)
    if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    // Ajouter le nouveau (ou mis à jour) à la fin
    this.cache.set(key, value);
  }
}

const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1)); // 1
cache.put(3, 3); // supprime key 2
console.log(cache.get(2)); // null
cache.put(4, 4); // supprime key 1
console.log(cache.get(1)); // null
console.log(cache.get(3)); // 3
console.log(cache.get(4)); // 4

//======================================================
// TIPS Map:
// - new Map() → créer
// - map.set(key, value) → ajouter/modifier
// - map.get(key) → récupérer valeur
// - map.has(key) → vérifier si existe
// - map.delete(key) → supprimer
// - map.size → nombre d'entrées
// - map.clear() → tout vider
// - for (const [key, value] of map) → itérer
// - Map préserve l'ordre d'insertion des clés!
// - Clés peuvent être n'importe quel type (objets, fonctions, etc.)
