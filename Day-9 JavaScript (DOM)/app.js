// let smallImages = document.getElementsByClassName("oldImg");

// for(let i=0;i<smallImages.length;i++){
//     smallImages[i].src = "assets/spiderman_img.png" ;
//     console.log(`The value is changedt at index ${i}`);
// }

// let tagName = document.getElementsByTagName("P")
// console.log(tagName);

// let querry = document.querySelector("p");
// let querry1 = document.querySelector(".oldImg");
// console.dir(querry);
// console.dir(querry1);

// let querry2 = document.querySelector("div a");
// console.dir(querry2);

// let para = document.querySelector("p");
// console.log(para.innerText);
// console.log(para.innerHTML);


// let get = document.querySelector("img")
// console.log(get);
// // get.setAttribute('src',"assets/creation_3.jpeg" );
// let set = get.setAttribute('src',"assets/creation_3.jpeg");
// console.log(set);


// let links = document.querySelectorAll(".box a");

// for(let i = 0; i< links.length;i++){
//     links[i].style.color = "red";
// }

// let img = document.querySelector("img");
// img.classList();

let div = document.createElement("div")
let h1 = document.createElement("h1")
let p = document.createElement("p")

h1.innerText = "Hey i m red h1";
p.innerText = "Hey i m blup p";

div.append(h1);
div.append(p);

let body = document.querySelector("body")
body.prepend(div);

h1.style.color="red"
p.style.color="blue"

div.style.backgroundColor = 'pink'
div.style.border = "5px solid black"