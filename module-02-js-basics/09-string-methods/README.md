# String Methods & Iteration

Strings behave a lot like arrays — you can loop through them character by character.

## Iterating over a string

```js
const word = "hello";

// Characters by index
for (let i = 0; i < word.length; i++) {
  console.log(word[i]);
}

// for...of — cleaner
for (const char of word) {
  console.log(char);
}
```

## Handy methods recap + new ones

```js
const str = "  Hello, World!  ";

str.trim()                    // "Hello, World!"
str.split(", ")               // ["  Hello", "World!  "]
str.repeat(3)                 // "  Hello, World!    Hello, World!    Hello, World!  "
str.includes("World")         // true
str.replaceAll("l", "r")      // "  Herro, Worrd!  "

// Chaining methods
"  hello world  "
  .trim()
  .split(" ")
  .map(word => word[0].toUpperCase() + word.slice(1))
  .join(" ");
// → "Hello World"  (title case)
```

## Converting between string and array

```js
// String → Array of characters
const chars = [..."hello"]; // ['h', 'e', 'l', 'l', 'o']

// Array → String
chars.join(""); // "hello"
```

## Try it yourself
1. Count how many vowels are in a sentence
2. Write a function that reverses a string (hint: spread into array, reverse, join)
3. Check if a word is a palindrome ("racecar", "level")
