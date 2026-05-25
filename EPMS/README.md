# EPMS – Employee Payroll Management System (SmartPark)

A full-stack EPMS built with **React.js + Tailwind CSS (frontend)**, **Node.js + Express.js (backend)**, and **MySQL (database)**. Communication uses **Axios** with **session-based login**.

## Project structure
```
EPMS/
├── database/
│   └── EPMS.sql              # Database schema + seed data
├── backend-project/          # Node.js + Express API
└── frontend-project/         # React.js + Vite + Tailwind UI
```

## 1. Database setup (MySQL)
```bash
mysql -u root -p < database/EPMS.sql
```
This creates the `EPMS` database with tables: **Department**, **Employee**, **Salary**, **Users** and seeds the four departments (CW, ST, MC, ADMS) plus a default login (`admin` / `admin123`).

## 2. Backend setup
```bash
cd backend-project
cp .env.example .env          # edit DB credentials if needed
npm install
npm start                     # http://localhost:5000
```

### API endpoints
| Method | Route                        | Purpose                       |
|--------|------------------------------|-------------------------------|
| POST   | /api/auth/login              | Session login                 |
| POST   | /api/auth/logout             | Logout                        |
| GET    | /api/auth/me                 | Check current session         |
| POST/GET | /api/employees             | Insert / list employees       |
| POST/GET | /api/departments           | Insert / list departments     |
| POST/GET/PUT/DELETE | /api/salaries   | Full CRUD on salaries         |
| GET    | /api/reports/payroll/:month  | Monthly payroll report        |

## 3. Frontend setup
```bash
cd frontend-project
npm install
npm run dev                   # http://localhost:5173
```

Login with **admin / admin123**.

## 4. Features
- **Employee** page – insert + list employees
- **Department** page – insert + list departments
- **Salary** page – full CRUD (Insert, Update, Delete, Retrieve). Net Salary = Gross − Deduction (auto-calculated)
- **Reports** page – monthly payroll: First Name, Last Name, Position, Department, Net Salary
- **Logout** – destroys session
- **Responsive** – mobile-friendly with Tailwind CSS
- **Session-based auth** – `express-session` + cookies, all API routes protected

## 5. ERD (drawn on paper – described here)

```
[Department] 1 ──── ∞ [Employee] 1 ──── ∞ [Salary]

Department(DepartmentCode PK, DepartmentName, GrossSalary, TotalDeduction)
Employee(employeeNumber PK, FirstName, LastName, Position, Address,
         Telephone, Gender, hiredDate, DepartmentCode FK)
Salary(SalaryId PK, employeeNumber FK, GrossSalary, TotalDeduction,
       NetSalary, month)
```
- One Department has many Employees (1:N)
- One Employee has many Salary records — one per month (1:N)

## 6. Removing the project
```bash
# Drop database
mysql -u root -p -e "DROP DATABASE EPMS;"
# Remove project folder
rm -rf EPMS/
```
