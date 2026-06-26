# Numbers

JS has only one number type — no separate int/float like in some other languages.

## Key ideas

```js
// Basic math
10 + 3   // 13
10 - 3   // 7
10 * 3   // 30
10 / 3   // 3.333...
10 % 3   // 1  ← remainder (modulo) — very useful!
10 ** 2  // 100 ← exponent (10 squared)
```

## Increment / decrement

```js
let x = 5;
x++;  // x becomes 6
x--;  // x becomes 5 again
x += 10; // x becomes 15
x *= 2;  // x becomes 30
```

## Useful Math methods

```js
Math.round(4.6)   // 5
Math.floor(4.9)   // 4 — always rounds down
Math.ceil(4.1)    // 5 — always rounds up
Math.abs(-7)      // 7 — removes the minus
Math.max(1, 5, 3) // 5
Math.min(1, 5, 3) // 1
Math.random()     // random number between 0 and 1
```

## Watch out

```js
0.1 + 0.2  // 0.30000000000000004 — floating point weirdness
// Fix it: Math.round((0.1 + 0.2) * 10) / 10  → 0.3
```

## Try it yourself
1. Calculate how many days until your next birthday
2. Generate a random number between 1 and 100 (hint: `Math.floor(Math.random() * 100) + 1`)
