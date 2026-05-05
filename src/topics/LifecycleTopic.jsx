import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function LifecycleTopic({ onTopicSelect }) {
  return (
    <TopicPage id="lifecycle" icon="♻️" iconBg="rgba(245,200,66,0.12)"
      tag="Intermediate · Topic 10 of 20"
      title="Component Lifecycle in Functional Components"
      description="Functional components don't have explicit lifecycle methods like class components do. Instead, useEffect models all lifecycle phases — mounting, updating, and unmounting."
      meta={['⏱ 8 min', '📄 Lifecycle mapping']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Class → Functional Mapping</div>
        <CodeBlock language="JSX">{`// Class component lifecycle
class MyComponent extends Component {
  componentDidMount()              { /* runs once after first render */ }
  componentDidUpdate(prev, state)  { /* runs after every update */ }
  componentWillUnmount()           { /* runs before removal */ }
}

// Functional equivalent with useEffect
function MyComponent() {
  useEffect(() => {
    // componentDidMount equivalent — runs once
    const subscription = subscribe();

    return () => {
      // componentWillUnmount equivalent — cleanup
      subscription.unsubscribe();
    };
  }, []); // empty array = mount only

  useEffect(() => {
    // componentDidUpdate equivalent — runs when 'value' changes
    doSomething(value);
  }, [value]);
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Lifecycle Phases</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🟢</span><div><strong>Mount:</strong> Component first renders. <em>useEffect(fn, [])</em> — great for data fetching, subscriptions, DOM measurements.</div></div>
          <div className="key-point"><span className="key-point-icon">🔄</span><div><strong>Update:</strong> State or props change, triggering re-render. <em>useEffect(fn, [dep])</em> — react to specific value changes.</div></div>
          <div className="key-point"><span className="key-point-icon">🔴</span><div><strong>Unmount:</strong> Component removed from tree. Cleanup function returned from useEffect — cancel subscriptions, clear timers.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Component lifecycle is a React frontend concept — it describes a component\'s existence in the browser\'s rendered tree.' }}
          backend={{ note: 'Backend services have their own lifecycle — server startup, request handling, graceful shutdown. Different concept entirely.' }}
          both={{ can: false, note: 'React lifecycle is a frontend-only concept.' }}
          bestSide="frontend"
          bestPractice="Use useEffect with empty deps for mount-time side effects (initial data fetch). Always return a cleanup function for subscriptions and timers to prevent memory leaks. Let React Query handle data fetching lifecycle instead of manually managing it in useEffect."
        />
      </div>
    </TopicPage>
  );
}
