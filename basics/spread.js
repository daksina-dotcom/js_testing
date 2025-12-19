const backend = ['Node.js','Python'];
const frontend = ['React','Vue'];

const fullStack = [...frontend,'GraphQL',...backend];

console.log("Full Stack Languagess used: ",fullStack);


const originalArr = [1,2,3];
const copyArr = [...originalArr];

copyArr.push(4);
console.log(`Original Array: ${originalArr} and Copied Array: ${copyArr}`);

const userProfile = {id: 1,name: 'Alex',status:'offline'};
console.log(typeof(userProfile));
const updated = {...userProfile,status:'online',lastLogin: new Date()};

console.log(`Original User Details: `, userProfile ,`and Updated User Details: `,updated);
console.log(`User Data: ${JSON.stringify(userProfile)} and Updated Details: ${JSON.stringify(updated,['name','status'],10)}`);