
let url = "http://universities.hipolabs.com/search?name="
let inp = document.querySelector("input");
let btn = document.querySelector("button");

let clearBtn = document.querySelector("#clearBtn")

let ul = document.querySelector("#list");
btn.addEventListener("click",async ()=>{
    let country =inp.value;
    console.log("Button was clicked");
    let cllgArr = await getColleges(country);

    show(cllgArr);   

})

function show(cllgArr){
    // inp.value =""
    ul.innerText=""
    for(col of cllgArr){
        let li = document.createElement("li");
        console.log(col.name);
        li.innerText = col.name;
        ul.appendChild(li);
    }
 
}

async function getColleges(country){
    try{
        let res = await axios.get(url + country);
        return res.data;
    }catch(err){
        console.log(err);
        return []; // empty array
    }
}

inp.addEventListener("input",()=>{
    clearBtn.style.display = inp.value ? "block" : "none"
})
clearBtn.addEventListener("click",()=>{
    inp.value = ""
    clearBtn.style.display = "none"
    inp.focus();//After clear puts the cursor on input for re-type means--> focus
})
 