/**
 * examples/ControlledInputsExample.jsx
 *
 * Topic: Controlled vs Uncontrolled Inputs
 *
 * Shows both patterns side by side:
 * - Controlled: value driven by React state
 * - Uncontrolled: value read via ref on demand
 */
import { useState, useRef } from 'react';

function ControlledForm() {
  const [name, setName]   = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ name, email });
  };

  return (
    <div style={card}>
      <span style={sectionLabel}>✅ Controlled Input (recommended)</span>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input
          value={name} onChange={e => setName(e.target.value)}
          placeholder="Name"  style={inputStyle}
        />
        <input
          value={email} onChange={e => setEmail(e.target.value)}
          placeholder="Email" style={inputStyle} type="email"
        />
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          Live: name="{name}" | email="{email}"
        </div>
        <button type="submit" style={submitBtn}>Submit</button>
      </form>
      {submitted && (
        <div style={{ fontSize: 12, color: 'var(--green)' }}>
          ✓ Submitted: {submitted.name} / {submitted.email}
        </div>
      )}
    </div>
  );
}

function UncontrolledForm() {
  const nameRef  = useRef(null);
  const emailRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ name: nameRef.current.value, email: emailRef.current.value });
  };

  return (
    <div style={card}>
      <span style={sectionLabel}>🔶 Uncontrolled Input (via useRef)</span>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input ref={nameRef}  placeholder="Name"  style={inputStyle} />
        <input ref={emailRef} placeholder="Email" style={inputStyle} type="email" />
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          Values only read on submit (no live state)
        </div>
        <button type="submit" style={{ ...submitBtn, color: 'var(--yellow)' }}>Submit</button>
      </form>
      {submitted && (
        <div style={{ fontSize: 12, color: 'var(--yellow)' }}>
          ✓ Read on submit: {submitted.name} / {submitted.email}
        </div>
      )}
    </div>
  );
}

const card = {
  flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', gap: 10,
};
const sectionLabel = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' };
const inputStyle = {
  background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6,
  padding: '8px 12px', color: 'var(--text-primary)', fontSize: 13,
  fontFamily: 'Inter, sans-serif', outline: 'none',
};
const submitBtn = {
  padding: '8px', border: '1px solid rgba(97,218,251,0.3)', borderRadius: 6,
  background: 'rgba(97,218,251,0.08)', color: 'var(--accent)',
  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 13,
};

export default function ControlledInputsExample() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <ControlledForm />
      <UncontrolledForm />
    </div>
  );
}
