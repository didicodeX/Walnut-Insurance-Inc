// ========== EXERCICES SET ==========

// Exo 1: Remove Duplicates
// Retourne un tableau sans doublons
// removeDuplicates([1, 2, 2, 3, 4, 4, 5]) → [1, 2, 3, 4, 5]
function removeDuplicates(arr) {
  // TON CODE ICI
  return [...new Set(arr)];
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

//======================================================
// Exo 2: Has Duplicates
// Vérifie si un tableau contient des doublons
// hasDuplicates([1, 2, 3, 4]) → false
// hasDuplicates([1, 2, 2, 3]) → true
function hasDuplicates(arr) {
  // TON CODE ICI
  // return arr.length !== new Set(arr).size
  const seen = new Set();

  for (const item of arr) {
    if (seen.has(item)) return true;
    else seen.add(item);
  }

  return false;
}
console.log(hasDuplicates([1, 2, 3, 4]));
console.log(hasDuplicates([1, 2, 2, 3]));

//======================================================
// Exo 3: Unique Characters
// Retourne le nombre de caractères uniques dans une string
// uniqueChars("hello") → 4 (h, e, l, o)
// uniqueChars("aaa") → 1
function uniqueChars(str) {
  // TON CODE ICI
  return new Set(str).size;
}
console.log(uniqueChars("hello"));
console.log(uniqueChars("aaa"));

//======================================================
// Exo 4: First Unique Character
// Trouve le premier caractère qui n'apparaît qu'une seule fois
// firstUnique("leetcode") → "l"
// firstUnique("loveleetcode") → "v"
// firstUnique("aabb") → null
function firstUnique(str) {
  // TON CODE ICI (tu peux combiner Set et Map)

  const map = new Map();

  for (const char of str) {
    map.set(char, (map.get(char) ?? 0) + 1);
  }

  for (const [key, value] of map) {
    if (value === 1) return key;
  }
}
console.log(firstUnique("leetcode"));
console.log(firstUnique("loveleetcode"));
console.log(firstUnique("aabb"));

//======================================================
// Exo 5: Intersection of Arrays
// Trouve les éléments communs à deux tableaux
// intersection([1, 2, 3], [2, 3, 4]) → [2, 3]
// intersection([1, 2, 3], [4, 5, 6]) → []
function intersection(arr1, arr2) {
  // TON CODE ICI

  // Set
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);

  return [...set1].filter((x) => set2.has(x));

  // // Includes
  // return arr1.filter(x => arr2.includes(x))
}
console.log(intersection([1, 2, 3], [2, 3, 4]));
console.log(intersection([1, 2, 3], [4, 5, 6]));

//======================================================
// Exo 6: Union of Arrays
// Combine deux tableaux sans doublons
// union([1, 2, 3], [3, 4, 5]) → [1, 2, 3, 4, 5]
function union(arr1, arr2) {
  // TON CODE ICI
  return [...new Set([...arr1, ...arr2])];
}
console.log(union([1, 2, 3], [3, 4, 5]));

//======================================================
// Exo 7: Difference of Arrays
// Trouve les éléments dans arr1 mais pas dans arr2
// difference([1, 2, 3, 4], [2, 3]) → [1, 4]
function difference(arr1, arr2) {
  // TON CODE ICI
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  return [...set1].filter((x) => !set2.has(x));
}
console.log(difference([1, 2, 3, 4], [2, 3]));

//======================================================
// Exo 8: Is Subset
// Vérifie si arr2 est un sous-ensemble de arr1 (tous les éléments de arr2 sont dans arr1)
// isSubset([1, 2, 3, 4, 5], [2, 3, 4]) → true
// isSubset([1, 2, 3], [3, 4, 5]) → false
function isSubset(arr1, arr2) {
  // TON CODE ICI
  const set1 = new Set(arr1);
  return arr2.every((item) => set1.has(item));
  // for (const item of arr2) {
  //   if (!set1.has(item)) return false;
  // }

  // return true;
}
console.log(isSubset([1, 2, 3, 4, 5], [2, 3, 4]));
console.log(isSubset([1, 2, 3], [3, 4, 5]));

