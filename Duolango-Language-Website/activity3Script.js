//Guessing game
let displayed;
let question;
let counter= 0
let score = 0;
let fadeIn = false;
let wordsToShow= [];
let hasFinished = false;
let answers = ["water",
  "coffee",
  "tea with fruit",
  "sugar",
  "milk",
  "pepper",
  "Salt"]


function setup(){ //runs once, can't change
  createCanvas(windowWidth, windowHeight);
//popup
  if (fadeIn) {
    if (popupAlpha < 255){
      popupAlpha += 2;
    }
  }

  //quiz
 
answerBox = createInput();
answerBox.position(370,520);
button2 = createButton("Submit Answer");
button2.size(100,50) //submit answer button
button2.class('button');
button2.position (270,520)
button2.mousePressed(submitAnswer);

  let homeButton = createButton('Home');
  homeButton.class("button")
  homeButton.position(0, 0);
  homeButton.mousePressed(GoHome);
}


function GoHome(){
  window.location.href ="SelectUser.html";
}


function draw(){ //runs repeatedly, can change while program running
  clear();
  background(38,161,255);

  if(counter < wordsToShow.length){
    image(wordsToShow[counter], width/10, 510)
  }
  text(score, 10, 500)  
  if(hasFinished == false)
  if (counter == wordsToShow.length) {
    alert("Finished")
    hasFinished = true;
  }
  localStorage.setItem("Activity3Score", score);

}



function submitAnswer(){
  if(answerBox.value() == answers[counter]){
    score +=1;
}
if(counter < wordsToShow.length){
counter +=1.
}
}

function preload(){
  let img1 = loadImage("https://tse4.mm.bing.net/th/id/OIP.njbrERnzuaOQ8kyKF9bcJgHaHa?w=185&h=185&c=7&r=0&o=5&pid=1.7" )
let img2 = loadImage("https://tse3.mm.bing.net/th/id/OIP.HxFfBmqvKsktRmVJcbguBwHaE8?w=296&h=197&c=7&r=0&o=5&pid=1.7" )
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
