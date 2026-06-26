# Arrays

An array is an ordered list of values. Think of it like a numbered shelf.

## Creating and accessing

```js
const fruits = ["apple", "banana", "cherry"];

fruits[0]  // "apple"   — index starts at 0
fruits[2]  // "cherry"
fruits.length  // 3

// Last element
fruits[fruits.length - 1]  // "cherry"
fruits.at(-1)              // "cherry" — cleaner modern way
```

## Modifying arrays

```js
fruits.push("mango");    // add to end → ["apple", "banana", "cherry", "mango"]
fruits.pop();            // remove from end → ["apple", "banana", "cherry"]
fruits.unshift("kiwi");  // add to start → ["kiwi", "apple", "banana", "cherry"]
fruits.shift();          // remove from start → ["apple", "banana", "cherry"]
```

## splice — insert or remove anywhere

```js
const arr = [1, 2, 3, 4, 5];
arr.splice(2, 1);       // remove 1 item at index 2 → [1, 2, 4, 5]
arr.splice(1, 0, 99);   // insert 99 at index 1, remove nothing → [1, 99, 2, 4, 5]
```

## Useful array methods

```js
fruits.includes("banana")   // true
fruits.indexOf("banana")    // 1
fruits.join(", ")           // "apple, banana, cherry"
fruits.reverse()            // reverses in place
fruits.slice(1, 3)          // returns a copy of items 1 and 2 (doesn't modify original)
```

## Try it yourself
1. Create an array of 5 of your favorite movies
2. Add one more to the end, remove the first one
3. Print them all joined with " | "
