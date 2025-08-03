let div = document.querySelector(".div");
let body = document.querySelector("body");
div.addEventListener("mouseenter",function(){
    console.log("Mouse entered");
})

let btn = document.createElement("button");
btn.innerText = "Click me!";
body.append(btn);

btn.addEventListener("click",function(){
    btn.style.backgroundColor = 'red';
})
