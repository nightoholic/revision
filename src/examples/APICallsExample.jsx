/**
 * examples/APICallsExample.jsx
 *
 * Topic: API Calls in React
 *
 * Shows proper fetch-in-useEffect pattern with loading/error states.
 * Uses JSONPlaceholder as a real API endpoint.
 */
import { useState, useEffect } from 'react';

function PostCard({ title, body, id }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 8, padding: 12,
    }}>
      <div style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 4,
        fontFamily: 'JetBrains Mono, monospace' }}>#{id}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
        {body.slice(0, 80)}…
      </div>
    </div>
  );
}

export default function APICallsExample() {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [userId, setUserId]   = useState(1);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}&_limit=3`)
      .then(r => { if (!r.ok) throw new Error('Network error'); return r.json(); })
      .then(data => { if (!cancelled) setPosts(data); })
      .catch(err => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [userId]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {[1, 2, 3].map(u => (
          <button key={u} onClick={() => setUserId(u)}
            style={tab(u === userId)}>User {u}</button>
        ))}
      </div>

      {loading && (
        <div style={{ fontSize: 13, color: 'var(--yellow)' }}>⏳ Loading posts…</div>
      )}
      {error && (
        <div style={{ fontSize: 13, color: 'var(--red)' }}>❌ {error}</div>
      )}
      {!loading && posts.map(p => <PostCard key={p.id} {...p} />)}
    </div>
  );
}

const tab = (active) => ({
  padding: '6px 14px', border: '1px solid var(--border)', borderRadius: 8,
  background: active ? 'rgba(97,218,251,0.1)' : 'var(--bg-card)',
  color: active ? 'var(--accent)' : 'var(--text-muted)',
  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12,
});
