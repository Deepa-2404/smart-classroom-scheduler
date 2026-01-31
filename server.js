const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",        // XAMPP default
  database: "smart_scheduler"
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL Error:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

/* ---------- API ROUTES ---------- */

// Dashboard stats
app.get("/api/stats", (req, res) => {
  const query = `
    SELECT
      (SELECT COUNT(*) FROM classrooms) AS totalClassrooms,
      (SELECT COUNT(*) FROM faculty) AS totalFaculty,
      (SELECT COUNT(*) FROM schedule) AS scheduledClasses
  `;
  db.query(query, (err, result) => {
    if (err) return res.json({ success: false });
    res.json({ success: true, data: result[0] });
  });
});

// Get dropdown data
app.get("/api/dropdowns", (req, res) => {
  const data = {};
  db.query("SELECT id, name FROM faculty", (e1, f) => {
    db.query("SELECT id, batch_name AS name FROM batches", (e2, b) => {
      db.query("SELECT id, room_number AS name FROM classrooms", (e3, c) => {
        res.json({
          success: true,
          data: { faculty: f, batches: b, classrooms: c }
        });
      });
    });
  });
});

// Schedule class
app.post("/api/schedule", (req, res) => {
  const { subject, faculty_id, batch_id, classroom_id, day, time_slot } = req.body;

  const query = `
    INSERT INTO schedule
    (subject, faculty_id, batch_id, classroom_id, day, time_slot)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [subject, faculty_id, batch_id, classroom_id, day, time_slot],
    err => {
      if (err) {
        return res.json({ success: false, message: "Clash detected" });
      }
      res.json({ success: true });
    }
  );
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});