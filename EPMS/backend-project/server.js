const express = require("express");
const cors = require("cors");
const session = require("express-session");

const authRoutes = require("./routes/auth");
const employeeRoutes = require("./routes/employee");
const departmentRoutes = require("./routes/department");
const salaryRoutes = require("./routes/salary");
const reportRoutes = require("./routes/report");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "epms_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 }, // 1 hour
  })
);

// Auth middleware
function requireAuth(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.status(401).json({ message: "Unauthorized. Please login." });
}

app.use("/api/auth", authRoutes);
app.use("/api/employees", requireAuth, employeeRoutes);
app.use("/api/departments", requireAuth, departmentRoutes);
app.use("/api/salaries", requireAuth, salaryRoutes);
app.use("/api/reports", requireAuth, reportRoutes);

app.get("/", (req, res) => res.send("EPMS Backend running"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
