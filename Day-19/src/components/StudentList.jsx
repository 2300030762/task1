function StudentList({ items }) {
  return (
    <div className="card">
      <h3>Student List</h3>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default StudentList;
