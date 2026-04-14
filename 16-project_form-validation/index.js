document
  .getElementById("form-validate")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    // Get values
    let UserName = document.getElementById("UserName").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let Confirmpassword = document
      .getElementById("Confirmpassword")
      .value.trim();

    // Error elements
    let uNameError = document.getElementById("uName-error");
    let emailError = document.getElementById("mail-error");
    let passError = document.getElementById("password-error");
    let cpassError = document.getElementById("cpassword-error"); // ✅ FIXED

    let isValid = true;

    // Patterns
    let uNamePattern = /^[A-Za-z]+ [A-Za-z]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Username validation
    if (UserName === "") {
      uNameError.innerText = "Name is required";
      isValid = false;
    } else if (!uNamePattern.test(UserName)) {
      uNameError.innerText = "Enter your full name (First Last)";
      isValid = false;
    } else {
      uNameError.innerText = "";
    }

    // Email validation
    if (email === "") {
      emailError.innerText = "Email is required";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      emailError.innerText = "Enter a valid email";
      isValid = false;
    } else {
      emailError.innerText = "";
    }

    // Password validation
    if (password === "") {
      passError.innerText = "Password is required";
      isValid = false;
    } else if (password.length < 3 || password.length > 10) {
      passError.innerText = "Password must be 3–10 characters";
      isValid = false;
    } else {
      passError.innerText = "";
    }

    // Confirm password validation
    if (Confirmpassword === "") {
      cpassError.innerText = "Confirm Password is required";
      isValid = false;
    } else if (Confirmpassword !== password) {
      cpassError.innerText = "Passwords do not match";
      isValid = false;
    } else {
      cpassError.innerText = "";
    }

    // Final check
    if (isValid) {
      alert(`Hi ${UserName}, Welcome to the website`);
    }
  });
