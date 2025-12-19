//Strings are defined by using variables
let n = "Hello"; //Can Use Double Quotes
n = 'Hello';//Can Use Single Quotes

//keywords to declare variables
let varName = "Welcome to JavaScript";
const varNumber = 777;
var num = 13.57;//Not Recommended due to full hoisting

//let can be used for reassignment
let x = 5;
x = 10;
console.log(x); 

//const can't be used for reassignment
const y = 7;
//y = 10;//This raises a type error
console.log(y);

//In case of objects defined wit "const",partial mutability exists,but still no reassigning a key to a new value
const imp = {Greeting: 'Hello'};
console.log(imp);
imp.Greeting = 'Hola';//We just change the inner value here
console.log(imp);

const notImp = {...imp};
console.log('\n',notImp);
//notImp = {Greeting: 'Hello'};//This is a reassignment, and is not permitted,raises the same type error incurred before

//JavaScript is case sensitive,so myName and myname are different variables
let myName = "SMD";
let myname = "SM D";

console.log(myname);
console.log(myName);

//Code blocks are defined by {},the inner statement is indented one tab for better readability
function myFunction(){
    let h=console.log('Hi');
return h;
}

myFunction();

//Single Line Comments

/* Multiline
Comments */
/*Comments can be used for documentation purposes and also for preventing a certain line from execution, 
as done throughout the above syntax.js file */