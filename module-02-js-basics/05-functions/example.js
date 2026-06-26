// Function declaration
function square(n) {
  return n * n;
}
console.log(square(5)); // 25

// Arrow function — same thing, shorter
const cube = n => n * n * n;
console.log(cube(3)); // 27

// Multiple parameters + default value
const greet = (name = "stranger", greeting = "Hello") => {
  return `${greeting}, ${name}!`;
};
console.log(greet("Anna"));          // Hello, Anna!
console.log(greet("Maria", "Hey"));  // Hey, Maria!
console.log(greet());                // Hello, stranger!

// Function that returns a boolean
const isEven = n => n % 2 === 0;
console.log(isEven(4));  // true
console.log(isEven(7));  // false

// Celsius to Fahrenheit
const toFahrenheit = c => (c * 9) / 5 + 32;
console.log(toFahrenheit(0));   // 32
console.log(toFahrenheit(100)); // 212

// Functions can call other functions
const describeTemp = c => {
  const f = toFahrenheit(c);
  return `${c}°C is ${f}°F`;
};
console.log(describeTemp(37)); // 37°C is 98.6°F
