import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import UseMemoCallbackExample from '../examples/UseMemoCallbackExample';

export default function UseMemoCallbackTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-memo-callback" icon="🚀" iconBg="rgba(245,200,66,0.12)"
      tag="Intermediate · Topic 4 of 20"
      title="useMemo & useCallback"
      description="useMemo caches the result of an expensive computation. useCallback caches a function reference. Both accept a dependency array and only recompute when dependencies change — preventing unnecessary work."
      meta={['⏱ 10 min', '💻 Live demo', '📁 examples/UseMemoCallbackExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">useMemo — Cache a Value</div>
        <CodeBlock language="JSX">{`// Without useMemo — expensive calculation runs on EVERY render
function FilteredList({ items, query }) {
  const filtered = items.filter(i => i.name.includes(query));  // runs every render
  return <List items={filtered} />;
}

// With useMemo — only recalculates when items or query changes
function FilteredList({ items, query }) {
  const filtered = useMemo(
    () => items.filter(i => i.name.includes(query)),
    [items, query]   // dependency array
  );
  return <List items={filtered} />;
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">useCallback — Cache a Function</div>
        <CodeBlock language="JSX">{`// Without useCallback — new function reference created every render
function Parent() {
  const handleClick = () => doSomething();  // new ref every render
  return <MemoizedChild onClick={handleClick} />;  // child re-renders unnecessarily
}

// With useCallback — same function reference across renders
function Parent() {
  const handleClick = useCallback(() => doSomething(), []);
  return <MemoizedChild onClick={handleClick} />;  // child only re-renders if handleClick changes
}

// The child must be wrapped in React.memo for useCallback to have an effect
const MemoizedChild = React.memo(({ onClick }) => <button onClick={onClick}>Click</button>);`}</CodeBlock>
        <Callout type="warn">Don't overuse memoization. Every useMemo/useCallback adds overhead. Profile first with React DevTools — only memoize when you can measure a real performance improvement.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'useMemo and useCallback are React performance hooks — they optimize frontend rendering by preventing unnecessary re-computation and re-renders.' }}
          backend={{ can: false, note: 'Backend services have their own caching strategies (Redis, in-memory cache, CDN), but these React hooks do not apply there.' }}
          both={{ can: false, note: 'These are frontend-only React hooks. Backend caching is a separate concern.' }}
          bestSide="frontend"
          bestPractice="Use useMemo for expensive computations (sorting/filtering large lists, complex derived state). Use useCallback when passing callbacks to memoized child components. Both should be measured — premature optimization adds complexity without benefit."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/UseMemoCallbackExample.jsx">
          <UseMemoCallbackExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
