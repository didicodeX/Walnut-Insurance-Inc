// ## 🧩 **1. Vérifier un email (validation basique)**

// **Consigne :**
// Écris une fonction `isValidEmail(email)` qui vérifie si une string est un email valide.
// Critères :

// * doit contenir un `@`
// * au moins un caractère avant le `@`
// * au moins un `.` après le `@`

function isValidEmail(email) {
  // ton code ici
  const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;
  return emailPattern.test(email);
}

console.log(isValidEmail("test@example.com")); // true
console.log(isValidEmail("invalid.email")); // false
console.log(isValidEmail("@example.com")); // false

// ## 🧩 **2. Mettre la première lettre d’une phrase en majuscule**

// **Consigne :**
// Écris une fonction `capitalize(str)` qui retourne la même phrase avec la **première lettre en majuscule** et le reste inchangé.
// Si la chaîne est vide, retourne une chaîne vide.

function capitalize(str) {
  // ton code ici
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalize("bonjour")); // "Bonjour"
console.log(capitalize("javascript")); // "Javascript"

// ## 🧩 **3. Trouver le nombre le plus grand d’un tableau**

// **Consigne :**
// Écris une fonction `findMax(numbers)` qui retourne le **plus grand nombre** d’un tableau.
// Si le tableau est vide, retourne `null`.

function findMax(numbers) {
  // ton code ici
  if (!numbers.length) return null;
  return Math.max(...numbers);
}

console.log(findMax([1, 4, 2, 9, 5])); // 9
console.log(findMax([])); // null

// ## 🧩 **4. Compter les occurrences d’une lettre**

// **Consigne :**
// Écris une fonction `countLetter(str, letter)` qui compte combien de fois une lettre apparaît dans une chaîne (insensible à la casse).

function countLetter(str, letter) {
  // ton code ici
  const normalizedStr = str.toLowerCase();
  const normalizedLetter = letter.toLowerCase();
  let count = 0;
  for (const char of normalizedStr) {
    if (char === normalizedLetter) count++;
  }
  return count;

  // const count = new Map();
  // for (const char of normalizedStr) {
  //   count.set(char, (count.get(char) ?? 0) + 1);
  // }
  // return count.get(normalizedLetter);
}

console.log(countLetter("Banane", "a")); // 2
console.log(countLetter("Javascript", "j")); // 1

// ## 🧩 **5. Fusionner deux tableaux sans doublons**

// **Consigne :**
// Écris une fonction `mergeUnique(arr1, arr2)` qui retourne un nouveau tableau contenant tous les éléments des deux tableaux, **sans doublons**.

function mergeUnique(arr1, arr2) {
  // ton code ici
  return [...new Set([...arr1,...arr2])]
}

console.log(mergeUnique([1, 2, 3], [3, 4, 5])); // [1, 2, 3, 4, 5]
console.log(mergeUnique(["a", "b"], ["b", "c"])); // ["a", "b", "c"]
