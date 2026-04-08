//SNAKE WATER GAN GAME

/*function getComputerChoices() {
  let choices=['S','W','G'];
let randomIndex=Math.floor(Math.random()*choices.length);
return choices[randomIndex];
}

function ChackWinner(UserChoices,ComputerChoices) {
  if(UserChoices===ComputerChoices){
    console.log("THE MATCH WAS DRAW, PLEASE PLAY AGAIN");
  }else if((UserChoices==='S'&& ComputerChoices==='W')||(UserChoices==='W'&& ComputerChoices==='G')||(UserChoices==='G'&& ComputerChoices==='S')){
    alert('YOU WINE,PLAY AGAIN');
  }else{
    alert('YOU LOSS,PLAY AGAIN');
  }
  
}


function playAgain() {
  playAgain=true;

  while(playAgain){
    let UserChoices=prompt("ENTER YOUR CHOICES(S,W,G):").toUpperCase;
    console.log(UserChoices);
    while(!['S','W','G'].includes(UserChoices)){
      UserChoices=prompt("INVALID INPUT.PLEASE ENTER YOUR CHOICES");
      
    }
    let ComputerChoices =getComputerChoices();
    console.log("User Choice:", UserChoices);
    console.log("Computer Choice:", ComputerChoices);
    ChackWinner(UserChoices,ComputerChoices);
    playAgain=confirm("DO YOU WANT TO PLAY AGAIN?");
  }
}
playAgain();*/

/*let choices=['S','W','G'];
let UserChoices=prompt("PLEASE ENTER YOUR CHOICES");
let randomIndex=Math.floor(Math.random()*choices.length);
return choices[randomIndex];



if (UserChoices===randomIndex) {
  console.log("THE MATCH WAS DRAW,PLAY AGAIN");
}else if((UserChoices==='S'&& randomIndex==='W')||(UserChoices==='W'&& randomIndex==='G')||(UserChoices==='G'&& randomIndex==='S')){
alert('YOU WINE,PLAY AGAIN');
}else{
  alert('YOU LOSS,PLEASE TRY AGAIN');
}*/

//PRACTIS SET

/*let promise = new Promise(resolve  => {
  setTimeout((c) =>resolve("clone"),3000)
});
promise.then(alert);*/


/*console.log("THE FOOD COMEING FROM MY SHOP. ");

let food =new Promise((resolve) => {
  setTimeout(() => {
    resolve("YOUR FOOD IS COME.")
  }, 1000);
});

food.then((msg)=>{
console.log(msg);

});*/

//ASYNC-AWAIT USE

/*async function showData(){
  console.log("DATA IS COMEING");

  let result=await getData();

  console.log("I AM WAITING WHEN  " + result);
 
   console.log("WORK WAS FINISH");
}


function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
    resolve("YOUR DATA IS COME.")
  }, 3000);
  })
}

showData();*/

/*const rating=document.querySelectorAll(".rating");
const btn1=document.querySelector(".btn");
const container=document.querySelector(".container");
let selectedRating = "";

rating.forEach((ratingE1)=>{
  ratingE1.addEventListener("click",(Event)=>{
   selectedRating= Event.target.innerText || Event.target.parentNode.innerText;
    ratingE1.target.add("active");
    ratingE1.target.parentNode.add("active");
  })
})

btn1.addEventListener("click",()=>{
if (selectedRating!=="") {
  container.innerHTML=`<strong>Thank you!</strong>
        <br>
        <br>
        <strong>Feedback: ${selectedRating}</strong>
        <p>We'll use your feedback to improve our customer support.</p>
        `;
}
});
 
function removeActive(){
  rating.forEach((ratingE1)=>{
    ratingE1.classList.remove("active");
  });
}*/

//RANDOM EMOJI

/*const section=document.querySelector(".section");
const btn=document.querySelector(".btn");
const emojiName=document.querySelector(".emoji-name");

const emoji=[];
async function getEmoji(){
   let response = await fetch(
    "https://emoji-api.com/emojis?access_key=773b58f681fb786fafdb8392e8b8a75ddc177fd1"
  );
   data= await response.json();

   for (let i = 0; i < 1500; i++) {
    emoji.push({
      emojiName: data[i].character,
      emojiCode: data[i].unicodeName,
    });
  }
}

getEmoji();


btn.addEventListener("click",()=>{
  const ramdomNum=Math.floor(Math.random() * emoji.length);
  btn.innerText=emoji[ramdomNum].emojiName;
  emojiName.innerText=emoji[ramdomNum].emojiCode;
});*/

//ROCK PAPER SICESSER GAME

/*const buttons = document.querySelectorAll("button");
const resultEl = document.getElementById("result");
const playerScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");

let playerScore = 0;
let computerScore = 0;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const result = playRound(button.id, computerPlay());
    resultEl.textContent = result;
    
  });
});

function computerPlay() {
  const choices = ["rock", "paper", "scissors"];
  const randomChoice = Math.floor(Math.random() * choices.length);
  return choices[randomChoice];
}

function playRound(playerSelection, computerSelection) {
  if (playerSelection === computerSelection) {
    return "It's a tie!";
  } else if (
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper")
  ) {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    return "You win! " + playerSelection + " beats " + computerSelection;
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    return "You lose! " + computerSelection + " beats " + playerSelection;
  }
}*/


