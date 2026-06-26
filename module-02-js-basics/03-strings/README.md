# Strings

A string is any text wrapped in quotes. You can use `'single'`, `"double"`, or `` `backticks` ``.

## Key ideas

```js
const first = "Anna";
const last = 'Smith';

// Concatenation (old way)
console.log("Hello, " + first + " " + last);

// Template literals (modern way — use this)
console.log(`Hello, ${first} ${last}`);

// Multi-line string
const poem = `Roses are red,
Violets are blue,
JS is fun,
And so are you.`;
```

## Useful properties & methods

```js
const word = "JavaScript";

word.length         // 10
word.toUpperCase()  // "JAVASCRIPT"
word.toLowerCase()  // "javascript"
word.includes("Script")  // true
word.startsWith("Java")  // true
word.endsWith("pt")      // true
word[0]             // "J" — access by index (starts at 0)
word.indexOf("S")   // 4 — position of first match
word.slice(0, 4)    // "Java" — cut a piece out
word.replace("Java", "Type")  // "TypeScript"
word.trim()         // removes spaces from start/end
```

## Try it yourself
1. Make a variable with your full name and print just the first letter
2. Check if your name includes the letter "a"
3. Print your name in ALL CAPS
