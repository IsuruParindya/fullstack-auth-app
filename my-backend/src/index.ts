import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());

// Homepage
app.get("/", (req, res) => {
  res.send("Backend is running! 🚀");
});

// Connect to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "myapp",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL!");
});

// Sign up route
app.post("/api/signup", (req, res) => {
  const { name, email, password } = req.body;

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        res.status(400).json({ success: false, message: "Email already exists!" });
      } else {
        res.status(500).json({ success: false, message: "Something went wrong" });
      }
      return;
    }
    res.json({ success: true, message: "Account created!" });
  });
});

// Sign in route
app.post("/api/signin", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results: any) => {
    if (err) {
      res.status(500).json({ success: false, message: "Something went wrong" });
      return;
    }
    if (results.length > 0) {
      res.json({ success: true, message: "Signed in!" });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});