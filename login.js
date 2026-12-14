
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginBtn      = document.getElementById("login-btn");
const errorMessage  = document.getElementById("error-message");


loginBtn.addEventListener("click" , function(){

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    if(username === "" || password === ""){
        errorMessage.textContent = "please fill a fields";
        return;
    }

    const admins = JSON.parse(localStorage.getItem("admins")) || [];

    const existingAdmin = admins.find(function(admin){
           return admin.name === username && admin.password === password; 
    });

    if (!existingAdmin){
         alert("Invalid username or password");
         return;
    }
     // Login successful
    sessionStorage.setItem("loggedInAdmin", JSON.stringify({
        name: existingAdmin.name,
        email: existingAdmin.email
    }));

    alert("Login successful!");

    window.location.href = "index.html";
})


   