import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function SideEffectsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="side-effects" icon="💥" iconBg="rgba(255,107,107,0.12)"
      tag="Experienced · Topic 19 of 20"
      title="Managing Side Effects"
      description="A side effect is any operation that affects something outside the component's scope — API calls, timers, subscriptions, DOM manipulation, localStorage writes. React provides useEffect as the designated place for them."
      meta={['⏱ 8 min', '📄 Side effects patterns']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Pure Render vs Side Effects</div>
        <CodeBlock language="JSX">{`// ✅ Pure render — same input always produces same output
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;  // no side effects
}

// ❌ Side effect DURING render — always wrong
function BadComponent() {
  document.title = 'My Page';  // DOM mutation during render!
  fetch('/api/data');           // network request during render!
  return <div />;
}

// ✅ Side effect IN useEffect — correct placement
function GoodComponent({ id }) {
  useEffect(() => {
    document.title = \`Item \${id}\`;  // DOM mutation after render
    return () => { document.title = 'App'; }; // cleanup
  }, [id]);

  return <div />;
}`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Common Side Effects & Patterns</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>Data fetching:</strong> useEffect with cleanup flag, or React Query (preferred). Always handle loading and error states.</div></div>
          <div className="key-point"><span className="key-point-icon">⏱</span><div><strong>Timers:</strong> setInterval/setTimeout — always clear in cleanup function to prevent memory leaks.</div></div>
          <div className="key-point"><span className="key-point-icon">📡</span><div><strong>Subscriptions:</strong> WebSockets, EventSource, Redux store subscriptions — unsubscribe in cleanup.</div></div>
          <div className="key-point"><span className="key-point-icon">📝</span><div><strong>localStorage:</strong> Read synchronously in useState initializer; write in event handlers or useEffect.</div></div>
        </div>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Frontend side effects: DOM manipulation, browser APIs, client-side caching, event subscriptions — all managed with useEffect.' }}
          backend={{ note: 'Backend side effects: database writes, email sending, file system operations, external API calls — managed with middleware and service layers.' }}
          both={{ note: 'Both frontend and backend deal with side effects. Frontend uses useEffect to manage them; backend uses async middleware and proper error handling.' }}
          bestSide="both"
          bestPractice="Isolate side effects: never in render, always in useEffect (or event handlers for user-triggered effects). Keep components pure. Use React Query to handle the most common side effect (data fetching) with best practices built in."
        />
      </div>
    </TopicPage>
  );
}
