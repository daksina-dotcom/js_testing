//filter function
const prices = [10, 20, 30, 40, 50];

// Only keep prices greater than 15
const filteredPrices = prices.filter(p => p > 15);

console.log(filteredPrices); 
// Output: [20, 30, 40, 50] (10 was removed)

//map function
// Multiply every price by 1.1 (adding 10% tax)
const taxedPrices = filteredPrices.map(p => Math.round(p * 1.1));

console.log(taxedPrices); 
// Output: [22, 33, 44, 55]

//reduce function
// acc starts at 0 (the second argument)
// p is the current price being added to the bucket
const totalPrice = taxedPrices.reduce((acc, p) => {
  return acc + p;
}, 0);

console.log(totalPrice); 
// Output: 154 (22 + 33 + 44 + 55)