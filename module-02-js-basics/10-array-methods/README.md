# Array Methods

These are some of the most useful tools in JavaScript. Learn these well — you'll use them every day.

## The Big Three (take a function as input)

```js
const numbers = [1, 2, 3, 4, 5];

// map — transform every element, returns a NEW array
numbers.map(n => n * 2);       // [2, 4, 6, 8, 10]

// filter — keep only elements that pass the test
numbers.filter(n => n % 2 === 0); // [2, 4]

// reduce — boil the array down to one value
numbers.reduce((sum, n) => sum + n, 0); // 15
//                           ↑ starting value
```

## Finding things

```js
const people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 17 },
  { name: "Carol", age: 30 },
];

people.find(p => p.age < 18);          // { name: "Bob", age: 17 }
people.findIndex(p => p.name === "Carol"); // 2
people.some(p => p.age < 18);          // true — at least one matches
people.every(p => p.age >= 18);        // false — not all match
```

## Sorting

```js
const words = ["banana", "apple", "cherry"];
words.sort(); // ["apple", "banana", "cherry"] — alphabetically

const nums = [10, 2, 30, 5];
nums.sort((a, b) => a - b); // [2, 5, 10, 30] — ascending
nums.sort((a, b) => b - a); // [30, 10, 5, 2] — descending
```

## flat + flatMap

```js
[[1, 2], [3, 4], [5]].flat(); // [1, 2, 3, 4, 5]
```

## Try it yourself
1. From a list of products with prices, get only the ones under €50 and return their names
2. Calculate the total price of all items in a shopping cart
