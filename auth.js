
// =================================
// PROTECT THE CAREER GUIDE DASHBOARD
// =================================

const currentPage = window.location.pathname.split("/").pop();

if (currentPage === "index.html" || currentPage === "") {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
        window.location.replace("login.html");
    }

}

// =================================
// AI CAREER GUIDE AUTHENTICATION
// =================================

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");


// =================================
// REGISTRATION
// =================================

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.style.color = "red";
            return;
        }

        const users = JSON.parse(localStorage.getItem("careerUsers")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "An account with this email already exists.";
            message.style.color = "red";
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("careerUsers", JSON.stringify(users));

        message.textContent = "Registration successful! Redirecting to login...";
        message.style.color = "green";

        registerForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);

    });

}


// =================================
// LOGIN
// =================================

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        const users = JSON.parse(localStorage.getItem("careerUsers")) || [];

        const validUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (validUser) {

            localStorage.setItem("loggedInUser", JSON.stringify({
                name: validUser.name,
                email: validUser.email
            }));

            message.textContent = "Login successful!";
            message.style.color = "green";

            window.location.href = "index.html";

        } else {

            message.textContent = "Invalid email or password.";
            message.style.color = "red";

        }

    });

}

// =================================
// LOGOUT
// =================================

function logout() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";

}
