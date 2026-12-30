import withLogger from './components/withLogger.jsx';
import StudentList from './components/StudentList.jsx';
import CourseList from './components/CourseList.jsx';
import DataProvider from './components/DataProvider.jsx';

const LoggedStudentList = withLogger(StudentList, 'StudentList');
const LoggedCourseList = withLogger(CourseList, 'CourseList');

function App() {
  const students = ['Aarav Sharma', 'Diya Nair', 'Rohan Verma'];
  const courses = ['Data Structures', 'Operating Systems', 'Database Systems'];

  return (
    <div className="container">
      <h1>Higher Order Components and Render Props</h1>
      <LoggedStudentList items={students} />
      <LoggedCourseList items={courses} />

      <DataProvider
        items={students}
        render={(data) => (
          <>
            <h3>Render Props Example</h3>
            <p>Total students: {data.length}</p>
            <p>{data.join(', ')}</p>
          </>
        )}
      />
    </div>
  );
}

export default App;
