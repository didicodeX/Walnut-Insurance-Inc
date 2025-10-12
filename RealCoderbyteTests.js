// ==================== TESTS RÉALISTES CODERBYTE (JUNIOR) ====================
// Mix de problèmes: strings, arrays, objets, logique, etc.
// Temps suggéré: 90 minutes pour 10 problèmes

// PROBLEM 1: Reverse String
// Inverse une string
// "hello" → "olleh"
// "JavaScript" → "tpircSavaJ"
function reverseString(str) {
  // Your code here
  if (!str) return "";
  return str.split("").reverse().join("");
}

console.log(reverseString("hello")); // "olleh"
console.log(reverseString("JavaScript")); // "tpircSavaJ"

// ====================

// PROBLEM 2: FizzBuzz
// Pour les nombres de 1 à n:
// - Si divisible par 3 → "Fizz"
// - Si divisible par 5 → "Buzz"
// - Si divisible par 3 ET 5 → "FizzBuzz"
// - Sinon → le nombre lui-même
// Retourne un array
function fizzBuzz(n) {
  // Your code here
  if (!n) return [];

  const arr = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) arr.push("FizzBuzz");
    else if (i % 3 === 0) arr.push("Fizz");
    else if (i % 5 === 0) arr.push("Buzz");
    else arr.push(i);
  }
  return arr;
}

console.log(fizzBuzz());
// [1,2,"Fizz",4,"Buzz","Fizz",7,8,"Fizz","Buzz",11,"Fizz",13,14,"FizzBuzz"]

// ====================

// PROBLEM 3: Palindrome Check
// Vérifie si une string est un palindrome (même chose à l'envers)
// Ignore les espaces, la ponctuation et la casse
// "racecar" → true
// "A man a plan a canal Panama" → true
// "hello" → false
function isPalindrome(str) {
  // Your code here
  const cleaned = str.toLowerCase().replace(/[^a-zA-Z]/g, "");
  const reversed = cleaned.split("").reverse().join("");

  return cleaned === reversed;
}

console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false

// ====================

// PROBLEM 4: Find Max Number
// Trouve le plus grand nombre dans un array
// [1, 5, 3, 9, 2] → 9
// [-1, -5, -3] → -1
function findMax(arr) {
  // Your code here
  return Math.max(...arr);
}

console.log(findMax([1, 5, 3, 9, 2])); // 9
console.log(findMax([-1, -5, -3])); // -1

// ====================

// PROBLEM 5: Count Vowels
// Compte le nombre de voyelles (a, e, i, o, u) dans une string
// Ignore la casse
// "hello" → 2
// "JavaScript" → 3
function countVowels(str) {
  // Your code here
  const vowels = new Set(["a", "e", "i", "o", "u"]);

  return str
    .toLowerCase()
    .split("")
    .filter((char) => vowels.has(char)).length;
}

console.log(countVowels("hello")); // 2
console.log(countVowels("JavaScript")); // 3
console.log(countVowels("rhythm")); // 0

// ====================

// PROBLEM 6: Sum of Array
// Calcule la somme de tous les nombres dans un array
// [1, 2, 3, 4, 5] → 15
// [10, -5, 3] → 8
function sumArray(arr) {
  // Your code here
  return arr.reduce((acc, sum) => acc + sum);
}

console.log(sumArray([1, 2, 3, 4, 5])); // 15
console.log(sumArray([10, -5, 3])); // 8

// ====================

// PROBLEM 7: Capitalize First Letter
// Met en majuscule la première lettre de chaque mot
// "hello world" → "Hello World"
// "javascript is awesome" → "Javascript Is Awesome"
function capitalizeWords(str) {
  // Your code here
  return str
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("hello world")); // "Hello World"
console.log(capitalizeWords("javascript is awesome")); // "Javascript Is Awesome"

// ====================

// PROBLEM 8: Remove Duplicates from Array
// Retourne un array sans doublons (garde l'ordre)
// [1, 2, 2, 3, 4, 4, 5] → [1, 2, 3, 4, 5]
// ["a", "b", "a", "c"] → ["a", "b", "c"]
function removeDuplicates(arr) {
  // Your code here
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]
console.log(removeDuplicates(["a", "b", "a", "c"])); // ["a", "b", "c"]

// ====================

