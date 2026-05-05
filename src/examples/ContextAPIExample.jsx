/**
 * examples/ContextAPIExample.jsx
 *
 * Topic: Context API
 *
 * Shows a theme context that is consumed by deeply nested components
 * without prop drilling through every layer.
 */
import { createContext, useContext, useState } from 'react';

// 1. Create the context
const ThemeContext = createContext('light');

// 2. A deeply nested child that consumes the context
function ThemedButton() {
  const theme = useContext(ThemeContext);
  const isDark = theme === 'dark';
  return (
    <button style={{
      padding: '8px 18px', borderRadius: 8,
      background: isDark ? '#2a2f40' : '#f0f4ff',
      color: isDark ? '#e8eaf0' : '#1a1e29',
      border: `1px solid ${isDark ? '#3a3f50' : '#c8d0e0'}`,
      fontFamily: 'Inter, sans-serif', fontSize: 13, cursor: 'default',
    }}>
      🎨 Theme: {theme}
    </button>
  );
}

function Card({ children }) {
  const theme = useContext(ThemeContext);
  return (
    <div style={{
      padding: 16, borderRadius: 10,
      background: theme === 'dark' ? '#13161d' : '#f8f9fc',
      border: `1px solid ${theme === 'dark' ? '#2a2f40' : '#e0e4f0'}`,
    }}>
      {children}
    </div>
  );
}

function Layout() {
  return (
    <Card>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
        Nested Card → ThemedButton — both read context without props being passed
      </p>
      <ThemedButton />
    </Card>
  );
}

// 3. Provider wraps the tree
export default function ContextAPIExample() {
  const [theme, setTheme] = useState('dark');

  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setTheme('dark')}  style={tabBtn(theme === 'dark')}>Dark</button>
          <button onClick={() => setTheme('light')} style={tabBtn(theme === 'light')}>Light</button>
        </div>
        <Layout />
      </div>
    </ThemeContext.Provider>
  );
}

const tabBtn = (active) => ({
  padding: '6px 14px', borderRadius: 8, border: '1px solid var(--border)',
  background: active ? 'rgba(97,218,251,0.1)' : 'var(--bg-card)',
  color: active ? 'var(--accent)' : 'var(--text-muted)',
  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12,
});
