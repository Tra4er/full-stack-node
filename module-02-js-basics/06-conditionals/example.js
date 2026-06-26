// Basic if / else if / else
function getGrade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  else return "F";
}

console.log(getGrade(95)); // A
console.log(getGrade(73)); // C
console.log(getGrade(50)); // F

// Ternary operator
const score = 85;
const passed = score >= 60 ? "Passed" : "Failed";
console.log(passed); // Passed

// Nested ternary (use sparingly — can get hard to read)
const n = -5;
const sign = n > 0 ? "positive" : n < 0 ? "negative" : "zero";
console.log(sign); // negative

// Switch statement
const season = "winter";

switch (season) {
  case "spring":
    console.log("Flowers blooming");
    break;
  case "summer":
    console.log("Beach time!");
    break;
  case "autumn":
    console.log("Leaves falling");
    break;
  case "winter":
    console.log("Hot chocolate weather");
    break;
  default:
    console.log("Unknown season");
}

// Short-circuit tricks
const username = "";
const displayName = username || "Guest";
console.log(displayName); // "Guest"

const isLoggedIn = true;
isLoggedIn && console.log("Dashboard loaded"); // prints
