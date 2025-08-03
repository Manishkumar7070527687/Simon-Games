// let buttons = document.querySelectorAll("button");

// function sayHello() {
//     alert("Hello");
// }
// function sayName() {
//     alert("Manish kumar");
// }

// for (let btn of buttons) {
//     // btn.onclick = sayHello;
//     // btn.onmouseenter = function() {
//     //     console.log("Mouse entered button");
//     // };

// //     btn.addEventListener("click",sayHello);
// //     btn.addEventListener("click",sayName);
//     btn.addEventListener("dblclick",()=>{
//         console.log("you doubled clicked");
//     })
// }



// let div = document.querySelector("div");
// div.addEventListener("mouseenter",()=>{
//     console.log("Mouse is entered");
// })


// let btn = document.querySelector("button");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");
// let p = document.querySelector("p");

// function changeColor (){
//     console.log(this.innerText);
//     this.style.backgroundColor= 'pink'
// }

// btn.addEventListener("click",changeColor)
// h1.addEventListener("click",changeColor)
// h3.addEventListener("click",changeColor)
// p.addEventListener("click",changeColor)


// let btn  = document.querySelector("button");

// btn.addEventListener("dblclick",function(event){
    //     console.log(event);
    // })


// let btn  = document.querySelector("button");
// let inp = document.querySelector("input");

// inp.addEventListener("keydown",()=>{
//     console.log("Key was Pressed");
// })

// inp.addEventListener("keyup",(event)=>{
//     console.log("Key was released");
//     console.log(event.key);
//     console.log(event.code);
//     console.log(event.type);
// })



// inp.addEventListener("keydown",function(event){
//     if(event.code == "ArrowUp"){
//         console.log("object moves forward");
//     }
//     else if(event.code == "ArrowDown"){
//         console.log("object moves backward");
//     }
//     else if(event.code == "ArrowLeft"){
//         console.log("object moves left");
//     }
//     else if(event.code == "ArrowRight"){
//         console.log("object moves right");
//     }
//     else{
//         console.log("Invalid code");
//     }
// })


// inp.addEventListener("keydown",function(event){
//     if(event.code == "KeyU"){
//         console.log("object moves forward");
//     }
//     else if(event.code == "KeyD"){
//         console.log("object moves backward");
//     }
//     else if(event.code == "KeyL"){
//         console.log("object moves left");
//     }
//     else if(event.code == "KeyR"){
//         console.log("object moves right");
//     }
//     else{
//         console.log("Invalid code");
// //     }
// // })
//  let form  = document.querySelector("form");

// // form.addEventListener("submit",function(event){
// //     event.preventDefault();
// //     console.log("Form submitted");
// // })

// form.addEventListener("submit",function(event){
//     event.preventDefault();
    
//     // console.dir(form);
//     // let user = document.querySelector("#user");
//     // let pass = document.querySelector("#pass");
//     // console.log(user.value);
//     // console.log(pass.value);
//     // alert(`Hii, I m ${user.value} and your password is ${pass.value}`)
// })



// let user = document.querySelector("#user");
// user.addEventListener("change",function(){
//     console.log("Input changed");
//     console.log(`Final value,${user.value}`);
// })
// user.addEventListener("input",function(){
//     console.log("Input event");
//     console.log(`Final value,${user.value}`);
// })

let input = document.querySelector("#text");
let p = document.querySelector("p");
input.addEventListener("input",function(){
    console.log(input.value);
    p.innerText = input.value;
})