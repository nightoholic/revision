/**
 * examples/UseTransitionExample.jsx
 *
 * Topic: useTransition
 *
 * Shows a heavy list filter — without transition the UI freezes;
 * with useTransition the input stays responsive.
 */
import { useState, useTransition, useMemo } from 'react';

// Generate a large list to make filtering visibly slow
const ALL_ITEMS = Array.from({ length: 5000 }, (_, i) => ({
  id: i,
  name: `Item ${i + 1}`,
  tag: ['React', 'Vue', 'Angular', 'Svelte'][i % 4],
}));

function HeavyList({ query }) {
  const filtered = useMemo(() => {
    return ALL_ITEMS.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.tag.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 50);
  }, [query]);

  return (
    <div style={{ height: 200, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
      {filtered.map(item => (
        <div key={item.id} style={{ fontSize: 12, padding: '4px 8px',
          background: 'var(--bg-card)', borderRadius: 4, color: 'var(--text-secondary)',
          display: 'flex', justifyContent: 'space-between' }}>
          {item.name}
          <span style={{ color: 'var(--accent)', fontSize: 11 }}>{item.tag}</span>
        </div>
      ))}
    </div>
  );
}

export default function UseTransitionExample() {
  const [query, setQuery]     = useState('');
  const [isPending, startTransition] = useTransition();
  const [deferredQuery, setDeferredQuery] = useState('');

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val); // urgent — updates input immediately
    startTransition(() => {
      setDeferredQuery(val); // non-urgent — deferred
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <input
          value={query} onChange={handleChange}
          placeholder="Filter 5000 items…" style={inputStyle}
        />
        {isPending && (
          <span style={{ fontSize: 12, color: 'var(--yellow)' }}>⏳ Updating list…</span>
        )}
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
        Input stays responsive while the heavy list update is deferred in background.
        Showing first 50 of results.
      </p>
      <HeavyList query={deferredQuery} />
    </div>
  );
}

const inputStyle = {
  flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8,
  padding: '9px 14px', color: 'var(--text-primary)', fontSize: 13,
  fontFamily: 'Inter, sans-serif', outline: 'none',
};
