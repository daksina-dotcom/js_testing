//flat() method
const nested = [1, 2, [3, 4, [5, 6]]];

// Default: flattens 1 level
console.log(nested.flat()); 
// Output: [1, 2, 3, 4, [5, 6]]

// Flatten 2 levels
console.log(nested.flat(2)); 
// Output: [1, 2, 3, 4, 5, 6]

//Flattens infinite levels
const veryDeep = [1, [2, [3, [4, [5]]]]];
console.log(veryDeep.flat(Infinity));
// Output: [1, 2, 3, 4, 5]

//An alternative to flat()
const flattened = nested.reduce((acc, val) => acc.concat(val), [])
console.log(flattened);

const deepFlatten = (arr) => {
  return arr.reduce((acc, val) => {
    // If the value is an array, call deepFlatten again (Recursion)
    // Otherwise, just concat the value
    return acc.concat(Array.isArray(val) ? deepFlatten(val) : val);
  }, []);
};

const deepResult = deepFlatten(nested);
console.log(deepResult);

//Cleans up spaces
const arrayWithHoles = [1, 2, , 4, 5];
console.log(arrayWithHoles.flat()); 
// Output: [1, 2, 4, 5] (The empty space is gone)

//flatMap()
const orders = [
  { id: 1, items: ["Apple", "Banana"] },
  { id: 2, items: ["Cherry", "Date"] }
];

// Using map + flat
const allItems = orders.map(o => o.items).flat();

// Using flatMap (Better performance)
const allItemsModern = orders.flatMap(o => o.items);

console.log(allItemsModern);
// Output: ["Apple", "Banana", "Cherry", "Date"]