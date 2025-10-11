function groupAnagrams(strs) {
  // TON CODE ICI (utilise Map avec clé = string triée)
  const anagram = new Map();

  for (const str of strs) {
    const cleaned = str.split("").sort();
    if (anagram.has(cleaned).split("").sort()) anagram.get(cleaned).push(str);
    else anagram.set(cleaned, [str]);
  }

  return anagram;
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));