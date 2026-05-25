const express = require("express");
const db = require("../config/db");
const router = express.Router();

// Monthly payroll report:
// FirstName, LastName, Position, Department, NetSalary
router.get("/payroll/:month", (req, res) => {
  const sql = `
    SELECT e.FirstName, e.LastName, e.Position,
           d.DepartmentName AS Department,
           s.NetSalary, s.month
    FROM Salary s
    JOIN Employee e   ON s.employeeNumber = e.employeeNumber
    JOIN Department d ON e.DepartmentCode = d.DepartmentCode
    WHERE s.month = ?`;
  db.query(sql, [req.params.month], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(rows);
  });
});

module.exports = router;
