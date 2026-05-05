let data = localStorage.getItem("login_data");
let user = JSON.parse(data);
document.getElementById("name").textContent = user.name;
