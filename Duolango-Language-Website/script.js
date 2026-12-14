 usernameBox, passwordBox, button, greeting;
let userName,password;
let popupAlpha = 0;
let fadeIn = false;
let Startbutton;
let Stopbutton;
let Playbackbutton;
let word = "hello";
let guesses = [];
let maxWrong = 6;
let wrongGuesses = 0;
let guessInput, guessButton;
let displayed;
let question;
let counter= 0
let score = 0;
let wordsToShow= [];
let soundFile;
let hasFinished = false;
let mic;

  let answers = ["water",
                "coffee",
                "tea with fruit",
                "sugar",
                "milk",
                "pepper",
                "Salt"]

let xPosStart;
let yPosStart;
let xPosFinish;
let yPosFinish;



function setup() {

window.location.href = "SelectUser.html"
console.log("Start setup...");
let size = windowWidth;


createCanvas(windowWidth, windowHeight);
usernameBox = createInput();
usernameBox.position(size/4, 65);
passwordBox = createInput();
passwordBox.position(size/4, 100);
button = createButton('submit');
button.class("button")
button.position(size/3-10, passwordBox.y+40);
button.mousePressed(login);

greeting = createElement('h2', 'Login');
greeting.position(20,5);
//login


    mic = new p5.AudioIn();
    mic.start();
    recorder = new p5.SoundRecorder();
    recorder.setInput(mic);
    soundFile = new p5.SoundFile();

  console.log(recorder);
  console.log(soundFile);
  //audio recorder

Startbutton = createButton("Start");
  Startbutton.size(100,50)
  Startbutton.class('button');
  Startbutton.position (50,190)
  Startbutton.mousePressed(record);

  Stopbutton = createButton("Stop");
  Stopbutton.size(100,50)
  Stopbutton.class('button');
  Stopbutton.position (150,190)
  Stopbutton.mousePressed(stop);

  Playbackbutton = createButton("Playback");
  Playbackbutton.size(100,50)
  Playbackbutton.class('button');
  Playbackbutton.position (250,190)
  Playbackbutton.mousePressed(play);
  

  
    guessInput = createInput();
    guessInput.position(150, height - 470);
    guessButton = createButton("Guess");
    guessButton.position(guessInput.x + guessInput.width, height - 470);
    guessButton.mousePressed(makeGuess);



  let wordsToShow= []

  
    answerBox = createInput();
  answerBox.position(370,520);
  //hangman
  button2 = createButton("Submit Answer");
  button2.size(100,50) //submit answer button
  button2.class('button');
  button2.position (270,520)
  button2.mousePressed(submitAnswer);
    //code before here
}

function draw() {
  clear();
  background(38,161,255);

  //hangman code here
    textSize(26);
    textAlign(CENTER, CENTER);
    text("Hangman Game", width / 1.2, 400);

    let displayWord = "";
    for (let i = 0; i < word.length; i++) {
      if (guesses.includes(word[i])){
        displayWord += word[i];
      } else {
        displayWord += "_";
    }
    }
    textSize(64);
    text(displayWord, width / 2, height / 2);

    textSize(32);
    textAlign(screenLeft, TOP);
    text("Wrong guesses:", 10, 235);
    textAlign(CENTER, TOP);
    for(let i = 0;i < guesses.length;i++)
      {
      text(guesses[i], 10 + (i*20), 270);
      }

  drawHangman() //run this function
  
  if (displayWord === word) {
    textSize(32);
    textAlign(CENTER, TOP);
    text("You win!", width / 2, 240);
  } else if (wrongGuesses >= maxWrong){
    textSize(32);
    textAlign(CENTER, TOP);
    text("You lose!", width / 2, 240);
  }


  //popup
  if (fadeIn) {
    if (popupAlpha < 255){
      popupAlpha += 2;
    }
  }

  //quiz
  if(counter < wordsToShow.length){
    image(wordsToShow[counter], width/10, 510)
  }
  text(score, 10, 500)  
  if(hasFinished == false)
  if (counter == wordsToShow.length) {
    alert("Finished")
    hasFinished = true;
  }
}

//all functions after here

