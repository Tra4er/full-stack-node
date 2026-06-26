// Count vowels in a string
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (const char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}
console.log(countVowels("JavaScript")); // 3

// Reverse a string
const reverse = str => [...str].reverse().join("");
console.log(reverse("hello")); // "olleh"

// Palindrome check
const isPalindrome = str => {
  const clean = str.toLowerCase().replace(/[^a-z]/g, "");
  return clean === reverse(clean);
};
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello"));   // false
console.log(isPalindrome("A man a plan a canal Panama")); // true

// Title case (capitalize first letter of each word)
const titleCase = str =>
  str
    .trim()
    .toLowerCase()
    .split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");

console.log(titleCase("hello world from javascript")); // Hello World From Javascript

// Count occurrences of a character
function countChar(str, char) {
  let count = 0;
  for (const c of str) {
    if (c === char) count++;
  }
  return count;
}
console.log(countChar("mississippi", "s")); // 4

// replaceAll
const sentence = "I like cats. Cats are cute. I love cats.";
console.log(sentence.replaceAll("cats", "dogs"));
// I like dogs. Cats are cute. I love dogs.
// Note: replaceAll is case-sensitive — "Cats" stays

// Pad numbers for display
for (let i = 1; i <= 12; i++) {
  console.log(String(i).padStart(2, "0")); // 01, 02, ..., 12
}
