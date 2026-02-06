// Load Sidebar
loadSidebar("sidebar-container");

// Set today's date in topbar
const todayDateSpan = document.getElementById("todayDate");
if (todayDateSpan) {
  const today = new Date();
  const options = { weekday: "short", month: "short", day: "numeric" };
  todayDateSpan.textContent = today.toLocaleDateString(undefined, options);
}

// Later, you can fetch real data from backend and update these:
const totalDosesEl = document.getElementById("totalDoses");
const takenDosesEl = document.getElementById("takenDoses");
const missedDosesEl = document.getElementById("missedDoses");
const upcomingDosesEl = document.getElementById("upcomingDoses");

// Example of how you might dynamically update based on schedule data:
const dummySchedule = [
  { time: "08:00 AM", status: "taken" },
  { time: "12:00 PM", status: "missed" },
  { time: "07:00 PM", status: "upcoming" },
  { time: "09:30 PM", status: "upcoming" },
];

function updateSummaryFromSchedule(data) {
  const total = data.length;
  const taken = data.filter((d) => d.status === "taken").length;
  const missed = data.filter((d) => d.status === "missed").length;
  const upcoming = data.filter((d) => d.status === "upcoming").length;

  if (totalDosesEl) totalDosesEl.textContent = total;
  if (takenDosesEl) takenDosesEl.textContent = taken;
  if (missedDosesEl) missedDosesEl.textContent = missed;
  if (upcomingDosesEl) upcomingDosesEl.textContent = upcoming;
}

// For now just use dummy data
updateSummaryFromSchedule(dummySchedule);
