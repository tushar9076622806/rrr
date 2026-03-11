// promises 

// function save(data){
//     return new Promise((resolve, reject) => {
//         let netspeed=Math.floor(Math.random()*10)+1;
//         if(netspeed>4){
//             resolve("data saved successfully");
//         }else{
//             reject("data not saved");
//         }
//     });
// }

// save("tushar")
// .then((result)=>{
//     console.log(result,"data 1 ");
//     return save("Anuj")
// })
// .then((result)=>{
//     console.log(result,"data 2 ");
//         return save("Anuj")

// })
// .then((result)=>{
//     console.log(result,"data 3 ");
//         return save("Anuj")

// })
// .catch((err)=>{
//     console.log(err);
// });




// function col(col,delay){
//    return new Promise((resolve, reject) => {
//     if(col){
//     setTimeout(()=>{
//         let body=document.querySelector("body");
//         body.style.backgroundColor=col;
//         resolve("color changed")
//     },delay);
// }else{
//     reject("error");
// }
// });
// };



// async function chan() {
//     try{
//         await col("red",1000);
//         await col("blue",1000);
//         await col("pink",1000);
//         await col("purple",1000);
//         await col("green",1000);
//         await col("black",1000);
//     }
//     catch{
//         throw console.error("error occured");
        
//     }
// }

// chan();



// let btn= document.querySelector("button");
// btn.addEventListener("click",async function(){
//    let fact = await get();
//    console.log(fact);
//    let body= document.querySelector("body");
//    body.innerHTML=` <h2> ${fact.fact} </h2>`;
// })



// async function get(){
//     let res= await  fetch("https://catfact.ninja/fact");
//     let data=await res.json();
//     return data;
// }
// get();


// let obj =  {
//    name:"Tushar",
//    age:22
// }
// console.log(obj);


// function person(name,age){
//    this.name=name,
//    this.age=age
// }

// person.prototype.talk=()=>{
//    console.log(`${this.name} is talking`);
// }

// let p1=new person("Tushar",22);
// let p2=new person("karan",22);


class person{
   constructor(name,age){
      this.name=name;
      this.age=age;
   };

   talk(){
   console.log(`${this.name}`);
   }
}




let p1= new person("tushar",22);
let p2= new person("p2",210);


class Teacher extends person{
   constructor(name,age,salary){
      super(name,age)
     this.salary=salary;
   }
}

let t1 = new Teacher("name","age",20000);
