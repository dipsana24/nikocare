const SIDEBAR_HTML = `
<aside class="sidebar" id="sidebar">
  <div class="sidebar-header">
    <div class="sidebar-logo">Nikocare</div>
    <p class="sidebar-tagline">Medicine reminders</p>
  </div>

  <nav class="sidebar-nav">
    <a href="dashboard.html" class="nav-link" id="nav-dashboard">
      <span class="nav-dot"></span>
      <span>Dashboard</span>
    </a>
    <a href="add-medicine.html" class="nav-link" id="nav-add-medicine">
      <span class="nav-dot"></span>
      <span>Add Medicine</span>
    </a>
    <a href="caretaker.html" class="nav-link" id="nav-caretaker">
      <span class="nav-dot"></span>
      <span>Caretaker</span>
    </a>
    <a href="refill-alerts.html" class="nav-link" id="nav-refill">
      <span class="nav-dot"></span>
      <span>Refill Alerts</span>
    </a>
    <a href="settings.html" class="nav-link" id="nav-settings">
      <span class="nav-dot"></span>
      <span>Settings</span>
    </a>
  </nav>

  <button id="logoutBtn" class="sidebar-logout" type="button">Logout</button>
</aside>
<div class="sidebar-overlay" onclick="toggleSidebar()"></div>
`;

function loadSidebar(containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Sidebar container #${containerId} not found.`);
        return;
    }

    // Inject HTML
    container.innerHTML = SIDEBAR_HTML;

    // Highlight active link based on current URL
    const path = window.location.pathname;
    const page = path.split("/").pop(); // e.g. "dashboard.html"

    const navLinks = container.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        // rough check: if href matches current page
        if (link.getAttribute('href') === page) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });


    // Logout logic
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            window.location.href = "index.html";
        });
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.querySelector(".sidebar-overlay");

    if (sidebar) {
        sidebar.classList.toggle("open");
    }

    if (overlay) {
        if (sidebar && sidebar.classList.contains("open")) {
            overlay.classList.add("show"); // You might need CSS for this, or just rely on sidebar z-index
            overlay.style.display = "block";
        } else {
            overlay.style.display = "none";
        }
    }
}
