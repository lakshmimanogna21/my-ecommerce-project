document.getElementById("dark").onclick = function () {
    document.body.classList.add("dark");
};

document.getElementById("light").onclick = function () {
    document.body.classList.remove("dark");
};
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// Dark button
document.getElementById("dark").onclick = function () {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
};

// Light button
document.getElementById("light").onclick = function () {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
};