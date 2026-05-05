/**
 * examples/PropsExample.jsx
 *
 * Topic: Props
 *
 * Shows:
 * 1. Passing string, number, boolean, array, function props
 * 2. Default prop values
 * 3. Children prop
 */
function Alert({ type = 'info', title, children }) {
  const colors = {
    info:    { bg: 'rgba(97,218,251,0.08)',  border: 'var(--accent)',  icon: 'ℹ️' },
    success: { bg: 'rgba(78,201,148,0.08)',  border: 'var(--green)',   icon: '✅' },
    warning: { bg: 'rgba(245,200,66,0.08)',  border: 'var(--yellow)',  icon: '⚠️' },
    error:   { bg: 'rgba(255,107,107,0.08)', border: 'var(--red)',     icon: '❌' },
  };
  const { bg, border, icon } = colors[type] ?? colors.info;

  return (
    <div style={{
      background: bg, border: `1px solid ${border}44`,
      borderLeft: `3px solid ${border}`, borderRadius: 8,
      padding: '12px 16px', display: 'flex', gap: 10,
    }}>
      <span>{icon}</span>
      <div>
        {title && <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13, marginBottom: 4 }}>{title}</div>}
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{children}</div>
      </div>
    </div>
  );
}

export default function PropsExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        Same Alert component — different props change its appearance:
      </p>
      <Alert type="info"    title="Information">Props are read-only — children cannot modify them.</Alert>
      <Alert type="success" title="Props accepted!">You can pass strings, numbers, booleans, arrays, objects, and functions.</Alert>
      <Alert type="warning" title="Caution">Avoid mutating props inside a child component — it breaks React's data flow.</Alert>
      <Alert type="error"   title="Common mistake">Passing an object prop without memoization can cause unnecessary re-renders.</Alert>
    </div>
  );
}
