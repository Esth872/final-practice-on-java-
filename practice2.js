// Enter a student's score from 1 to 50
let score = 42;

if (score < 1 || score > 50) {
  console.log("Invalid score. Enter a number from 1 to 50.");
} else {
  let grade;

  if (score >= 45) {
    grade = "A";
  } else if (score >= 40) {
    grade = "B";
  } else if (score >= 35) {
    grade = "C";
  } else if (score >= 30) {
    grade = "D";
  } else {
    grade = "F";
  }

  console.log(`Score: ${score}/50`);
  console.log(`Grade: ${grade}`);
}
