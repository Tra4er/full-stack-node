# Conditionals

Conditionals let your code make decisions: "if this is true, do that."

## if / else if / else

```js
const age = 17;

if (age >= 18) {
  console.log("Can vote");
} else if (age >= 16) {
  console.log("Almost there!");
} else {
  console.log("Too young");
}
// prints: "Almost there!"
```

## Ternary operator — one-liner if/else

```js
const status = age >= 18 ? "adult" : "minor";
// read as: condition ? "if true" : "if false"
```

## Switch — when you have many cases

```js
const day = "Monday";

switch (day) {
  case "Monday":
  case "Tuesday":
    console.log("Start of week");
    break;
  case "Friday":
    console.log("TGIF!");
    break;
  default:
    console.log("Midweek");
}
```

## Short-circuit evaluation — clever tricks

```js
const name = "";
const display = name || "Anonymous"; // if name is falsy, use "Anonymous"

const user = { isAdmin: true };
user.isAdmin && console.log("Welcome, admin"); // only runs if isAdmin is true
```

## Try it yourself
1. Write a function `getGrade(score)` that returns "A", "B", "C", "D", or "F"
2. Use a ternary to check if a number is positive, negative, or zero
