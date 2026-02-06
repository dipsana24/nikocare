const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      alert("Please fill all required fields.");
      return;
    }

    if (password.length < 8) {
      alert("Password should be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match. Please check again.");
      return;
    }

    if (!terms) {
      alert("You must agree to the Terms & Privacy to continue.");
      return;
    }

    // Placeholder – replace with your backend/API call later
    console.log("New user signup:", {
      firstName,
      lastName,
      email,
      username,
    });

    alert("Account created! You can now log in.");
    window.location.href = "index.html"; // redirect to login page
  });
}
