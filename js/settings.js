const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const settingsFilePath = path.join(__dirname, "settings.json");

app.get("/", (req, res) => {
    res.send("Nikocare backend is running");
});

app.get("/api/settings", (req, res) => {
    fs.readFile(settingsFilePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({
                message: "Error reading settings file"
            });
        }

        res.json(JSON.parse(data));
    });
});

app.put("/api/settings", (req, res) => {
    const updatedSettings = req.body;

    fs.writeFile(
        settingsFilePath,
        JSON.stringify(updatedSettings, null, 2),
        "utf8",
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error saving settings"
                });
            }

            res.json({
                message: "Settings saved successfully",
                settings: updatedSettings
            });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Nikocare backend running on http://localhost:${PORT}`);
});