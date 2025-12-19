//Control Flow of multiple IF's
let val = 4
if(val){
    if(val == 1){
        console.log(`The value is ${val}`);
    }
    if(val == 2){
        console.log(`The value is ${val}`);
    }
    else if(val < 1){
        console.log(`1 is greater than ${val}`);
    }
    if(val != 4){console.log("Not equal");}
    console.log("Came to the end of the main IF")
}
console.log("Outside of all IF's")

// ==========================================
// 1. THE IF STATEMENT
// Executes code only if the condition is TRUE.
// ==========================================
console.log("--- 1. If Statement ---");
let hour = 10;

if (hour < 12) {
  console.log("Good morning!"); // This will execute
}

// ==========================================
// 2. THE IF...ELSE STATEMENT
// Provides an alternative code block if the condition is FALSE.
// ==========================================
console.log("\n--- 2. If...Else Statement ---");
let isRaining = false;

if (isRaining) {
  console.log("Take an umbrella.");
} else {
  console.log("Enjoy the sunshine!"); // This will execute
}

// ==========================================
// 3. THE IF...ELSE IF...ELSE STATEMENT
// Tests multiple conditions in order.
// ==========================================
console.log("\n--- 3. If...Else If...Else Statement ---");
let time = 20;

if (time < 12) {
  console.log("Morning");
} else if (time < 17) {
  console.log("Afternoon");
} else if (time < 21) {
  console.log("Evening"); // This will execute
} else {
  console.log("Night");
}



// ==========================================
// 4. THE SWITCH STATEMENT
// Used for "exact match" comparisons against many options.
// ==========================================
console.log("\n--- 4. Switch Statement ---");
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday"; // Match found!
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown Day";
}
console.log("Today is:", dayName);



// ==========================================
// 5. THE TERNARY OPERATOR (? :)
// A shorthand way to write a simple if...else.
// Syntax: condition ? valueIfTrue : valueIfFalse
// ==========================================
console.log("\n--- 5. Ternary Operator ---");
let age = 19;
let canVote = (age >= 18) ? "Yes, you can vote!" : "No, too young.";

console.log(canVote); // Output: "Yes, you can vote!"

//Ternary can also contain nested elseif flow also
console.log("\n--- 6. Nested Ternary Operator ---");
let marks = 85;
let grade = (marks >= 90) ? 'A'
            : marks >=80 ? 'B'
            : 'C';
console.log("Grade",grade);


// ==========================================
// 7. COMPLEX CONDITIONALS (Using Logical Operators)
// Combining multiple checks in one statement.
// ==========================================
console.log("\n--- 7. Combined Logic ---");
let userRole = "admin";
let isAuthenticated = true;

if (userRole === "admin" && isAuthenticated) {
  console.log("Accessing Dashboard..."); // Executes only if BOTH are true
}