//MULTIPLECATION CALCLUTER


/*const num1=Math.floor(Math.random() * 10);
const num2=Math.floor(Math.random() * 10);

const form=document.querySelector(".form");
const scoreE1=document.querySelector(".score");
const question=document.querySelector("#question");
const input=document.querySelector(".input");
const btn=document.querySelector(".btn");
let score = JSON.parse(localStorage.getItem("score"));

if(!score){
  score=0;
}
scoreE1.innerText=`score: ${score}`;
question.innerText=`What is ${num1} multiply by ${num2}?`;

let randomNumber=num1*num2;

form.addEventListener("submit",()=>{
let userAns= +input.value;


if (userAns==randomNumber) {
  score++;
  updateLocalStorage();
}else{
  score--;
  updateLocalStorage();
}
});

function updateLocalStorage() {
  localStorage.setItem("score", JSON.stringify(score));
}*/

//DIGITAL CLOCK

/**const clockE1=document.querySelector(".clock");
const hourE1=document.querySelector("#hour");
const minutesE1=document.querySelector("#minutes");
const secondsE1=document.querySelector("#seconds");
const ampmE1=document.querySelector("#ampm");

function updateClock(){

let h=new Date().getHours();
let m=new Date().getMinutes();
let s=new Date().getSeconds();
let ampm="AM";

if(h>12){
  h=h-12;
  ampm="PM";
}

  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  hourE1.innerText=h;
  minutesE1.innerText=m;
  secondsE1.innerText=s;
ampmE1.innerText=ampm;

setTimeout(()=>{
updateClock();
},1000);
}

updateClock();*/


/*const startEl = document.getElementById("start");
const stopEl = document.getElementById("stop");
const resetEl = document.getElementById("reset");
const timerEl = document.getElementById("timer");

let interval;
let timeLeft = 1500;

function updateTimer() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  let formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

  timerEl.innerHTML = formattedTime;
}

function startTimer(){
  interval=setInterval(() => {
    timeLeft--;
    updateTimer();

    if(timeLeft===0){
      clearInterval(interval);
      alert(`TIME IS UP!`);
      timeLeft=1500;
      updateTimer();
    }
  }, 1000);
}

function stopTimer(){
clearInterval(interval);
}

function resetTimer(){
  clearInterval(interval);
  timeLeft=1500;
  updateTimer();

}

startEl.addEventListener("click",startTimer);
stopEl.addEventListener("click",stopTimer);
resetEl.addEventListener("click",resetTimer);*/


//Tic-Tac-Teo Game

/*const container=document.querySelector(".game--container");
const btn=document.querySelectorAll(".cell");
const statusE1=document.querySelector(".game--status");
const resetBtn=document.querySelector(".game--restart");
let currentPlayer="X";


function turnPlayer(){
return currentPlayer=="X"?"O":"X";

}


function chackWine(){

let Wins=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6],
]

Wins.forEach((e)=>{
if((btn[e[0]].innerText===btn[e[1]].innerText) && (btn[e[2]].innerText===btn[e[1]].innerText) && (btn[e[0]].innerText && e.innerText !=='')){
statusE1.innerText= 'CONGRACULATIONS ' + btn[e[0]].innerText  + ' IS WINE';


}
return;
});

}

Array.from(btn).forEach((element)=>{
element.addEventListener("click",()=>{
if(element.innerText===''){
  element.innerText=currentPlayer;
   chackWine();
     currentPlayer=turnPlayer();
   
}
});
});

resetBtn.addEventListener("click",()=>{
  Array.from(btn).forEach((element)=>{
    element.innerText="";
    statusE1.innerText="";
    turnPlayer();
    chackWine();
  });
});*/


//CONSTRUCTOR USE

/*const btnE1=document.querySelector(".btn");
const inputE1=document.querySelector(".input");
const restBtn=document.querySelector(".restBtn");
const heading=document.querySelector(".heading");
len="7";
class password {
  constructor(){
    console.log("WELCOME TO GENARATOR PASSWORD.");
    this.pass="";
  }
  generatePassword(len){
    let char="abcdefghijklmnopqrstuvwxyz";
    let num="1234567890";
    let specil="!@#$%^&*()";
    if(len<3){
  alert("PLEASE GENARATOR MINIMUM 3 DIGIT PASSWORD");
  return"";
    }else{
      this.pass="";
      let i=0;
      while(i<len){
        this.pass +=char[Math.floor(Math.random() * char.length)];
         this.pass +=num[Math.floor(Math.random() * num.length)];
          this.pass +=specil[Math.floor(Math.random() * specil.length)];
          i ++;
      }
      
      return this.pass.slice(0,len);
    }
  }
}
let p=new password();
console.log(p.generatePassword(7));

btnE1.addEventListener("click",()=>{
inputE1.value=p.generatePassword(len);
});


restBtn.addEventListener("click",()=>{
 inputE1.value="";
});*/



