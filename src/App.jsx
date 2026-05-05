import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopicRouter from './components/TopicRouter';
import { getTopicById, TOPICS } from './topics/topicsConfig';

function WelcomeScreen({ onTopicSelect }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-icon">⚛️</div>
      <h1 className="welcome-title">
        React <span>Revision</span>
      </h1>
      <p className="welcome-subtitle">
        Pick a topic from the sidebar to begin. Each topic includes a detailed
        explanation, annotated code examples, and a live interactive demo.
      </p>

      <div className="welcome-grid">
        <div className="welcome-stat">
          <div className="welcome-stat-num">{TOPICS.length}</div>
          <div className="welcome-stat-label">Topics</div>
        </div>
        <div className="welcome-stat">
          <div className="welcome-stat-num">1</div>
          <div className="welcome-stat-label">Ready</div>
        </div>
        <div className="welcome-stat">
          <div className="welcome-stat-num">∞</div>
          <div className="welcome-stat-label">Practice</div>
        </div>
      </div>

      {/* Quick start */}
      <div style={{ marginTop: 24 }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
          START HERE
        </p>
        <button
          onClick={() => onTopicSelect('jsx')}
          style={{
            background: 'var(--accent-glow)',
            border: '1px solid rgba(97,218,251,0.3)',
            borderRadius: 10,
            padding: '12px 24px',
            color: 'var(--accent)',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.target.style.background = 'rgba(97,218,251,0.2)'}
          onMouseLeave={e => e.target.style.background = 'var(--accent-glow)'}
        >
          ⚛️ &nbsp; JSX — Topic 1
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTopic, setActiveTopic] = useState(null);
  const topic = activeTopic ? getTopicById(activeTopic) : null;

  return (
    <div className="app-layout">
      <Sidebar activeTopic={activeTopic} onTopicSelect={setActiveTopic} />

      <div className="main-area">
        {/* Top bar */}
        <div className="topbar">
          <div className="topbar-breadcrumb">
            <span>React Revision</span>
            {topic && (
              <>
                <span className="sep">/</span>
                <span className="sep">{topic.category}</span>
                <span className="sep">/</span>
                <span className="current">{topic.title}</span>
              </>
            )}
          </div>
          <div className="topbar-spacer" />
          <div className="topbar-pill">
            <span className="dot" />
            Vite + React 19
          </div>
        </div>

        {/* Content */}
        <div className="content-area">
          <div className="content-scroll">
            {activeTopic ? (
              <TopicRouter topicId={activeTopic} onTopicSelect={setActiveTopic} />
            ) : (
              <WelcomeScreen onTopicSelect={setActiveTopic} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
