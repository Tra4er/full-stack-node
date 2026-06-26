// Run this with: node example.js

let name = "Anna";
const birthYear = 2000;
let isStudent = true;

console.log("Name:", name);
console.log("Birth year:", birthYear);
console.log("Is a student:", isStudent);

// typeof tells you what type a value is
console.log(typeof name);       // string
console.log(typeof birthYear);  // number
console.log(typeof isStudent);  // boolean
console.log(typeof null);       // quirk: says "object" — that's a famous JS bug

// Template literals — cleaner way to build strings
const greeting = `Hi, my name is ${name} and I was born in ${birthYear}.`;
console.log(greeting);
