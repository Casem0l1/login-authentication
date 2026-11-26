
const loginForm = document.getElementById("login-form");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(
            "http://localhost:3000/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message || "Login failed";
            return;
        }

        // Save JWT token
        localStorage.setItem("token", data.token);

        message.textContent = "Login successful!";

        // Redirect to dashboard
        window.location.href = "dashboard.html";

    } catch (error) {
        console.error("Login error:", error);
        message.textContent = "Unable to connect to server";
    }
});
