// for loop — classic
for (let i = 1; i <= 5; i++) {
  console.log(`Step ${i}`);
}

// Looping over an array with index
const fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(`${i}: ${fruits[i]}`);
}

// for...of — cleaner when you don't need the index
for (const fruit of fruits) {
  console.log(fruit.toUpperCase());
}

// while loop
let n = 1;
while (n < 100) {
  n *= 2;
}
console.log("First power of 2 over 100:", n); // 128

// for...in — object keys
const scores = { Alice: 92, Bob: 85, Carol: 78 };
for (const name in scores) {
  console.log(`${name}: ${scores[name]}`);
}

// break and continue
console.log("Even numbers under 10:");
for (let i = 0; i < 10; i++) {
  if (i % 2 !== 0) continue;
  console.log(i);
}

// Summing an array with a loop
const numbers = [10, 25, 8, 42, 15];
let sum = 0;
for (const num of numbers) {
  sum += num;
}
console.log("Sum:", sum);           // 100
console.log("Average:", sum / numbers.length); // 20
