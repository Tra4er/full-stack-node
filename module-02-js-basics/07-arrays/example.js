const colors = ["red", "green", "blue"];

// Access
console.log(colors[0]);            // red
console.log(colors.at(-1));        // blue — last item
console.log(colors.length);        // 3

// Modify
colors.push("purple");             // add to end
console.log(colors);               // ['red', 'green', 'blue', 'purple']

colors.pop();                      // remove from end
console.log(colors);               // ['red', 'green', 'blue']

colors.unshift("yellow");          // add to start
console.log(colors);               // ['yellow', 'red', 'green', 'blue']

colors.shift();                    // remove from start
console.log(colors);               // ['red', 'green', 'blue']

// slice — returns a new array, doesn't change original
const partial = colors.slice(0, 2);
console.log(partial);              // ['red', 'green']
console.log(colors);               // ['red', 'green', 'blue'] — unchanged

// splice — changes the original
const nums = [10, 20, 30, 40, 50];
const removed = nums.splice(1, 2); // remove 2 items starting at index 1
console.log(removed);              // [20, 30]
console.log(nums);                 // [10, 40, 50]

// Search
console.log(colors.includes("green")); // true
console.log(colors.indexOf("blue"));   // 2

// Join into a string
console.log(colors.join(" | ")); // red | green | blue

// Spread — copy an array
const copy = [...colors];
copy.push("pink");
console.log(colors); // ['red', 'green', 'blue'] — original unchanged
console.log(copy);   // ['red', 'green', 'blue', 'pink']

// Combine two arrays
const a = [1, 2, 3];
const b = [4, 5, 6];
const combined = [...a, ...b];
console.log(combined); // [1, 2, 3, 4, 5, 6]
