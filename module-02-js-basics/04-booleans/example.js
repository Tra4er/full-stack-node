// Comparisons
console.log(10 > 5);   // true
console.log(10 === 10); // true
console.log(10 !== 5);  // true
console.log("a" < "b"); // true — strings compare alphabetically

// Strict vs loose equality
console.log(5 == "5");  // true  (loose — converts string to number)
console.log(5 === "5"); // false (strict — different types)

// Logical operators
const hasTicket = true;
const isAdult = false;

console.log(hasTicket && isAdult); // false — needs both
console.log(hasTicket || isAdult); // true  — needs at least one
console.log(!hasTicket);           // false

// Falsy values
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean("hello"));   // true
console.log(Boolean(42));        // true
console.log(Boolean([]));        // true — empty array is truthy!

// Nullish coalescing
const username = null;
const displayName = username ?? "Guest";
console.log(displayName); // "Guest"

// Double NOT — quick truthy check
console.log(!!"hello"); // true
console.log(!!0);       // false
