import React, { useState } from "react";
import api from "../api";

export default function Reports() {
  const [month, setMonth] = useState("");
  const [rows, setRows] = useState([]);
  const [msg, setMsg] = useState("");

  const load = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await api.get(`/reports/payroll/${month}`);
      setRows(res.data);
      if (res.data.length === 0) setMsg("No records for this month");
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-indigo-700">Monthly Payroll Report</h2>

      <form onSubmit={load} className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row gap-3">
        <input className="border p-2 rounded flex-1" placeholder="Month (e.g. 2025-04)"
               value={month} onChange={(e) => setMonth(e.target.value)} required />
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded">
          Generate Report
        </button>
      </form>

      {msg && <div className="bg-yellow-100 text-yellow-800 p-2 rounded">{msg}</div>}

      {rows.length > 0 && (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <h3 className="p-4 font-semibold border-b">Payroll for {month}</h3>
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                {["First Name","Last Name","Position","Department","Net Salary"].map((h) =>
                  <th key={h} className="p-2 text-left">{h}</th>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t">
                  <td className="p-2">{r.FirstName}</td>
                  <td className="p-2">{r.LastName}</td>
                  <td className="p-2">{r.Position}</td>
                  <td className="p-2">{r.Department}</td>
                  <td className="p-2 font-semibold text-green-700">
                    {Number(r.NetSalary).toLocaleString()} RWF
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
