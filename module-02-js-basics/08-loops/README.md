# Loops

Loops repeat code. Instead of writing the same thing 10 times, you write it once inside a loop.

## for loop — when you know how many times

```js
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}
//  ↑ start  ↑ condition  ↑ step
```

## while loop — when you don't know how many times

```js
let count = 0;
while (count < 3) {
  console.log(count);
  count++;
}
// Careful: if the condition never becomes false, it loops forever!
```

## for...of — looping over arrays (use this most)

```js
const names = ["Alice", "Bob", "Carol"];
for (const name of names) {
  console.log(name);
}
```

## for...in — looping over object keys

```js
const person = { name: "Anna", age: 20 };
for (const key in person) {
  console.log(key, person[key]);
}
// name Anna
// age 20
```

## break and continue

```js
for (let i = 0; i < 10; i++) {
  if (i === 3) continue; // skip 3
  if (i === 6) break;    // stop at 6
  console.log(i);        // 0, 1, 2, 4, 5
}
```

## Try it yourself
1. Loop through an array of numbers and print only the even ones
2. Use a while loop to find the first number greater than 100 that's divisible by 7
