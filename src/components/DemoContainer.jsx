export default function DemoContainer({ title = 'Live Demo', children }) {
  return (
    <div className="demo-container">
      <div className="demo-header">
        <div className="demo-dots">
          <div className="demo-dot" />
          <div className="demo-dot" />
          <div className="demo-dot" />
        </div>
        <span className="demo-title">{title}</span>
        <span className="demo-live-badge">
          <span className="dot" style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--green)',
            display: 'inline-block',
            animation: 'pulse 2s infinite'
          }} />
          live
        </span>
      </div>
      <div className="demo-body">
        {children}
      </div>
    </div>
  );
}
