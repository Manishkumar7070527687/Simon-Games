//q1

// let arr = [5,3,8,6,4,2];


// function larger(num){
//     for(let i =0;i<arr.length;i++){
//         if(arr[i] > num){
//             console.log(arr[i]);
//         }
//     }
// }

// larger(3);

//q2


// let str = "abcjfbcbcbshsbabcbn";

// function unique(){
//     let ans = "";

//     for(let i = 0; i< str.length;i++){
         
//         let ch = str[i];

//         if(ans.indexOf(ch) == -1){
//             ans += ch;
//         }
//     }
//     return ans;
// }
// console.log(unique());

// q3
// let city = ["Australia","Germany","United States of America"];

// function state(city){
//     let ans = 0;
//     let result = "";
//     for(let i =0;i<city.length;i++){
//         if(city[i].length > ans){
//             ans = city[i].length;
//             result  = city[i];
//         }
//     }
//     return result;
// }

// console.log(state(city));

// q4

// let str = "Manish";

// function vowel(str){

//     let count = 0;
//     for( let i = 0 ; i < str.length;i++){
//         if(str [i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u'){
//             count++;
//         }
//     }
//     return count;
// }

// console.log(vowel(str));

let start = 100;
let end = 200;

function gen(start,end){
    let diff = end - start;
    
    return Math.floor(Math.random() * diff ) + start ;
}

console.log(gen(start,end));