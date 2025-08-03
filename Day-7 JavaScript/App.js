const student = {
    name :"Manish Kumar",
    age : 19,
    city : "Ramgarh",
    mth : 99,
    eng : 98,
    sci : 100,
    getAvg(){
        console.log(this);
        // let avg = (this.eng + this.mth + this.sci) / 3;
        // console.log(avg);
        // console.log(this.city);
    }
}

// function getAvg(){
//     console.log(this);
//     let avg = (this.eng + this.mth + this.sci) / 3;
//     console.log(avg);
// }

// console.log("Manish");
// console.log("Pawan");
// console.log("Chandan");
// try {
//     console.log(aman);
// } catch{
//     console.log("Aman is not Friend in your list");
// }

// console.log("Rohit");
// console.log("Shivendu");


// let sum = (a,b)=>{
//     return a+b;
// }
// console.log(sum(2,7));

// let cube = (a)=>{
//     return a*a*a;
// }

// console.log(cube(5));

// let hello = ()=>{
//     console.log("hello world!");
// }

// let mul = (a,b)=> a*b; // implicit direct return automatic


// let sum = (a,b) => (a+b);

// console.log("Hii there");

// setTimeout(()=>{
//     console.log("Apna College");
// },4000);

// console.log("Welcome to");

// let id = setInterval(()=>{
//     console.log("Setinterval in 2sec");
// },2000);

// console.log(id);
// clearInterval(id);

// const student ={
//     name : "Manish",
//     marks : 98,
//     getInfo1 : function(){
//         console.log(this);
//         return this.marks;
//     },

//     getInfo2 : ()=>{
//         console.log(this);
//         return this.name;
//     },
//     getInfo3 : function (){
//          setTimeout(()=>{
//         console.log(this);  // student  arrow function apne parent ko call krta h
//     },2000)
// },

//     getinfo4:function(){
//         setTimeout(function (){
//             console.log(this); // window normal function bolta h tmhe kon call kr rha h 
//         },2000)
//     }
// }


//q1 sqare of n numbers

// const square = (n)=>{
//     for(let i=1 ;i <=n;i++){
//         console.log(i*i);
//     }
// }

// let print = function(){
//     let count =0;
//     let id = setInterval(()=>{
//         console.log("Hello World");
//         count++;
//         if(count == 5) {
//             clearInterval(id);
//             console.log("Printed Completed");
//         }
//     },2000)
// }