//RANDOM EMOJI GENARATE

/*const btnEl = document.getElementById("btn");
const emojiNameEl = document.getElementById("emoji-name");

const emoji = [];

async function getEmoji() {
  let response = await fetch(
    "https://emoji-api.com/emojis?access_key=773b58f681fb786fafdb8392e8b8a75ddc177fd1"
  );

   const data = await response.json();

  for (let i = 0; i < 1500; i++) {
    emoji.push({
      emojiName: data[i].character,
      emojiCode: data[i].unicodeName,
    });
  }
}
(async function() {
  

 await getEmoji();

btnEl.addEventListener("click", () => {
  const randomNum = Math.floor(Math.random() * emoji.length);
  btnEl.innerText = emoji[randomNum].emojiName;
  emojiNameEl.innerText = emoji[randomNum].emojiCode;
});

})();*/


// basic async/await with promise

/*function getdata() {
  return new Promise((resolve)=>{
    setTimeout(() => {
      resolve("DATA RECEIVED!")
    }, 2000);
  })
}

async function showData(){
  const result=await getdata();
  console.log(result);
  
}

showData();

//fetching data getUser

async function getUser() {
  const response=await fetch("https://emoji-api.com/emojis?access_key=773b58f681fb786fafdb8392e8b8a75ddc177fd1");
  const data= await response.json();
  console.log(data);
  
}
getUser();

//Uasing async/await inside a loop

async function printNumber() {
  for (let  i= 1; i <=3; i++) {
   await new Promise(resolve => 
    setTimeout(resolve,1000));
   
   console.log((i));
   
  }
}
printNumber();

//async funcation returning a value

async function add(a,b) {
  return a+b;
}
add(5,10).then(result=>console.log(result));*/


/*function calculateLoan() {
  const loanAmountValue = parseFloat(document.getElementById("loan-amount").value);
   const interestRateValue = parseFloat(document.getElementById("interest-rate").value);
   const MonthsToPayValue = parseFloat(document.getElementById("months-to-pay").value);

 const interest = (loanAmountValue * (interestRateValue * 0.01)) / MonthsToPayValue;

  const monthlyPayment = (loanAmountValue / MonthsToPayValue + interest).toFixed(2);

  document.getElementsByClassName(
    "payment"
  )[0].innerHTML = `Monthly Payment: ${monthlyPayment}`;
}


const btnE1=document.querySelector(".btn");
btnE1.addEventListener("click",()=>{
  calculateLoan();
});*/




/*const starsEl = document.querySelectorAll(".fa-star");
const emojisEl = document.querySelectorAll(".far");
const colorsArray = ["red", "orange", "lightblue", "lightgreen", "green"];

updateRating(0);

starsEl.forEach((starE1,index)=>{
starE1.addEventListener("click",()=>{
updateRating(index);
});
});

function updateRating(index) {
  starsEl.forEach((starE1,idx)=>{
    if(idx<index + 1){
    starE1.classList.add("active");
    }else{
      starE1.classList.remove("active");
    }
  });


  emojisEl.forEach((emojiEl)=>{
     emojiEl.style.transform = `translateX(-${index * 50}px)`;
    emojiEl.style.color = colorsArray[index];
  });
}*/

//advance memory flip game


