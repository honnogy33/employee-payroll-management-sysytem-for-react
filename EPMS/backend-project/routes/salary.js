const express = require("express");
const db = require("../config/db");
const router = express.Router();

// INSERT salary (auto-calculates NetSalary)
router.post("/", (req, res) => {
  const { employeeNumber, GrossSalary, TotalDeduction, month } = req.body;
  const NetSalary = Number(GrossSalary) - Number(TotalDeduction);
  db.query(
    "INSERT INTO Salary (employeeNumber, GrossSalary, TotalDeduction, NetSalary, month) VALUES (?, ?, ?, ?, ?)",
    [employeeNumber, GrossSalary, TotalDeduction, NetSalary, month],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Salary added successfully", NetSalary });
    }
  );
});

// GET all salaries
router.get("/", (req, res) => {
  db.query("SELECT * FROM Salary", (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(rows);
  });
});

// GET one salary
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM Salary WHERE SalaryId = ?", [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });
    if (rows.length === 0) return res.status(404).json({ message: "Not found" });
    res.json(rows[0]);
  });
});

// UPDATE salary
router.put("/:id", (req, res) => {
  const { GrossSalary, TotalDeduction, month } = req.body;
  const NetSalary = Number(GrossSalary) - Number(TotalDeduction);
  db.query(
    "UPDATE Salary SET GrossSalary=?, TotalDeduction=?, NetSalary=?, month=? WHERE SalaryId=?",
    [GrossSalary, TotalDeduction, NetSalary, month, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Salary updated successfully" });
    }
  );
});

// DELETE salary
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM Salary WHERE SalaryId = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Salary deleted successfully" });
  });
});

module.exports = router;