// PROBLEM 9: Flatten Nested Array (1 level)
// Aplatit un array d'un niveau seulement
// [1, [2, 3], 4, [5]] → [1, 2, 3, 4, 5]
// [[1, 2], [3, 4]] → [1, 2, 3, 4]
function flattenArray(arr) {
  // Your code here
  return arr.flat();
}

console.log(flattenArray([1, [2, 3], 4, [5]])); // [1, 2, 3, 4, 5]
console.log(
  flattenArray([
    [1, 2],
    [3, 4],
  ])
); // [1, 2, 3, 4]

// ====================

// PROBLEM 10: Find Missing Number
// Un array contient les nombres de 1 à n, mais un nombre manque
// Trouve le nombre manquant
// [1, 2, 4, 5] → 3
// [3, 1, 4, 5, 6, 2, 8, 9] → 7
function findMissingNumber(arr) {
  // Your code here
  const nums = new Set(arr);
  const n = arr.length;

  for (let i = 1; i <= n; i++) {
    if (!nums.has(i)) return i;
  }

  return null;
}

console.log(findMissingNumber([1, 2, 4, 5])); // 3
console.log(findMissingNumber([1, 2, 3, 4, 5])); // 3
console.log(findMissingNumber([3, 1, 4, 5, 6, 2, 8, 9])); // 7

// ====================

// PROBLEM 11: Chunk Array
// Divise un array en sous-arrays de taille 'size'
// ([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]
// ([1, 2, 3, 4, 5, 6], 3) → [[1, 2, 3], [4, 5, 6]]
function chunkArray(arr, size) {
  // Your code here
  const chunk = [];
  for (let i = 0; i < arr.length; i + 2) {
    const subArray = arr.slice(i, size + 1);
    chunk.push(subArray);
  }

  return chunk;
}

