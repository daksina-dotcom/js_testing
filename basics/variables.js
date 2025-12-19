//We can declare many variables in one statement
let name = "Dev",age = 22,place = 'India';

//Can also be declared in multi lines,but by using the same keyword(let)
let Name = "Dev",
Age = 22,
Place = 'India';

//A variable in a block scope can't be used outside the scope, and can only used within it
let X = 5;

{
    let X = 10;
    console.log("Inner",X);
}

console.log("Outer",X);

// String
let color = "Yellow";
let lastName = "Johnson";

// Number
let length = 16;
let weight = 7.5;

// BigInt is used for numbers above limit: 9,005,199,254,740,991
let _x = 1234567890123456789012345n;//n at the end denotes that it is of type bigint
let _y = BigInt(1234567890123456789012345)

// Boolean
let $x = true;
let $y = false;

// Object
const person = {firstName:"John", lastName:"Doe"};

// Array object
const cars = ["Saab", "Volvo", "BMW"];

// Date object
const date = new Date("2022-03-25");

// Undefined
let undef1;
let undef2;

// Null
let c = null;
let d = null;

// Symbol
const x = Symbol();
const y = Symbol();


//Symbol() creates a new and unique variable,they can be used to preserve important metadata from being accessed
const user = {
  name: "Ishaan",
  age: 25
};

// Create a Symbol for an internal ID
const INTERNAL_ID = Symbol("id");

// Add the Symbol property to the object
user[INTERNAL_ID] = "UID-9901-X";

// 1. Standard keys don't see it
console.log("Object Keys:", Object.keys(user)); // ["name", "age"]

// 2. Loops don't see it
console.log("Looping through keys:");
for (let key in user) {
  console.log(key); // only "name" and "age"
}

// 3. JSON conversion ignores it
console.log("JSON Output:", JSON.stringify(user)); // {"name":"Ishaan","age":25}

// 4. BUT, you can still access it directly if you have the Symbol reference
console.log("Direct Access:", user[INTERNAL_ID]); // "UID-9901-X"