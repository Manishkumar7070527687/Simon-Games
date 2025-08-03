// cats fact api


// let btn = document.querySelector("button");

// btn.addEventListener("click",async ()=>{
//     let result =await getFact();
//      let ul = document.querySelector("ul");
//      let li = document.createElement("li");
//      li.innerText = result;
//      ul.append(li);
// })

// let url = "https://catfact.ninja/fact"      

// async function getFact(){
//     try{
//         let res = await axios.get(url);
//         console.log(res.data.fact);
//         return res.data.fact;
//     }
//     catch(err){
//         return err;
//     }
// }


                        // dog images API

// let url = "https://dog.ceo/api/breeds/image/random"

// let btn = document.querySelector("button");
// let img = document.querySelector(".img");
// btn.addEventListener("click", async ()=>{
//     let link = await getImages();
//     img.setAttribute("src",link);
//     // console.log(link);
// })

// async function getImages(){
//     try{
//         let res =await axios.get(url);
//         return res.data.message;
//     }
//     catch(err){
//         return err;
//     }

// }


// headers key value 

let url = "https://icanhazdadjoke.com/"

async function getJokes() {
    try{
        const config = {headers: {Accept : "application/json"}};// convert to json from html
        let jokes = await axios.get(url, config);
        console.log(jokes.data);
    }
    catch(err){
        return err;
    }
}