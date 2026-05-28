document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let isValid = true;

    // Clear previous errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("success").innerText = "";

    // Name
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        isValid = false;
    }

    // Email
    let pattern = /^[a-z][a-z0-9._]*@[a-z]+\.[a-z]{2,3}$/;
    if (email === "") {
        document.getElementById("emailError").innerText = "Email required";
        isValid = false;
    } else if (!pattern.test(email)) {
        document.getElementById("emailError").innerText = "Invalid email";
        isValid = false;
    }

    // Password
    if (password === "") {
        document.getElementById("passwordError").innerText = "Password required";
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Minimum 6 characters";
        isValid = false;
    }

    // Success
    if (isValid) {
        document.getElementById("success").innerText = "Form submitted successfully!";
    }
});