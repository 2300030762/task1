import { useState } from 'react';

const empty = { name: '', rollNo: '', email: '', department: 'CSE', gender: 'Female' };

function ControlledForm({ onRegister }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Student name is required';
    if (!/^[A-Z]{2,4}\d{3,}$/.test(form.rollNo.trim())) {
      next.rollNo = 'Roll number must look like CSE101';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    onRegister(form);
    setForm(empty);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Controlled Student Registration Form</h2>
      <div className="grid">
        <div>
          <label>Student Name</label>
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div>
          <label>Roll Number</label>
          <input name="rollNo" value={form.rollNo} onChange={handleChange} placeholder="CSE101" />
          {errors.rollNo && <p className="error">{errors.rollNo}</p>}
        </div>
        <div>
          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div>
          <label>Department</label>
          <select name="department" value={form.department} onChange={handleChange}>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="MECH">MECH</option>
          </select>
        </div>
        <div>
          <label>Gender</label>
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <button type="submit">Register Student</button>
      </div>
    </form>
  );
}

export default ControlledForm;
