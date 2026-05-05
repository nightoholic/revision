/**
 * examples/CustomHooksExample.jsx
 *
 * Topic: Custom Hooks
 *
 * Three custom hooks demonstrating real-world patterns:
 * 1. useToggle — boolean toggle logic
 * 2. useLocalStorage — persists state in localStorage
 * 3. useWindowSize — tracks browser window dimensions
 */
import { useState, useEffect } from 'react';

// ── Custom Hook 1: useToggle ──────────────────────────────────────────────────
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue(v => !v);
  return [value, toggle];
}

// ── Custom Hook 2: useLocalStorage ───────────────────────────────────────────
function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });

  const setValue = (value) => {
    try {
      setStored(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };
  return [stored, setValue];
}

// ── Custom Hook 3: useWindowSize ─────────────────────────────────────────────
function useWindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const handle = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);
  return size;
}

// ── Demo components that USE the hooks ────────────────────────────────────────
function ToggleDemo() {
  const [open, toggle] = useToggle(false);
  return (
    <div style={card}>
      <span style={label}>useToggle</span>
      <button onClick={toggle} style={btn(open ? 'var(--green)' : 'var(--text-muted)')}>
        {open ? '✅ Open' : '❌ Closed'}
      </button>
    </div>
  );
}

function StorageDemo() {
  const [name, setName] = useLocalStorage('demo-name', '');
  return (
    <div style={card}>
      <span style={label}>useLocalStorage (persists on refresh)</span>
      <input
        value={name} onChange={e => setName(e.target.value)}
        placeholder="Type your name…" style={inputStyle}
      />
      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
        Stored: "{name}" — refresh the page!
      </span>
    </div>
  );
}

function WindowSizeDemo() {
  const { w, h } = useWindowSize();
  return (
    <div style={card}>
      <span style={label}>useWindowSize (resize the window)</span>
      <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>
        {w} × {h}
      </span>
    </div>
  );
}

const card = {
  flex: '1 1 180px', background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column', gap: 8,
};
const label = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' };
const btn = (color) => ({
  padding: '8px 16px', border: `1px solid ${color}44`, borderRadius: 8,
  background: `${color}11`, color, cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 13,
});
const inputStyle = {
  background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6,
  padding: '8px 10px', color: 'var(--text-primary)', fontSize: 13,
  fontFamily: 'Inter, sans-serif', outline: 'none',
};

export default function CustomHooksExample() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <ToggleDemo />
      <StorageDemo />
      <WindowSizeDemo />
    </div>
  );
}