// 🎮 Game Logic Elements
/*const board = document.querySelector(".game-board");
const movesDisplay = document.getElementById("moves");
const timeDisplay = document.getElementById("time");
const bestScoreDisplay = document.getElementById("best-score");
const restartBtn = document.getElementById("restart");
const resetScoreBtn = document.getElementById("reset-score");
const difficultySelect = document.getElementById("difficulty");

// 🎵 Sounds
const flipSound = document.getElementById("flip-sound");
const matchSound = document.getElementById("match-sound");
const winSound = document.getElementById("win-sound");

// 🌗 Theme Switch
const themeSwitch = document.getElementById("theme-switch");

let emojis = ["🍎","🍊","🍋","🍉","🍓","🍇","🍒","🍍","🥝","🍌","🍑","🥥","🍐","🍈","🥕","🍅","🍆","🌶"];
let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matched = 0;
let timer = 0;
let timerInterval = null;

//🎯 Get grid size based on difficulty
function getGridSize() {
  switch (difficultySelect.value) {
    case "easy": return 4;
    case "medium": return 6;
    case "hard": return 8;
  }
}

// 🔀 Shuffle function
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// 🚀 Start Game
function startGame() {
  clearInterval(timerInterval);
  timer = 0;
  moves = 0;
  matched = 0;
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  timeDisplay.textContent = 0;
  movesDisplay.textContent = 0;

  let gridSize = getGridSize();
  let totalCards = (gridSize * gridSize) / 2;
  let selectedEmojis = shuffle(emojis).slice(0, totalCards);
  cards = shuffle([...selectedEmojis, ...selectedEmojis]);

  board.innerHTML = "";
  board.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;

  cards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${emoji}</div>
        <div class="card-back">❓</div>
      </div>`;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });

  timerInterval = setInterval(() => {
    timer++;
    timeDisplay.textContent = timer;
  }, 1000);
}

// 🎴 Flip Card
function flipCard() {
  if (lockBoard || this === firstCard) return;
  this.classList.add("flipped");
  flipSound.play();

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

// 🔎 Check for Match
function checkMatch() {
  const firstEmoji = firstCard.querySelector(".card-front").textContent;
  const secondEmoji = secondCard.querySelector(".card-front").textContent;
  moves++;
  movesDisplay.textContent = moves;

  if (firstEmoji === secondEmoji) {
    matchSound.play();
    matched += 2;
    disableMatchedCards();
    if (matched === cards.length) gameWon();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetBoard();
    }, 1000);
  }
}

function disableMatchedCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

// 🏆 When Game is Won
function gameWon() {
  clearInterval(timerInterval);
  winSound.play();
  const score = Math.floor((10000 / (moves * timer)) * 10);
  const bestScore = localStorage.getItem("bestScore") || 0;
  if (score > bestScore) {
    localStorage.setItem("bestScore", score);
    bestScoreDisplay.textContent = score;
  }
  setTimeout(() => {
    alert(`🎉 You Won!\nMoves: ${moves}\nTime: ${timer}s\nScore: ${score}`);
  }, 500);
}

// 🔁 Restart + Reset Score
restartBtn.addEventListener("click", startGame);
resetScoreBtn.addEventListener("click", () => {
  localStorage.removeItem("bestScore");
  bestScoreDisplay.textContent = 0;
});
difficultySelect.addEventListener("change", startGame);

// 🌗 Theme Switch Logic
themeSwitch.addEventListener("change", () => {
  const isLight = themeSwitch.checked;
  document.body.classList.toggle("light", isLight);
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// 🧩 On Load
window.onload = () => {
  bestScoreDisplay.textContent = localStorage.getItem("bestScore") || 0;
  const savedTheme = localStorage.getItem("theme") || "dark";
  if (savedTheme === "light") {
    document.body.classList.add("light");
    themeSwitch.checked = true;
  }
  startGame();
};*/

/*const moviepostergalleryE1=document.querySelector(".movie-poster-gallery");
const toggleBtn=document.createElement("button");
const myMessage=document.createElement("p");
const myImage=document.createElement("img");
const StarsList2=document.querySelector(".StarsList2");
moviepostergalleryE1.style.display="none";
function Image(){
  myImage.src="https://wallpaperaccess.com/full/879454.jpg";
  document.body.style.backgroundSize="cover";
   document.body.style.backgroundRepeat="no-repeat";
   document.body.style.backgroundPosition="center";
   myImage.style.width="1580px";
   document.body.appendChild(myImage);
}
Image();
function clickbutton(){
toggleBtn.style.padding="20px 70px";
toggleBtn.style.fontSize="13px";
toggleBtn.style.cursor="pointer";
toggleBtn.style.position="fixed";
toggleBtn.style.top="300px";
toggleBtn.style.right="750px";
toggleBtn.style.zIndex="1000";
toggleBtn.style.borderRadius="10px"
toggleBtn.style.color="#FFD700";
toggleBtn.style.border="2px solid #FFD700"
toggleBtn.innerText="Click me!";
toggleBtn.style.backgroundColor="rgba(0,0,0,0.6)";
toggleBtn.addEventListener("click",()=>{
if(moviepostergalleryE1.style.display==="none"){
toggleBtn.remove();
myMessage.remove();
myImage.remove();
moviepostergalleryE1.style.display="block";
}else{
  moviepostergalleryE1.style.display="none";
}
});
document.body.appendChild(toggleBtn);
}
clickbutton();

function paragaph(){
  myMessage.innerHTML="Movie Streaming<br><br>App UI Kit";
  myMessage.style.fontSize="40px";
  myMessage.style.color="white";
  myMessage.style.position="absolute";
  myMessage.style.top="90px";
myMessage.style.right="230px";
myMessage.style.zIndex="1000";
myMessage.style.backgroundColor="transparent";
myMessage.style.color="#FFD700";
myMessage.style.textShadow="2px 2px 8px black"
  document.body.appendChild(myMessage);
}
paragaph();


function StarsListE2(){
  StarsList2.addEventListener("click",()=>{
if(moviepostergalleryE1.style.display==="block"){
moviepostergalleryE1.style.display="";
StarsList2Text();
}else{
  moviepostergalleryE1.style.display="block"
}
  });
  document.body.appendChild(StarsList2);
}
StarsListE2();

function StarsList2Text(){
  myMessage.innerHTML="Movie Streaming<br><br>App UI Kit";
  myMessage.style.fontSize="40px";
  myMessage.style.color="white";
}*/


//Movie app 1


