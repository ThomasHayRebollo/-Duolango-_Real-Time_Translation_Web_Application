let a1score;
let a2score;
let a3score;



function setup(){
    createCanvas(windowWidth, windowHeight);
  a1score = localStorage.getItem("Activity1Score")
  a2score = localStorage.getItem("Activity2Score")
  a3score = localStorage.getItem("Activity3Score")
}

function draw(){
  clear();
  background(38,161,255)
  text("Student", width / 12, 50);
  text("Activity 1 score: " + a1score, width/1.5, 50);
  text("Activity 2 score: " + a2score, width/1.5, 100);
  text("Activity 3 score: " + a3score, width/1.5, 150);

      let homeButton = createButton('Home');
      homeButton.class("button")
      homeButton.position(0, 0);
      homeButton.mousePressed(GoHome);
    }


    function GoHome(){
      window.location.href ="SelectUser.html";

    }

