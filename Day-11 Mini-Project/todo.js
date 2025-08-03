let btn = document.querySelector("button");

let inp = document.querySelector("input");

let ul = document.querySelector("ul");

btn.addEventListener("click",function(){

    
    let li = document.createElement("li");
    li.innerText = inp.value;
    ul.appendChild(li);
    inp.value = "";

    let dleBtn = document.createElement("button");
    dleBtn.classList.add("delete");
    dleBtn.innerText = "Delete"
    li.appendChild(dleBtn);
})

ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){
        let item = event.target.parentElement;
        item.remove();
        console.log("Deletd");
    }
})