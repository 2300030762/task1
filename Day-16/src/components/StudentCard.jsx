function StudentCard({ studentId, studentName, department, marks }) {
  return (
    <div className="card">
      <h3>{studentName}</h3>
      <p>ID: {studentId}</p>
      <p>Department: {department}</p>
      <p>Marks: {marks}</p>
    </div>
  );
}

export default StudentCard;
