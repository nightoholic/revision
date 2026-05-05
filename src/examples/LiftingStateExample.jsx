/**
 * examples/LiftingStateExample.jsx
 *
 * Topic: Lifting State Up
 *
 * Two sibling "Slider" components share a value by lifting state
 * to their common parent. Neither knows about the other.
 */
import { useState } from 'react';

function Slider({ label, value, onChange, color }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 10, padding: 16, flex: 1,
    }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>
        {label}
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color, marginBottom: 10 }}>{value}</div>
      <input
        type="range" min={0} max={100} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: color }}
      />
    </div>
  );
}

function Preview({ r, g, b }) {
  const hex = `rgb(${r},${g},${b})`;
  return (
    <div style={{
      background: hex, borderRadius: 10, height: 60,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: 13, color: (r + g + b > 380) ? '#000' : '#fff',
      transition: 'background 0.1s',
    }}>
      {hex}
    </div>
  );
}

// State LIFTED here — shared by all three Slider children
export default function LiftingStateExample() {
  const [r, setR] = useState(97);
  const [g, setG] = useState(100);
  const [b, setBB] = useState(251);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Preview r={r} g={g} b={b} />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Slider label="Red"   value={r} onChange={setR} color="#ff6b6b" />
        <Slider label="Green" value={g} onChange={setG} color="#4ec994" />
        <Slider label="Blue"  value={b} onChange={setBB} color="#61dafb" />
      </div>
    </div>
  );
}
