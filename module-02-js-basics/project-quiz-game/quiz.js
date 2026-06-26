// Quiz Game — Module 2 Project
// Run with: node quiz.js

const questions = [
  {
    question: "What does typeof null return in JavaScript?",
    options: ["A) null", "B) undefined", "C) object", "D) string"],
    answer: "C",
  },
  {
    question: "Which method adds an element to the END of an array?",
    options: ["A) shift()", "B) push()", "C) unshift()", "D) pop()"],
    answer: "B",
  },
  {
    question: "What is the result of 2 ** 10?",
    options: ["A) 20", "B) 100", "C) 512", "D) 1024"],
    answer: "D",
  },
  {
    question: "Which operator checks value AND type?",
    options: ["A) ==", "B) =", "C) ===", "D) !="],
    answer: "C",
  },
  {
    question: "What does [1, 2, 3].filter(n => n > 1) return?",
    options: ["A) [1]", "B) [2, 3]", "C) [1, 2]", "D) true"],
    answer: "B",
  },
  {
    question: "What is the value of: 'hello'.slice(1, 3)?",
    options: ["A) 'hel'", "B) 'el'", "C) 'ell'", "D) 'he'"],
    answer: "B",
  },
  {
    question: "Which loop is best for iterating over an array?",
    options: ["A) while", "B) for...in", "C) for...of", "D) do...while"],
    answer: "C",
  },
];

// Simulate answers (in a real app you'd get these from user input)
const userAnswers = ["C", "B", "D", "C", "B", "B", "C"];

function checkAnswer(question, userAnswer) {
  return userAnswer === question.answer;
}

function getGrade(score, total) {
  const percent = (score / total) * 100;
  if (percent >= 90) return "A";
  if (percent >= 75) return "B";
  if (percent >= 60) return "C";
  if (percent >= 40) return "D";
  return "F";
}

function printResult(score, total) {
  const grade = getGrade(score, total);
  const percent = Math.round((score / total) * 100);
  console.log("\n" + "=".repeat(40));
  console.log(`  RESULTS`);
  console.log("=".repeat(40));
  console.log(`  Score:   ${score} / ${total}`);
  console.log(`  Grade:   ${grade}  (${percent}%)`);

  if (grade === "A") console.log("  Excellent! You nailed it!");
  else if (grade === "B") console.log("  Great job! Almost perfect.");
  else if (grade === "C") console.log("  Not bad! Review the wrong ones.");
  else console.log("  Keep practicing — you've got this!");

  console.log("=".repeat(40));
}

// Run the quiz
console.log("JAVASCRIPT BASICS QUIZ");
console.log("=".repeat(40));

let correctCount = 0;

questions.forEach((q, index) => {
  const userAnswer = userAnswers[index];
  const isCorrect = checkAnswer(q, userAnswer);

  if (isCorrect) correctCount++;

  console.log(`\nQ${index + 1}: ${q.question}`);
  q.options.forEach(opt => console.log(`   ${opt}`));
  console.log(`Your answer: ${userAnswer}  |  Correct: ${q.answer}  |  ${isCorrect ? "✓ Correct" : "✗ Wrong"}`);
});

printResult(correctCount, questions.length);
