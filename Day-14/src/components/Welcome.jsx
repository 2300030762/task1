function Welcome() {
  const student = {
    name: 'Aarav Sharma',
    rollNo: 'STU101',
    department: 'CSE',
    email: 'aarav@example.com',
  };

  return (
    <div className="card">
      <h2>Welcome, {student.name}</h2>
      <p>Roll Number: {student.rollNo}</p>
      <p>Department: {student.department}</p>
      <p>Email: {student.email}</p>
    </div>
  );
}

export default Welcome;
