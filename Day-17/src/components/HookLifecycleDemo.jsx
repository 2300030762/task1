import { useEffect, useState } from 'react';

function HookLifecycleDemo() {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    console.log('HookLifecycleDemo: mounted');
    return () => {
      console.log('HookLifecycleDemo: unmounted');
    };
  }, []);

  useEffect(() => {
    if (ticks > 0) {
      console.log('HookLifecycleDemo: updated', ticks);
    }
  }, [ticks]);

  return (
    <div className="card">
      <h3>useEffect Equivalent</h3>
      <p>Ticks: {ticks}</p>
      <button onClick={() => setTicks((t) => t + 1)}>Update State</button>
    </div>
  );
}

export default HookLifecycleDemo;
