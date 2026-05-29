const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const settingsFilePath = path.join(__dirname, "settings.json");

const defaultSettings = {
  fullName: "Dipsana Adhikari",
  email: "dipsana@example.com",
  phone: "+1 000 000 0000",
  timezone: "Asia/Kathmandu",
  defaultReminder: "10 minutes before",
  missedDoseAlert: "After 30 minutes",
  soundAlert: "Soft Bell",
  language: "English",
  appNotifications: true,
  emailSummary: false,
  refillReminder: true,
  caregiverAccess: true,
  hideMedicineNames: false
};

// Serve all static assets from the project directory
app.use(express.static(path.join(__dirname, "..")));

// Redirect root to dashboard
app.get("/", (req, res) => {
  res.redirect("/html/dashboard.html");
});

// GET settings
app.get("/api/settings", (req, res) => {
  if (!fs.existsSync(settingsFilePath)) {
    fs.writeFileSync(settingsFilePath, JSON.stringify(defaultSettings, null, 2), "utf8");
    return res.json(defaultSettings);
  }

  fs.readFile(settingsFilePath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading settings file" });
    }
    try {
      res.json(JSON.parse(data));
    } catch (parseErr) {
      res.json(defaultSettings);
    }
  });
});

// UPDATE/PUT settings
app.put("/api/settings", (req, res) => {
  const updatedSettings = req.body;

  fs.writeFile(
    settingsFilePath,
    JSON.stringify(updatedSettings, null, 2),
    "utf8",
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Error saving settings" });
      }

      res.json({
        message: "Settings saved successfully",
        settings: updatedSettings
      });
    }
  );
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Nikocare backend running on http://localhost:${PORT}`);
});
