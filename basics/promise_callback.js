/*new Promise((resolve)=>{
    console.log(1)
    resolve(2)
}).then(result=>console.log(result))

console.log(3)

*/ ///*
function handleData(callback) {
    console.log(1);
    
    setTimeout(() => {
        callback(2); 
    }, 1);
}

handleData((result) => {
    console.log(result);
});

console.log(3);//*/