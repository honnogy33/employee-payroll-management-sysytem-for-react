const express = require("express");
const db = require("../config/db");
const router = express.Router();

// Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.query(
    "SELECT * FROM Users WHERE username = ? AND password = ?",
    [username, password],
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      if (results.length === 0)
        return res.status(401).json({ message: "Invalid credentials" });
      req.session.user = { id: results[0].id, username: results[0].username };
      res.json({ message: "Login successful", user: req.session.user });
    }
  );
});

// Logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out" });
  });
});

// Check session
router.get("/me", (req, res) => {
  if (req.session && req.session.user) return res.json({ user: req.session.user });
  res.status(401).json({ message: "Not authenticated" });
});

module.exports = router;
