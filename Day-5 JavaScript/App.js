// const student ={
//     Name:"Manish Kumar",
//     Rol : 2401301047,
//     Address : "Panipat"
// };
// console.log(student);

const post = {
    Username : "Manish375",
    Content : "This is my latest post",
    Likes : 375,
    Tags : ["@Manish, @Pawan"]
};
// console.log(post);
// console.log(post.Tags);
// console.log(post["Tags"]);


// const obj ={
//     1 :"A",
//     2 :"B",
//     null : "C",
//     undefined : "D",
//     true : "E"
// };


// const student = {
//     uasername : "Manish",
//     city : "Ramgarh"
// };

// const classInfo ={
//     Manish :{
//         Course : "CSE",
//         title : "Gupta",
//         city : "Ramgarh"
//     },
//     Pawan :{
//         Course : "Arts",
//         title : "Gupta",
//         city : "Ramgarh"
//     },
//     Rohit :{
//         Course : "Ba",
//         title  : "Gupta",
//         city : "Ramgarh"
//     }
// };
// console.log(classInfo);

// const classInfo = [
//     {
//         name : "Manish",
//         Course : "CSE",
//         title : "Gupta",
//         city : "Ramgarh"
//     },
//     {
//         name : "Pawan",
//         Course : "CSE",
//         title : "Gupta",
//         city : "Ramgarh"
//     },
//     {
//         name : "Rohit",
//         Course : "CSE",
//         title : "Gupta",
//         city : "Ramgarh"
//     }
// ];
// console.log(classInfo);

// Math.floor(Math.random() * 10) + 10;  // random number generate to 1 to 10



// Game gussing

let max = prompt("Enter your range: ");
let random = Math.floor(Math.random() * max) + 1;

let guess = prompt("Enter your guess number: ");

while(true){
    if(guess == "quit"){
        console.log("User Quit");
        break;
    }
    if(guess == random){
        console.log("Your Guess was correct. Congrats! random number is: ",random);
        break;
    }
    else if(guess > random){
        guess = prompt("Your guess number was too large.Please enter small number");    }
    else{
        guess = prompt("Your guess number was too small.Please enter large number");
    }   
}