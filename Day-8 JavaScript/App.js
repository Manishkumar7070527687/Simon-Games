// let arr = [1,2,3,4,5];

// let print = function (el) {
//     console.log(el);
// }

// arr.forEach(print);

// let arr = [{
//     name: "Manish",
//     marks : 33,
// },
// {
//     name : " Pawan",
//     marks : 69
// },
// {
//     name : "Chandan",
//     marks: 58
// }];

// arr.forEach((student)=>{
//     console.log(student.marks);
// })


//map

// let arr = [1,2,3,4,5];

// let newarr = arr.map((el)=>{
//     return el * 2;
// })


// let student = [{
//     name: "Manish",
//     marks : 33,
// },
// {
//     name : " Pawan",
//     marks : 69
// },
// {
//     name : "Chandan",
//     marks: 58
// }];

//  let gpa = student.map((el)=>{
//     return (el.marks/10);
// })


// filter

// let nums = [1,2,32,4,5,2,7,89,8,6,45,6];

// let newnums = nums.filter((el)=>{
    //     return el % 2  == 0
    // })
// let newnums2 = nums.filter((el)=>{
//     return el < 10 ;
// })


// let arr = [2,4,6];
// arr.every((el)=>{     // like and operator
//     return el % 2 == 0;
// })

// [2, 4,2,10, 6].some((el)=>{ // like or i=operator
//     return el % 2 == 1;
// })

// reduce

// let num = [1,2,3,4,5];

// let sum = num.reduce((acc,el)=>{
//     console.log(acc);
//     return acc + el;
// })

// // console.log(sum);

// let nums = [1,2,32,4,5,2,7,89,8,600,45,6];

// let maximum  = nums.reduce((acc,el)=>{
    //     if(acc < el){
//         return el;
//     }
//     else{
//         return acc;
//     }
// })

// console.log(maximum);

//q1

// let arr = [10,201,30,40];

// let isten = arr.every((el)=>{
//     return el % 10 == 0;
// })

// console.log(isten);

//q2

// let nums = [10,2,32,4,5,2,7,89,8,600,45,6];

// let min = nums.reduce((acc,el)=>{
//     if(acc > el){
//         return el;
//     }else{
//         return acc;
//     }
// })
// console.log(min);

// let getMin  = (nums)=>{
//     let min = nums.reduce((acc,el)=>{
//         if(acc > el){
//             return el;
//         }
//         else{
//             return acc;
//         }
//     })
//     return min;
// }
// let nums = [10,2,32,4,5,2,7,89,8,600,45,6];


// getMin(nums);


// function sum(a=9,b=9){
//     return a + b;
// }
// sum();


// let arr = [1,2,3,4,5,6,3,2,4,43,9];
// let arr2 = [1,2,3,4,5,6,3,2,4,43,9];

// console.log(...arr,...arr2);

// let data = {
//     emaikl : "manishguotq3859@gmail.com",
//     password : "@@@@@manish@@@@"
// }

// let datacopy = {...data,id : 375};
// console.log(datacopy);

// let arr = [1,2,3,4,5];
// let obj1 = {...arr};   // index : and value ptint hoga
// console.log(obj1);

// let obj2 = {..."manish"} //  index : and value ptint hoga



// REST

// function sum(...arguments){
//     for(let i = 0; i < arguments.length;i++){
//         console.log("You gave us",arguments[i]);
//     }
// }

// function sum(){
//     console.log(arguments);
// }

// function sum(...arguments){
//     return arguments.reduce((acc,el)=>{
//         return acc + el;
//     })
// }


// let arr=["Manish","Rohit","Chandan","Pawan","Raju"];

// let [winner,runnerup,secondRunnerUp,...others]=arr;


const student = {
    name : "MAnish",
    // city : "Ramgarh",
    marks :99,
    username : "@@@@manish@@@@",
    Password : 111111110
}

let {username : user, Password : secret, city : town= "Ranchi"}=student;