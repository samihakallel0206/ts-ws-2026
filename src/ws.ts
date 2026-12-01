// =============================================
// 1. TYPES DE BASE
// =============================================

// -- On annote le type après le nom : nom: type
// let firstName: string = "Samir";
// let age: number = 40;
// let hire: boolean = true;
// let all: any = "test de any"; // cas particulier — accepte tout type

// console.log(firstName); // que va afficher la console ?
// firstName = 100;
// console.log(firstName); // que va afficher la console ?
// all = true; // TS accepte-t-il ce changement de type ? pourquoi ?
// hire = "test"; // et ici ? regarde le soulignement rouge dans l'éditeur
// console.log(hire); // le JS est-il quand même généré ? que s'affiche-t-il ?

// =============================================
// 2. UNION TYPES
// =============================================

// -- Une variable peut accepter plusieurs types avec |
// let b: string | number;
// b = 5.2; // accepté ?
// b = "hello"; // accepté ?
// b = false; // accepté ?

// =============================================
// 3. ARRAYS
// =============================================

// -- type[] : tableau dont tous les éléments ont ce type
// let arrayOne: number[] = [1, 2, 3, 4, 5];
// let arrayTwo: string[] = ["a", "b", "c"];
// // -- (A | B)[] : tableau qui mélange plusieurs types
// let arrayThree: (string | number)[] = [1, 2, 3, "h", "t", "l"];
// let arrayFour: (string | number | number[])[] = [1, 2, "h", [7, 8, 3]];
// // que se passe-t-il si on ajoute true dans arrayThree ?

// let fruits: string[] = ["apple", "orange", "banana", "ananas"];
// for (let i = 0; i < fruits.length; i++) {
// //   console.log(fruits[i].join()); // que va afficher la console ?
// }
// pourquoi TS propose .repeat() en autocomplétion sur fruits[i] ?

// =============================================
// 4. FONCTIONS
// =============================================

// -- Fonction classique : on type les paramètres ET le retour
// function add(n1: number, n2: number): number {
//   return n1 + n2;
// }
// console.log(add("abc", 20)); // erreur TS ? et que donnerait ce code en JS pur ?

// -- Paramètres par défaut (= valeur) et optionnels (?)
// function displayData(
//   name: string = "Imen",
//   age: number = 18,
//   country?: string,
// ): string {
//   return `${name}, ${age},
//     ${country ?? "non précisé"}
//     `;
// }
// console.log(displayData("Ali", 40, "Tunisia")); // que va afficher la console ?
// console.log(displayData(undefined, 10, "Tunisia")); // utilise la valeur par défaut
// // pourquoi est-on obligé d'écrire undefined pour name ?
// console.log(displayData("Ali", undefined, "Alger")); // country optionnel → que s'affiche-t-il ?

// -- Rest parameters : ...nums regroupe tous les arguments dans un tableau
// function addAll(...nums: number[]): number {
//   let result = 0;
//   for (let i = 0; i < nums.length; i++) {
//     result += nums[i]!;
//   }
//   return result;
// }
// console.log(addAll(10, 20, 30, 100, false)); // erreur TS ? et quel résultat dans la console ?

// -- Arrow function : même typage, syntaxe plus courte
// const addArrow = (num1: number, num2: number): number => num1 + num2;
// console.log(addArrow(52, "8")); // que va afficher la console ?

// =============================================
// 5. TUPLES
// =============================================

// // -- Tuple : tableau de taille et d'ordre de types FIXES
// let article: [number, string, boolean] = [11, "Title", false];
// // que se passe-t-il si on inverse l'ordre : ["Title", 11, false] ?
// // article.push(100); // TS bloque-t-il le push ?
// // console.log(article); // que va afficher la console ?

// // -- Tuple readonly (push interdit)
// // let articleReadonly: readonly [number, string, boolean] = [11, "Title", false];

// // articleReadonly.push(100); // et maintenant ?
// // console.log(articleReadonly);

// // -- Destructuration : chaque variable prend le type de sa position
// const [id, title, published] = article;
// console.log(id, published); // que va afficher la console ?

// =============================================
// 6. VOID & NEVER
// =============================================

// -- void : la fonction ne retourne rien d'utile
// function logging(msg: string): void {
//   console.log(msg);
// }
// const r = logging("Hello");
// console.log(r); // que vaut r ?

// function bad(): void {
//   return 5;
// } // peut-on retourner une valeur avec void ?
// console.log(bad());
// -- never : la fonction ne se termine jamais (exception ou boucle infinie)
// const fail = (msg: string): never => {
//   throw new Error(msg);
// };
// try {
//   fail("Oups !");
// } catch (e) {
//   console.log((e as Error).message); // que va afficher la console ?
// }
// // que se passerait-il sans le try/catch pour le code qui suit ?

// function neverBad(): never {
//   console.log("fin");
// } // pourquoi TS refuse-t-il ce never ?
// // neverBad();
// // NE PAS APPELER : boucle infinie, l'onglet du navigateur se fige
// function always(name: string): never {
//   while (true) {
//     console.log(name);
//   }
// }
// always("Anis");

// =============================================
// 7. ENUMS
// =============================================

// -- enum : un ensemble de constantes nommées
enum Level {
  Kids = 15,
  Easy = 9,
  Medium = 6,
  Hard = 3,
}

let lvl: string = "Hard";
if (lvl === "Hard") {
  //   console.log(`Level: ${lvl}, seconds: ${Level.Easy}`); // que va afficher la console ?
  console.log(`Level: ${lvl}, seconds: ${Level.Hard}`); // que va afficher la console ?
}
// que vaut Level.Hard ? et Level.Expert ?

// =============================================
// 8. OBJETS (inline type + nested + optional)
// =============================================

// -- On décrit la forme de l'objet directement après le nom
// let myObject: {
//     userName: string;
//     id: number;
//     hire?: boolean; // propriété optionnelle
//     skills: {      // objet imbriqué
//         one: string;
//         two: string;
//     };
// } = {
//     userName: "Salem",
//     id: 10,
//     hire:true,
//     skills: {
//         one: "HTML",
//         two: "CSS",
//     },
// };
// que se passe-t-il si on supprime hire ? et si on supprime id ?

// myObject.userName = "Ali";
// myObject.id = 200;
// console.log(myObject.userName);   // que va afficher la console ?
// console.log(myObject.skills.one); // que va afficher la console ?
// et si on écrit myObject.id = "200" ?

// =============================================
// 9. INTERFACE & TYPE ALIAS
// =============================================

// -- interface : un "contrat" réutilisable pour la forme d'un objet
// interface User {
//     id: number;
//     userName: string;
//     country: string;

// }

// let user: User = {
//     id: 100,
//     userName: "Anis",
//     country: "Tunisie",

// };
// que se passe-t-il si on oublie country ? et si on ajoute age: 30 ?

// -- type : même rôle pour un objet, avec un alias réutilisable
// type Point = {
//     x: number;
//     y: string;
// };
// let moi: Point = { x: 20, y: "abc" };

// -- Type littéral (union de valeurs)
// type Genre = "Homme" | "Femme";
// let person: Genre = "Homme";
// peut-on écrire person = "Autre" ?
