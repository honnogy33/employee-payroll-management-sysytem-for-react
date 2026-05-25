import React, { useEffect, useState } from "react";
import api from "../api";

const empty = { DepartmentCode: "", DepartmentName: "", GrossSalary: "", TotalDeduction: "" };

export default function Departments() {
  const [form, setForm] = useState(empty);
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState("");

  const load = () => api.get("/departments").then((r) => setList(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/departments", form);
      setMsg("Department added");
      setForm(empty);
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-indigo-700">Departments</h2>
      {msg && <div className="bg-green-100 text-green-700 p-2 rounded">{msg}</div>}

      <form onSubmit={submit} className="bg-white p-4 sm:p-6 rounded-lg shadow grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input className="border p-2 rounded" placeholder="Code" value={form.DepartmentCode}
               onChange={(e) => setForm({ ...form, DepartmentCode: e.target.value })} required />
        <input className="border p-2 rounded" placeholder="Name" value={form.DepartmentName}
               onChange={(e) => setForm({ ...form, DepartmentName: e.target.value })} required />
        <input type="number" className="border p-2 rounded" placeholder="Gross Salary"
               value={form.GrossSalary} onChange={(e) => setForm({ ...form, GrossSalary: e.target.value })} required />
        <input type="number" className="border p-2 rounded" placeholder="Total Deduction"
               value={form.TotalDeduction} onChange={(e) => setForm({ ...form, TotalDeduction: e.target.value })} required />
        <button className="sm:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded">
          Add Department
        </button>
      </form>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr><th className="p-2 text-left">Code</th><th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Gross</th><th className="p-2 text-left">Deduction</th></tr>
          </thead>
          <tbody>
            {list.map((d) => (
              <tr key={d.DepartmentCode} className="border-t">
                <td className="p-2">{d.DepartmentCode}</td>
                <td className="p-2">{d.DepartmentName}</td>
                <td className="p-2">{Number(d.GrossSalary).toLocaleString()} RWF</td>
                <td className="p-2">{Number(d.TotalDeduction).toLocaleString()} RWF</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
