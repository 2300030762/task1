import { useState } from 'react';
import ControlledForm from './components/ControlledForm.jsx';
import UncontrolledForm from './components/UncontrolledForm.jsx';

function App() {
  const [students, setStudents] = useState([]);

  return (
    <div className="container">
      <h1>Forms and Validation</h1>
      <ControlledForm onRegister={(s) => setStudents((prev) => [...prev, s])} />
      <UncontrolledForm />

      {students.length > 0 && (
        <div className="card">
          <h2>Registered Students</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Email</th>
                <th>Department</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, idx) => (
                <tr key={idx}>
                  <td>{s.name}</td>
                  <td>{s.rollNo}</td>
                  <td>{s.email}</td>
                  <td>{s.department}</td>
                  <td>{s.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
