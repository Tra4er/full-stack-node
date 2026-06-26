# Introduction to JavaScript

JavaScript is the language that makes web pages interactive. HTML is the structure, CSS is the style, JS is the behavior.

## Key ideas

- JS runs in the browser AND on your computer (via Node.js)
- Every instruction ends with `;` (optional, but good habit)
- `console.log()` prints things — your best debugging friend

## The basics at a glance

```js
// This is a comment — JS ignores it
console.log("Hello!"); // prints: Hello!

// Variables — three ways to declare
let name = "Anna";       // can change later
const age = 20;          // cannot change
var old = "avoid this";  // old way, avoid it

// Data types
let text = "hello";      // string
let number = 42;         // number
let isTrue = true;       // boolean
let nothing = null;      // intentionally empty
let missing;             // undefined (not set yet)
```

## Try it yourself
1. Run `node example.js` and see the output
2. Change the name and age and run again
3. Add your own `console.log()` with something funny
