import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function PerformanceTopic({ onTopicSelect }) {
  return (
    <TopicPage id="performance" icon="📈" iconBg="rgba(255,107,107,0.12)"
      tag="Experienced · Topic 3 of 20"
      title="Performance Optimization"
      description="Optimizing a large React app requires identifying real bottlenecks first. Key strategies include memoization, virtualization, code splitting, and avoiding expensive re-renders."
      meta={['⏱ 12 min', '📄 Optimization strategies']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Optimization Checklist</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🔬</span><div><strong>Profile first.</strong> Use React DevTools Profiler to identify which components render too often and why. Never optimize blindly.</div></div>
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>Code split.</strong> React.lazy + Suspense for route-based splitting. Users only download code for pages they visit.</div></div>
          <div className="key-point"><span className="key-point-icon">🗃️</span><div><strong>Memoize selectively.</strong> React.memo for expensive components, useMemo for expensive computations, useCallback for function props to memoized children.</div></div>
          <div className="key-point"><span className="key-point-icon">📋</span><div><strong>Virtualize lists.</strong> Use react-window or react-virtual for lists with 100+ items — only render visible items.</div></div>
          <div className="key-point"><span className="key-point-icon">⏳</span><div><strong>Defer non-urgent updates.</strong> useTransition for heavy filtering/sorting, useDeferredValue for expensive child renders based on fast inputs.</div></div>
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>Server-side render</strong> initial data with Next.js to reduce time-to-first-byte and eliminate loading spinners for critical content.</div></div>
        </div>
        <CodeBlock language="JSX">{`// react-window — virtualized list (only renders visible items)
import { FixedSizeList } from 'react-window';

function VirtualList({ items }) {
  return (
    <FixedSizeList height={400} itemCount={items.length} itemSize={40} width="100%">
      {({ index, style }) => (
        <div style={style}>{items[index].name}</div>
      )}
    </FixedSizeList>
  );
  // Only ~10 DOM nodes created regardless of items.length!
}`}</CodeBlock>
        <Callout type="warn">Premature optimization is the root of all evil. Profile → find the actual bottleneck → fix it → measure improvement. Don't add React.memo and useMemo everywhere.</Callout>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Frontend optimizations: code splitting, memoization, virtualization, useMemo/useCallback, useTransition — all reduce JavaScript work in the browser.' }}
          backend={{ note: 'Backend optimizations: database indexing, query caching (Redis), efficient APIs (pagination, GraphQL field selection), CDN caching — reduce server compute and network latency.' }}
          both={{ note: 'Both layers must be optimized independently. A fast frontend with a slow API still feels slow. A fast API with an unoptimized frontend still jitters.' }}
          bestSide="both"
          bestPractice="Frontend: profile with DevTools, virtualize long lists, code-split by route, avoid unnecessary re-renders. Backend: paginate API responses, index database queries, cache frequently-read data. Measure both with Lighthouse (frontend) and APM tools (backend)."
        />
      </div>
    </TopicPage>
  );
}
