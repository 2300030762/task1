import { useState, useEffect } from 'react';
import axios from 'axios';

const API = "http://localhost:8082/students";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ studentId: "", studentName: "", department: "CSE", email: "", marks: "" });
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setStudents(res.data);
      setError("");
    } catch (e) {
      setError("Backend is not working");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadStudents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, studentId: Number(form.studentId), marks: Number(form.marks) };
    try {
      if (editingId) await axios.put(`${API}/${editingId}`, payload);
      else await axios.post(API, payload);
      setForm({ studentId: "", studentName: "", department: "CSE", email: "", marks: "" });
      setEditingId(null);
      loadStudents();
    } catch (err) { setError("not saved check your backend."); }
  };

  const handleEdit = (s) => {
    setForm({ ...s, studentId: String(s.studentId), marks: String(s.marks) });
    setEditingId(s.studentId);
  };

  const handleDelete = async (id) => {
    if (confirm("Do you want to delete ?")) {
      await axios.delete(`${API}/${id}`);
      loadStudents();
    }
  };

  const filtered = students.filter(s => s.studentName.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ maxWidth: 800, margin: "20px auto", fontFamily: "sans-serif", padding: 15 }}>
      <h1>Student Management</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Search by name..." value={search} onChange={e => setSearch(e.target.value)} style={{ padding: 8, width: "100%", marginBottom: 15 }} />
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 8, border: "1px solid #ddd", padding: 15 }}>
        <input placeholder="Student ID" required value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} />
        <input placeholder="Student Name" required value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })} />
        <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
          <option>CSE</option><option>ECE</option><option>EEE</option><option>MECH</option>
        </select>
        <input placeholder="Email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Marks" type="number" required value={form.marks} onChange={e => setForm({ ...form, marks: e.target.value })} />
        <button type="submit">{editingId ? "Update Student" : "Add Student"}</button>
      </form>
      <h2>Student List ({filtered.length})</h2>
      {filtered.map(s => (
        <div key={s.studentId} style={{ border: "1px solid #eee", padding: 10, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
          <div><b>{s.studentName}</b> ({s.studentId}) - {s.department}<br />{s.email} | Marks: {s.marks}</div>
          <div><button onClick={() => handleEdit(s)}>Edit</button> <button onClick={() => handleDelete(s.studentId)}>Delete</button></div>
        </div>
      ))}
    </div>
  );
}
export default App;