// Login using Conditional Statement
//Split the String Data => Array => assign as variables
//Reads user objects array from localStorage and verifies credentials
const USERS_KEY = "users";

// Helper to display login status messages
function showLogMessage(text, type) {
    const msg = document.getElementById("logMessage");
    msg.textContent = text;
    msg.className = "status-msg show " + type;
}

// Check entered username and password against stored user objects
function loginUser() {
    const loginUname = document.getElementById("login_uname").value.trim();
    const loginPword = document.getElementById("login_pword").value.trim();

    const rawData = localStorage.getItem(USERS_KEY);
    const users = rawData ? JSON.parse(rawData) : [];

    // Check if any user has registered yet
    if (users.length === 0) {
        showLogMessage("No user record found. Register first.", "error");
        return;
    }

    // Check for blank login fields
    if (loginUname === "" || loginPword === "") {
        showLogMessage("Please enter both username and password.", "error");
        return;
    }

    // Search array for matching user object
    const validUser = users.find(function (u) {
        return u.username === loginUname && u.password === loginPword;
    });

    if (validUser) {
        alert("Welcome, " + validUser.fullName + ".");
        window.location.href = "list.html";
    } else {
        showLogMessage("Invalid User Credentials!", "error");
    }
}