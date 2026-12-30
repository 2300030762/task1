import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function Login() {
  const { login, user } = useAuth();
  if (user) {
    return <Navigate to="/students" replace />;
  }
  return (
    <div className="card">
      <h2>Login</h2>
      <p>Sign in as a demo student to open the protected dashboard.</p>
      <button onClick={() => login('aarav')}>Sign in as Aarav</button>
    </div>
  );
}

function Layout() {
  const { user, logout } = useAuth();
  return (
    <div className="container">
      <header className="card">
        <h1>Student Portal</h1>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/students">Student Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/about">About</NavLink>
          {!user ? (
            <NavLink to="/login">Login</NavLink>
          ) : (
            <button className="secondary" onClick={logout}>Logout ({user.username})</button>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<div className="card"><h2>Home</h2><p>Welcome to the portal.</p></div>} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/students"
          element={
            <ProtectedRoute>
              <div className="card"><h2>Student Dashboard</h2><p>Signed in as {user?.username}.</p></div>
            </ProtectedRoute>
          }
        />
        <Route path="/courses" element={<div className="card"><h2>Courses</h2><p>DSA, DBMS, OS, Networks</p></div>} />
        <Route path="/about" element={<div className="card"><h2>About</h2><p>Context API + React Router demo.</p></div>} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
