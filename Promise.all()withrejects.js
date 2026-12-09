// Promise.all() with rejection
//===============================
const promise1 = new Promise((resolve,reject)=>{resolve("Java");});
const promise2 = new Promise((resolve,reject)=>{reject("JavaScript Failed")});
const promise3 = new Promise((resolve,reject)=>{resolve("React")});

Promise.all([promise1,promise2,promise3])
.then(result=>{console.log(result);})
.catch(error=>{console.log("Error:",error.message)});