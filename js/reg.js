// External JS for register.html
// Stores user objects inside an array in localStorage


const USERS_KEY = "users";

// Load saved users array from localStorage
function getUsers() {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
}

// Helper to show feedback message on the page
function showRegMessage(text, type) {
    const msg = document.getElementById("regMessage");
    msg.textContent = text;
    msg.className = "status-msg show " + type;
}

// Validate inputs, create user object, save to array + localStorage, and redirect
function saveUserRecord() {
    const fname = document.getElementById("full_name").value.trim();
    const address = document.getElementById("address").value.trim();
    const uname = document.getElementById("user_name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pword = document.getElementById("pword").value.trim();

    // Check for blank fields
    if (fname === "" || address === "" || uname === "" || email === "" || pword === "") {
        showRegMessage("Please complete all required details.", "error");
        return;
    }

    const users = getUsers();

    // Check if username already exists (array)
    const exists = users.some(function (u) {
        return u.username === uname;
    });

    if (exists) {
        showRegMessage("Username already exists.", "error");
        return;
    }

    // Store user details as an object inside the users array
    const userObj = {
        fullName: fname,
        address: address,
        username: uname,
        email: email,
        password: pword
    };

    users.push(userObj);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    showRegMessage("User details have been recorded.", "success");
    alert("Registration complete.");

    // Redirect to login page
    window.location.href = "login.html";
}