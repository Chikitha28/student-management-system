const nameInput = document.getElementById("sign-name");
const emailInput = document.getElementById("sign-email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const signBtn = document.getElementById("signup");
const errorMessage = document.getElementById("error-message");

signBtn.addEventListener("click", function() {

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (name === "" || email === "" || password === "" || confirmPassword === "") {
         alert("please all the fields");
        return;
    }

    if (password.length < 6) {
        alert("Password must contain at least 6 characters");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }


    let admins = JSON.parse(localStorage.getItem("admins")) || [];

    const existingAdmin = admins.find(function(admin) {
        return admin.email === email;
    });

    if (existingAdmin) {
        alert("Email already registered");
        return;
    }

    const newAdmin = {
        name: name,
        email: email,
        password: password
    };

    admins.push(newAdmin);

    localStorage.setItem("admins", JSON.stringify(admins));

    alert("Signup successful!");

    window.location.href = "login.html";

});







// toggle password
const password = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");

togglePassword.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }

});
//