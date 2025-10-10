// ==================== EXERCICES TYPE CODERBYTE ====================

// Exo 1: FizzBuzz
// Pour chaque nombre de 1 à n:
// - Si divisible par 3 et 5: "FizzBuzz"
// - Si divisible par 3: "Fizz"
// - Si divisible par 5: "Buzz"
// - Sinon: le nombre
// fizzBuzz(15) ➜ [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]
// -----
// function fizzBuzz(n) {
//   const tab = [];
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) tab.push("FizzBuzz");
//     else if (i % 3 === 0) tab.push("Fizz");
//     else if (i % 5 === 0) tab.push("Buzz");
//     else tab.push(i);
//   }
//   return tab;
// }
// console.log(fizzBuzz(15));

//======================================================
// Exo 2: Palindrome
// Retourne true si la string est un palindrome (se lit pareil dans les 2 sens)
// Ignore les espaces, majuscules et ponctuation
// isPalindrome("A man a plan a canal Panama") ➜ true
// isPalindrome("hello") ➜ false
// ------
// function isPalindrome(str) {
//   const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
//   return cleaned === cleaned.split("").reverse().join("");
// }
// console.log(isPalindrome("racecar")); // true
// console.log(isPalindrome("hello")); // false
// console.log(isPalindrome("A man a plan a canal Panama")); // true

//======================================================
// Exo 3: Longest Word
// Trouve le mot le plus long dans une phrase
// Si plusieurs mots ont la même longueur, retourne le premier
// longestWord("The quick brown fox jumped") ➜ "jumped"
// -----
// function longestWord(sentence) {
//   // TON CODE ICI
//   const newSentence = sentence.split(" ");
//   let lWord = newSentence[0];

//   for (const word of newSentence) {
//     if (word.length > lWord.length) lWord = word;
//     else if (word.length === lWord.length) lWord = lWord;
//   }
//   return lWord;
// }
// console.log(longestWord("The quick brown fox jumped"));

//======================================================
// Exo 4: Remove Duplicates
// Retourne un tableau sans doublons (garde l'ordre)
// removeDuplicates([1, 2, 2, 3, 4, 4, 5]) ➜ [1, 2, 3, 4, 5]
// -----
// function removeDuplicates(arr) {
//   // TON CODE ICI
//   return arr.filter((a, i) => i === arr.indexOf(a))
// }
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

//======================================================
// Exo 5: Capitalize First Letter
// Met en majuscule la première lettre de chaque mot
// capitalizeWords("hello world") ➜ "Hello World"
// -----
// function capitalizeWords(str) {
//   // TON CODE ICI
//   return str.split(" ").map(s => s[0].toUpperCase() + s.slice(1)).join(" ")
// }
// console.log(capitalizeWords("hello world from javascript"));

//======================================================
// Exo 6: Find Missing Number
// Dans un tableau de 1 à n avec un nombre manquant, trouve lequel
// findMissing([1, 2, 4, 5, 6]) ➜ 3
// findMissing([2, 3, 4, 5, 6]) ➜ 1
// -----
// function findMissing(arr) {
//   // TON CODE ICI
//   for(let i = 1; i <= arr.length + 1; i++){
//     if(!arr.includes(i)) return i
//   }
// }
// console.log(findMissing([1, 2, 4, 5, 6]));

//======================================================
// Exo 7: Count Vowels
// Compte le nombre de voyelles dans une string
// countVowels("hello world") ➜ 3
// -----
// function countVowels(str) {
//   // TON CODE ICI
//   return str.toLowerCase().split('').filter(c => 'aeiou'.includes(c)).length;
// }
// console.log(countVowels("hello world"));

//======================================================
// Exo 8: Anagram
// Vérifie si deux strings sont des anagrammes (mêmes lettres, ordre différent)
// isAnagram("listen", "silent") ➜ true
// isAnagram("hello", "world") ➜ false
// -----
// function isAnagram(str1, str2) {
//   // TON CODE ICI
//   const sorted1 = str1.toLowerCase().split('').sort().join('');
//   console.log(sorted1);

//   const sorted2 = str2.toLowerCase().split('').sort().join('')
//   console.log(sorted2);

//   return sorted1 === sorted2;
// }
// console.log(isAnagram("listen", "silent"));
// console.log(isAnagram("hello", "world"));

//======================================================
// Exo 9: Flatten Array
// Aplati un tableau de tableaux en un seul tableau
// flatten([[1, 2], [3, 4], [5]]) ➜ [1, 2, 3, 4, 5]
// -----
// function flatten(arr) {
//   if (!Array.isArray(arr)) return arr; // edge case
//   return arr.flat();
// }
// console.log(flatten([[1, 2], [3, 4], [5]]));

//======================================================
// Exo 10: Most Frequent Character
// Trouve le caractère qui apparaît le plus souvent
// Si égalité, retourne le premier rencontré
// mostFrequent("hello") ➜ "l"
// -----
// function mostFrequent(str) {
//   // 1. Créer un objet pour compter
//   const count = {};

//   // 2. Parcourir la string et compter chaque caractère
//   for (const char of str) {
//     // Si le caractère existe déjà, incrémente
//     // Sinon, commence à 1
//     count[char] = (count[char] || 0) + 1;
//   }

//   // Maintenant count = { h: 1, e: 1, l: 2, o: 1 }

//   // 3. Trouver le caractère avec le max
//   let maxChar = '';
//   let maxCount = 0;

//   for (const char in count) {
//     if (count[char] > maxCount) {
//       maxCount = count[char];
//       maxChar = char;
//     }
//   }

//   return maxChar;
// }
// console.log(mostFrequent("hello"));

// function firstNonRepeatingChar(str) {
//   // TODO: implémenter
//   const count = {};
//   for (char of str) {
//     count[char] = (count[char] ?? 0) + 1;
//   }

//   let maxChar = "";
//   let maxCount = 0;

//   for (const char in count) {
//     if (count[char] > maxCount) {
//       maxCount = count[char];
//       maxChar = char;
//     }
//   }
//   return maxChar;
// }

// // Exemples rapides
// console.log(firstNonRepeatingChar("stress")); // -> "t"
// console.log(firstNonRepeatingChar("swiss")); // -> "w"
// console.log(firstNonRepeatingChar("aabb")); // -> ""

// Exo
// function getAdults(users) {
//   const adults = [];
//   for (let i = 0; i < users.length; i++) {
//     if (users[i].age >= 18) {
//       adults.push(users[i].name);
//     }
//   }
//   return adults;
// }

// const getUsers = (users) => users.filter((u) => u.age >= 18).map((u) => u.name);

// const getAdults = (users) => users.filter(({ age }) => age >= 18).map(({ name }) => name);

// const sumEven = (numbers) =>
//   numbers.filter((n) => n % 2 === 0).reduce((acc, n) => acc + n, 0);

// console.log(sumEven([1, 2, 3, 4, 5, 6, 7, 8, 9]));

// const longestWord = (words) => words.filter;

// function longestWord(sentence) {
//   const words = sentence.split(" ");
//   return words.reduce((longest, word) =>
//     word.length > longest.length ? word : longest
//   );
// }
