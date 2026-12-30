import { useRef, useState } from 'react';
import ClassLifecycleDemo from './components/ClassLifecycleDemo.jsx';
import HookLifecycleDemo from './components/HookLifecycleDemo.jsx';

function App() {
  const inputRef = useRef(null);
  const [typed, setTyped] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [showDemos, setShowDemos] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(inputRef.current.value);
  }

  return (
    <div className="container">
      <h1>Events, Refs and Lifecycle</h1>

      <form className="card" onSubmit={handleSubmit}>
        <h2>Event Handling and useRef</h2>
        <input
          ref={inputRef}
          type="text"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="Type student note..."
        />{' '}
        <button type="button" className="secondary" onClick={() => inputRef.current.focus()}>
          Focus Input
        </button>{' '}
        <button type="submit">Submit</button>
        {submitted && <p>Read via ref on submit: {submitted}</p>}
      </form>

      <div style={{ marginBottom: 12 }}>
        <button className="secondary" onClick={() => setShowDemos((v) => !v)}>
          {showDemos ? 'Unmount Lifecycle Demos' : 'Mount Lifecycle Demos'}
        </button>
      </div>

      {showDemos && (
        <>
          <ClassLifecycleDemo />
          <HookLifecycleDemo />
        </>
      )}
    </div>
  );
}

export default App;
