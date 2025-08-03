let btn = document.createElement("button");
btn.innerText = "Click me";

let input = document.createElement("input");


let body = document.querySelector("body");
body.append(btn);
body.prepend(input);

btn.setAttribute("id","btn");
input.setAttribute("placeholder","Username");

let id = document.querySelector("#btn");
id.style.backgroundColor='red'

btn.style.color = "white"

let h1 = document.createElement("h1");
h1.innerText = "DOM Practise";
h1.style.color = "white";
h1.style.backgroundColor = "blue"
body.append(h1);

let p = document.createElement("p");
p.innerHTML = "Apna College <b>Delta</b> Practise";
body.append(p);