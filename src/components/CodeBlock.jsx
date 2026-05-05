import { useState } from 'react';

export default function CodeBlock({ title, filename, language = 'jsx', children }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // Extract plain text from the JSX children (pre-rendered HTML string)
    const text = typeof children === 'string' ? children : '';
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-block-title">
          {filename && <span style={{ color: 'var(--text-secondary)' }}>{filename}</span>}
          <span className="code-block-lang">{language}</span>
        </div>
        <button className="code-copy-btn" onClick={handleCopy}>
          {copied ? '✓ copied' : '⎘ copy'}
        </button>
      </div>
      <div className="code-block-body">
        <pre>{children}</pre>
      </div>
    </div>
  );
}
