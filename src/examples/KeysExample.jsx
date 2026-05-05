/**
 * examples/KeysExample.jsx
 *
 * Topic: Key Prop in Lists
 *
 * Demonstrates correct vs incorrect key usage, and why keys matter.
 */
import { useState } from 'react';

const initialItems = [
  { id: 1, text: 'Learn React' },
  { id: 2, text: 'Practice Hooks' },
  { id: 3, text: 'Build Projects' },
];

function TodoItem({ text, onDelete }) {
  const [checked, setChecked] = useState(false);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 14px', background: 'var(--bg-card)',
      border: '1px solid var(--border)', borderRadius: 8,
      opacity: checked ? 0.5 : 1, transition: 'opacity 0.2s',
    }}>
      <input type="checkbox" checked={checked} onChange={() => setChecked(c => !c)}
        style={{ accentColor: 'var(--accent)', cursor: 'pointer' }} />
      <span style={{ flex: 1, fontSize: 13, color: 'var(--text-primary)',
        textDecoration: checked ? 'line-through' : 'none' }}>{text}</span>
      <button onClick={onDelete} style={{
        background: 'none', border: 'none', color: 'var(--red)',
        cursor: 'pointer', fontSize: 16,
      }}>×</button>
    </div>
  );
}

export default function KeysExample() {
  const [items, setItems] = useState(initialItems);
  const [input, setInput] = useState('');

  const add = () => {
    if (!input.trim()) return;
    setItems(prev => [...prev, { id: Date.now(), text: input.trim() }]);
    setInput('');
  };

  const remove = (id) => setItems(prev => prev.filter(i => i.id !== id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        Each item has a stable <code style={{ color: 'var(--accent)' }}>key=&#123;item.id&#125;</code> — check-state is preserved correctly after adding/removing.
      </p>
      {items.map(item => (
        <TodoItem key={item.id} text={item.text} onDelete={() => remove(item.id)} />
      ))}
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="Add item…"
          style={{
            flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '8px 12px', color: 'var(--text-primary)',
            fontSize: 13, fontFamily: 'Inter, sans-serif', outline: 'none',
          }}
        />
        <button onClick={add} style={{
          background: 'var(--accent-glow)', border: '1px solid rgba(97,218,251,0.3)',
          borderRadius: 8, padding: '8px 14px', color: 'var(--accent)',
          cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 13,
        }}>Add</button>
      </div>
    </div>
  );
}
