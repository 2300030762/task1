import { useState } from 'react';
import StudentCard from './components/StudentCard.jsx';
import Counter from './components/Counter.jsx';
import MarksCalculator from './components/MarksCalculator.jsx';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma', department: 'CSE', marks: 88 },
  { id: 2, name: 'Diya Nair', department: 'ECE', marks: 91 },
  { id: 3, name: 'Rohan Verma', department: 'IT', marks: 76 },
  { id: 4, name: 'Meera Iyer', department: 'CSE', marks: 94 },
];

function App() {
  const [query, setQuery] = useState('');

  const filtered = initialStudents.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.department.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Props and State</h1>
      <Counter />
      <MarksCalculator />
      <div className="card">
        <h2>Student Search</h2>
        <input
          type="search"
          placeholder="Search by name or department..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: '100%', marginBottom: 12 }}
        />
        <div className="grid">
          {filtered.map((s) => (
            <StudentCard
              key={s.id}
              studentId={s.id}
              studentName={s.name}
              department={s.department}
              marks={s.marks}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
