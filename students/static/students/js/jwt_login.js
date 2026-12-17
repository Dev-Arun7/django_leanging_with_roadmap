
const loginForm = document.getElementById("jwt-login-form");
const loginMessage = document.getElementById("login-message");
const loginButton = document.getElementById("login-button");

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginMessage.textContent = "Logging in...";

    try {

        const response = await fetch("/api/token/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Invalid username or password."
            );
        }

        // Store both tokens in the current browser tab session
        sessionStorage.setItem("access_token", data.access);
        sessionStorage.setItem("refresh_token", data.refresh);

        // Open the Student Directory after login
        window.location.href = "/students/students-api-page/";

    } catch (error) {

        loginMessage.textContent = error.message;

    } finally {

        loginButton.disabled = false;

    }

});
