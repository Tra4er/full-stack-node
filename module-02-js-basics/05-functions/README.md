# Functions

A function is a reusable block of code. You define it once, call it many times.

## Three ways to write them

```js
// 1. Function declaration — can be called BEFORE it's defined
function greet(name) {
  return `Hello, ${name}!`;
}

// 2. Function expression — stored in a variable
const greet = function(name) {
  return `Hello, ${name}!`;
};

// 3. Arrow function — modern, shorter (use this most often)
const greet = (name) => `Hello, ${name}!`;
// If only one param, you can drop the parens:
const double = n => n * 2;
// If the body is multiple lines, you need {} and explicit return:
const add = (a, b) => {
  const result = a + b;
  return result;
};
```

## Parameters vs Arguments

```js
function add(a, b) {  // a, b are PARAMETERS (placeholders)
  return a + b;
}
add(3, 5);            // 3, 5 are ARGUMENTS (actual values)
```

## Default parameters

```js
function greet(name = "stranger") {
  return `Hi, ${name}!`;
}
greet();         // "Hi, stranger!"
greet("Anna");   // "Hi, Anna!"
```

## Try it yourself
1. Write a function that takes a temperature in Celsius and returns Fahrenheit (`C * 9/5 + 32`)
2. Write an arrow function that takes a name and returns it reversed
