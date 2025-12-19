//Variable Declared but not assigned a value
let brand;
console.log("Before assigning a value");
console.log(`The value in the variable is: ${brand}`);
console.log(`Type of the variable is: ${typeof brand}`);

console.log("After assigning a value");
brand = "Tata";
console.log(`The value in the variable is: ${brand}`);
console.log(`Type of the variable is: ${typeof brand}`);

//Variable declared but intentionally assigned a null value
let subBrand = null;
console.log("Before assigning a value");
console.log(`The value in the variable is: ${subBrand}`);
console.log(`Type of the variable is: ${typeof subBrand}`);

console.log("After assigning a value");
subBrand = "Tiago";
console.log(`The value in the variable is: ${subBrand}`);
console.log(`Type of the variable is: ${typeof subBrand}`);