//======================================================
// Exo 9: Longest Substring Without Repeating
// Trouve la longueur de la plus longue sous-string sans caractères répétés
// longestUnique("abcabcbb") → 3 ("abc")
// longestUnique("bbbbb") → 1 ("b")
// longestUnique("pwwkew") → 3 ("wke")
function longestUnique(str) {
  // TON CODE ICI (utilise Set avec sliding window)
  if (!str) return 0;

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
console.log(longestUnique("abcabcbb"));
console.log(longestUnique("bbbbb"));
console.log(longestUnique("pwwkew"));

//======================================================
// Exo 10: Contains Duplicate Within K Distance
// Vérifie s'il existe deux indices i et j tel que arr[i] == arr[j]
// et la différence absolue entre i et j est au maximum k
// containsNearbyDuplicate([1,2,3,1], 3) → true
// containsNearbyDuplicate([1,0,1,1], 1) → true
// containsNearbyDuplicate([1,2,3,1,2,3], 2) → false
function containsNearbyDuplicate(arr, k) {
  // TON CODE ICI (utilise Set avec sliding window de taille k)
}
console.log(containsNearbyDuplicate([1, 2, 3, 1], 3));
console.log(containsNearbyDuplicate([1, 0, 1, 1], 1));
console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2));

//======================================================
// Exo 11: Missing Numbers
// Trouve tous les nombres manquants entre 1 et n
// findMissing([4,3,2,7,8,2,3,1]) → [5, 6]
// findMissing([1,1]) → [2]
function findMissing(arr) {
  // TON CODE ICI
  const set = new Set(arr);
  const n = arr.length;
  const missing = [];

  for (let i = 1; i <= n; i++) {
    if (!set.has(i)) missing.push(i);
  }

  return missing;
}
console.log(findMissing([4, 3, 2, 7, 8, 2, 3, 1]));
console.log(findMissing([1, 1]));

//======================================================
// Exo 12: Repeated DNA Sequences
// Trouve toutes les sous-strings de longueur 10 qui apparaissent plus d'une fois
// findRepeated("AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT") → ["AAAAACCCCC", "CCCCCAAAAA"]
function findRepeated(dna) {
  // TON CODE ICI (utilise Set pour tracker les vus et les répétés)
  const seen = new Set(); // ce qu'on a déjà vu
  const repeated = new Set(); // ce qui se répète (unique)

  for (let i = 0; i <= dna.length - 10; i++) {
    const sequence = dna.slice(i, i + 10);
    if (seen.has(sequence)) repeated.add(sequence);
    seen.add(sequence);
  }

  return [...repeated];
}
console.log(findRepeated("AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"));

//======================================================
// Exo 13: Symmetric Difference
// Trouve les éléments qui sont dans arr1 OU arr2, mais pas dans les deux
// symmetricDiff([1,2,3], [2,3,4,5]) → [1, 4, 5]
function symmetricDiff(arr1, arr2) {
  // TON CODE ICI
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  const diff = [];

  for (const item of set1) {
    if (!set2.has(item)) diff.push(item);
  }

  for (const item of set2) {
    if (!set1.has(item)) diff.push(item);
  }

  return diff;
}
console.log(symmetricDiff([1, 2, 3], [2, 3, 4, 5]));

//======================================================
// Exo 14: Count Unique Pairs with Target Sum
// Compte le nombre de paires uniques qui somment à target
// countPairs([1,5,7,1,5], 6) → 1 (paires: [1,5] et [1,5] mais on compte qu'une fois)
// countPairs([1,1,1,1], 2) → 1 (paire: [1,1])
function countPairs(arr, target) {
  // TON CODE ICI (utilise Set pour éviter les doublons de paires)
  const seen = new Set();
  const pairs = new Set();

  for (const num of arr) {
    const complement = target - num;

    if (seen.has(complement)) {
      const pair = [Math.min(num, complement), Math.max(num, complement)].join(",");
      pairs.add(pair)
    }
    seen.add(num);
  }

  return pairs.size;
}
console.log(countPairs([1, 5, 7, 1, 5], 6));
console.log(countPairs([1, 1, 1, 1], 2));

//======================================================
// Exo 15: Longest Consecutive Sequence
// Trouve la longueur de la plus longue séquence consécutive
// longestConsecutive([100,4,200,1,3,2]) → 4 (séquence: [1,2,3,4])
// longestConsecutive([0,3,7,2,5,8,4,6,0,1]) → 9 (séquence: [0,1,2,3,4,5,6,7,8])
function longestConsecutive(arr) {
  // TON CODE ICI (utilise Set pour lookup O(1))
  const set = new Set(arr);
  let maxLength = 0;

  for (const num of arr) {
    if (set.has(num - 1)) continue;

    let currentNumber = num;
    let currentLength = 1;

    while (set.has(currentNumber + 1)) {
      currentNumber++;
      currentLength++;
    }

    maxLength = Math.max(maxLength, currentLength);
  }

  return maxLength;
}
console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));
console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));

//======================================================
// TIPS Set:
// - new Set() → créer
// - set.add(value) → ajouter
// - set.has(value) → vérifier (O(1) super rapide!)
// - set.delete(value) → supprimer
// - set.size → nombre d'éléments
// - set.clear() → tout vider
// - [...set] → convertir en tableau
// - for (const item of set) → itérer
