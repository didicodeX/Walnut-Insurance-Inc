// ===============================
// 🧩 TEST TECHNIQUE JAVASCRIPT – NIVEAU 2
// ===============================
//
// Thèmes :
// - Manipulation d'objets et tableaux
// - Fonctions réutilisables
// - Promesses (async/await)
// - Tri et filtrage
// - Logique algorithmique
//
// Conseils :
// 💡 Lis toujours bien la consigne avant de coder.
// 💡 Essaie de garder ton code propre et lisible.
// 💡 N’hésite pas à tester plusieurs cas limites.
//
// ===============================

// ## 🧩 1. Filtrer et trier des utilisateurs
// -----------------------------------------
// Écris une fonction `getActiveUsers(users)` qui :
// - reçoit un tableau d'objets { name, isActive, age }
// - garde uniquement les utilisateurs actifs (isActive === true)
// - les trie par âge croissant
// - retourne un nouveau tableau
//
// Exemple :
// [
//   { name: "Alice", isActive: true, age: 25 },
//   { name: "Bob", isActive: false, age: 30 },
//   { name: "Charlie", isActive: true, age: 22 }
// ]
// => [
//   { name: "Charlie", isActive: true, age: 22 },
//   { name: "Alice", isActive: true, age: 25 }
// ]

function getActiveUsers(users) {
  // ton code ici
  return users.filter((user) => user.isActive).sort((a, b) => a.age - b.age);
}

console.log("Exercice 1 ✅");
console.log(
  getActiveUsers([
    { name: "Alice", isActive: true, age: 25 },
    { name: "Bob", isActive: false, age: 30 },
    { name: "Charlie", isActive: true, age: 22 },
  ])
);
// Attendu: [{name:"Charlie",...}, {name:"Alice",...}]

// ## 🧩 2. Trouver un élément spécifique
// --------------------------------------
// Écris une fonction `findUserByName(users, name)` qui :
// - reçoit un tableau d'utilisateurs (même structure que plus haut)
// - retourne l’objet utilisateur correspondant au nom donné
// - si aucun utilisateur ne correspond, retourne `null`

function findUserByName(users, name) {
  // ton code ici
  for(const user of users){
    if(user.name === name) return user
  }
  return null;
}

console.log("Exercice 2 ✅");
console.log(
  findUserByName(
    [
      { name: "Alice", isActive: true, age: 25 },
      { name: "Bob", isActive: false, age: 30 },
    ],
    "Bob"
  )
);
// Attendu: { name: "Bob", isActive: false, age: 30 }

// ## 🧩 3. Promesse – Simulation de chargement de données
// ------------------------------------------------------
// Écris une fonction asynchrone `fetchData()` qui :
// - retourne une promesse qui se résout après 2 secondes
// - avec la valeur : { status: "success", data: [1, 2, 3] }
//
// 💡 Utilise `setTimeout` et `Promise`.

async function fetchData() {
  // ton code ici
  return new Promise(resolve => setTimeout(() => {
    resolve({ status: "success", data: [1, 2, 3] })
  }, 2000))
}

console.log("Exercice 3 ✅");
fetchData().then(console.log);
// Attendu après 2s: { status: "success", data: [1, 2, 3] }

// ## 🧩 4. Extraire des propriétés d’objets
// -----------------------------------------
// Écris une fonction `pluck(array, key)` qui :
// - reçoit un tableau d’objets et une clé
// - retourne un nouveau tableau contenant uniquement les valeurs de cette clé
//
// Exemple :
// pluck([{name: "A"}, {name: "B"}], "name") → ["A", "B"]

function pluck(array, key) {
  // ton code ici
  return array.map(item => item[key]);
}

console.log("Exercice 4 ✅");
console.log(pluck([{ name: "Alice" }, { name: "Bob" }], "name"));
// Attendu: ["Alice", "Bob"]

// ## 🧩 5. Combiner plusieurs fonctions
// -------------------------------------
// Écris une fonction `getAverageAgeOfActiveUsers(users)` qui :
// - réutilise `getActiveUsers()` du premier exercice
// - calcule la moyenne d’âge des utilisateurs actifs
// - retourne le résultat (nombre arrondi à 1 décimale)
//
// Exemple :
// [
//   { name: "Alice", isActive: true, age: 25 },
//   { name: "Bob", isActive: false, age: 30 },
//   { name: "Charlie", isActive: true, age: 22 }
// ]
// => 23.5

function getAverageAgeOfActiveUsers(users) {
  const activeUsers = getActiveUsers(users);
  if (activeUsers.length === 0) return 0;
  const totalAges = activeUsers.map(u => u.age).reduce((sum, age) => sum + age, 0);
  return +(totalAges / activeUsers.length).toFixed(1);
}

console.log("Exercice 5 ✅");
console.log(
  getAverageAgeOfActiveUsers([
    { name: "Alice", isActive: true, age: 25 },
    { name: "Bob", isActive: false, age: 30 },
    { name: "Charlie", isActive: true, age: 22 },
  ])
);
// Attendu: 23.5

// ===============================
// 🎯 Fin du test technique
// ===============================
//
// Bonus (facultatif) :
// - Gère les cas vides dans chaque fonction.
// - Ajoute des vérifications de type (ex: si users n’est pas un tableau).
// - Écris une version optimisée ou fonctionnelle (avec .map, .filter, .reduce).
//
// ===============================
