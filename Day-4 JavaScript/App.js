// let todo = [];

// let req = prompt("Enter your request: ");

// while(true){
//     if(req == "Quit"){
//         console.log("Quit the todo app");
//         break;
//     }

//     if(req == "List"){
//         console.log("-------------");
//         for(let i= 0;i<todo.length;i++){
//             console.log(`${i} ${todo[i]}`);
//         }
//         console.log("--------------");
//     }
//     else if(req == "Add"){
//         let task = prompt("Please enter your task which you want to add:")
//         todo.push(task);
//         console.log("Task added");
//     }
//     else if(req == "Delete"){
//         let idx = prompt("Enter a todo indx which you want delete: ");
//         todo.splice(idx,1);
//         console.log("Task deleted");
//     }
//     else{
//         console.log("Invalid request");
//     }
//     req = prompt("Enter your request: ");
// }


// let arr = [1,2,3,4,5,6,2,3];
// let num =3;

// for(let i =0;i < arr.length;i++){
//     if(arr[i] == num) continue;
//     else{
//         console.log(arr[i]);
//     }
// }

// let num = 287152;
// let count = 0;
// while(num > 0){
//    num = Math.floor( num / 10)
//    count++;
// }
// console.log(count);

// let num = 287152;

// let sum =0;
// while(num > 0){
//     let x = num % 10;
//     sum += x;
//     num = Math.floor(num / 10);
// }
// console.log(sum);

// let num =5;
// let x=1;

// for(let i=1;i<=num;i++){
//     x = x * i;
// }
// console.log(num);

let arr= [1,2,1,2,4,3,4,3,8,65,4];
let x =0;
for(let i = 0 ; i < arr.length;i++){
    if(arr[i] > x){
        x = arr[i];
    }
}
console.log(x);