import { useEffect, useState } from 'react';
import { createStudent, deleteStudent, fetchStudents, updateStudent } from './api/studentApi.js';

const emptyForm = { studentName: '', department: '', email: '', marks: '' };

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      setLoading(true);
      setError('');
      const data = await fetchStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setError('');
      const payload = { ...form, marks: Number(form.marks) };
      if (editingId !== null) {
        await updateStudent(editingId, payload);
      } else {
        await createStudent(payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(student) {
    setEditingId(student.studentId);
    setForm({
      studentName: student.studentName || '',
      department: student.department || '',
      email: student.email || '',
      marks: String(student.marks ?? ''),
    });
  }

  async function handleDelete(id) {
    try {
      setError('');
      await deleteStudent(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  const visible = students.filter((s) =>
    (s.studentName || '').toLowerCase().includes(search.toLowerCase()) ||
    (s.department || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Management (React + Spring Boot)</h1>
      {error && <p className="error card">{error}</p>}

      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingId !== null ? 'Update Student' : 'Register Student'}</h2>
        <div className="grid">
          <input
            placeholder="Name"
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            required
          />
          <input
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Marks"
            value={form.marks}
            onChange={(e) => setForm({ ...form, marks: e.target.value })}
            required
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <button type="submit">{editingId !== null ? 'Save Changes' : 'Add Student'}</button>{' '}
          {editingId !== null && (
            <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="card">
        <input
          type="search"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', marginBottom: 12 }}
        />

        {loading ? (
          <p>Loading students...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <tr key={s.studentId}>
                  <td>{s.studentId}</td>
                  <td>{s.studentName}</td>
                  <td>{s.department}</td>
                  <td>{s.email}</td>
                  <td>{s.marks}</td>
                  <td>
                    <button className="secondary" onClick={() => startEdit(s)}>Edit</button>{' '}
                    <button className="danger" onClick={() => handleDelete(s.studentId)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
