/**
 * examples/ConditionalRenderingExample.jsx
 *
 * Topic: Conditional Rendering
 *
 * Shows: if/else, ternary, &&, null pattern, switch-via-object map
 */
import { useState } from 'react';

const STATUSES = ['idle', 'loading', 'success', 'error'];

function StatusView({ status }) {
  // Object map — cleaner than a big ternary chain
  const views = {
    idle:    <span style={chip('var(--text-muted)')}>⬜ Idle — nothing started</span>,
    loading: <span style={chip('var(--yellow)')}>⏳ Loading…</span>,
    success: <span style={chip('var(--green)')}>✅ Data loaded successfully!</span>,
    error:   <span style={chip('var(--red)')}>❌ Something went wrong</span>,
  };
  return views[status] ?? null;
}

export default function ConditionalRenderingExample() {
  const [status, setStatus] = useState('idle');
  const [showExtra, setShowExtra] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Ternary */}
      <div style={section}>
        <span style={label}>Ternary operator</span>
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          {status === 'success' ? '🎉 Great job!' : '👇 Try the buttons below'}
        </span>
      </div>

      {/* && short-circuit */}
      <div style={section}>
        <span style={label}>&amp;&amp; short-circuit</span>
        {status === 'error' && (
          <span style={{ fontSize: 13, color: 'var(--red)' }}>
            ⚠️ Error banner — only renders when status === 'error'
          </span>
        )}
        {status !== 'error' && (
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>No error to show</span>
        )}
      </div>

      {/* Object-map / switch */}
      <div style={section}>
        <span style={label}>Object map (status machine)</span>
        <StatusView status={status} />
      </div>

      {/* null pattern */}
      <div style={section}>
        <span style={label}>null — render nothing</span>
        <button
          onClick={() => setShowExtra(v => !v)}
          style={{ ...btnStyle, color: 'var(--purple)' }}
        >
          {showExtra ? 'Hide' : 'Show'} hidden element
        </button>
        {showExtra && (
          <div style={{ ...chip('var(--purple)'), marginTop: 6 }}>
            I was conditionally rendered! Returning null hides a component completely.
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {STATUSES.map(s => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            style={{
              ...btnStyle,
              color: s === status ? 'var(--accent)' : 'var(--text-muted)',
              background: s === status ? 'rgba(97,218,251,0.08)' : 'var(--bg-card)',
              borderColor: s === status ? 'rgba(97,218,251,0.3)' : 'var(--border)',
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

const section = {
  background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 8, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 6,
};
const label = { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' };
const chip = (color) => ({
  display: 'inline-block', padding: '6px 12px', borderRadius: 8,
  background: `${color}15`, color, fontSize: 13, border: `1px solid ${color}33`,
});
const btnStyle = {
  padding: '6px 14px', border: '1px solid var(--border)', borderRadius: 8,
  background: 'var(--bg-card)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12,
};
