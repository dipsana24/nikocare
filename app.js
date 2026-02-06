// Simple example JS – you can replace this with real API calls later.
const loginForm = document.getElementById("loginForm");
const createAccountLink = document.getElementById("createAccountLink");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); // remove this when you connect to backend

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
      alert("Please enter both email/username and password.");
      return;
    }

    // Placeholder – here you would send data to your backend via fetch/AJAX
    console.log("Logging in with:", { email, password });

    alert("Login clicked! Hook this up to your backend later.");
  });
}
