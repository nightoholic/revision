/**
 * examples/FunctionalVsClass.jsx
 *
 * Topic: Functional vs Class Components
 *
 * Shows the SAME counter implemented two ways.
 * Note: In modern React you always use functional components.
 */
import { useState, Component } from 'react';

// ── Class component (old style) ───────────────────────────────────────────────
class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div style={card}>
        <p style={label}>Class Component</p>
        <div style={num}>{this.state.count}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={btn('#ff6b6b')} onClick={() => this.setState(s => ({ count: s.count - 1 }))}>−</button>
          <button style={btn('#4ec994')} onClick={() => this.setState(s => ({ count: s.count + 1 }))}>+</button>
        </div>
        <p style={code}>this.setState(&#123; count: ... &#125;)</p>
      </div>
    );
  }
}

// ── Functional component (modern) ─────────────────────────────────────────────
function FunctionalCounter() {
  const [count, setCount] = useState(0);
  return (
    <div style={card}>
      <p style={label}>Functional Component (recommended)</p>
      <div style={num}>{count}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button style={btn('#ff6b6b')} onClick={() => setCount(c => c - 1)}>−</button>
        <button style={btn('#4ec994')} onClick={() => setCount(c => c + 1)}>+</button>
      </div>
      <p style={code}>useState(0)</p>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const card = {
  flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column',
  gap: 10, alignItems: 'center', minWidth: 180,
};
const label = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' };
const num   = { fontSize: 36, fontWeight: 700, color: 'var(--accent)' };
const code  = { fontSize: 11, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' };
const btn = (color) => ({
  padding: '6px 16px', border: `1px solid ${color}44`, borderRadius: 6,
  background: `${color}11`, color, cursor: 'pointer', fontFamily: 'Inter, sans-serif',
  fontSize: 16, fontWeight: 700,
});

export default function FunctionalVsClass() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <ClassCounter />
      <FunctionalCounter />
    </div>
  );
}
