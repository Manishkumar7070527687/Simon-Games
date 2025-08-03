let url = "https://v2.jokeapi.dev/joke/Any?safe-mode";

let btn = document.querySelector("button")
let ul = document.querySelector("ul");



btn.addEventListener("click",async ()=>{
    let joke = await getJokes();
    let li = document.createElement("li");
    li.innerText = joke.setup;

    if(joke.type =="single"){
        li.innerText = joke.joke;
    }
    else if(joke.type == "twopart"){
        li.innerText= `${joke.setup} - ${joke.delivery}`;
    }
    else{
        li.innerText = "No joke found🤣"
    }
    ul.appendChild(li);
    console.log(joke.setup);
})

async function getJokes(){
    try{
        let res = await axios.get(url);
        return res.data;
    }
    catch(err){
        return [];
    }
}