console.log(chunkArray([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]
console.log(chunkArray([1, 2, 3, 4, 5, 6], 3)); // [[1, 2, 3], [4, 5, 6]]

// ====================

// PROBLEM 12: Object Keys to Array
// Convertit toutes les clés d'un objet en array
// {name: "John", age: 30, city: "NYC"} → ["name", "age", "city"]
function objectKeysToArray(obj) {
  // Your code here
  const keys = [];
  for (const key in obj) {
    keys.push(key);
  }

  return keys;
}

console.log(objectKeysToArray({ name: "John", age: 30, city: "NYC" }));
// ["name", "age", "city"]

// ====================

// PROBLEM 13: Filter Even Numbers
// Retourne seulement les nombres pairs
// [1, 2, 3, 4, 5, 6] → [2, 4, 6]
// [10, 15, 20, 25] → [10, 20]
function filterEven(arr) {
  // Your code here
  return arr.filter((n) => n % 2 === 0);
}

console.log(filterEven([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
console.log(filterEven([10, 15, 20, 25])); // [10, 20]

// ====================

// PROBLEM 14: Most Frequent Character
// Trouve le caractère qui apparaît le plus souvent dans une string
// "hello" → "l"
// "javascript" → "a"
function mostFrequentChar(str) {
  // Your code here
  const count = new Map();
  let maxFrequency = 0;
  let mostChar = "";

  for (const char of str) {
    count.set(char, (count.get(char) ?? 0) + 1);
  }

  for (const [char, frequency] of count) {
    if (frequency > maxFrequency) {
      maxFrequency = frequency;
      mostChar = char;
    }
  }

  return mostChar;
}

console.log(mostFrequentChar("hello")); // "l"
console.log(mostFrequentChar("javascript")); // "a"

// ====================

// PROBLEM 15: Valid Email Check
// Vérifie si une string est un email valide (basique)
// Doit contenir: un @, au moins un caractère avant @, un point après @
// "test@example.com" → true
// "invalid.email" → false
// "@example.com" → false
function isValidEmail(email) {
  // Your code here
  const regex = /[a-zA-z][@][a-zA-z][.][a-zA-z]/;
  return regex.test(email);
}

console.log(isValidEmail("test@example.com")); // true
console.log(isValidEmail("invalid.email")); // false
console.log(isValidEmail("@example.com")); // false

// ====================

// PROBLEM 16: Longest Word in String
// Trouve le mot le plus long dans une phrase
// "The quick brown fox" → "quick"
// "JavaScript is awesome" → "JavaScript"
function longestWord(sentence) {
  // Your code here
  const words = sentence.split(" ");
  let maxLength = 0;
  let maxWord = "";
  for (const word of words) {
    if (word.length > maxLength) {
      maxLength = word.length;
      maxWord = word;
    }
  }

  return maxWord;
}

console.log(longestWord("The quick brown fox")); // "quick"
console.log(longestWord("JavaScript is awesome")); // "JavaScript"

// ====================

// PROBLEM 17: Array Intersection
// Trouve les éléments communs à deux arrays
// [1, 2, 3], [2, 3, 4] → [2, 3]
// [1, 2, 3], [4, 5, 6] → []
function arrayIntersection(arr1, arr2) {
  // Your code here
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  const intesect = new Set();

  for (const num of arr1) {
    if (set1.has(num) && set2.has(num)) intesect.add(num);
  }

  // for(const num of arr2){
  //   if(set1.has(num) && set2.has(num)) intesect.add(num)
  // }

  return [...intesect];
}

console.log(arrayIntersection([1, 2, 3], [2, 3, 4])); // [2, 3]
console.log(arrayIntersection([1, 2, 3], [4, 5, 6])); // []

// ====================

// PROBLEM 18: Sum of Digits
// Calcule la somme de tous les chiffres dans un nombre
// 123 → 6 (1 + 2 + 3)
// 4567 → 22 (4 + 5 + 6 + 7)
function sumOfDigits(num) {
  // Your code here
  let sum = 0;
  for (; num > 0; num = Math.floor(num / 10)) {
    sum += num % 10;
  }
  // return [...num.toString()].map(Number).reduce((sum, num) => sum + num, 0);
  return sum
}

console.log(sumOfDigits(123)); // 6
console.log(sumOfDigits(4567)); // 22

// ====================

// PROBLEM 19: Rotate Array
// Fait tourner un array de k positions vers la droite
// ([1, 2, 3, 4, 5], 2) → [4, 5, 1, 2, 3]
// ([1, 2, 3], 1) → [3, 1, 2]
function rotateArray(arr, k) {
  // Your code here
  // const right = arr.slice(0,k+1)
  // const right = []
  // for(let i = arr.length - 1; i > k; i--){
  //   console.log("i = ",i);
    
  //   arr.pop()
  // }
  // console.log(arr);
  // console.log(right);

  lastKElements = arr.splice(-k)
  console.log(lastKElements);
  
}

console.log(rotateArray([1, 2, 3, 4, 5], 2)); // [4, 5, 1, 2, 3]
console.log(rotateArray([1, 2, 3], 1)); // [3, 1, 2]

// ====================

// PROBLEM 20: Title Case String
// Convertit une string en "Title Case" (première lettre de chaque mot en majuscule)
// mais garde les petits mots (a, an, the, of, in, etc.) en minuscule
// sauf s'ils sont le premier mot
// "the quick brown fox" → "The Quick Brown Fox"
function titleCase(str) {
  // Your code here
}

console.log(titleCase("the quick brown fox")); // "The Quick Brown Fox"
console.log(titleCase("a tale of two cities")); // "A Tale of Two Cities"

// ====================
// NOTES POUR TON TEST LUNDI:
// ====================

/*
STRATÉGIE CODERBYTE:

1. LIS BIEN LE PROBLÈME (2x!)
   - Exemples d'input/output
   - Edge cases mentionnés

2. PARLE À VOIX HAUTE (si c'est permis)
   - Explique ton raisonnement
   - Montre que tu penses méthodiquement

3. COMMENCE SIMPLE
   - Solution qui marche > solution optimale
   - Tu peux optimiser après

4. TESTE TON CODE
   - Vérifie avec les exemples donnés
   - Pense aux edge cases: [], "", 0, null

5. PATTERNS COMMUNS:
   ✅ Loops: for, for...of, forEach
   ✅ Array methods: .map(), .filter(), .reduce(), .find()
   ✅ String methods: .split(), .join(), .slice(), .toLowerCase()
   ✅ Set: pour duplicates
   ✅ Map: pour compter/grouper
   ✅ Object: pour stocker des données

6. TIME MANAGEMENT (90 min = 20 problèmes):
   - 3-4 min par problème facile
   - 5-7 min par problème moyen
   - Skip si tu bloques > 10 min, reviens après

7. ERREURS À ÉVITER:
   ❌ Oublier de return
   ❌ Modifier le bon array/string
   ❌ Off-by-one errors (indices)
   ❌ Oublier les edge cases

BONNE CHANCE LUNDI! 🚀
Tu vas crusher ce test! 💪
*/
