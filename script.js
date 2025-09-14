function validateLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (username === "admin" && password === "1234") {
        window.location.href = "welcome.html";
    } else {
        message.textContent = "Wrong username or password!";
    }
    return false;
}
