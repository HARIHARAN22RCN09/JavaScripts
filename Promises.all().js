const promise1 = new Promise((resolve,reject)=>{
    setTimeout(()=>{ resolve("Java");},1000);
	
const promise2 = new Promise((resolve,reject)=>{
  setTimeout(()=>{resolve("JavaScript")},2000)
     });
const promise3 = new Promise((resolve,reject)=>{
         setTimeout(()=>{resolve("React")},3000)
		 });

Promise.all(
[promise1,promise2,promise3]
).then(results=>{console.log(results);})
.catch(error=>{
console.log("Error:",error.message);});
