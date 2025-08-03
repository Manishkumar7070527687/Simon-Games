// let msg = "      Manish      "
// console.log(msg);
// let msg2 =msg.trim();
// console.log(msg2);

// let msg = "manish suraj"
// let msg2=msg.toUpperCase();
// console.log(msg2);
// let msg3 = msg.toLowerCase();
// console.log(msg3);

// let str = "                           Manish   "
// let newstr = str.trim().toUpperCase();
// console.log(newstr);

// let str = "Manish"
// let str2 = str.slice(1); // by default starting 1 to full length ending point
// let str3 = str.slice(2,5); // start included ending not included
// let str4 = str.slice(-2) // it mean -3 = length - 3 ==> 6-2 = 4; ==> its work slice(4) ==> sh
// console.log(str2);
// console.log(str3);
// console.log(str4);


// let str= "apnacollege "
// let str2 = str.replace("apna", "Mera");
// console.log(str2);

// let str3 = str.repeat(3);
// console.log(str3);

// let arr = ['Manish' , 'Kumar','Pawan'];
// console.log(arr);

// let arr = [7,0,2,1];
 
// let n =3;
// let newarr = arr.slice(-n);
// console.log(newarr); 

// let str = prompt("enter a string");

// if(str.length == 0){
//     console.log("string is empty");
// }
// else{
//     console.log("Sting is not empty");
// }

// let str = prompt("Enter a string");
// let ind = 4;
// if(str[ind] == str[ind].toLowerCase()){
//     console.log("Lowercase");
// }
// else{
//     console.log("Not lowercase");
// }


// let str = prompt("Enter a string");

// console.log(str);

// console.log(str.trim());

let arr = ['Manish',1,2,5,43,9,3];
let x = 43;

if(arr.indexOf(x) != -1){
    console.log("Exists in array");
}
else{
    console.log("Not exist in array");
}