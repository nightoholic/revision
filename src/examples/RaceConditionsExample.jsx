/**
 * examples/RaceConditionsExample.jsx
 *
 * Topic: Race Conditions in useEffect
 *
 * Shows the WRONG pattern (race condition) vs the CORRECT pattern (cleanup flag).
 */
import { useState, useEffect } from 'react';

// Fake API: returns data after a random delay
function fakeSearch(query) {
  const delay = Math.random() * 1500 + 200;
  return new Promise(resolve =>
    setTimeout(() => resolve(`Result for "${query}" (after ${delay.toFixed(0)}ms)`), delay)
  );
}

function SearchBox({ title, useCleanup, color }) {
  const [query, setQuery]   = useState('react');
  const [result, setResult] = useState('');
  const [log, setLog]       = useState([]);

  useEffect(() => {
    let cancelled = false; // cleanup flag
    setResult('loading…');
    const start = Date.now();
    setLog(l => [`→ Sending: "${query}"`, ...l].slice(0, 4));

    fakeSearch(query).then(res => {
      if (!cancelled || !useCleanup) {
        setResult(res);
        setLog(l => [`✓ Got: "${query}" after ${Date.now() - start}ms`, ...l].slice(0, 4));
      } else {
        setLog(l => [`✗ Ignored stale: "${query}"`, ...l].slice(0, 4));
      }
    });

    return () => { cancelled = true; }; // cleanup
  }, [query]);

  return (
    <div style={{ flex: 1, background: 'var(--bg-card)', border: `1px solid ${color}33`, borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{ fontSize: 11, color, textTransform: 'uppercase', fontWeight: 600 }}>{title}</span>
      <input value={query} onChange={e => setQuery(e.target.value)} style={inputStyle} placeholder="Search…" />
      <div style={{ fontSize: 13, color: 'var(--text-primary)', minHeight: 20 }}>{result}</div>
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 6 }}>
        {log.map((l, i) => (
          <div key={i} style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace',
            color: i === 0 ? color : 'var(--text-muted)' }}>{l}</div>
        ))}
      </div>
    </div>
  );
}

export default function RaceConditionsExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        Type fast to trigger race conditions. The right box ignores stale responses.
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SearchBox title="❌ Without cleanup (race condition)" useCleanup={false} color="var(--red)" />
        <SearchBox title="✅ With cleanup flag (correct)"      useCleanup={true}  color="var(--green)" />
      </div>
    </div>
  );
}

const inputStyle = {
  background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6,
  padding: '7px 10px', color: 'var(--text-primary)', fontSize: 13,
  fontFamily: 'Inter, sans-serif', outline: 'none',
};
