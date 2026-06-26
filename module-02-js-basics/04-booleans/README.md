# Booleans

A boolean is simply `true` or `false`. Almost every decision in your code comes down to a boolean.

## Comparison operators → produce booleans

```js
5 > 3    // true
5 < 3    // false
5 >= 5   // true
5 <= 4   // false
5 === 5  // true  ← use this (strict equality — checks type too)
5 !== 3  // true  ← not equal
5 == "5" // true  ← DON'T use this (loose, converts types)
```

## Logical operators

```js
true && true   // true  (AND — both must be true)
true && false  // false
true || false  // true  (OR — at least one must be true)
false || false // false
!true          // false (NOT — flips it)
```

## Falsy values — things that behave like `false`

```js
false, 0, "", null, undefined, NaN
// Everything else is truthy
```

## Nullish coalescing (??) — useful shortcut

```js
const name = null;
const display = name ?? "Anonymous"; // "Anonymous" — use right side if left is null/undefined
```

## Try it yourself
1. What does `!!"hello"` evaluate to? (double NOT)
2. Is `0 == false` true or false? What about `0 === false`?
