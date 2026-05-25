const express = require("express");
const db = require("../config/db");
const router = express.Router();

// INSERT department
router.post("/", (req, res) => {
  const { DepartmentCode, DepartmentName, GrossSalary, TotalDeduction } = req.body;
  db.query(
    "INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES (?, ?, ?, ?)",
    [DepartmentCode, DepartmentName, GrossSalary, TotalDeduction],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Department added successfully" });
    }
  );
});

// GET all departments
router.get("/", (req, res) => {
  db.query("SELECT * FROM Department", (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(rows);
  });
});

module.exports = router;
