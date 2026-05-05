/**
 * examples/ListsExample.jsx
 *
 * Topic: Rendering Lists with Array.map()
 *
 * Shows: basic list, filtered list, sorted list, nested lists
 */
import { useState } from 'react';

const LANGUAGES = [
  { id: 1, name: 'JavaScript', type: 'Frontend', stars: 180000 },
  { id: 2, name: 'Python',     type: 'Backend',  stars: 160000 },
  { id: 3, name: 'TypeScript', type: 'Frontend', stars: 100000 },
  { id: 4, name: 'Rust',       type: 'Backend',  stars: 90000  },
  { id: 5, name: 'Go',         type: 'Backend',  stars: 120000 },
  { id: 6, name: 'CSS',        type: 'Frontend', stars: 30000  },
];

const COLORS = { Frontend: 'var(--accent)', Backend: 'var(--purple)' };

function LangRow({ name, type, stars }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 14px', background: 'var(--bg-card)',
      border: '1px solid var(--border)', borderRadius: 8,
    }}>
      <span style={{ flex: 1, fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{name}</span>
      <span style={{
        fontSize: 11, padding: '2px 8px', borderRadius: 20,
        background: `${COLORS[type]}15`, color: COLORS[type],
      }}>{type}</span>
      <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
        ⭐ {(stars / 1000).toFixed(0)}k
      </span>
    </div>
  );
}

export default function ListsExample() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort]     = useState('stars');

  const filtered = LANGUAGES
    .filter(l => filter === 'All' || l.type === filter)
    .sort((a, b) => sort === 'stars' ? b.stars - a.stars : a.name.localeCompare(b.name));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['All', 'Frontend', 'Backend'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={tabBtn(f === filter)}>
            {f}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button onClick={() => setSort(s => s === 'stars' ? 'name' : 'stars')}
          style={tabBtn(false)}>
          Sort: {sort === 'stars' ? '⭐ Stars' : '🔤 Name'}
        </button>
      </div>

      {/* The list — each item MUST have a unique key */}
      {filtered.map(lang => (
        <LangRow key={lang.id} {...lang} />
      ))}
    </div>
  );
}

const tabBtn = (active) => ({
  padding: '6px 14px', border: '1px solid var(--border)', borderRadius: 8,
  background: active ? 'rgba(97,218,251,0.1)' : 'var(--bg-card)',
  color: active ? 'var(--accent)' : 'var(--text-muted)',
  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12,
});
