import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Counter</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>{' '}
      <button className="secondary" onClick={() => setCount((c) => c - 1)}>Decrement</button>{' '}
      <button className="secondary" onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;
