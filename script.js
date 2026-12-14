const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (username.length < 3) {
        showMessage("Username must contain at least 3 characters.", "red");
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage("Please enter a valid email address.", "red");
    }
    else if (password.length < 8 || !/\d/.test(password)) {
        showMessage("Password must be at least 8 characters and contain 1 number.", "red");
    }
    else if (password !== confirmPassword) {
        showMessage("Passwords do not match.", "red");
    }
    else {
        showMessage("Registration successful!", "green");
        form.reset();
    }
});

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}