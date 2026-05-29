// Load the sidebar
loadSidebar("sidebar-container");

// Set today's date in topbar
const todayDateSpan = document.getElementById("todayDate");
if (todayDateSpan) {
  const today = new Date();
  const options = { weekday: "short", month: "short", day: "numeric" };
  todayDateSpan.textContent = today.toLocaleDateString(undefined, options);
}

// toggleSidebar is now provided by sidebar-loader.js

// Handle Add Caretaker form submission
const caretakerForm = document.getElementById("caretakerForm");
const caretakerTableBody = document.getElementById("caretakerTableBody");

if (caretakerForm && caretakerTableBody) {
  caretakerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("caretakerName").value.trim();
    const relation = document.getElementById("relation").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const notifyTypeSelect = document.getElementById("notifyType");
    const notifyTypeText =
      notifyTypeSelect.options[notifyTypeSelect.selectedIndex].text;

    if (!name || !relation || !phone || !email) {
      alert("Please fill in all required fields.");
      return;
    }

    // Create a new row
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${name}</td>
      <td>${relation}</td>
      <td>${email}<br/><span class="phone">${phone}</span></td>
      <td>${notifyTypeText}</td>
    `;

    caretakerTableBody.appendChild(row);

    // Clear form fields
    caretakerForm.reset();
  });
}
