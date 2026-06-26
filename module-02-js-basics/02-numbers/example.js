// Basic arithmetic
console.log(10 + 3);   // 13
console.log(10 % 3);   // 1 (remainder)
console.log(2 ** 8);   // 256

// Shorthand assignment
let score = 100;
score += 50;
score -= 20;
score *= 2;
console.log("Score:", score); // 260

// Math object
console.log(Math.round(4.5));   // 5
console.log(Math.floor(4.9));   // 4
console.log(Math.ceil(4.1));    // 5
console.log(Math.abs(-42));     // 42
console.log(Math.max(3, 7, 1)); // 7

// Random number between 1 and 6 (like a dice roll)
const dice = Math.floor(Math.random() * 6) + 1;
console.log("Dice roll:", dice);

// Number <-> String conversion
const strNum = "42";
console.log(Number(strNum) + 8);  // 50
console.log(parseInt("100px"));   // 100 — ignores the "px"

// Checking for bad values
console.log(isNaN("hello"));  // true — Not a Number
console.log(isNaN(42));       // false
