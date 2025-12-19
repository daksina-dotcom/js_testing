// ==========================================
// 1. ACCESSING PROPERTIES
// ==========================================
console.log("--- Accessing Properties ---");
const person = {
    firstname: "Ishaan",
    age: 25
};

console.log("Output using Object.values()",Object.values(person));
// Dot notation
console.log(person.firstname + " is " + person.age); 

// Bracket notation (useful for strings with spaces,or even if it starts with numbers)
console.log(person["firstname"]); 

// Expression/Variable access (The most powerful way)
let x = "firstname";
console.log(person[x]); // Output: "Ishaan"


// ==========================================
// 2. ADDING AND DELETING PROPERTIES
// ==========================================
console.log("\n--- Adding & Deleting ---");

// Adding a new property
person.nationality = "Indian";
console.log("After adding nationality:", person.nationality);

// Deleting a property
delete person.age;
console.log("After deleting age:", person.age); // Output: undefined

//Creating an object and adding properties
const details = {};

details.firstname = "Lucifer";
details.lastname = null;
details.place = "Salt Lake City";
console.log("\nAdding properties after object creation: ");
console.log(details["firstname"]); 
console.log(details["lastname"]); 
console.log(details["place"]); 


// ==========================================
// 3. PROPERTY DEFAULT VALUES (Constructor)
// ==========================================
console.log("\n--- Constructor & Default Values ---");

function Person(first, last, age, eyecolor) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyeColor = eyecolor;
  this.nationality = "English"; // Default value for every new object
}
Person.prototype.fullname = function() {//Adding it using the prototype property
    return this.first + " " + this.last;
  };

const myFather = new Person("John", "Doe", 50, "blue");
const myMother = new Person("Sally", "Rally", 48, "green");

console.log("Default nationality:", myFather.nationality); // "English"
console.log(myFather.fullname());//Calling the fullname function


// ==========================================
// 4. NESTED OBJECTS
// ==========================================
console.log("\n--- Nested Objects ---");

const myObj = {
  name: "John",
  age: 30,
  myCars: {
    car1: "Ford",
    car2: "BMW",
    car3: "Fiat"
  }
};

// Accessing nested data via dot notation
console.log("Nested Dot:", myObj.myCars.car2);

// Accessing nested data via bracket notation
console.log("Nested Bracket:", myObj["myCars"]["car2"]);

// Accessing via variables
let p1 = "myCars";
let p2 = "car3";
console.log("Nested Variables:", myObj[p1][p2]); // Output: "Fiat"