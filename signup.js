function signup() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        document.getElementById("msg").innerText =
            "All fields are required";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    
    let userExists = users.some(user => user.username === username);

    if (userExists) {
        document.getElementById("msg").innerText =
            "Username already exists";
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login.");
    window.location.href = "login.html";
}

