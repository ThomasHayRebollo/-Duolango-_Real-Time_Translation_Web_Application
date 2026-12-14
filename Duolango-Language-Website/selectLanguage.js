let polishButton;
let italianButton;
let language;


function setup(){
    createCanvas(windowWidth, windowHeight);
}

function draw(){
  clear();
  background(38,161,255)
    polishButton= createButton('Polish');
    polishButton.class("button")
    polishButton.size(100,50)
    polishButton.position (50,190)
    polishButton.mousePressed(polishSelected);

    italianButton = createButton('Italian');
    italianButton.class("button")
    italianButton.size(100,50)
    italianButton.position (150,190)
    italianButton.mousePressed(italianSelected);

      let homeButton = createButton('Home');
      homeButton.class("button")
      homeButton.position(0, 0);
      homeButton.mousePressed(GoHome);
    }


    function GoHome(){
      window.location.href ="SelectUser.html";
    }

function polishSelected(){
    language = "Polish";
    localStorage.setItem("ChosenLanguage", language);
    window.location.href ="activityPage.html"
}

function italianSelected(){
    language = "Italian";
    localStorage.setItem("ChosenLanguage", language);
    window.location.href ="activityPage.html"
}