/*new Vue({
  el: "#app",
  data() {
    return {
      audio: null,
      circleLeft: null,
      barWidth: null,
      duration: null,
      currentTime: null,
      isTimerPlaying: false,
      tracks: [
        {
          name: "Mekanın Sahibi",
          artist: "Norm Ender",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/1.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/1.mp3",
          url: "https://www.youtube.com/watch?v=z3wAjJXbYzA",
          favorited: false
        },
        {
          name: "Everybody Knows",
          artist: "Leonard Cohen",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/2.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/2.mp3",
          url: "https://www.youtube.com/watch?v=Lin-a2lTelg",
          favorited: true
        },
        {
          name: "Extreme Ways",
          artist: "Moby",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/3.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/3.mp3",
          url: "https://www.youtube.com/watch?v=ICjyAe9S54c",
          favorited: false
        },
        {
          name: "Butterflies",
          artist: "Sia",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/4.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/4.mp3",
          url: "https://www.youtube.com/watch?v=kYgGwWYOd9Y",
          favorited: false
        },
        {
          name: "The Final Victory",
          artist: "Haggard",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/5.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/5.mp3",
          url: "https://www.youtube.com/watch?v=0WlpALnQdN8",
          favorited: true
        },
        {
          name: "Genius ft. Sia, Diplo, Labrinth",
          artist: "LSD",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/6.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/6.mp3",
          url: "https://www.youtube.com/watch?v=HhoATZ1Imtw",
          favorited: false
        },
        {
          name: "The Comeback Kid",
          artist: "Lindi Ortega",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/7.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/7.mp3",
          url: "https://www.youtube.com/watch?v=me6aoX0wCV8",
          favorited: true
        },
        {
          name: "Overdose",
          artist: "Grandson",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/8.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/8.mp3",
          url: "https://www.youtube.com/watch?v=00-Rl3Jlx-o",
          favorited: false
        },
        {
          name: "Rag'n'Bone Man",
          artist: "Human",
          cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/9.jpg",
          source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/9.mp3",
          url: "https://www.youtube.com/watch?v=L3wKzyIN1yk",
          favorited: false
        }
      ],
      currentTrack: null,
      currentTrackIndex: 0,
      transitionName: null
    };
  },
  methods: {
    play() {
      if (this.audio.paused) {
        this.audio.play();
        this.isTimerPlaying = true;
      } else {
        this.audio.pause();
        this.isTimerPlaying = false;
      }
    },
    generateTime() {
      let width = (100 / this.audio.duration) * this.audio.currentTime;
      this.barWidth = width + "%";
      this.circleLeft = width + "%";
      let durmin = Math.floor(this.audio.duration / 60);
      let dursec = Math.floor(this.audio.duration - durmin * 60);
      let curmin = Math.floor(this.audio.currentTime / 60);
      let cursec = Math.floor(this.audio.currentTime - curmin * 60);
      if (durmin < 10) {
        durmin = "0" + durmin;
      }
      if (dursec < 10) {
        dursec = "0" + dursec;
      }
      if (curmin < 10) {
        curmin = "0" + curmin;
      }
      if (cursec < 10) {
        cursec = "0" + cursec;
      }
      this.duration = durmin + ":" + dursec;
      this.currentTime = curmin + ":" + cursec;
    },
    updateBar(x) {
      let progress = this.$refs.progress;
      let maxduration = this.audio.duration;
      let position = x - progress.offsetLeft;
      let percentage = (100 * position) / progress.offsetWidth;
      if (percentage > 100) {
        percentage = 100;
      }
      if (percentage < 0) {
        percentage = 0;
      }
      this.barWidth = percentage + "%";
      this.circleLeft = percentage + "%";
      this.audio.currentTime = (maxduration * percentage) / 100;
      this.audio.play();
    },
    clickProgress(e) {
      this.isTimerPlaying = true;
      this.audio.pause();
      this.updateBar(e.pageX);
    },
    prevTrack() {
      this.transitionName = "scale-in";
      this.isShowCover = false;
      if (this.currentTrackIndex > 0) {
        this.currentTrackIndex--;
      } else {
        this.currentTrackIndex = this.tracks.length - 1;
      }
      this.currentTrack = this.tracks[this.currentTrackIndex];
      this.resetPlayer();
    },
    nextTrack() {
      this.transitionName = "scale-out";
      this.isShowCover = false;
      if (this.currentTrackIndex < this.tracks.length - 1) {
        this.currentTrackIndex++;
      } else {
        this.currentTrackIndex = 0;
      }
      this.currentTrack = this.tracks[this.currentTrackIndex];
      this.resetPlayer();
    },
    resetPlayer() {
      this.barWidth = 0;
      this.circleLeft = 0;
      this.audio.currentTime = 0;
      this.audio.src = this.currentTrack.source;
      setTimeout(() => {
        if (this.isTimerPlaying) {
          this.audio.play();
        } else {
          this.audio.pause();
        }
      }, 300);
    },
    favorite() {
      this.tracks[this.currentTrackIndex].favorited = !this.tracks[
        this.currentTrackIndex
      ].favorited;
    }
  },
  created() {
    let vm = this;
    this.currentTrack = this.tracks[0];
    this.audio = new Audio();
    this.audio.src = this.currentTrack.source;
    this.audio.ontimeupdate = function () {
      vm.generateTime();
    };
    this.audio.onloadedmetadata = function () {
      vm.generateTime();
    };
    this.audio.onended = function () {
      vm.nextTrack();
      this.isTimerPlaying = true;
    };

    // this is optional (for preload covers)
    for (let index = 0; index < this.tracks.length; index++) {
      const element = this.tracks[index];
      let link = document.createElement('link');
      link.rel = "prefetch";
      link.href = element.cover;
      link.as = "image"
      document.head.appendChild(link)
    }
  }
});*/

