const profileForm = document.getElementById("profile-form");

const adminName = document.getElementById("admin-name");

const adminEmail = document.getElementById("admin-email");


profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const admin = {
        name: adminName.value,
        email: adminEmail.value
    };

    localStorage.setItem("adminProfile", JSON.stringify(admin));

    alert("Profile saved successfully!");

});

const savedProfile = JSON.parse(localStorage.getItem("adminProfile"));

if (savedProfile) {
    adminName.value = savedProfile.name;
    adminEmail.value = savedProfile.email;
}



const passwordForm = document.getElementById("password-form");

const currentPassword = document.getElementById("current-password");

const newPassword = document.getElementById("new-password");

const confirmPassword = document.getElementById("confirm-password");



passwordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const current = currentPassword.value;
    const newPass = newPassword.value;
    const confirmPass = confirmPassword.value;

    if (current === "") {
        alert("Please enter your current password");
        return;
    }

    if (newPass.length < 8) {
        alert("Password must contain at least 8 characters");
        return;
    }

    if (newPass !== confirmPass) {
        alert("New password and confirm password do not match");
        return;
    }

    alert("Password validation successful!");

    passwordForm.reset();

});

const lightTheme = document.getElementById("light-theme");

const darkTheme = document.getElementById("dark-theme");

lightTheme.addEventListener("click", function() {

    document.body.classList.remove("dark-theme");

    document.body.classList.add("light-theme");

    localStorage.setItem("theme", "light");

});


darkTheme.addEventListener("click", function() {

    document.body.classList.remove("light-theme");

    document.body.classList.add("dark-theme");

    localStorage.setItem("theme", "dark");

});


const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    document.body.classList.add(savedTheme + "-theme");
}


const resetData = document.getElementById("reset-data");


resetData.addEventListener("click", function() {

    const confirmReset = confirm("Are you sure you want to reset all application data?");

    if (confirmReset) {

        localStorage.removeItem("students");
        localStorage.removeItem("attendance");

        alert("Student and attendance data reset successfully!");

    }

});