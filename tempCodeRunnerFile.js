function topKFrequent(nums, k) {
  // TON CODE ICI (compte avec Map, puis trie)
  const frequent = new Map();

  for (const num of nums) {
    frequent.set(num, (frequent.get(num) ?? 0) + 1);
  }
  const frequentElements = [];
  for (const [num, frequency] of frequent) {
    if (frequency >= k) frequentElements.push(num);
  }
  return frequentElements;
}
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
console.log(topKFrequent([1], 1));
