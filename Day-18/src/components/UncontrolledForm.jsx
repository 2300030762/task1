import { useRef, useState } from 'react';

function UncontrolledForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const [saved, setSaved] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    setSaved({
      name: nameRef.current.value,
      email: emailRef.current.value,
    });
    event.target.reset();
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Uncontrolled Quick Feedback Form</h2>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input ref={nameRef} placeholder="Name" required />
        <input ref={emailRef} type="email" placeholder="Email" required />
        <button type="submit" className="secondary">Submit</button>
      </div>
      {saved && <p>Submitted: {saved.name} ({saved.email})</p>}
    </form>
  );
}

export default UncontrolledForm;
