const squares =document.querySelectorAll(".square");
const startbtn =document.querySelector("#start-btn");
const timeleft=document.querySelector('#time');
const score =document.querySelector('#score');

let result =0;
let timer =null;
let hitposition;
let currenttime = 30;
let countdowntimer = null;

function randomsquare(){
 squares.forEach(square=>{
 square.classList.remove('mole')
})

// let randompos=squares[Math.floor(Math.random()*9)] 
// console.log(randompos); <div class="square" id="5"></div>
// console.log(Math.floor(Math.random()*9)); 4

let randomsquare=squares[Math.floor(Math.random()*9)] 
 randomsquare.classList.add('mole');

 hitposition=randomsquare.id;
}

squares.forEach(square=>{
  square.addEventListener('mousedown',()=>{
    if(square.id === hitposition){
      result++;
      score.textContent = result;
      hitposition=null;
    }
  })
})

function moveMole(){
  timer=setInterval(randomsquare ,500)
}


function countdown(){
  currenttime--;
  timeleft.textContent=currenttime;

  if(currenttime === 0){
    clearInterval(countdowntimer);
    clearInterval(timer);
    
    alert(`GAME OVER! You score is ${result}`);
  }
}


startbtn.addEventListener("click",function(){
 alert("Start!!")
  // clearInterval(timer);
  // clearInterval(countdowntimer);
    result =0;
    score.textContent=0;
    currenttime =30;
    timeleft.textContent= currenttime;
  moveMole();
  countdowntimer =setInterval(countdown ,500)
})