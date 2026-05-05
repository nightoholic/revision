/**
 * examples/UseMemoCallbackExample.jsx
 *
 * Topic: useMemo & useCallback
 *
 * Shows:
 * - useMemo: expensive calculation only recomputes when deps change
 * - useCallback: stable function reference prevents child re-renders
 */
import { useState, useMemo, useCallback, memo } from 'react';

// Simulate an expensive computation
function expensiveSort(items, reverse) {
  // Artificial delay loop to simulate work
  let i = 0; while (i < 10_000_000) i++;
  return reverse ? [...items].sort((a, b) => b - a) : [...items].sort((a, b) => a - b);
}

// Child wrapped in React.memo — only re-renders if props change
const ChildButton = memo(({ onClick, label }) => {
  return (
    <button onClick={onClick} style={btn}>
      {label}
    </button>
  );
});
ChildButton.displayName = 'ChildButton';

export default function UseMemoCallbackExample() {
  const [numbers]  = useState([42, 7, 99, 3, 55, 21]);
  const [reverse, setReverse] = useState(false);
  const [count, setCount] = useState(0);

  // useMemo — sorted array only recomputed when `reverse` changes
  const sorted = useMemo(() => expensiveSort(numbers, reverse), [numbers, reverse]);

  // useCallback — stable function reference, doesn't recreate every render
  const handleIncrement = useCallback(() => setCount(c => c + 1), []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* useMemo demo */}
      <div style={card}>
        <span style={label}>useMemo — expensive sort</span>
        <div style={{ display: 'flex', gap: 8 }}>
          {sorted.map((n, i) => (
            <span key={i} style={numChip}>{n}</span>
          ))}
        </div>
        <button onClick={() => setReverse(r => !r)} style={btn}>
          {reverse ? '↑ Asc' : '↓ Desc'} (triggers memo recompute)
        </button>
      </div>

      {/* useCallback demo */}
      <div style={card}>
        <span style={label}>useCallback — stable function</span>
        <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--accent)' }}>{count}</span>
        <ChildButton onClick={handleIncrement} label="Increment (memo'd child)" />
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          Count renders above won't recreate handleIncrement — ChildButton won't re-render unnecessarily
        </span>
      </div>
    </div>
  );
}

const card = {
  background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', gap: 10,
};
const label = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' };
const btn = {
  padding: '7px 14px', border: '1px solid var(--border)', borderRadius: 8,
  background: 'var(--bg-hover)', color: 'var(--text-secondary)',
  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12,
};
const numChip = {
  padding: '4px 10px', background: 'rgba(97,218,251,0.1)',
  border: '1px solid rgba(97,218,251,0.2)', borderRadius: 6,
  color: 'var(--accent)', fontSize: 14, fontWeight: 600,
  fontFamily: 'JetBrains Mono, monospace',
};
