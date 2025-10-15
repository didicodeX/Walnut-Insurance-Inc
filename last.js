// ==================== 1. TWO SUM (★★★★★ ULTRA IMPORTANT) ====================
// Pattern: Map pour lookup O(1)
// Retourne les INDICES de deux nombres qui somment à target
// twoSum([2, 7, 11, 15], 9) → [0, 1]
// twoSum([3, 2, 4], 6) → [1, 2]

function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(nums[i], i);
    console.log(seen);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));

// Pattern: Map + sorting
// Groupe les anagrammes ensemble
// groupAnagrams(["eat","tea","tan","ate","nat","bat"])
// → [["eat","tea","ate"], ["tan","nat"], ["bat"]]

function groupAnagrams(strs) {
  const groups = new Map();
  for (const str of strs) {
    const sorted = str.split("").sort().join("");
    if (!groups.has(sorted)) {
      groups.set(sorted, []);
    }

    groups.get(sorted).push(str);
  }

  return [...groups.values()];
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

// ==================== 8. VALID ANAGRAM (★★★★) ====================
// Pattern: Frequency Map
// Vérifie si deux strings sont anagrammes
// isAnagram("listen", "silent") → true
// isAnagram("rat", "car") → false

function isAnagram(s, t) {
  // TON CODE ICI
  if (s.length !== t.length) return false;
  const count = new Map()

  for(const char of s){
    count.set(char, (count.get(char) ?? 0) + 1)
  }

  for(const char of t){
    if(!count.has(char)) return false;
    count.set(char, count.get(char) -1)
    if(count.get(char) === 0) count.delete(char)
  }

  return count.size === 0
}

console.log("=== VALID ANAGRAM ===");
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("rat", "car")); // false

// Pattern: Set + Sliding Window
// Trouve la longueur de la plus longue substring sans caractères répétés
// longestUnique("abcabcbb") → 3 ("abc")
// longestUnique("bbbbb") → 1 ("b")
// longestUnique("pwwkew") → 3 ("wke")

function longestUnique(str) {
  const seen = new Set()
  let left = 0;
  let maxLen = 0;

  for(let right = 0; right < str.length; right++){
    const char = str[right]
    while(seen.has(char)){
      seen.delete(str[left])
      left++
    }

    seen.add(char)
    maxLen = Math.max(maxLen, right - left + 1)
  }
  return maxLen
}

console.log("=== LONGEST SUBSTRING ===");
console.log(longestUnique("abcabcbb")); // 3
console.log(longestUnique("bbbbb")); // 1
console.log(longestUnique("pwwkew")); // 3