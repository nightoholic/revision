/**
 * examples/JSXBasics.jsx
 *
 * Topic: JSX (JavaScript XML)
 *
 * This file demonstrates the core rules and features of JSX — the
 * HTML-like syntax extension used in React to describe what the UI
 * should look like.
 *
 * Key concepts covered:
 *  1. Single root element requirement
 *  2. className instead of class
 *  3. Embedding JavaScript expressions with { }
 *  4. Self-closing tags
 *  5. Multiline JSX with parentheses
 *  6. JSX is NOT HTML — it compiles to React.createElement() calls
 */

import { useState } from 'react';

// ─────────────────────────────────────────
// 1. A basic JSX component
// ─────────────────────────────────────────
function Greeting() {
  const name = 'Bucky';          // plain JS variable
  const isLoggedIn = true;       // used for conditional

  return (
    // JSX must have ONE root element (or a Fragment <>…</>)
    <div className="greeting-card">   {/* className, not class */}

      {/* Embed any JS expression inside { } */}
      <h1>Hello, {name}!</h1>

      {/* Ternary inside JSX */}
      <p>{isLoggedIn ? 'Welcome back 👋' : 'Please log in'}</p>

      {/* Self-closing tag — must close with /> */}
      <hr />
    </div>
  );
}

// ─────────────────────────────────────────
// 2. JSX with dynamic expressions
// ─────────────────────────────────────────
function DynamicBox() {
  const [count, setCount] = useState(0);
  const colors = ['#61dafb', '#b07cff', '#4ec994', '#ff6b9d', '#f5c842'];
  const color = colors[count % colors.length];

  return (
    <div
      style={{
        padding: '16px 20px',
        borderRadius: 10,
        border: `2px solid ${color}`,      // dynamic style via JS object
        background: `${color}15`,
        marginTop: 12,
        transition: 'all 0.3s ease',
      }}
    >
      {/* Expression: arithmetic + string */}
      <p style={{ color, fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
        Color #{count + 1} → {color}
      </p>

      <button
        onClick={() => setCount(c => c + 1)}
        style={{
          background: color,
          border: 'none',
          borderRadius: 6,
          padding: '6px 14px',
          color: '#0d0f14',
          fontWeight: 700,
          cursor: 'pointer',
          fontSize: 13,
        }}
      >
        Next color →
      </button>
    </div>
  );
}

// ─────────────────────────────────────────
// 3. JSX Fragments — avoid extra wrapper divs
// ─────────────────────────────────────────
function FragmentExample() {
  return (
    <>   {/* Short syntax for <React.Fragment> */}
      <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
        Fragment line 1 — no wrapper div added to the DOM.
      </p>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
        Fragment line 2 — inspect the DOM: these are siblings.
      </p>
    </>
  );
}

// ─────────────────────────────────────────
// Default export: combines all demos
// ─────────────────────────────────────────
export default function JSXBasics() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Greeting />
      <DynamicBox />
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: '14px 18px',
      }}>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
          Fragment Demo
        </p>
        <FragmentExample />
      </div>
    </div>
  );
}
