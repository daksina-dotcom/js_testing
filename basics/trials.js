/*function Expense(name,expense){
    this.name = name;
    this.expense = expense

    this.expenditure = () =>
        console.log(`Welcome ${this.name}, Your expenses stand at ${this.expense.toFixed(2)}`)
}*/

/*
function Expense(name, expense) {
    this.name = name;
    this.expense = expense;
}

// All Expense objects share this one function(only one function in memory)
Expense.prototype.expenditure = function() {
    console.log(`Welcome ${this.name}, Your expenses stand at ${this.expense.toFixed(2)}`);
};//*/

class Expense{

    constructor(name,expense){
        this.name = name;
        this.expense = expense;
    }

// All Expense objects share this one function(only one function in memory)
    expenditure() {
    console.log(`Welcome ${this.name}, Your expenses stand at ${this.expense.toFixed(2)}`);
}
}
/*
function Expense(name, expense) {

    return {print : function() {
      console.log(`${name} spent ${expense}`);//No this keyword used
    }}
  };

const exp = Expense("John", 500);
exp.print();
*/
const exp1 = new Expense("John",5000);
//setTimeout(exp1.expenditure, 1000);
exp1.expenditure();
//const exp2 = new Expense("Mary",2500);
//exp2.expenditure();
//*/

class assignExpense {
    constructor(data) {
        // This automatically takes everything in the 'data' object and pins it to 'this' property.
        Object.assign(this, data);
    }
    expenditure() {
        console.log(`Welcome ${this.name}, your bill is ${this.expense}`);
    }
}

const exp3 = new assignExpense({ name: "John", expense: 5000 });
exp3.expenditure(); // Welcome John, your bill is 5000

class jsonExpense {
    constructor(data) {
        // This automatically takes everything in the 'data' object and pins it to 'this' property.
        Object.assign(this, data);
    }
    expenditure() {
        console.log(`Welcome ${this.name}, your new bill is ${this.expense}`);
    }
}

const jsonStr = '{"name": "John", "expense": 5000}';
const jsonData = JSON.parse(jsonStr);
const exp4 = new jsonExpense(jsonData);
exp4.expenditure(); // Welcome John, your bill is 5000