// =========================
// Mirror Login Logic
// =========================

// Get elements from HTML
const loginBtn = document.getElementById("login-btn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("error-msg");

// When login button is clicked
loginBtn.addEventListener("click", function () {

    // Get input values
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Check if fields are empty
    if (email === "" || password === "") {

        // Show error message
        errorMsg.textContent = "Please fill in all fields 💭";
        return;

    }

    // If not empty → store email in localStorage
    localStorage.setItem("currentUser", email);

    // Redirect to home page
    window.location.href = "home.html";
});

