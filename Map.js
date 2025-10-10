// ========== EXERCICES MAP ==========

// // Exo 1: Compter les occurrences de chaque lettre
// // countLetters("hello") → Map { 'h' => 1, 'e' => 1, 'l' => 2, 'o' => 1 }
// function countLetters(str) {
//   // TON CODE ICI
//   const count = new Map();
//   for(char of str){
//     if(count.has(char)) count.set(char, (count.get(char) + 1))
//     else count.set(char,1)
//   }
//   return count
// }
// console.log(countLetters("hello"));

// // Exo 2: Trouver la première lettre qui apparaît 2 fois
// // firstDuplicate("abcda") → "a"
// // firstDuplicate("abcdef") → null
// function firstDuplicate(str) {
//   // TON CODE ICI
//   const count = new Map();

//   for (char of str) {
//     if (count.has(char)) count.set(char, count.get(char) + 1);
//     else count.set(char, 1);
//   }
//   console.log(count);

//   for (const [key, value] of count) {
//     if (value === 2) return key;
//     else return null;
//   }
// }
// console.log(firstDuplicate("abcdef"));

// // Exo 3: Grouper des personnes par âge
// // Input: [{name: "Bob", age: 25}, {name: "Alice", age: 25}, {name: "Tom", age: 30}]
// // Output: Map { 25 => ["Bob", "Alice"], 30 => ["Tom"] }
// function groupByAge(people) {
//   // TON CODE ICI
//   const sameAge = new Map();
//   for (const person of people) {
//     console.log(person);
//     if (sameAge.has(person.age)) {
//       sameAge.get(person.age).push(person.name);
//     } else {
//       sameAge.set(person.age, [person.name]);
//     }
//   }
//   return sameAge;
// }
// console.log(
//   groupByAge([
//     { name: "Bob", age: 25 },
//     { name: "Alice", age: 25 },
//     { name: "Tom", age: 30 },
//   ])
// );

// // Exo 4: Vérifier si deux strings sont anagrammes avec Map
// // areAnagrams("listen", "silent") → true
// // areAnagrams("hello", "world") → false
// function areAnagrams(str1, str2) {
//   // TON CODE ICI
//   const format = str => str.toLowerCase().replace(/\s+/g, '').split('').sort().join('');
//   return format(str1) === format(str2);
// }
// console.log(areAnagrams("listen", "silent"));
// console.log(areAnagrams("hello", "world"));

// Exo 5: Trouver l'élément le plus fréquent
// mostFrequent([1, 2, 2, 3, 3, 3]) → 3
// function mostFrequent(arr) {
//   // TON CODE ICI
//   const count = new Map();

//   for (const el of arr) {
//     count.set(el, (count.get(el) ?? 0) + 1);
//   }

//   let mostElement = null;
//   let mostCount = 0;

//   for (const [key, value] of count) {
//     if (value > mostCount) {
//       mostCount = value;
//       mostElement = key;
//     }
//   }
//   return mostElement;
// }
// console.log(mostFrequent([1, 2, 2, 4, 3, 3]));

// // Exo 6: Créer un cache simple
// // Le cache stocke des résultats pour éviter de recalculer
// function expensiveCalculation(n) {
//   console.log(`Calcul pour ${n}...`);
//   return n * n;
// }

// const cache = new Map();

// function cachedCalculation(n) {
//   // Si déjà dans cache, retourne la valeur
//   if (cache.has(n)) return cache.get(n);
//   // Sinon, calcule, stocke dans cache, et retourne
//   const result = expensiveCalculation(n);
//   cache.set(n, result);
//   return result;
//   // TON CODE ICI
// }

// console.log(cachedCalculation(5)); // "Calcul pour 5..." puis 25
// console.log(cachedCalculation(5)); // 25 (pas de calcul, vient du cache)
// console.log(cachedCalculation(3)); // "Calcul pour 3..." puis 9

// // Exo 7: Inverser une Map (clés deviennent valeurs, valeurs deviennent clés)
// // Input: Map { 'a' => 1, 'b' => 2 }
// // Output: Map { 1 => 'a', 2 => 'b' }
// function reverseMap(map) {
//   // TON CODE ICI
//   const reversed = new Map();
  
//   for(const [key, value] of map){
//     reversed.set(value,key)
//   }
//   return reversed
// }
// const original = new Map([['a', 1], ['b', 2]]);
// console.log(reverseMap(original));

// Exo 8: Compter les mots avec au moins N occurrences
// wordsWithMinCount("hello world hello", 2) → ["hello"]
function wordsWithMinCount(str, minCount) {
  // TON CODE ICI
  const count = new Map();
  let occ = [];

  for(const word of str.split(" ")){
    count.set(word, (count.get(word) ?? 0) + 1)
  }

  for (const [key, value] of count) {
    if (value >= minCount) occ.push(key);
  }
  // ou
  // return [...count].filter(([word, cnt]) => cnt >= minCount).map(([word]) => word);
  console.log(count);
  return occ
}
console.log(wordsWithMinCount("hello world hello test test test", 2));
