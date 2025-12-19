// Initial String for Examples
let text = "Apple, Banana, Kiwi";

// ==========================================
// 1. EXTRACTING CHARACTERS
// ==========================================
console.log("--- Extracting Characters ---");

console.log(text.charAt(0));    // "A"
console.log(text[0]);           // "A" (Property access)
console.log(text.at(-1));       // "i" (at() supports negative indexing!)
console.log(text.charCodeAt(0));// 65 (Unicode/UTF-16 value of 'A')



// ==========================================
// 2. EXTRACTING STRING PARTS
// ==========================================
console.log("\n--- Extracting Parts ---");

// slice(start, end) - End is not included
console.log(text.slice(7, 13));  // "Banana"
console.log(text.slice(-4));     // "Kiwi" (Counts from the end)

// substring(start, end) - Similar to slice, but treats negative as 0
console.log(text.substring(0, 5)); // "Apple"


// ==========================================
// 3. TRANSFORMING STRINGS
// ==========================================
console.log("\n--- Transformation ---");

let hello = "  Hello World  ";
console.log(hello.toUpperCase()); // "  HELLO WORLD  "
console.log(hello.toLowerCase()); // "  hello world  "
console.log(hello.trim());        // "Hello World" (Removes spaces both sides)
console.log(hello.repeat(2));     // "  Hello World    Hello World  "


// ==========================================
// 4. PADDING (Useful for formatting IDs/Dates)
// ==========================================
console.log("\n--- Padding ---");

let num = "5";
console.log(num.padStart(4, "0")); // "0005"
console.log(num.padEnd(4, "x"));   // "5xxx"


// ==========================================
// 5. REPLACING CONTENT
// ==========================================
console.log("\n--- Replacing ---");

let msg = "Visit Microsoft! Microsoft is great.";

// replace() only changes the FIRST match
console.log(msg.replace("Microsoft", "W3Schools")); 

// replaceAll() or Regex /g changes EVERY match
console.log(msg.replaceAll("Microsoft", "W3Schools"));
console.log(msg.replace(/MICROSOFT/i, "W3Schools")); // /i makes it case-insensitive


// ==========================================
// 6. CONVERTING STRING TO ARRAY
// ==========================================
console.log("\n--- Split (String to Array) ---");

let csv = "Red,Blue,Green,Yellow";
let csv1 = csv
let colorArray = csv.split(","); // Splits at every comma
let colorArray1 = csv1.split("");

console.log(colorArray);    // ["Red", "Blue", "Green", "Yellow"]
console.log(colorArray[1]); // "Blue"
console.log(colorArray1)

x = Date.toLocaleDateString()
console.log(x);