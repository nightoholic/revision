/**
 * examples/UseStateExample.jsx
 *
 * Topic: useState Hook
 *
 * Shows: counter, text input, toggle, object state, array state
 */
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={card}>
      <span style={label}>Number state</span>
      <span style={{ fontSize: 30, fontWeight: 700, color: 'var(--accent)' }}>{count}</span>
      <div style={{ display: 'flex', gap: 6 }}>
        <Btn color="var(--red)"   onClick={() => setCount(c => c - 1)}>−</Btn>
        <Btn color="var(--text-muted)" onClick={() => setCount(0)}>0</Btn>
        <Btn color="var(--green)" onClick={() => setCount(c => c + 1)}>+</Btn>
      </div>
    </div>
  );
}

function Toggle() {
  const [on, setOn] = useState(false);
  return (
    <div style={card}>
      <span style={label}>Boolean state</span>
      <div
        onClick={() => setOn(v => !v)}
        style={{
          width: 48, height: 26, borderRadius: 13,
          background: on ? 'var(--green)' : 'var(--border)',
          position: 'relative', cursor: 'pointer', transition: 'background 0.2s',
        }}
      >
        <div style={{
          width: 20, height: 20, borderRadius: '50%', background: '#fff',
          position: 'absolute', top: 3, left: on ? 25 : 3,
          transition: 'left 0.2s',
        }} />
      </div>
      <span style={{ fontSize: 12, color: on ? 'var(--green)' : 'var(--text-muted)' }}>
        {on ? 'ON' : 'OFF'}
      </span>
    </div>
  );
}

function ObjectState() {
  const [user, setUser] = useState({ name: 'Alice', age: 25 });
  return (
    <div style={card}>
      <span style={label}>Object state</span>
      <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>
        {user.name}, age {user.age}
      </span>
      <Btn color="var(--purple)" onClick={() =>
        setUser(u => ({ ...u, age: u.age + 1 }))   // spread to preserve other fields
      }>
        Birthday 🎂
      </Btn>
    </div>
  );
}

// Helpers
const card = {
  flex: '1 1 140px', background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column',
  gap: 8, alignItems: 'center',
};
const label = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' };

function Btn({ children, onClick, color }) {
  return (
    <button onClick={onClick} style={{
      padding: '5px 12px', border: `1px solid ${color}44`,
      borderRadius: 6, background: `${color}11`, color,
      cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 13,
    }}>
      {children}
    </button>
  );
}

export default function UseStateExample() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Counter />
      <Toggle />
      <ObjectState />
    </div>
  );
}
