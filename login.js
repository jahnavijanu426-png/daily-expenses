let users = JSON.parse(localStorage.getItem("users")) || [];

if (users.length === 0) {
    window.location.href = "signup.html";
}
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(
        user => user.username === username && user.password === password
    );

    if (validUser) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("currentUser", username);
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText =
            "Invalid username or password";
    }
}
