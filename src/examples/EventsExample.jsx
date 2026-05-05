/**
 * examples/EventsExample.jsx
 *
 * Topic: Event Handling
 *
 * Covers: onClick, onChange, onSubmit, onMouseEnter/Leave, onKeyDown
 * and SyntheticEvent properties.
 */
import { useState } from 'react';

export default function EventsExample() {
  const [log, setLog] = useState([]);
  const [hovered, setHovered] = useState(false);
  const [formVal, setFormVal] = useState('');

  const addLog = (msg) => setLog(l => [msg, ...l].slice(0, 6));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* onClick */}
      <div style={row}>
        <button
          onClick={(e) => addLog(`onClick — button: "${e.currentTarget.textContent.trim()}"`)}
          style={btn('var(--accent)')}
        >
          🖱️ Click Me
        </button>

        {/* onMouseEnter/Leave */}
        <div
          onMouseEnter={() => { setHovered(true);  addLog('onMouseEnter — div'); }}
          onMouseLeave={() => { setHovered(false); addLog('onMouseLeave — div'); }}
          style={{
            padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border)',
            background: hovered ? 'rgba(97,218,251,0.1)' : 'var(--bg-card)',
            color: hovered ? 'var(--accent)' : 'var(--text-muted)',
            fontSize: 13, cursor: 'default', transition: 'all 0.15s',
          }}
        >
          {hovered ? '👀 Hovering!' : 'Hover over me'}
        </div>
      </div>

      {/* onChange + onKeyDown */}
      <input
        value={formVal}
        onChange={(e) => {
          setFormVal(e.target.value);
          addLog(`onChange — value: "${e.target.value}"`);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') addLog('onKeyDown — Enter pressed!');
        }}
        placeholder="Type something and press Enter…"
        style={inputStyle}
      />

      {/* onSubmit */}
      <form onSubmit={(e) => { e.preventDefault(); addLog('onSubmit — form submitted!'); }}>
        <button type="submit" style={btn('var(--green)')}>📨 Submit Form</button>
      </form>

      {/* Event log */}
      <div style={{
        background: '#0a0c10', border: '1px solid var(--border)',
        borderRadius: 8, padding: 12, minHeight: 100,
      }}>
        <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase' }}>
          Event Log
        </p>
        {log.length === 0 && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Interact above…</span>}
        {log.map((l, i) => (
          <div key={i} style={{ fontSize: 12, color: i === 0 ? 'var(--green)' : 'var(--text-muted)',
            fontFamily: 'JetBrains Mono, monospace', marginBottom: 3 }}>
            {i === 0 ? '▶ ' : '  '}{l}
          </div>
        ))}
      </div>
    </div>
  );
}

const row = { display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' };
const inputStyle = {
  background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 8, padding: '9px 14px', color: 'var(--text-primary)',
  fontSize: 13, fontFamily: 'Inter, sans-serif', outline: 'none', width: '100%',
};
const btn = (color) => ({
  padding: '8px 18px', border: `1px solid ${color}44`,
  borderRadius: 8, background: `${color}11`, color,
  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 13,
});
