import { getAdjacentTopics } from '../topics/topicsConfig';

/**
 * TopicPage — shared layout wrapper for every topic.
 * Renders the hero header and prev/next navigation footer.
 * Children = the topic's content sections.
 */
export default function TopicPage({ id, icon, iconBg, tag, title, description, meta = [], children, onTopicSelect }) {
  const { prev, next } = getAdjacentTopics(id);

  return (
    <div className="topic-page">
      {/* Hero */}
      <div className="topic-hero">
        <div className="topic-hero-icon" style={{ background: iconBg ?? 'rgba(97,218,251,0.12)' }}>
          {icon}
        </div>
        <div className="topic-hero-content">
          {tag && <div className="topic-hero-tag">{tag}</div>}
          <h1 className="topic-hero-title">{title}</h1>
          <p className="topic-hero-desc">{description}</p>
          {meta.length > 0 && (
            <div className="topic-hero-meta">
              {meta.map((m, i) => (
                <span key={i} className="meta-chip">{m}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      {children}

      {/* Navigation footer */}
      <div className="topic-nav-footer">
        {prev ? (
          <button className="topic-nav-btn" onClick={() => onTopicSelect(prev.id)}>
            <span className="topic-nav-btn-arrow">←</span>
            <div>
              <div className="topic-nav-btn-label">Previous</div>
              <div className="topic-nav-btn-title">{prev.title}</div>
            </div>
          </button>
        ) : <div />}

        {next && (
          <button className="topic-nav-btn next" onClick={() => onTopicSelect(next.id)}>
            <span className="topic-nav-btn-arrow">→</span>
            <div>
              <div className="topic-nav-btn-label">Next</div>
              <div className="topic-nav-btn-title">{next.title}</div>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
