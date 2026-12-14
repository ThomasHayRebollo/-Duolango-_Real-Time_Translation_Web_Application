// three buttons
// one for each activity
// when button is clicked, go to activity
let button1
let button2
let button3


function setup(){
  createCanvas(windowWidth, windowHeight);
}

function draw(){
  clear();
  background(38,161,255);
  button1 = createButton('activity 1');
  button1.class("button")
  button1.position(windowWidth/5, windowHeight-700);
  button1.mousePressed(loadActivity1);
  button1.size(100,50)

  button2 = createButton('activity 2');
  button2.class("button")
  button2.position(windowWidth/4+ 90, windowHeight-700);
  button2.mousePressed(loadActivity2);
  button2.size(100,50)
  
  button3 = createButton('activity 3');
  button3.class("button")
  button3.position(windowWidth/3+180, windowHeight-700);
  button3.mousePressed(loadActivity3);
  button3.size(100,50)
  
  let homeButton = createButton('Home');
  homeButton.class("button")
  homeButton.position(0, 0);
  homeButton.mousePressed(GoHome);
}

 

function GoHome(){
  window.location.href ="SelectUser.html";
}


function loadActivity1(){
     window.location.href ="activity1.html";
}
function loadActivity2(){
  window.location.href ="activity2.html";
}
function loadActivity3(){
  window.location.href ="activity3.html";
}


