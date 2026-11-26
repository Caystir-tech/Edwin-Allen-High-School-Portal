
// Student: Cayandra Hall | ID: 2506737
// Demonstration role-based login

const accounts = {
    admin: {
        password: "admin123",
        role: "admin",
        destination: "admin/dashboard.html"
    },

    teacher: {
        password: "teach123",
        role: "teacher",
        destination: "teacher/dashboard.html"
    },

    viewer: {
        password: "view123",
        role: "viewer",
        destination: "viewer/dashboard.html"
    }
};

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const loginError = document.getElementById("loginError");

    if (!loginForm) {
        console.error("Login form could not be found.");
        return;
    }

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const username = usernameInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        const account = accounts[username];

        if (!account || account.password !== password) {
            loginError.textContent =
                "Incorrect username or password. Please try again.";
            return;
        }

        // Save the logged-in user's information
        sessionStorage.setItem(
            "eahsUser",
            JSON.stringify({
                username: username,
                role: account.role
            })
        );

        // Send the user to the correct dashboard
        window.location.href = account.destination;

    });

});
