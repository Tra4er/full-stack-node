const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map — double every number
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

// filter — keep only even numbers
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // [2, 4, 6, 8, 10]

// reduce — sum all numbers
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum); // 55

// Chaining — filter then map
const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * n);
console.log(result); // [4, 16, 36, 64, 100]

// Working with objects
const products = [
  { name: "Laptop", price: 999 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 75 },
  { name: "Headphones", price: 45 },
  { name: "Monitor", price: 350 },
];

// Get names of products under €100
const cheap = products
  .filter(p => p.price < 100)
  .map(p => p.name);
console.log(cheap); // ['Mouse', 'Keyboard', 'Headphones']

// Total price of all products
const total = products.reduce((sum, p) => sum + p.price, 0);
console.log("Total:", total); // 1494

// find — first match
const found = products.find(p => p.price > 200);
console.log("First expensive:", found.name); // Laptop

// some / every
console.log(products.some(p => p.price > 900));   // true
console.log(products.every(p => p.price > 10));   // true
console.log(products.every(p => p.price < 100));  // false

// sort by price (ascending)
const sorted = [...products].sort((a, b) => a.price - b.price);
sorted.forEach(p => console.log(`${p.name}: €${p.price}`));
