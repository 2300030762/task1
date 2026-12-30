import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import { students } from './data/students.js';

function App() {
  const topStudent = students.reduce((best, s) => (s.marks > best.marks ? s : best), students[0]);

  return (
    <div className="container">
      <Header />
      <StudentDetails student={topStudent} />
      <StudentList students={students} />
      <Footer />
    </div>
  );
}

export default App;
