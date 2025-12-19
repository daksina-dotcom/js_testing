// ==========================================
// 1. ARITHMETIC OPERATORS
// ==========================================
console.log("--- Arithmetic Operators ---");

let a = 10;
let b = 3;

console.log("Addition (10 + 3):", a + b);          // Output: 13
console.log("Subtraction (10 - 3):", a - b);       // Output: 7
console.log("Multiplication (10 * 3):", a * b);    // Output: 30
console.log("Division (10 / 3):", a / b);          // Output: 3.333...
console.log("Exponentiation (2 ** 3):", 2 ** 3);   // Output: 8
console.log("Modulus (Remainder) (10 % 3):", a % b); // Output: 1

let count = 5;
count++; 
console.log("Increment (5++):", count);            // Output: 6
count--;
console.log("Decrement (6--):", count);            // Output: 5


// ==========================================
// 2. ASSIGNMENT OPERATORS
// ==========================================
console.log("\n--- Assignment Operators ---");

let x = 10;
x += 5;  // x = x + 5
console.log("Addition Assignment (10 += 5):", x);  // Output: 15

x -= 3;  // x = x - 3
console.log("Subtraction Assignment (15 -= 3):", x); // Output: 12

x *= 2;  // x = x * 2
console.log("Multiplication Assignment (12 *= 2):", x); // Output: 24


// ==========================================
// 3. COMPARISON OPERATORS
// ==========================================
console.log("\n--- Comparison Operators ---");

let val = 5;

// Loose vs Strict
console.log("Loose Equality (5 == '5'):", val == "5");   // Output: true (values match)
console.log("Strict Equality (5 === '5'):", val === "5"); // Output: false (types differ)

console.log("Not Equal (5 != 8):", val != 8);           // Output: true
console.log("Greater Than (5 > 10):", val > 10);        // Output: false
console.log("Less or Equal (5 <= 5):", val <= 5);       // Output: true


// ==========================================
// 4. LOGICAL OPERATORS
// ==========================================
console.log("\n--- Logical Operators ---");

let isAdult = true;
let hasTicket = false;

// Logical AND (Both must be true)
console.log("AND (true && false):", isAdult && hasTicket); // Output: false

// Logical OR (At least one must be true)
console.log("OR (true || false):", isAdult || hasTicket);  // Output: true

// Logical NOT (Opposite)
console.log("NOT (!true):", !isAdult);                     // Output: false


// ==========================================
// 5. STRING OPERATORS
// ==========================================
console.log("\n--- String Operators ---");

let firstName = "John";
let lastName = "Doe";

// Concatenation
console.log("Full Name:", firstName + " " + lastName);     // Output: "John Doe"

// Adding Number and String
console.log("String + Number:", "Result: " + 5 + 5);       // Output: "Result: 55" (Coerced to string)
console.log("Number + String:", 5 + 5 + " is the result"); // Output: "10 is the result" (Math happens first)

//Special Operators
//??(Nullish coalescing) returns the right side value only if the left side value is "null" or "undefined"
let userName = null;
let displayName = userName ?? 'Guest User';
console.log('\n',displayName);

let username = null;
let displayname = userName || 'Guest User';
console.log('\n Using Or ',displayname);
username = "Admin User";
console.log('\n Using Or after assingment ',username || 'Guest User');

userName = "Alexander";
let newName = userName ?? 'Guest User';
console.log('\n',newName,'\n');

//?.(Optional Chaining) is used to safely retrieve the child element's value even if the parent element is undefined or null
const user = { profile: { name: "Alex" } };

console.log(user.profile?.name); // Output: "Alex"
console.log(user.profile?.city); // Output: undefined (doesn't crash the code!)

//typeof vs instanceof
let fruits = ["Apple", "Banana"];
let today = new Date();

// typeof isn't very helpful here,in case of arrays, and objects and dates, it simply ouputs a generic type "object"
console.log(typeof fruits); // "object"
console.log(typeof today);  // "object"

// instanceof gives us the specific truth,the specific type can be inferred
console.log(fruits instanceof Array);  // true
console.log(today instanceof Date);    // true
console.log(fruits instanceof Object); // true (Arrays are also Objects)