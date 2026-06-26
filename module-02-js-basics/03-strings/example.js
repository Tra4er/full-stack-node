const language = "JavaScript";

// Length
console.log(language.length); // 10

// Case
console.log(language.toUpperCase()); // JAVASCRIPT
console.log(language.toLowerCase()); // javascript

// Searching
console.log(language.includes("Script")); // true
console.log(language.indexOf("S"));       // 4
console.log(language.startsWith("Java")); // true

// Slicing — slice(start, end) — end is NOT included
console.log(language.slice(0, 4));  // Java
console.log(language.slice(4));     // Script
console.log(language.slice(-6));    // Script — negative = count from end

// Replacing
console.log(language.replace("Java", "Type")); // TypeScript

// Splitting into an array
const csv = "apple,banana,cherry";
const fruits = csv.split(",");
console.log(fruits);         // ['apple', 'banana', 'cherry']
console.log(fruits.length);  // 3

// Trimming spaces
const messy = "   hello   ";
console.log(messy.trim());       // "hello"
console.log(messy.trimStart());  // "hello   "

// Padding
console.log("5".padStart(3, "0")); // "005"  ← useful for formatting numbers

// Template literal with expression
const a = 10;
const b = 20;
console.log(`${a} + ${b} = ${a + b}`); // 10 + 20 = 30
