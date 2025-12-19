//Normal function declaration
function myFunction(x,y){
    console.log(x,y);
}
myFunction(1,2);//Invoking the working of a function

//Function Expression
let func = function(x,y){
    return x * y;
}; 
console.log(func(3,4));

//Arrow function similar to the above function declaration(Arrow function is a function expression)
let me = (x,y) => console.log(x,y);
me(1,2);


const personArrow = {
  name: "Ishaan",
  greet: function() {
    console.log("Direct access: " + this.name); // "Ishaan"

    setTimeout(() => {
      // Arrow function has no 'this'. 
      // It inherits 'this' from the greet() method.
      console.log("Timer access: " + this.name); 
    }, 1000);
  }
};

personArrow.greet(); 
// Output after 1s: "Timer access: Ishaan"


//IIFE with closure
const voteManager = (function () {
    let privateVotes = 0;
    return {
        increment: function () {
            privateVotes++;
            console.log(`Current votes: ${privateVotes}`);
        },
        getVotes: function () {
            return privateVotes;
        }
    };
})();

voteManager.increment();
voteManager.increment();
console.log(voteManager.getVotes());
console.log(voteManager.privateVotes);

//Usage of Map
console.log("\nMap");
const userRoles = new Map();

const alex = {name: 'Alex'};
const jess = {name: 'Jess'};
userRoles.set(alex, 'Admin');
userRoles.set(jess, 'Editor');
userRoles.set('guest', 'Viewer');

console.log(userRoles.get(alex));

console.log(userRoles.size);
console.log(userRoles.has(jess));

userRoles.delete('guest');