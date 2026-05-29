// Load Sidebar
loadSidebar("sidebar-container");

// Set today's date in topbar
const todayDateSpan = document.getElementById("todayDate");
if (todayDateSpan) {
  const today = new Date();
  const options = { weekday: "short", month: "short", day: "numeric" };
  todayDateSpan.textContent = today.toLocaleDateString(undefined, options);
}

const form = document.getElementById("refillForm");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("list");

const nameEl = document.getElementById("name");
const dosageEl = document.getElementById("dosage");
const pillsLeftEl = document.getElementById("pillsLeft");
const pillsPerDayEl = document.getElementById("pillsPerDay");
const thresholdEl = document.getElementById("threshold");
const startDateEl = document.getElementById("startDate");

const STORAGE_KEY = "refill_trackers_v1";

function uid() {
    return "ref_" + Date.now() + "_" + Math.random().toString(16).slice(2);
}

function getItems() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function escapeHtml(str) {
    return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

// Calculates estimated date when pillsLeft will reach threshold
function calcRefillDate(pillsLeft, pillsPerDay, threshold, startDateStr) {
    if (pillsPerDay <= 0) return null;

    const daysUntilThreshold = (pillsLeft - threshold) / pillsPerDay;
    if (!isFinite(daysUntilThreshold)) return null;

    // If already at/under threshold, refill date is today/startDate
    const base = startDateStr ? new Date(startDateStr) : new Date();
    base.setHours(0, 0, 0, 0);

    const d = new Date(base);
    d.setDate(d.getDate() + Math.max(0, Math.floor(daysUntilThreshold)));

    // Return YYYY-MM-DD
    return d.toISOString().slice(0, 10);
}

function formatDate(yyyy_mm_dd) {
    if (!yyyy_mm_dd) return "";
    // Keep simple: YYYY-MM-DD
    return yyyy_mm_dd;
}

function render() {
    const items = getItems();

    if (items.length === 0) {
        list.innerHTML = `<p class="small">No refill trackers saved yet.</p>`;
        return;
    }

    list.innerHTML = items.map((it) => {
        const isLow = Number(it.pillsLeft) <= Number(it.threshold);
        const refillDate = calcRefillDate(
            Number(it.pillsLeft),
            Number(it.pillsPerDay),
            Number(it.threshold),
            it.startDate
        );

        return `
      <div class="item">
        <div class="itemTop">
          <div>
            <strong>${escapeHtml(it.name)}</strong>
            ${it.dosage ? `<div class="small">Dosage: ${escapeHtml(it.dosage)}</div>` : ""}
          </div>

          <div class="badges">
            <span class="badge ${isLow ? "low" : ""}">${isLow ? "LOW" : "OK"}</span>
            <button class="btn danger" onclick="deleteTracker('${it.id}')">Delete</button>
          </div>
        </div>

        <div class="small">
          Pills left: <b>${it.pillsLeft}</b> &nbsp;|&nbsp;
          Pills/day: <b>${it.pillsPerDay}</b> &nbsp;|&nbsp;
          Alert when ≤ <b>${it.threshold}</b>
        </div>

        ${refillDate ? `<div class="small">Estimated refill date: <b>${formatDate(refillDate)}</b></div>` : ""}

        ${it.startDate ? `<div class="small">Start date: ${escapeHtml(it.startDate)}</div>` : ""}
      </div>
    `;
    }).join("");
}

window.deleteTracker = function (id) {
    const items = getItems().filter((x) => x.id !== id);
    saveItems(items);
    render();
};

clearBtn.addEventListener("click", () => {
    form.reset();
    thresholdEl.value = 5;
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameEl.value.trim();
    const dosage = dosageEl.value.trim();
    const pillsLeft = Number(pillsLeftEl.value);
    const pillsPerDay = Number(pillsPerDayEl.value);
    const threshold = Number(thresholdEl.value);
    const startDate = startDateEl.value || "";

    if (!name) return alert("Medicine name is required.");
    if (!isFinite(pillsLeft) || pillsLeft < 0) return alert("Pills left must be 0 or more.");
    if (!isFinite(pillsPerDay) || pillsPerDay <= 0) return alert("Pills per day must be greater than 0.");
    if (!isFinite(threshold) || threshold < 0) return alert("Threshold must be 0 or more.");

    const newItem = {
        id: uid(),
        name,
        dosage,
        pillsLeft,
        pillsPerDay,
        threshold,
        startDate,
        createdAt: new Date().toISOString()
    };

    const items = getItems();
    items.unshift(newItem);
    saveItems(items);

    form.reset();
    thresholdEl.value = 5;
    render();
});

render();
