/**
 * examples/WhatIsReact.jsx
 *
 * Topic: What is React?
 *
 * This file illustrates React's core philosophy through mini demonstrations:
 * 1. Component-based UI decomposition
 * 2. Declarative rendering (describe WHAT, not HOW)
 * 3. Unidirectional data flow
 * 4. Virtual DOM efficiency (conceptual demo)
 */

import { useState } from 'react';

// ── 1. Component-based decomposition ──────────────────────────────────────────
function Avatar({ name, role, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 38, height: 38, borderRadius: '50%',
        background: color, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontWeight: 700, color: '#0d0f14', fontSize: 14,
      }}>
        {name[0]}
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{role}</div>
      </div>
    </div>
  );
}

function TeamCard({ members }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', gap: 10,
    }}>
      <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
        Team — built from reusable Avatar components
      </p>
      {members.map(m => <Avatar key={m.name} {...m} />)}
    </div>
  );
}

// ── 2. Declarative vs imperative ──────────────────────────────────────────────
function LikeButton() {
  const [liked, setLiked] = useState(false);
  // Declarative: React figures out HOW to update the DOM
  return (
    <button
      onClick={() => setLiked(l => !l)}
      style={{
        padding: '8px 18px', borderRadius: 8, border: '1px solid var(--border)',
        background: liked ? 'rgba(255,107,107,0.15)' : 'var(--bg-card)',
        color: liked ? 'var(--red)' : 'var(--text-secondary)',
        cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 13,
        transition: 'all 0.2s',
      }}
    >
      {liked ? '❤️ Liked!' : '🤍 Like'}
    </button>
  );
}

// ── 3. Unidirectional data flow demo ─────────────────────────────────────────
function CounterDisplay({ count }) {
  return (
    <div style={{ textAlign: 'center', padding: '10px 20px',
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--accent)' }}>{count}</div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>COUNT (display only)</div>
    </div>
  );
}

function CounterControls({ onIncrement, onDecrement, onReset }) {
  const btnStyle = (color) => ({
    padding: '6px 14px', borderRadius: 6, border: '1px solid var(--border)',
    background: 'var(--bg-card)', color, cursor: 'pointer',
    fontFamily: 'Inter, sans-serif', fontSize: 13,
  });
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button style={btnStyle('var(--red)')}    onClick={onDecrement}>−</button>
      <button style={btnStyle('var(--text-muted)')} onClick={onReset}>reset</button>
      <button style={btnStyle('var(--green)')}  onClick={onIncrement}>+</button>
    </div>
  );
}

function DataFlowDemo() {
  const [count, setCount] = useState(0);
  // State lives in the PARENT; children receive it as props (↓ flow)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        State owned by parent → props flow ↓ to children
      </p>
      <CounterDisplay count={count} />
      <CounterControls
        onIncrement={() => setCount(c => c + 1)}
        onDecrement={() => setCount(c => c - 1)}
        onReset={() => setCount(0)}
      />
    </div>
  );
}

// ── Default export: full demo ─────────────────────────────────────────────────
const MEMBERS = [
  { name: 'Alice', role: 'Frontend', color: '#61dafb' },
  { name: 'Bob',   role: 'Backend',  color: '#b07cff' },
  { name: 'Carol', role: 'Design',   color: '#4ec994' },
];

export default function WhatIsReact() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <TeamCard members={MEMBERS} />

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>
            Declarative UI
          </p>
          <LikeButton />
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>
            Unidirectional Data Flow
          </p>
          <DataFlowDemo />
        </div>
      </div>
    </div>
  );
}
