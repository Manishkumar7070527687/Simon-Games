// async function greet(){ 
//     return "Hello jii"
// }

// greet() // promise return krega 
// .then(()=>{
//     console.log("Promise successfull");
// })
// .catch((Err)=>{
//     console.log("REject",Err);
// })

// let demo = async ()=>{ return 5}


                                // async and await function 


// function getNum(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random() * 10)+1;
//             console.log(num);
//             resolve();
//         },1000)
//     })
// }

// async function greet() {
//     await getNum();
//     await getNum();
//     await getNum();
// }
                                            // color changed by asyn function and await function 
// function changedColor(color,delay){
//     let h1 = document.querySelector("h1");
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random()*5)+1;
//             if(num  > 3){
//                 reject("Promise rejected")
//             }
//             h1.style.color = color;
//             console.log(`color changted to ${color}`);
//             resolve("Color Changed!");
//         },delay);
//     })
// }

// async function call(){
//     try{
//         await changedColor("red",2000);
//         await changedColor("blue",2000);
//         await changedColor("brown",2000);
//     }
//     catch(err){
//         console.log("Error caught");
//         console.log(err);
//     }
//     let a = 4;
//     console.log(a);
//     console.log(a+5);
// }
// // call();


// let student = {
//     name : "MAnish",
//     marks : 98
// };

// let res = JSON.stringify(student);
// console.log(res);

                                        //API


// let url = "https://catfact.ninja/fact"      

// fetch(url)//promise return krta h
// // .then((res)=>{
// //     console.log(res);
// //     console.log(res.json()
// //     .then((data)=>{
// //         console.log(data);
// //     })); // promise return krtaa h
// // })
// .then((res)=>{
//     return res.json();// return kiya 
// }) 
// .then((data)=>{  // then function chla 
//     console.log("data1 = ",data.fact);//exact value print hoga console me
//     return fetch(url);
// })
// .then((res)=>{
//     return res.json();
// })
// .then((data2)=>{
//     console.log("data2 = ",data2.fact);
// })
// .catch((err)=>{
//     console.log(err);
// })

                            //  async and await using to fecth API

let url = "https://catfact.ninja/fact"      

async function getFacts() {
    try{    
    let res = await fetch(url);
    let data = await res.json();
    console.log(data.fact);

    let res2 = await fetch(url);
    let data2 = await res2.json();
    console.log(data2.fact);
    }
    catch(err){
        console.log("Error- ",err);
    }
    console.log("Bye!");
}