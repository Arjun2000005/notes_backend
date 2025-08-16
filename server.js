const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// DB Connection (Railway)
const db = mysql.createConnection({
  host: "metro.proxy.rlwy.net",
  user: "root",
  password: "NspqsuBJXTohzWAZsvtvTbilUftplhOq",
  database: "notes",
  port: 48045
});

// Create Table (run only once)
db.query(`CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  content TEXT
)`);

// Routes
app.get("/notes", (req, res) => {
  db.query("SELECT * FROM notes", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.post("/notes", (req, res) => {
  const { title, content } = req.body;
  db.query(
    "INSERT INTO notes (title, content) VALUES (?, ?)",
    [title, content],
    (err, result) => {
      if (err) return res.json(err);
      res.json({ id: result.insertId, title, content });
    }
  );
});

app.listen(5000, () => console.log("✅ Backend running on port 5000"));