/*musie app 2*/

/*const navItems = document.querySelectorAll(".nav-item");

navItems.forEach((navItem) => {
  navItem.addEventListener("click", (e) => {
    e.preventDefault(); 

    const activeItem = document.querySelector(".nav-item.active");
    if (activeItem) {
      activeItem.classList.remove("active");
    }
    
    navItem.classList.add("active");
  });
});

const containers = document.querySelectorAll(".containers");

containers.forEach((container) => {
  let isDragging = false;
  let startX;
  let scrollLeft;

  container.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
  });

  container.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    e.preventDefault();

    const x = e.pageX - container.offsetLeft;
    const step = (x - startX) * 0.6;
    container.scrollLeft = scrollLeft - step;
  });

  container.addEventListener("mouseup", () => {
    isDragging = false;
  });

  container.addEventListener("mouseleave", () => {
    isDragging = false;
  });
});

const progress = document.getElementById("progress");
const song = document.getElementById("song");
const controlIcon = document.getElementById("controlIcon");
const playPauseButton = document.querySelector(".play-pause-btn");
const forwardButton = document.querySelector(".controls button.forward");
const backwardButton = document.querySelector(".controls button.backward");
const rotatingImage = document.getElementById("rotatingImage");
const songName = document.querySelector(".music-player h2");
const artistName = document.querySelector(".music-player p");

let rotating = false;
let currentRotation = 0;
let rotationInterval;

const songs = [
  {
    title: "Redemption",
    name: "Besomorph & Coopex",
    source:
      "https://github.com/ecemgo/mini-samples-great-tricks/raw/main/song-list/Besomorph-Coopex-Redemption.mp3",
    cover:
      "https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/398875d0-9b9e-494a-8906-210aa3f777e0",
  },
  {
    title: "What's The Problem?",
    name: "OSKI",
    source:
      "https://github.com/ecemgo/mini-samples-great-tricks/raw/main/song-list/OSKI-Whats-The-Problem.mp3",
    cover:
      "https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/810d1ddc-1168-4990-8d43-a0ffee21fb8c",
  },
  {
    title: "Control",
    name: "Unknown Brain x Rival",
    source:
      "https://github.com/ecemgo/mini-samples-great-tricks/raw/main/song-list/Unknown-BrainxRival-Control.mp3",
    cover:
      "https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/7bd23b84-d9b0-4604-a7e3-872157a37b61",
  },
];

let currentSongIndex = 0;

function startRotation() {
  if (!rotating) {
    rotating = true;
    rotationInterval = setInterval(rotateImage, 50);
  }
}

function pauseRotation() {
  clearInterval(rotationInterval);
  rotating = false;
}

function rotateImage() {
  currentRotation += 1;
  rotatingImage.style.transform = `rotate(${currentRotation}deg)`;
}

function updateSongInfo() {
  songName.textContent = songs[currentSongIndex].title;
  artistName.textContent = songs[currentSongIndex].name;
  song.src = songs[currentSongIndex].source;
  rotatingImage.src = songs[currentSongIndex].cover;

  song.addEventListener("loadeddata", function () {});
}

song.addEventListener("loadedmetadata", function () {
  progress.max = song.duration;
  progress.value = song.currentTime;
});

song.addEventListener("ended", function () {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  updateSongInfo();
  playPause();
});

song.addEventListener("timeupdate", function () {
  if (!song.paused) {
    progress.value = song.currentTime;
  }
});

function playPause() {
  if (song.paused) {
    song.play();
    controlIcon.classList.add("fa-pause");
    controlIcon.classList.remove("fa-play");
    startRotation();
  } else {
    song.pause();
    controlIcon.classList.remove("fa-pause");
    controlIcon.classList.add("fa-play");
    pauseRotation();
  }
}

playPauseButton.addEventListener("click", playPause);

progress.addEventListener("input", function () {
  song.currentTime = progress.value;
});

progress.addEventListener("change", function () {
  song.play();
  controlIcon.classList.add("fa-pause");
  controlIcon.classList.remove("fa-play");
  startRotation();
});

forwardButton.addEventListener("click", function () {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  updateSongInfo();
  playPause();
});

backwardButton.addEventListener("click", function () {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  updateSongInfo();
  playPause();
});

updateSongInfo();

var swiper = new Swiper(".swiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  speed: 600,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 10,
    stretch: 120,
    depth: 200,
    modifier: 1,
    slideShadows: false,
  },
   on: {
    click(event) {
      swiper.slideTo(this.clickedIndex);
    },
  },
  pagination: {
    el: ".swiper-pagination",
  },
});*/


