// function hello (){
//     console.log("Hello world");
// }
 

// function print1to5(){
//     for(let i = 1; i <= 5;i++){
//         console.log(i);
//     }
// }

// print1to5();3

// function rollDice(){
//     let dice = Math.floor(Math.random() * 6) + 1;
//     console.log(dice);
// }

// rollDice();


// function print(name,age){
//     console.log(`${name}'s ${age}`);
// }

// print("Manish kuamr",19);
// print("Manish kuamr");

// function sum(a,b){
//     console.log(a+b);
// }

// sum(1,2);
// sum(8,2);
// sum(4,5);

// function avg(a,b,c){
    //     console.log((a+b+c) / 3);
    // }
    
    // avg(10,15,5);
    
    
// function printTable(n){
//     for(let i=n;i<=n*10;i += n){
//         console.log(i);
//     }
// }
            
// printTable(375);


// function sum(a,b){
//     return a+b;
// }

// //  let x = sum(3,5);
//  let x = sum(sum(3,7),5);
// console.log(x);
        

// function printSum(n){
//     let sum = 0;
//     for(let i=1;i<=n;i++){
//         sum += i;
//     }
//     return sum;
// }

// let ans = printSum(100);
// console.log(ans);


// let str =["Hii","Hello","Bye","!"]

// function join(str){
//     let result = "";

//     for(let i=0;i<str.length;i++){
//         result += str[i];
//     }
//     return result;
// }

// let ans = join(str);
// console.log(ans);

// function outer(){
//     let x =375;
//     function inner(){
//         console.log(x);
//     }
//     inner();
// }

// outer();

// let greet = "Hello";

// function outer(){
//     let greet = "Namste";
//     console.log(greet);

//     function inner(){
//         console.log(greet);
//     }
    
//     inner();
// }

// console.log(greet);
// outer();


// function multiple(func,count){
//     for(let i=1;i<=count;i++){
//         func();
//     }
// }

// let greet = function(){
//     console.log("Hii Manish, I Love You");
// }

// multiple(greet,5);

// let odd = function(n){
//     console.log(!(n % 2 == 0));
// }

// let even = function(n){
//     console.log(n % 2 == 0);
// }

// function oddOrEven(request){
//     if(request == "odd"){
//         let odd= function(n){
//             console.log(!(n % 2 == 0));
//         }
//         return odd;
//     }

//     else if(request == "even"){
//         let even = function(n){
//             console.log(n % 2 == 0);
//         }
//         return even;
//     }
//     else {
//         console.log("Wrong Request");
//     }
// }

// let request = "even";

// let func = oddOrEven(request);
// func(19);





// const calculator = {
//     num : 375,
//     add : function(a,b){
//         return a+b;
//     },
//     sub : function(a,b){
//         return a-b;
//     },
//     mul : function(a,b){
//         return a*b;
//     }
// }




const calculator = {
    add (a,b){
        return a+b;
    },
    sub(a,b){
        return a-b;
    },
    mul(a,b){
        return a*b;
    }
}