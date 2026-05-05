import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function ReactMemoTopic({ onTopicSelect }) {
  return (
    <TopicPage id="react-memo" icon="🗃️" iconBg="rgba(97,218,251,0.12)"
      tag="Intermediate · Topic 12 of 20"
      title="React.memo"
      description="React.memo is a Higher-Order Component that memoizes a functional component's rendered output. It prevents re-renders when the parent re-renders but the component's own props haven't changed."
      meta={['⏱ 7 min', '📄 Performance optimization']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">How It Works</div>
        <CodeBlock language="JSX">{`// Without memo — re-renders every time parent re-renders
function ExpensiveRow({ data }) {
  return <div>{/* complex render */}</div>;
}

// With memo — skips re-render if 'data' hasn't changed (shallow comparison)
const ExpensiveRow = React.memo(function ExpensiveRow({ data }) {
  return <div>{/* complex render */}</div>;
});
ExpensiveRow.displayName = 'ExpensiveRow';

// Custom comparison — override shallow equality check
const Row = React.memo(Row, (prevProps, nextProps) => {
  return prevProps.id === nextProps.id; // return true = skip re-render
});`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">When to Use (and When NOT To)</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">✅</span><div><strong>Use when:</strong> Component renders frequently, render is expensive, parent re-renders often, and props are rarely changing.</div></div>
          <div className="key-point"><span className="key-point-icon">❌</span><div><strong>Don't use when:</strong> Component is cheap to render, props change almost every render, or you haven't measured a performance problem.</div></div>
          <div className="key-point"><span className="key-point-icon">⚠️</span><div><strong>Pitfall:</strong> Object/array/function props passed inline (<em>onClick={'{'}{`() => {}`}{'}'}</em>) create new references each render — defeating memo. Pair with <em>useCallback</em> and <em>useMemo</em>.</div></div>
        </div>
        <Callout type="warn">React.memo adds overhead (comparison cost). Don't use it everywhere "just in case" — profile first and memoize only where you see real bottlenecks.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'React.memo is a frontend React performance optimization. It reduces unnecessary DOM updates in the browser.' }}
          backend={{ can: false, note: 'Backend servers don\'t render React components and have no concept of memoized component output.' }}
          both={{ can: false, note: 'This is a purely frontend React optimization.' }}
          bestSide="frontend"
          bestPractice="Wrap components in React.memo when they appear in frequently-updating parent trees and their render is expensive. Always measure with React DevTools Profiler before and after. Combine with useCallback for function props."
        />
      </div>
    </TopicPage>
  );
}