let progress = document.getElementById("progress");
let currentTimeEl = document.getElementById("currentTime");
let durationEl = document.getElementById("duration");

let songs = [

{
 title:"Sajni",
 artist:"Arijit Singh",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\O Sajni Re-(PagalWorld.Org.Im).mp3",
 src:"https://in.video.search.yahoo.com/video/play;_ylt=Awrx.HTIA9ZplNgQmGzmHAx.;_ylu=c2VjA3NyBHNsawN2aWQEZ3BvcwMx?p=sajni+song+online+link&vid=c210c8a7821489893619b7caa7f902f5&turl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOVP.LsWhdAJzjhUtyxg27yMxhQHgFo%3Fpid%3DApi%26h%3D360%26w%3D480%26c%3D7%26rs%3D1&rurl=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DAFTIVN8rRbI&tit=%3Cb%3ESajni%3C%2Fb%3E+%28Full+Video%29%3A+Arijit+Singh%2C+Ram+Sampath+%7C+Laapataa+Ladies+%7C+Aamir+Khan+Productions&c=0&sigr=Q7GMb7GlgQ4S&sigt=3P3D3irRNMKt&sigi=OahGYGHuVgop&fr2=p%3As%2Cv%3Av&h=360&w=480&l=170&vsite=youtube&age=1716800619&fr=mcafee&type=E210IN714G0&tt=b",
 cover:"https://img.youtube.com/vi/VuG7ge_8I2Y/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=26"
},
{
 title:"O Maahi",
 artist:"Arijit Singh",
 src:"C:\\Users\Arpan Kharna\\Downloads\\O Maahi-(PagalWorld.Org.Im).mp3",
 cover:"https://img.youtube.com/vi/1F3hm6MfR1k/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=27"
},
{
 title:"Heeriye",
 artist:"Jasleen Royal ft. Arijit Singh",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Heeriye feat Arijit Singh_320(PagaiWorld.com).mp3",
 cover:"https://img.youtube.com/vi/RLzC55ai0eo/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=28"
},
{
 title:"Chaleya",
 artist:"Arijit Singh, Shilpa Rao",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Chaleya From Jawan_320(PagaiWorld.com).mp3",
 cover:"https://img.youtube.com/vi/VAdGW7QDJiU/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=29"
},
{
 title:"Zinda Banda",
 artist:"Anirudh Ravichander",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Zinda Banda Jawan-(PagalWorld.Org.Im).mp3",
 cover:"https://img.youtube.com/vi/k8YiqM0Y-78/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=30"
},

{
 title:"Apna Bana Le",
 artist:"Arijit Singh",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Apna Bana Le(PagaiWorld.com).mp3",
 cover:"https://img.youtube.com/vi/ElZfdU54Cp8/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=32"
},

 {title:"Tum Hi Ho",
  artist:"Arijit Singh",
  src:"C:\\Users\\Arpan Kharna\\Downloads\\tum-hi-ho.mp3.mp3",
  cover:"https://img.youtube.com/vi/IJq0yyWug1k/maxresdefault.jpg",
  artistImg:"https://i.pravatar.cc/100?img=11"},

 {title:"Raataan Lambiyan",
  artist:"Jubin Nautiyal",
  src:"C:\\Users\\Arpan Kharna\\Downloads\\Raataan Lambiyan(PagaiWorld.com).mp3",
  cover:"https://img.youtube.com/vi/gvyUuxdRdR4/maxresdefault.jpg",
  artistImg:"https://i.pravatar.cc/100?img=12"},

 {title:"Kesariya",
  artist:"Arijit Singh",
  src:"C:\\Users\\Arpan Kharna\\Downloads\\Kesariya(PagaiWorld.com).mp3",
  cover:"https://img.youtube.com/vi/BddP6PYo2gs/maxresdefault.jpg",
  artistImg:"https://i.pravatar.cc/100?img=13"},
 
{
 title:"Channa Mereya",
 artist:"Arijit Singh",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\03_-_Channa_Mereya.mp3",
 cover:"https://img.youtube.com/vi/284Ov7ysmfA/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=14"
},
{
 title:"Kabira",
 artist:"Tochi Raina",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Kabira(PagaiWorld.com).mp3",
 cover:"https://img.youtube.com/vi/jHNNMj5bNQw/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=15"
},
{
 title:"Bekhayali",
 artist:"Sachet Tandon",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Bekhayali - Kabir Singh.mp3",
 cover:"https://img.youtube.com/vi/VOLKJJvfAbg/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=16"
},

{
 title:"Zaalima",
 artist:"Arijit Singh",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Zaalima - 320Kbps-(Mr-Jat.in).mp3",
 cover:"https://img.youtube.com/vi/iv7lcUkFVSc/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=19"
},
{
 title:"Hawayein",
 artist:"Arijit Singh",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Hawayein-(Mr-Jat.in).mp3",
 cover:"https://img.youtube.com/vi/cYOB941gyXI/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=20"
},
{
 title:"Ilahi",
 artist:"Arijit Singh",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Ilahi(PagaiWorld.com).mp3",
 cover:"https://img.youtube.com/vi/fdubeMFwuGs/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=21"
},
{
 title:"Kun Faya Kun",
 artist:"A.R. Rahman",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Kun Faya Kun.mp3",
 cover:"https://img.youtube.com/vi/T94PHkuydcw/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=22"
},
{
 title:"Tum Se Hi",
 artist:"Mohit Chauhan",
 src:"C:\\Users\\Arpan Kharna\\Downloads\\Tum Se Hi_320(PagaiWorld.com).mp3",
 cover:"https://img.youtube.com/vi/mt9xg0mmt28/maxresdefault.jpg",
 artistImg:"https://i.pravatar.cc/100?img=23"
}
];

