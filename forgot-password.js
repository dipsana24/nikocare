const forgotForm = document.getElementById("forgotForm");

forgotForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();

  if (!email) {
    alert("Please enter your email address.");
    return;
  }

  // Placeholder for backend integration
  console.log("Password reset requested for:", email);

  alert(
    "If this email is registered, a password reset link will be sent shortly.",
  );

  forgotForm.reset();
});
