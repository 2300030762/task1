function StudentDetails({ student }) {
  if (!student) {
    return null;
  }

  return (
    <section className="card">
      <h2>Top Student Details</h2>
      <p>Name: {student.name}</p>
      <p>Department: {student.department}</p>
      <p>Email: {student.email}</p>
      <p>Marks: {student.marks}</p>
    </section>
  );
}

export default StudentDetails;
