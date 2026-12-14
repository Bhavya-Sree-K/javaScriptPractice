// import {name,age,greet} from "./student.js";  //named export must have same name and should be in {}
// console.log(name);
// console.log(age);
// greet();


//importing using *as

// import *as st from "./student.js";  //*as used to import all exported values at a time
// console.log(st.name);
// console.log(st.age);
// st.greet();

//importing default export

// import greet from "./student.js"; //here function name can be any name because in default export only one export will be their and {} not needed
// greet();

//importing both default and named export

// import greet,{name,age} from "./student.js";
// console.log(name);
// console.log(age);
// greet();

//using "as"

// import {name as studentName,age as studentAge} from "./student.js";  //we can rename the export names by using "as"
// console.log(studentName);
// console.log(studentAge);


// import validator from "validator";
// console.log(validator.isEmail("bhavya123@gmail.com"));
// console.log(validator.isEmail("bhavya123"));


//callback

// function greet(){
//     console.log("Hi");
// }
// function hello(callback){
//     callback();
// }
// hello(greet);

//promise

// const myPromise=new Promise((resolve,reject)=>{
// let age=17;
// if(age>=18){
//     resolve("eligible");
// }
// else{
//     reject("Not eligible");
// }
// });
// myPromise
// .then((result)=>{
//     console.log(result);
// })
// .catch((error)=>{
//     console.log(error);
// });


//promise chaining

// const myPromise=new Promise((resolve,reject)=>{
//     let num="";
//     if(num){
//         resolve(num);
//     }
//     else{
//         reject("Not a number");
//     }
// });
// myPromise
// .then((num)=>{
//     console.log(num);
//     return num*2;
// })
// .then((result)=>{
//     console.log(result);
//     return result+3;
// })
// .then((finalResult)=>{
//     console.log(finalResult);
// })
// .catch((error)=>{
//     console.log(error);
// })


//async and await

// function welcome(){
//     return Promise.resolve("hi");
// }

// async function greet(){
//     const result=await welcome();
//     console.log(result);
// }
// greet();


//error handling in async and await

// async function greet(){
//     try{
//         let result=await welcome();
//         console.log(result);
//     }
//     catch{
//         console.log("Somenthing went wrong");
//     }
// }
// function welcome(){
//     return Promise.reject("error");
// }
// greet();


//error handling using try,catch,finally and throws

let age=23;
try{
    if(age<18){
    throw new Error("you are not eligible");
    }
    else{
        console.log("you are eligible");
    }
}
catch(error){
    console.log(error.message);
}
finally{
    console.log("verification completed");
}
console.log("fearture_login is implemented");