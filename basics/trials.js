/*function Expense(name,expense){
    this.name = name;
    this.expense = expense

    this.expenditure = () =>
        console.log(`Welcome ${this.name}, Your expenses stand at ${this.expense.toFixed(2)}`)
}*/

///*
function Expense(name, expense) {
    this.name = name;
    this.expense = expense;
}

// All Expense objects share this ONE function
Expense.prototype.expenditure = function() {
    console.log(`Welcome ${this.name}, Your expenses stand at ${this.expense.toFixed(2)}`);
};//*/

const exp1 = new Expense("John",5000);
//setTimeout(exp1.expenditure, 1000);
exp1.expenditure();
const exp2 = new Expense("Mary",2500);
exp2.expenditure();

