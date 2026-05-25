import React, { useEffect, useState } from "react";
import api from "../api";

const empty = {
  employeeNumber: "", FirstName: "", LastName: "", Position: "",
  Address: "", Telephone: "", Gender: "Male", hiredDate: "", DepartmentCode: "",
};

export default function Employees() {
  const [form, setForm] = useState(empty);
  const [list, setList] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [msg, setMsg] = useState("");

  const load = () => {
    api.get("/employees").then((r) => setList(r.data));
    api.get("/departments").then((r) => setDepartments(r.data));
  };
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/employees", form);
      setMsg("Employee added successfully");
      setForm(empty);
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-indigo-700">Employees</h2>
      {msg && <div className="bg-green-100 text-green-700 p-2 rounded">{msg}</div>}

      <form onSubmit={submit} className="bg-white p-4 sm:p-6 rounded-lg shadow grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          ["employeeNumber", "Employee Number"],
          ["FirstName", "First Name"],
          ["LastName", "Last Name"],
          ["Position", "Position"],
          ["Address", "Address"],
          ["Telephone", "Telephone"],
        ].map(([k, label]) => (
          <input
            key={k}
            className="border p-2 rounded"
            placeholder={label}
            value={form[k]}
            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
            required={["employeeNumber","FirstName","LastName","Position"].includes(k)}
          />
        ))}
        <select
          className="border p-2 rounded"
          value={form.Gender}
          onChange={(e) => setForm({ ...form, Gender: e.target.value })}
        >
          <option>Male</option>
          <option>Female</option>
        </select>
        <input
          type="date"
          className="border p-2 rounded"
          value={form.hiredDate}
          onChange={(e) => setForm({ ...form, hiredDate: e.target.value })}
          required
        />
        <select
          className="border p-2 rounded sm:col-span-2"
          value={form.DepartmentCode}
          onChange={(e) => setForm({ ...form, DepartmentCode: e.target.value })}
          required
        >
          <option value="">-- Select Department --</option>
          {departments.map((d) => (
            <option key={d.DepartmentCode} value={d.DepartmentCode}>
              {d.DepartmentCode} – {d.DepartmentName}
            </option>
          ))}
        </select>
        <button className="sm:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded">
          Add Employee
        </button>
      </form>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              {["#","First","Last","Position","Gender","Hired","Dept","Tel"].map((h) => (
                <th key={h} className="p-2 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((e) => (
              <tr key={e.employeeNumber} className="border-t">
                <td className="p-2">{e.employeeNumber}</td>
                <td className="p-2">{e.FirstName}</td>
                <td className="p-2">{e.LastName}</td>
                <td className="p-2">{e.Position}</td>
                <td className="p-2">{e.Gender}</td>
                <td className="p-2">{String(e.hiredDate).slice(0,10)}</td>
                <td className="p-2">{e.DepartmentCode}</td>
                <td className="p-2">{e.Telephone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