let audio = new Audio();
let index = 0;
let playBtn = document.getElementById("playBtn");
let isPlaying = false;

/* Load */
function loadSong(i){
 audio.src = songs[i].src;
 document.getElementById("title").innerText = songs[i].title;
 document.getElementById("artist").innerText = songs[i].artist;
 document.getElementById("cover").src = songs[i].cover;

 document.body.style.background =
  `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),
   url(${songs[i].cover}) center/cover no-repeat`;
}

/* Play */
function playSong(i){
 index=i;
 loadSong(i);
 audio.play();
 playBtn.innerText="⏸";
 isPlaying=true;
}

/* Toggle */
playBtn.onclick=()=>{
 if(isPlaying){
  audio.pause();
  playBtn.innerText="▶";
  document.body.classList.add("paused");
 }else{
  audio.play();
  playBtn.innerText="⏸";
  document.body.classList.remove("paused");
 }
 isPlaying=!isPlaying;
};

/* Volume */
document.getElementById("volume").oninput=e=>{
 audio.volume=e.target.value/100;
};

/* Playlist (loop for slider) */
let track=document.getElementById("recommendList");
let full=[...songs,...songs];

full.forEach((s,i)=>{
 let div=document.createElement("div");
 div.className="song";

 div.innerHTML=`
 <div class="song-left">
  <img src="${s.cover}">
  <div>
   <strong>${s.title}</strong><br>
   <small>${s.artist}</small>
  </div>
 </div>

 <img src="${s.artistImg}" class="artist-pic">
 <div class="song-number">${(i%songs.length)+1}</div>
 `;

 div.onclick=()=>playSong(i%songs.length);

 track.appendChild(div);
});

/* Top slider */
let slides=document.querySelectorAll(".slide");
let current=0;

setInterval(()=>{
 slides.forEach(s=>s.classList.remove("active"));
 current=(current+1)%slides.length;
 slides[current].classList.add("active");
},3000);

audio.addEventListener("loadedmetadata", () => {
 progress.max = audio.duration;
 durationEl.innerText = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
 progress.value = audio.currentTime;
 currentTimeEl.innerText = formatTime(audio.currentTime);
});

progress.oninput = () => {
 audio.currentTime = progress.value;
};

function formatTime(time){
 let min = Math.floor(time / 60);
 let sec = Math.floor(time % 60);
 if(sec < 10) sec = "0" + sec;
 return min + ":" + sec;
}

audio.addEventListener("ended", () => {
 index = (index + 1) % songs.length;  // go to next song
 playSong(index);
});

/* Init */
loadSong(index);

// 🎤 Voice Control FIXED
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.lang = "en-US";

    // 🔥 START BUTTON REQUIRED
    document.body.addEventListener("click", () => {
        recognition.start();
        console.log("Voice started...");
    }, { once: true });

    recognition.onresult = function(event) {
        let command = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
        console.log("Command:", command);

        if (command === "play") {
            audio.play();
            playBtn.innerText = "⏸";
            isPlaying = true;
        }

        else if (command === "pause" || command === "stop") {
            audio.pause();
            playBtn.innerText = "▶";
            isPlaying = false;
        }

        else if (command === "next") {
            index = (index + 1) % songs.length;
            playSong(index);
        }

        else if (command === "previous") {
            index = (index - 1 + songs.length) % songs.length;
            playSong(index);
        }

        else if (command.includes("volume up")) {
            audio.volume = Math.min(audio.volume + 0.1, 1);
        }

        else if (command.includes("volume down")) {
            audio.volume = Math.max(audio.volume - 0.1, 0);
        }

        else {
            songs.forEach((song, i) => {
                if (command.includes(song.title.toLowerCase())) {
                    playSong(i);
                }
            });
        }
    };

    recognition.onerror = (e) => {
        console.log("Voice error:", e.error);
    };

} else {
    alert("Voice Recognition not supported in this browser");
}










































































































































































































