//Before Declaration
console.log("--- Function Declaration (Full Hoist) ---");
functionDeclarationExample();

console.log("\n--- var Variable Hoisting ---");
console.log(`Before assignment: ${varVariable}`); 

console.log("\nAccessing let/const here would cause a ReferenceError");
//console.log(letVariable); 
//console.log(constVariable);

console.log("\n --- var Function Expression (Partial Hoist) ---");
console.log(varFunction);

console.log("\nCalling const arrow function here would cause a ReferenceError");
//console.log(constArrow(42));

console.log("\nCalling var arrow function here (results in partial hoist)");
console.log(varArrow);

//Assignments and Original Declaration

function functionDeclarationExample() {
    console.log("\nCalled safely before its definition line.");
}

var varVariable = "I am assigned!";
console.log(`\nVar After assignment: ${varVariable}`);

let letVariable = "I am using let";
const constVariable = "I am using const";

console.log(`\nlet variable is now safe: ${letVariable}`);
console.log(`\nconst variable is now safe: ${constVariable}`);

var varFunction = function() {
    console.log("\nvar function expression runs after assignment.");
};
varFunction();

const constArrow = (n) => {
    console.log(`\nconst arrow function called with: ${n}`);
};
constArrow(42);

var varArrow = () => {
    console.log("\nvar arrow called successfully");
};
varArrow()

console.log("\n --- IIFE (Expression Execution) ---");
let text = (function() {
    console.log("This IIFE runs immediately as the interpreter reaches it.");
})();
