// Toggle between login and register forms
document.querySelector(".login a").addEventListener("click", () => {
    document.querySelector(".login").style.display = "none";
    document.querySelector(".register").style.display = "flex";
});
document.querySelectorAll(".register a").forEach((a) => {
    a.addEventListener("click", () => {
        document.querySelector(".register").style.display = "none";
        document.querySelector(".login").style.display = "flex";
    });
});


console.log(localStorage);
// Dummy functions for login and register
function getUserData() {
    return JSON.parse(localStorage.getItem("userData") || "[]");
}
function saveUserData(data) {
    localStorage.setItem("userData", JSON.stringify(data));
}


function register() {
    const username = document.getElementById("reusername").value;
    const password = document.getElementById("repassword").value;

    const users = getUserData();
    const exist = users.find(u => u.username === username);
    document.getElementById("reusername").value = "";
    document.getElementById("repassword").value = "";
    if (exist) {
        alert("Username already exists!");
        document.querySelector(".register a").innerHTML = "Login Now";

        return;
    }
    users.push({ username, password, coin: 0, strike: 0, time_log: null, last_bonus_time: null});         

    saveUserData(users);
    alert("Registration successful!");

    document.getElementById("reusername").value = "";
    document.getElementById("repassword").value = "";
    document.querySelector(".register a").innerHTML = "Login Now";
    console.log(localStorage);
}

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const users = getUserData();
    const user = users.find(user => user.username === username && user.password === password);
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    if (user) {
        alert("Login successful!");
        //window.location.href = "dashboard.html"; 
        window.location.href = 'dashboard.html?user='+encodeURIComponent(username);
    } else {
        alert("Invalid credentials!");
    }
}


// working on the dashboard redirection after login

