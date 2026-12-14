let staffButton;
let studentButton;
let userType;
let usernameBox, passwordBox, button, greeting;
let userName,password;



function login(){
  userName = usernameBox.value();
  password = passwordBox.value();

  if(userName == "Thomas Hay" && password == "1409"){
    localStorage.setItem("Thomas Hay", userName);
    localStorage.setItem("1409", password);
    window.open("selectLanguage.html")
  
  }
  if(userName == "Admin" && password == "Admin"){
    localStorage.setItem("Admin", userName);
    localStorage.setItem("Admin", password);
    window.open("StaffUsage.html")
  
 }
}



function setup(){
  let size = windowWidth
    createCanvas(windowWidth, windowHeight);
createCanvas(windowWidth, windowHeight);
usernameBox = createInput();
usernameBox.position(size/4, 65);
passwordBox = createInput();
passwordBox.position(size/4, 100);
button = createButton('submit');
button.class("button")
button.position(size/3-10, passwordBox.y+40);
button.mousePressed(login);
}



function draw(){
  clear();
  background(38,161,255)


      let homeButton = createButton('Home');
      homeButton.class("button")
      homeButton.position(0, 0);
      homeButton.mousePressed(GoHome);
    }


    function GoHome(){
      window.location.href ="SelectUser.html";
    }

function staffSelected(){
    userType = "Staff";
    window.location.href = "StaffUsage.html"
}

function studentSelected(){
    userType = "Student";
    window.location.href = "selectLanguage.html"
}