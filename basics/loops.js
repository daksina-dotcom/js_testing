//Loops are used to iterate over a certain redundant step
//for loop
for(let i = 0;i <10;i++){
    console.log(i);
}
//Used to iterate over primitive data(Numbers,Strings, Arrays etc:-)
for(let j = 10;j > 0;j--){
    console.log(j);
}

//variable can be declared outside and used inside(But only "let" can be used to do so)
let i = 5;
for(i ;i <10;i++){
    console.log(i);
}

//For parsing a string
let s = "Aravind";
console.log("Using for loop to iterate over a string");
for(let i = 0;i < s.length;i++){
    console.log(s[i]);
}

//for...of loop can also be used with maps,strings,sets
console.log("Using for...of loop to iterate over an array")
let color;
const colors = ["Red", "Green", "Blue"];

for (color of colors) {
  console.log("Color: " + color);
}
// Output: Red, Green, Blue

//for...in loop (Best used on objects),can be used on arrays, but it returns array indices as strings
console.log("Using for...in loop to iterate over an object(key,value)")
const user = { name: "Ishaan", age: 25, city: "Delhi" };

for (const key in user) {
  console.log(key + ": " + user[key]);
}
// Output: 
// name: Ishaan
// age: 25
// city: Delhi

//Using for...in loop to iterate over Arrays(Not Recommended)
const fruits = ["Apple", "Banana", "Cherry"];

console.log("--- Iterating with for...in ---");

for (const index in fruits) {
  console.log(`Type of index: ${typeof index}`); // Output: string
  console.log(`Index: ${index} | Value: ${fruits[index]}`);
}

/* Output:
Type of index: string
Index: 0 | Value: Apple
Type of index: string
Index: 1 | Value: Banana
Type of index: string
Index: 2 | Value: Cherry
*/

//collection.forEach method (collection can be array,set,map)
console.log("Using forEach method to iterate over an array")
const numbers = [10, 20, 30];

numbers.forEach((num, index) => {
  console.log(`Index ${index} has value ${num}`);
});
// Output:
// Index 0 has value 10
// Index 1 has value 20
// Index 2 has value 30

const mySet = new Set([10, 20, 30]);

// Syntax: set.forEach((value, key) => { ... })
// In a Set, 'key' is the same as 'value' because Sets don't have keys/indexes.
mySet.forEach((val) => {
  console.log(`Value: ${val}`); 
});

/* Output:
Value: 10
Value: 20
Value: 30
*/

const myMap = new Map([
  ["id_101", "Ishaan"],
  ["id_102", "Alex"],
  ["id_103", "Sam"]
]);

// Syntax: map.forEach((value, key) => { ... })
myMap.forEach((value, key) => {
  console.log(`Key: ${key} | Value: ${value}`);
});

/* Output:
Key: id_101 | Value: Ishaan
Key: id_102 | Value: Alex
Key: id_103 | Value: Sam
*/

//Difference between while and do...while loops
let count = 10;

// This will NOT run because 10 is not < 5
while (count < 5) {//pre checked loop
  console.log("This will never be seen.");
  count++;
}

// This will run once, even though 10 is not < 5
do {
  console.log("I ran exactly once even though the condition is false!");
  count++;
} while (count < 5);//Post checked loop

const numerics = [1, 2, 3, 4, 5];

numerics.forEach(num => {
  if (num === 3) {
    //break; //SyntaxError:Illegal break statement and an error warning: Jump target cannot cross function boundary.
    return //Alternative to continue (Since forEach is a function and not technically a loop)
  }
  console.log(num);
});