import { BrowserRouter, Link, Outlet, Route, Routes, useParams } from 'react-router-dom';

const students = [
  { id: '1', name: 'Aarav Sharma', department: 'CSE', marks: 88 },
  { id: '2', name: 'Diya Nair', department: 'ECE', marks: 91 },
  { id: '3', name: 'Rohan Verma', department: 'IT', marks: 76 },
];

function StudentsLayout() {
  return (
    <div className="card">
      <h2>Students (Nested Routing)</h2>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        {students.map((s) => (
          <Link key={s.id} to={`/students/${s.id}`}>{s.name}</Link>
        ))}
      </div>
      <Outlet />
    </div>
  );
}

function StudentDetail() {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return <p>Student not found.</p>;
  }

  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Department: {student.department}</p>
      <p>Marks: {student.marks}</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1>Nested & Dynamic Routing</h1>
        <nav className="card">
          <Link to="/">Home</Link>
          <Link to="/students">Students</Link>
        </nav>

        <Routes>
          <Route path="/" element={<div className="card"><p>Select Students to explore dynamic routes.</p></div>} />
          <Route path="/students" element={<StudentsLayout />}>
            <Route index element={<p>Pick a student above to view details.</p>} />
            <Route path=":id" element={<StudentDetail />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