function preload(){
  let img1 = loadImage("https://tse4.mm.bing.net/th/id/OIP.njbrERnzuaOQ8kyKF9bcJgHaHa?w=185&h=185&c=7&r=0&o=5&pid=1.7" )
let img2 = -loadImage("https://tse3.mm.bing.net/th/id/OIP.HxFfBmqvKsktRmVJcbguBwHaE8?w=296&h=197&c=7&r=0&o=5&pid=1.7" )
 let img3 = loadImage("https://tse2.mm.bing.net/th/id/OIP.GA7g7FSB12aVaUaegvTU6gHaFg?w=247&h=184&c=7&r=0&o=5&pid=1.7" )
let img4 = loadImage("https://tse2.mm.bing.net/th/id/OIP._s5s-9vkIQzIkeDcFnZatQHaE8?w=256&h=180&c=7&r=0&o=5&pid=1.7") 
let img5 = 
loadImage("https://tse1.mm.bing.net/th/id/OIP.jtYYpezLZ9N0PlCFKkU2KAHaFa?w=275&h=200&c=7&r=0&o=5&pid=1.7")
let img6 = 
loadImage("https://tse1.mm.bing.net/th/id/OIP.QYO5ZL_nY-SuuHhcqayqzAHaE8?w=267&h=180&c=7&r=0&o=5&pid=1.7")
let img7 = 
loadImage("https://tse4.mm.bing.net/th/id/OIP.uhHu99EDX8dRH_dMBJkG7gHaE8?w=235&h=180&c=7&r=0&o=5&pid=1.7")
 
  wordsToShow.push(img1) 
  wordsToShow.push(img2) 
  wordsToShow.push(img3) 
  wordsToShow.push(img4) 
  wordsToShow.push(img5) 
  wordsToShow.push(img6) 
  wordsToShow.push(img7) 
}
// images quiz



  function record() {
    if (mic.enabled){
      recorder.record(soundFile);
    }
  }
  function stop(){
    recorder.stop()
  }
  function play(){
    soundFile.play();
   saveSound(soundFile, 'mySound.wav');
  }
    // saveSound(soundFile, 'mySound.wav');
  
//record audio

function makeGuess() {
  let letter = guessInput.value().toLowerCase();
  if (!guesses.includes(letter)){
    guesses.push(letter);
    if (!word.includes(letter)){
      wrongGuesses++;
    }
  }
  guessInput.value("");
}



function drawHangman(){
  xPosStart = 50;
  yPosStart = height -300;
  xPosFinish = 150;
  yPosFinish = height  -300;
  
  if (wrongGuesses > 0){
    line(xPosStart, yPosStart, xPosFinish, yPosFinish);  //xPosStart, yPosStart, xPosFinish, yPosFinish
  }
  if (wrongGuesses > 1){
    line(xPosStart * 2, yPosStart, xPosFinish - 50, yPosFinish - 150);
  }
  if (wrongGuesses > 2){
    line(xPosStart * 2, yPosStart - 150, xPosFinish, yPosFinish - 200);
  }
if (wrongGuesses > 3){ 
  line(xPosStart * 2, yPosStart - 150, xPosFinish - 100, yPosFinish - 200);
 }
 if (wrongGuesses > 4){  
   ellipse(xPosStart * 2, yPosStart - 225, 50, 50);
 }
  if (wrongGuesses > 5){
    line(xPosStart * 2, yPosStart - 200, xPosFinish - 50, yPosFinish - 125);
  }
}
//hangman

function popup(input, x, y, alpha){
  fill(159, 171, 196, alpha);
rect(x, y, 300, 100);
  fill(255);
  textFont("calibri")
  textSize(30);
  text(inputText, x + 50, y + 50);
}


function login(){
  userName = usernameBox.value();
  password = passwordBox.value();

  if(userName == "Thomas Hay" && password == "1409"){
    localStorage.setItem("Thomas Hay", userName);
    localStorage.setItem("1409", password);
    window.open("activityPage.html","Activity")
  }
 }

  function submitAnswer(){
    if(answerBox.value() == answers[counter]){
      score +=1;
  }
if(counter < wordsToShow.length){
  counter +=1.
 }
  }


// login