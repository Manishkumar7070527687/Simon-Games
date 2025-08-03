let gameSeq= [];
let userSeq= [];

let started = false;
let level = 0;
 

let btns = ["pink","green","yellow","blue"]; // colors 

let h2 = document.querySelector("h2");
 
document.addEventListener("keyup",function(){
    if(started == false){
        started = true;
        console.log("Game has been started");
        
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash"); // add evey ranClr to class flash 
    setTimeout(()=>{
        btn.classList.remove("flash")//after 300ms delete flash class
    },300);
    
}
function userFlash(btn){
    btn.classList.add("userflash"); // add evey ranClr to class flash 
    setTimeout(()=>{
        btn.classList.remove("userflash")//after 300ms delete flash class
    },300);
    
}

function levelUp(){
    userSeq= [];
    level++;     // level up by 1
    h2.innerText = `Level ${level}`
    
    // Random color generate 
    let ranIdx = Math.floor(Math.random() * 4);// index 
    let ranClr = btns[ranIdx];  // value of color
    let ranBtn = document.querySelector(`.${ranClr}`); // random button genertae
    
    // console.log(ranIdx);
    // console.log(ranClr);
    // console.log(ranBtn);
    
    gameSeq.push(ranClr);
    console.log("Game seq",gameSeq);
 

    gameFlash(ranBtn);  // pass the random bttn in flash btn which i want to reflect with background clor white
}

function check(idx){
  
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,900);
        }
    }
    else{
        h2.innerHTML = `Game Over. Your score was ${level - 1} <br/> Press any key to start the game.`;
        let body = document.querySelector("body");
        body.style.backgroundColor = 'red';
        
        setTimeout(function(){
            body.style.backgroundColor = 'white';

            reset();
            
        },150);
        
    }
    
}

function btnPress(){
    
    let btn = this;
    // console.log(btn);// color dega
    userFlash(btn);
    
    let userclr = btn.getAttribute("id");
    userSeq.push(userclr);
    console.log(userSeq);
    
    check(userSeq.length-1);
}

let boxes = document.querySelectorAll(".box");

for( let btns of boxes){
    btns.addEventListener("click", btnPress);
}

let span = document.querySelector("span");
let heightScore = span.innerText;
function reset(){
    if(heightScore < level - 1){
        heightScore = level -1;
        
            let h1 = document.querySelector(".score");
            h1.innerText=`Your Heighest score is: ${heightScore}`;
    }

    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
 }

