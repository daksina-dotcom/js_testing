// ==========================================
// 1. INITIALIZATION & BASIC METHODS
// ==========================================
console.log("--- 1. Map Basics ---");

// Creating a Map with initial data
const fruits = new Map([
  ["apples", 500],
  ["bananas", 300]
]);

// .set() - Adding and Updating
fruits.set("oranges", 200);
fruits.set("apples", 600); // Overwrites previous value

// .get() - Retrieving
console.log("Apples quantity:", fruits.get("apples")); // 600

// .has() - Checking existence
console.log("Has bananas?", fruits.has("bananas")); // true

// .size - Property access
console.log("Map size:", fruits.size); // 3

// .delete() - Removing an item
fruits.delete("oranges");


// ==========================================
// 2. ITERATING OVER MAPS
// ==========================================
console.log("\n--- 2. Iteration ---");

// forEach (Value, Key)
fruits.forEach((value, key) => {
  console.log(`forEach: ${key} = ${value}`);
});

// .entries() with Destructuring
for (const [key, value] of fruits.entries()) {
  console.log(`Entry loop: ${key} is ${value}`);
}

// .keys() and .values()
console.log("Keys only:", Array.from(fruits.keys()));
console.log("Values only:", Array.from(fruits.values()));


// ==========================================
// 3. OBJECTS AS KEYS
// ==========================================
console.log("\n--- 3. Objects as Keys ---");

const userObj = { id: 1, name: "Ishaan" };
const roles = new Map();

// Mapping an object to a string
roles.set(userObj, "Administrator");

// Must use the EXACT same object reference to get the value
console.log("User Role:", roles.get(userObj)); // "Administrator"
console.log("New object check:", roles.get({ id: 1 })); // undefined (different memory address)


// ==========================================
// 4. MAP.GROUPBY() (ES2024)
// ==========================================
console.log("\n--- 4. Map.groupBy ---");

const inventory = [
  { name: "Apples", qty: 300 },
  { name: "Bananas", qty: 500 },
  { name: "Oranges", qty: 200 },
  { name: "Kiwi", qty: 150 }
];

// Groups based on a condition
const stockStatus = Map.groupBy(inventory, ({ qty }) => {
  return qty >= 300 ? "sufficient" : "restock_needed";
});

console.log("Items needing restock:", stockStatus.get("restock_needed"));


// ==========================================
// 5. CLEARING DATA
// ==========================================
fruits.clear();
console.log("\nFinal check - Map cleared. Size:", fruits.size); // 0

//Map() vs WeakMap()
// ==========================================
// 1. DATA TYPE DIFFERENCE
// ==========================================

const myMap = new Map();
const myWeakMap = new WeakMap();

// Map can take strings, numbers, or objects as keys
myMap.set("stringKey", "I am a string");
myMap.set(123, "I am a number");

// WeakMap ONLY accepts Objects (or Symbols) as keys
let objKey = { id: 1 };
myWeakMap.set(objKey, "Private Data");

// myWeakMap.set("stringKey", "Error"); // This gives a type error: Invalid value used as weak map key


// ==========================================
// 2. ITERATION DIFFERENCE
// ==========================================

console.log("Map size:", myMap.size); // 2
console.log("WeakMap size:", myWeakMap.size); // undefined (WeakMaps have no size property)

// Map can be looped
for (let [key, val] of myMap) {
    console.log("Map Key:", key);
}

// WeakMap CANNOT be looped or cleared
//for (let [key,val] of myWeakMap) { console.log(key);} // TypeError: myWeakMap is not iterable


// ==========================================
// 3. THE "WEAK" DIFFERENCE (Memory/Garbage Collection)
// ==========================================

let user = { name: "Ishaan" };

const strongStore = new Map();
const weakStore = new WeakMap();

strongStore.set(user, "User Data");
weakStore.set(user, "User Data");

// Now, we destroy the original reference to the object
user = null; 

console.log("Map still holds object:", strongStore.size); // 1
console.log(weakStore.size);