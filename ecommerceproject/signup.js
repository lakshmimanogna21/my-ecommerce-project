//---storage JS
/*
Local storage - 1gb to 2gb it will stay until you are removing 
that from the local storage
Session storage - Until we close the tab data will remove
Cookie storage - send data to server
These all present inside the browser

local storage will appear when we inspect go to application there storage will occur click arrow it store in form key value pair

localStorage.setIem(key,value) It is used to create an item inside the 
local storage
localStorage.getItem(key)
localStorage.removeItem(key)

To convert jsobject to json -json.stringfly()
from json to object -json.parse
*/
// localStorage.setItem("user","abc")
// console.log(localStorage.getItem("user"));
// console.log(localStorage.getItem("age"));//null
// localStorage.removeItem("user");

let form=document.querySelector("form");
let name=document.getElementById("name");
let email=document.getElementById("email");
let password=document.getElementById("password");

let userData={};
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    // console.log(name.value);
    userData.name=name.value;
    userData.password=password.value;
    userData.email=email.value;
    console.log(userData);
    localStorage.setItem("login_data",JSON.stringify(userData))
    window.location.href="./home.html"

})


// localStorage.removeItem("login_data")