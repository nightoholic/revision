/**
 * examples/UseRefExample.jsx
 *
 * Topic: useRef Hook
 *
 * Shows:
 * 1. DOM access (focus an input)
 * 2. Storing previous value without causing re-renders
 * 3. Interval timer ref (persists across renders)
 */
import { useState, useRef, useEffect } from 'react';

function FocusDemo() {
  const inputRef = useRef(null);
  return (
    <div style={card}>
      <span style={label}>DOM Access</span>
      <input ref={inputRef} placeholder="Click button to focus…" style={inputStyle} />
      <button onClick={() => inputRef.current.focus()} style={btn}>
        Focus Input
      </button>
    </div>
  );
}

function PreviousValueDemo() {
  const [count, setCount] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    prevRef.current = count; // update AFTER render — doesn't trigger re-render
  });

  return (
    <div style={card}>
      <span style={label}>Previous Value</span>
      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
        Current: <strong style={{ color: 'var(--accent)' }}>{count}</strong> &nbsp;|&nbsp;
        Previous: <strong style={{ color: 'var(--text-muted)' }}>{prevRef.current}</strong>
      </span>
      <button onClick={() => setCount(c => c + 1)} style={btn}>Increment</button>
    </div>
  );
}

function TimerRef() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null); // ref stores interval ID — not state

  const start = () => {
    if (running) return;
    setRunning(true);
    intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const reset = () => { stop(); setElapsed(0); };

  return (
    <div style={card}>
      <span style={label}>Interval ref (no re-render on ref change)</span>
      <span style={{ fontSize: 28, fontWeight: 700, color: running ? 'var(--green)' : 'var(--text-muted)',
        fontFamily: 'JetBrains Mono, monospace' }}>
        {elapsed}s
      </span>
      <div style={{ display: 'flex', gap: 6 }}>
        <button onClick={start}  style={btn}>▶</button>
        <button onClick={stop}   style={btn}>⏸</button>
        <button onClick={reset}  style={btn}>↺</button>
      </div>
    </div>
  );
}

const card = {
  flex: '1 1 170px', background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column', gap: 8,
};
const label = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' };
const btn = {
  padding: '7px 14px', border: '1px solid var(--border)', borderRadius: 6,
  background: 'var(--bg-hover)', color: 'var(--text-secondary)',
  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 13,
};
const inputStyle = {
  background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6,
  padding: '8px 10px', color: 'var(--text-primary)', fontSize: 13,
  fontFamily: 'Inter, sans-serif', outline: 'none',
};

export default function UseRefExample() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <FocusDemo />
      <PreviousValueDemo />
      <TimerRef />
    </div>
  );
}
