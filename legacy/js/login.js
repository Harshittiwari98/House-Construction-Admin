
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("errorMessage");

    if (username === "admin" && password === "admin123") {

        sessionStorage.setItem("isLoggedIn", "true");

        window.location.href = "./index.html";

    } else {

        errorMessage.textContent = "Invalid username or password";

    }

});
