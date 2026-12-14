

let guesses = [];
let maxWrong = 6;
let wrongGuesses = 0;
let guessInput, guessButton;
let displayed;
let word = "water";
let fadeIn = false;
let Left;
let counter= 0
let score = 0;
let wordsToShow= [];


function setup(){
  createCanvas(windowWidth, windowHeight);

textSize(32);
  textAlign(CENTER, CENTER);
  text("Hangman Game", width / 2, 50);

 
   guessInput = createInput();
      guessInput.position(20, height - 50);
      guessButton = createButton("Guess");
      guessButton.position(guessInput.x + guessInput.width, height - 50);
      guessButton.mousePressed(makeGuess);



    let wordsToShow= []


      //code before here
    let homeButton = createButton('Home');
    homeButton.class("button")
    homeButton.position(0, 0);
    homeButton.mousePressed(GoHome);
  }


  function GoHome(){
    window.location.href ="SelectUser.html";
  }

  function draw(){
    clear();
    background(38,161,255);

    //popup
    if (fadeIn) {
      if (popupAlpha < 255){
        popupAlpha += 2;
      }
    }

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
      textAlign(Left, TOP);
      text("Wrong guesses:", 10, 100);
      textAlign(CENTER, TOP);
      for(let i = 0;i < guesses.length;i++)
        {
        text(guesses[i], 10 + (i*20), 270);
        }


    if (displayWord === word) {
      textSize(32);
      textAlign(CENTER, TOP);
      text("You win!", width / 2, 240);
    } else if (wrongGuesses >= maxWrong){
      textSize(32);
      textAlign(CENTER, TOP);
      text("You lose!", width / 2, 240);
    }

    drawHangman() //run this function
    text("Score: " + score, windowWidth/2, windowHeight/4 * 3 )

     localStorage.setItem("Activity2Score", score);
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
  function popup(input, x, y, alpha){
    fill(159, 171, 196, alpha);
  rect(x, y, 300, 100);
    fill(255);
    textFont("calibri")
    textSize(30);
    text(inputText, x + 50, y + 50);
  }
function makeGuess() {
  let letter = guessInput.value().toLowerCase();
  if (!guesses.includes(letter)){
    guesses.push(letter);
    score++;
    if (!word.includes(letter)){
      wrongGuesses++;
    }
  }
  guessInput.value("");
}
