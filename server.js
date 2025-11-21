// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express(); // initialize app BEFORE using it

// Serve all files in the root directory (including tracking.html)
app.use(express.static(__dirname));

// Optional: default route to serve index.html (or any main page)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "tracking.html")); // or your main HTML file
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
