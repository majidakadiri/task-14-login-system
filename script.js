// NOTE: This is frontend-only authentication using LocalStorage.
// This is NOT secure and should not be used in real production applications.

// ---------------- REGISTER ----------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("regUsername").value;
        const password = document.getElementById("regPassword").value;

        const user = {
            username: username,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        document.getElementById("regMessage").innerText = "Registration Successful!";
    });
}

// ---------------- LOGIN ----------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("loginUsername").value;
        const password = document.getElementById("loginPassword").value;

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser && username === storedUser.username && password === storedUser.password) {
            sessionStorage.setItem("loggedIn", true);
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("loginMessage").innerText = "Invalid Credentials!";
        }
    });
}

// ---------------- PROTECT DASHBOARD ----------------
if (window.location.pathname.includes("dashboard.html")) {
    if (!sessionStorage.getItem("loggedIn")) {
        window.location.href = "index.html";
    }
}

// ---------------- LOGOUT ----------------
function logout() {
    sessionStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}
