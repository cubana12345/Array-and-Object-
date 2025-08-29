// Step 1: Create an array of 10 different numbers
let numbers = [25, 60, 45, 80, 90, 55, 33, 70, 100, 20];

// Step 2: Calculate the average
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
let average = sum / numbers.length;

// Step 3: Use if, else if, and else
if (average > 70) {
  console.log("🌟 This is a high-performing array! Average:", average);
} else if (average >= 40 && average <= 70) {
  console.log("⚖️ This array is doing okay. Average:", average);
} else {
  console.log("🔻 This array needs improvement. Average:", average);
}
