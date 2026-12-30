import StudentCard from './StudentCard.jsx';

function StudentList({ students }) {
  return (
    <section>
      <h2>Students ({students.length})</h2>
      <div className="grid">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
