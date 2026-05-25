import React, { useEffect, useState } from "react";
import api from "../api";

const empty = { employeeNumber: "", GrossSalary: "", TotalDeduction: "", month: "" };

export default function Salaries() {
  const [form, setForm] = useState(empty);
  const [list, setList] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const load = () => {
    api.get("/salaries").then((r) => setList(r.data));
    api.get("/employees").then((r) => setEmployees(r.data));
  };
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/salaries/${editingId}`, form);
        setMsg("Salary updated");
      } else {
        await api.post("/salaries", form);
        setMsg("Salary added");
      }
      setForm(empty); setEditingId(null); load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  const edit = (s) => {
    setForm({
      employeeNumber: s.employeeNumber,
      GrossSalary: s.GrossSalary,
      TotalDeduction: s.TotalDeduction,
      month: s.month,
    });
    setEditingId(s.SalaryId);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this salary?")) return;
    await api.delete(`/salaries/${id}`);
    load();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-indigo-700">Salary</h2>
      {msg && <div className="bg-green-100 text-green-700 p-2 rounded">{msg}</div>}

      <form onSubmit={submit} className="bg-white p-4 sm:p-6 rounded-lg shadow grid grid-cols-1 sm:grid-cols-2 gap-3">
        <select className="border p-2 rounded sm:col-span-2" value={form.employeeNumber}
                onChange={(e) => setForm({ ...form, employeeNumber: e.target.value })} required>
          <option value="">-- Select Employee --</option>
          {employees.map((e) => (
            <option key={e.employeeNumber} value={e.employeeNumber}>
              {e.employeeNumber} – {e.FirstName} {e.LastName}
            </option>
          ))}
        </select>
        <input type="number" className="border p-2 rounded" placeholder="Gross Salary"
               value={form.GrossSalary} onChange={(e) => setForm({ ...form, GrossSalary: e.target.value })} required />
        <input type="number" className="border p-2 rounded" placeholder="Total Deduction"
               value={form.TotalDeduction} onChange={(e) => setForm({ ...form, TotalDeduction: e.target.value })} required />
        <input className="border p-2 rounded sm:col-span-2" placeholder="Month (e.g. 2025-04)"
               value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} required />
        <button className="sm:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded">
          {editingId ? "Update Salary" : "Add Salary"}
        </button>
      </form>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              {["ID","Employee","Gross","Deduction","Net","Month","Actions"].map((h) =>
                <th key={h} className="p-2 text-left">{h}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.SalaryId} className="border-t">
                <td className="p-2">{s.SalaryId}</td>
                <td className="p-2">{s.employeeNumber}</td>
                <td className="p-2">{Number(s.GrossSalary).toLocaleString()}</td>
                <td className="p-2">{Number(s.TotalDeduction).toLocaleString()}</td>
                <td className="p-2 font-semibold">{Number(s.NetSalary).toLocaleString()}</td>
                <td className="p-2">{s.month}</td>
                <td className="p-2 space-x-2">
                  <button onClick={() => edit(s)} className="text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => remove(s.SalaryId)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
