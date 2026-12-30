function StudentCard({ student }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Department: {student.department}</p>
      <p>Marks: {student.marks}</p>
    </div>
  );
}

export default StudentCard;
