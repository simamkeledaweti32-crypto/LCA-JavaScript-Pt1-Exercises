// Create a variable called score and give it a value between 0 and 100
let score = 85;

// Create a variable called passingGrade and set it to 60
const passingGrade = 60;

// Check if score is perfect (100) first
if (score === 100) {
    console.log("Perfect score!");
    console.log("Passed");
} 
// Check if score is greater than or equal to passingGrade
else if (score >= passingGrade) {
    console.log("Passed");
} 
// Else score is below passingGrade
else {
    console.log("Failed");
}
