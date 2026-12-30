import { useState } from 'react';

function MarksCalculator() {
  const [sub1, setSub1] = useState('');
  const [sub2, setSub2] = useState('');
  const [sub3, setSub3] = useState('');

  const m1 = Number(sub1) || 0;
  const m2 = Number(sub2) || 0;
  const m3 = Number(sub3) || 0;
  const hasInput = sub1 !== '' || sub2 !== '' || sub3 !== '';
  const total = m1 + m2 + m3;
  const average = (total / 3).toFixed(2);
  const result = m1 >= 35 && m2 >= 35 && m3 >= 35 ? 'Pass' : 'Fail';

  return (
    <div className="card">
      <h2>Marks Calculator</h2>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <input type="number" min="0" max="100" placeholder="Subject 1" value={sub1} onChange={(e) => setSub1(e.target.value)} />
        <input type="number" min="0" max="100" placeholder="Subject 2" value={sub2} onChange={(e) => setSub2(e.target.value)} />
        <input type="number" min="0" max="100" placeholder="Subject 3" value={sub3} onChange={(e) => setSub3(e.target.value)} />
      </div>
      {hasInput && (
        <p>Total: {total} | Average: {average} | Result: <strong>{result}</strong></p>
      )}
    </div>
  );
}

export default MarksCalculator;
