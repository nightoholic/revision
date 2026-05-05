/**
 * examples/UseEffectExample.jsx
 *
 * Topic: useEffect Hook
 *
 * Shows:
 * 1. No dependency array — runs every render
 * 2. Empty array [] — runs once (mount)
 * 3. [dep] — runs when dep changes
 * 4. Cleanup function — timer that clears on unmount
 */
import { useState, useEffect } from 'react';

function EveryRenderDemo() {
  const [count, setCount] = useState(0);
  const [log, setLog] = useState([]);

  useEffect(() => {
    setLog(l => [...l.slice(-3), `Effect ran — count is ${count}`]);
  }); // no array = runs after EVERY render

  return (
    <div style={card}>
      <span style={label}>No deps — every render</span>
      <Btn onClick={() => setCount(c => c + 1)}>Re-render ({count})</Btn>
      {log.map((l, i) => <span key={i} style={logLine}>{l}</span>)}
    </div>
  );
}

function MountOnlyDemo() {
  const [time, setTime] = useState('');

  useEffect(() => {
    setTime(new Date().toLocaleTimeString()); // runs once on mount
  }, []); // empty array

  return (
    <div style={card}>
      <span style={label}>[] — mount only</span>
      <span style={{ fontSize: 13, color: 'var(--accent)' }}>Mounted at: {time}</span>
      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Time doesn't change on re-renders</span>
    </div>
  );
}

function DepChangeDemo() {
  const [query, setQuery] = useState('react');
  const [log, setLog] = useState([]);

  useEffect(() => {
    setLog(l => [...l.slice(-2), `Fetching: "${query}"…`]);
  }, [query]); // runs when query changes

  return (
    <div style={card}>
      <span style={label}>[query] — on change</span>
      <input
        value={query} onChange={e => setQuery(e.target.value)}
        placeholder="Type to trigger effect…"
        style={inputStyle}
      />
      {log.map((l, i) => <span key={i} style={logLine}>{l}</span>)}
    </div>
  );
}

function CleanupDemo() {
  const [active, setActive] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!active) return;
    setSeconds(0);
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id); // CLEANUP — clears timer on unmount/re-run
  }, [active]);

  return (
    <div style={card}>
      <span style={label}>Cleanup — timer</span>
      <span style={{ fontSize: 28, fontWeight: 700, color: active ? 'var(--green)' : 'var(--text-muted)' }}>
        {seconds}s
      </span>
      <Btn onClick={() => setActive(a => !a)}>
        {active ? '⏹ Stop' : '▶ Start'}
      </Btn>
    </div>
  );
}

// Helpers
const card = {
  flex: '1 1 200px', background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column', gap: 8,
};
const label = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' };
const logLine = { fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' };
const inputStyle = {
  background: 'var(--bg-hover)', border: '1px solid var(--border)',
  borderRadius: 6, padding: '6px 10px', color: 'var(--text-primary)',
  fontSize: 12, fontFamily: 'Inter, sans-serif', outline: 'none', width: '100%',
};

function Btn({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '6px 12px', border: '1px solid var(--border)',
      borderRadius: 6, background: 'var(--bg-hover)', color: 'var(--text-secondary)',
      cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12,
    }}>
      {children}
    </button>
  );
}

export default function UseEffectExample() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <EveryRenderDemo />
      <MountOnlyDemo />
      <DepChangeDemo />
      <CleanupDemo />
    </div>
  );
}
