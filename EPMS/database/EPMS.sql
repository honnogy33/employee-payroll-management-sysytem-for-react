-- ============================================
-- EPMS - Employee Payroll Management System
-- Database schema and seed data
-- ============================================

DROP DATABASE IF EXISTS EPMS;
CREATE DATABASE EPMS;
USE EPMS;

-- ---------- Department ----------
CREATE TABLE Department (
    DepartmentCode  VARCHAR(10) PRIMARY KEY,
    DepartmentName  VARCHAR(100) NOT NULL,
    GrossSalary     DECIMAL(12,2) NOT NULL,
    TotalDeduction  DECIMAL(12,2) NOT NULL
);

-- ---------- Employee ----------
CREATE TABLE Employee (
    employeeNumber  VARCHAR(20) PRIMARY KEY,
    FirstName       VARCHAR(50) NOT NULL,
    LastName        VARCHAR(50) NOT NULL,
    Position        VARCHAR(50) NOT NULL,
    Address         VARCHAR(150),
    Telephone       VARCHAR(20),
    Gender          ENUM('Male','Female') NOT NULL,
    hiredDate       DATE NOT NULL,
    DepartmentCode  VARCHAR(10) NOT NULL,
    FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode)
);

-- ---------- Salary ----------
CREATE TABLE Salary (
    SalaryId        INT AUTO_INCREMENT PRIMARY KEY,
    employeeNumber  VARCHAR(20) NOT NULL,
    GrossSalary     DECIMAL(12,2) NOT NULL,
    TotalDeduction  DECIMAL(12,2) NOT NULL,
    NetSalary       DECIMAL(12,2) NOT NULL,
    month           VARCHAR(20) NOT NULL,
    FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber)
);

-- ---------- Users (for session login) ----------
CREATE TABLE Users (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    username  VARCHAR(50) UNIQUE NOT NULL,
    password  VARCHAR(255) NOT NULL
);

-- ---------- Seed: Departments ----------
INSERT INTO Department VALUES
('CW',   'Carwash',              300000.00, 20000.00),
('ST',   'Stock',                200000.00,  5000.00),
('MC',   'Mechanic',             450000.00, 40000.00),
('ADMS', 'Administration Staff', 600000.00, 70000.00);

-- ---------- Seed: default user (username: admin / password: admin123) ----------
INSERT INTO Users (username, password) VALUES ('admin', 'admin123');
