const text = "Please locate where 'locate' occurs as Locate!";

// ==========================================
// 1. indexOf()
// Returns the index of the FIRST occurrence.
// ==========================================
console.log("--- indexOf ---");
console.log(text.indexOf("locate"));       // Output: 7
console.log(text.indexOf("locate", 15));   // Output: 21 (Starts searching at index 15)
console.log(text.indexOf("John"));         // Output: -1 (Not found)


// ==========================================
// 2. lastIndexOf()
// Returns the index of the LAST occurrence.
// ==========================================
console.log("\n--- lastIndexOf ---");
console.log(text.lastIndexOf("locate"));   // Output: 21
console.log(text.lastIndexOf("locate", 15)); // Output: 7 (Searches BACKWARDS from index 15)


// ==========================================
// 3. search()
// Searches using a string or Regular Expression.
// ==========================================
console.log("\n--- search ---");
console.log(text.search("locate"));        // Output: 7
console.log(text.search(/LOCATE/i));       // Output: 7 (Case-insensitive regex search)


// ==========================================
// 4. match() and matchAll()
// Returns an array of results or an iterator.
// ==========================================
console.log("\n--- match & matchAll ---");
const str = "The rain in SPAIN stays mainly in the plain";
console.log(str.match(/ain/ig));            // Output: ["ain", "ain", "ain"] (Global match)

const matches = str.matchAll(/ain/ig);
for (const match of matches) {
  console.log(`Found ${match[0]} at index ${match.index}`);
}


// ==========================================
// 5. includes()
// Returns true if the string contains the value.
// ==========================================
console.log("\n--- includes ---");
console.log(text.includes("locate"));      // Output: true
console.log(text.includes("world"));       // Output: false


// ==========================================
// 6. startsWith() & endsWith()
// Checks the beginning or end of a string.
// ==========================================
console.log("\n--- startsWith & endsWith ---");
console.log(text.startsWith("Please"));    // Output: true
console.log(text.endsWith("!"));     // Output: true