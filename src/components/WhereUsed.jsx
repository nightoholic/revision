/**
 * WhereUsed.jsx
 *
 * Reusable "Frontend / Backend / Both + Best Practice" section
 * shown at the bottom of every topic page.
 *
 * Props:
 *   frontend  – { can: bool, note: string }
 *   backend   – { can: bool, note: string }
 *   both      – { can: bool, note: string }
 *   bestPractice – string (the recommended approach)
 *   bestSide  – 'frontend' | 'backend' | 'both'
 */
export default function WhereUsed({ frontend, backend, both, bestPractice, bestSide = 'frontend' }) {
  return (
    <div>
      <div className="where-used">
        <div className={`where-card frontend ${bestSide === 'frontend' ? 'best' : ''}`}>
          <div className="where-card-header">
            <span>🖥️</span> Frontend
          </div>
          <div className="where-card-body">{frontend?.note ?? '—'}</div>
          {frontend?.can !== false && (
            <span className="where-card-verdict">
              {bestSide === 'frontend' ? '✓ Best Practice' : 'Possible'}
            </span>
          )}
          {frontend?.can === false && (
            <span className="where-card-verdict" style={{ background: 'rgba(255,107,107,0.1)', color: 'var(--red)' }}>
              Not applicable
            </span>
          )}
        </div>

        <div className={`where-card backend ${bestSide === 'backend' ? 'best' : ''}`}>
          <div className="where-card-header">
            <span>⚙️</span> Backend
          </div>
          <div className="where-card-body">{backend?.note ?? '—'}</div>
          {backend?.can !== false && (
            <span className="where-card-verdict">
              {bestSide === 'backend' ? '✓ Best Practice' : 'Possible'}
            </span>
          )}
          {backend?.can === false && (
            <span className="where-card-verdict" style={{ background: 'rgba(255,107,107,0.1)', color: 'var(--red)' }}>
              Not applicable
            </span>
          )}
        </div>

        <div className={`where-card both ${bestSide === 'both' ? 'best' : ''}`}>
          <div className="where-card-header">
            <span>🔗</span> Both
          </div>
          <div className="where-card-body">{both?.note ?? '—'}</div>
          {both?.can !== false && (
            <span className="where-card-verdict">
              {bestSide === 'both' ? '✓ Best Practice' : 'Possible'}
            </span>
          )}
          {both?.can === false && (
            <span className="where-card-verdict" style={{ background: 'rgba(255,107,107,0.1)', color: 'var(--red)' }}>
              Not applicable
            </span>
          )}
        </div>
      </div>

      <div className="best-practice-banner">
        <span style={{ fontSize: 18 }}>⭐</span>
        <div>
          <strong>Best Practice: </strong>
          {bestPractice}
        </div>
      </div>
    </div>
  );
}
