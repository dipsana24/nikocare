// Load Sidebar
loadSidebar("sidebar-container");

// Set today's date in topbar
const todayDateSpan = document.getElementById("todayDate");
if (todayDateSpan) {
  const today = new Date();
  const options = { weekday: "short", month: "short", day: "numeric" };
  todayDateSpan.textContent = today.toLocaleDateString(undefined, options);
}

const form = document.getElementById("addMedicineForm");
const refillToggle = document.getElementById("refillToggle");
const refillFields = document.getElementById("refillFields");

if (refillToggle && refillFields) {
  // Start with refill fields disabled/grey if toggle off
  function updateRefillVisibility() {
    const enabled = refillToggle.checked;
    refillFields.style.opacity = enabled ? "1" : "0.5";
    Array.from(refillFields.querySelectorAll("input")).forEach((input) => {
      input.disabled = !enabled;
    });
  }

  refillToggle.addEventListener("change", updateRefillVisibility);
  updateRefillVisibility();
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const medName = document.getElementById("medName").value.trim();
    const checkboxes = document.querySelectorAll(
      'input[name="timeOfDay"]:checked',
    );

    if (!medName) {
      alert("Please enter the medicine name.");
      return;
    }

    if (checkboxes.length === 0) {
      alert(
        "Please select at least one time (morning/afternoon/evening/night).",
      );
      return;
    }

    // Collect simple summary – later you can send to backend here
    const times = Array.from(checkboxes).map((c) => c.value);

    console.log("New medicine:", {
      medName,
      times,
      dosage: document.getElementById("dosage").value,
      strength: document.getElementById("strength").value,
    });

    alert("Medicine saved (demo only). You can now hook this to your backend.");
    // Optionally redirect:
    // window.location.href = "dashboard.html";
    form.reset();
    if (refillToggle && refillFields) {
      refillToggle.checked = false;
      const evt = new Event("change");
      refillToggle.dispatchEvent(evt);
    }
  });
}
