// ==========================================
// 1. REDUCE COMMAND
// ==========================================
const numbers = [10, 20, 30, 40];
const total = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("1a. Reduce (Sum):", total); 

const fruitBasket = ['apple', 'banana', 'apple', 'orange'];
const fruitCounts = fruitBasket.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log("1b. Reduce (Object Mapping):", fruitCounts);

// ==========================================
// 2. SPREAD OPERATOR (...)
// ==========================================
const arr1 = [1, 2];
const arr2 = [3, 4];
const combinedArr = [...arr1, ...arr2];
console.log("2a. Spread (Array):", combinedArr);

const user = { name: 'Alice', age: 25 };
const updatedUser = { ...user, location: 'NY' };
console.log("2b. Spread (Object):", updatedUser);

// ==========================================
// 3. ALTERNATIVES FOR FLAT & CONCAT
// ==========================================
const nested = [1, [2, [3]]];
const manualFlat = (arr) => arr.reduce((acc, val) => 
  Array.isArray(val) ? acc.concat(manualFlat(val)) : acc.concat(val), []);

console.log("3a. Manual Flat:", manualFlat(nested));
console.log("3b. Spread Concat:", [...arr1, ...arr2]);

// ==========================================
// 4. PROMISE TYPES (STATIC METHODS)
// ==========================================
const p1 = Promise.resolve("Success 1");
const p2 = new Promise((_, rej) => setTimeout(() => rej("Fail 2"), 10));
const p3 = Promise.resolve("Success 3");

Promise.all([p1, p3]).then(res => console.log("4a. Promise.all:", res));
Promise.allSettled([p1, p2]).then(res => console.log("4b. Promise.allSettled:", res));
Promise.race([p1, p2]).then(res => console.log("4c. Promise.race:", res));
Promise.any([p1, p2]).then(res => console.log("4d. Promise.any:", res));

// ==========================================
// 5. ASYNC / AWAIT & ERROR HANDLING
// ==========================================
async function getServiceData() {
  try {
    const response = await p1;
    console.log("5. Async/Await Result:", response);
  } catch (error) {
    console.error("5. Caught Exception:", error.message);
  } finally {
    console.log("5. Finally: Operation cleanup complete.");
  }
}
getServiceData(); // Calling the function to see the log

// ==========================================
// 6. DOT (.) vs BRACKET ([]) NOTATION
// ==========================================
const database = { 'db-name': 'Production', status: 'Active' };
const key = 'status';

console.log("6a. Dot Notation:", database.status);
console.log("6b. Bracket (Dynamic):", database[key]);
console.log("6c. Bracket (Hyphenated):", database['db-name']);

// ==========================================
// 7. NEW, THIS, & CLASSES (OOPS)
// ==========================================

class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }
  announce() {
    return `This is a ${this.brand}`;
  }
}

class ElectricCar extends Vehicle {
  constructor(brand, battery) {
    super(brand);
    this.battery = battery;
  }
  announce() {
    return `${super.announce()} with a ${this.battery}kWh battery.`;
  }
}

const myTesla = new ElectricCar('Tesla', 100);
console.log("7. Class Inheritance:", myTesla.announce());

// ==========================================
// 8. ERROR vs EXCEPTION
// ==========================================
function validateInput(input) {
  if (!input) {
    throw new Error("Invalid Input Provided");
  }
}

try {
  validateInput(null);
} catch (e) {
  console.log("8. Error vs Exception:", e.message);
}