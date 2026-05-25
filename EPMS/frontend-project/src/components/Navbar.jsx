import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/employees",   label: "Employee" },
  { to: "/departments", label: "Department" },
  { to: "/salaries",    label: "Salary" },
  { to: "/reports",     label: "Reports" },
];

export default function Navbar({ onLogout, username }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-indigo-700 text-white shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-bold">EPMS – SmartPark</h1>
        <button
          className="sm:hidden p-2 rounded bg-indigo-600"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <nav className={`${open ? "block" : "hidden"} sm:flex sm:items-center sm:gap-2 absolute sm:static top-16 left-0 right-0 bg-indigo-700 sm:bg-transparent p-4 sm:p-0 z-10`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block sm:inline px-3 py-2 rounded hover:bg-indigo-600 ${isActive ? "bg-indigo-900" : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <span className="hidden sm:inline mx-2 opacity-80">|</span>
          <span className="block sm:inline px-3 py-2 text-sm opacity-90">{username}</span>
          <button
            onClick={onLogout}
            className="block sm:inline w-full sm:w-auto mt-2 sm:mt-0 px-3 py-2 rounded bg-red-500 hover:bg-red-600"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
