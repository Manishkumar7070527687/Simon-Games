// function one(){
//     return 1;
// }

// function two(){
//     return one() + one();
// }

// function three(){
//     let ans = two() + one();
//     console.log(ans);
// }
// three();

// Asynchromus NATURE

// CALLBACK HELL

// let h1 = document.querySelector("h1");

// function ChangeColor(color,delay,NextColorChange){// NextColorChange call back functoin h
//     setTimeout(()=>{
//         h1.style.color = color;
//         NextColorChange();  // call back ko call kr rhe h
//     },delay)
// }

// ChangeColor("red",1000,()=>{
//     ChangeColor("blue",1000,()=>{
//         ChangeColor("pink",1000,()=>{
//             ChangeColor("brown",1000);
//         })
//     })
// });

// function saveToDB(data, success, failure) {
//   let internetSpeed = Math.floor(Math.random() * 10) + 1;

//   if (internetSpeed > 4) {
//     success(); //callback
//   } else {
//     failure(); // callback
//   }
// }

// saveToDB(                                // call back hell problrm for begginers to understanding the code
//   "MAnish Kumar",
//   () => {
//     console.log("Success: data was saved");
//     saveToDB(
//       "Rohit Kumar",
//       () => {
//         console.log("Success2: data was saved");
//       },
//       () => {
//         console.log("Failure : data was not saved");
//       }
//     );
//   },
//   () => {
//     console.log("Failure : data was not saved");
//   }
// );

// promise pr pormise


// function saveToDB(data) {
//   return new Promise((resolve, reject) => {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//       resolve("Success: data was saved");
//     } else {
//       reject("Error: data was saved");
//     }
//   });
// }

// saveToDB("Apna College")
//   .then((msg) => {
//     console.log("Data1 saved");
//     console.log(msg);
//     return saveToDB("Pawan");
//   })
//   .then((msg) => {
//     console.log("Data2 saved");
//     console.log(msg);
//     return saveToDB("Manish");
//   })
//   .then((msg) => {
//     console.log(msg);
//     console.log("Data3 saved");
//   })
//   .catch((err) => {
//     console.log("Data was rejected");
//     console.log(err);
//   });


// CALLBACK HELLL WALE CODE KO AB PROMISE SE KRNGE

let h1 = document.querySelector("h1");

function ColorChanged(color,delay){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      h1.style.color = color;
      resolve();
    },delay)
  })
}

ColorChanged("red",1000)
.then(()=>{
  console.log("Red color was Completed");
  return ColorChanged("blue",1000);
})
.then(()=>{
  console.log("blue color was Completed");
  return ColorChanged("orange",1000);
})
.then(()=>{
  console.log("Orange was Completed");
})
.catch(()=>{
  console.log("Error: Color not changed!");
})