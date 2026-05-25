const express = require("express");
const db = require("../config/db");
const router = express.Router();

// INSERT employee
router.post("/", (req, res) => {
  const {
    employeeNumber, FirstName, LastName, Position,
    Address, Telephone, Gender, hiredDate, DepartmentCode,
  } = req.body;
  const sql = `INSERT INTO Employee
    (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.query(
    sql,
    [employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Employee added successfully" });
    }
  );
});

// GET all employees
router.get("/", (req, res) => {
  db.query("SELECT * FROM Employee", (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(rows);
  });
});

module.exports = router;
