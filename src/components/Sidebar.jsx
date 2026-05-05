import { useState, useMemo } from 'react';
import { TOPICS, CATEGORIES } from '../topics/topicsConfig';

const BADGE_LABELS = {
  core: 'Core',
  hooks: 'Hook',
  advanced: 'Adv',
  patterns: 'Pat',
};

export default function Sidebar({ activeTopic, onTopicSelect }) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return TOPICS.filter(
      t =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [search]);

  const grouped = useMemo(() => {
    return CATEGORIES.reduce((acc, cat) => {
      const items = filtered.filter(t => t.category === cat);
      if (items.length) acc[cat] = items;
      return acc;
    }, {});
  }, [filtered]);

  return (
    <aside className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">⚛</div>
          <div className="sidebar-logo-text">
            <span className="sidebar-logo-title">React Revision</span>
            <span className="sidebar-logo-sub">Interactive Learning</span>
          </div>
        </div>

        {/* Search */}
        <div className="sidebar-search" style={{ marginTop: 12 }}>
          <span className="sidebar-search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search topics…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Topic list */}
      <div className="sidebar-scroll">
        {Object.entries(grouped).map(([category, topics]) => (
          <div key={category}>
            <div className="sidebar-section-label">{category}</div>
            {topics.map(topic => (
              <div
                key={topic.id}
                className={`sidebar-item ${activeTopic === topic.id ? 'active' : ''}`}
                onClick={() => onTopicSelect(topic.id)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onTopicSelect(topic.id)}
              >
                <div
                  className="sidebar-item-icon"
                  style={{ background: topic.iconBg }}
                >
                  {topic.icon}
                </div>
                <div className="sidebar-item-text">
                  <div className="sidebar-item-title">{topic.title}</div>
                  <div className="sidebar-item-sub">{topic.subtitle}</div>
                </div>
                <span className={`sidebar-item-badge badge-${topic.badge}`}>
                  {BADGE_LABELS[topic.badge]}
                </span>
              </div>
            ))}
          </div>
        ))}

        {Object.keys(grouped).length === 0 && (
          <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            No topics match "{search}"
          </div>
        )}

        {/* Footer padding */}
        <div style={{ height: 24 }} />
      </div>
    </aside>
  );
}
