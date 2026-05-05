import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function DebuggingTopic({ onTopicSelect }) {
  return (
    <TopicPage id="debugging" icon="🔍" iconBg="rgba(78,201,148,0.12)"
      tag="Intermediate · Topic 19 of 20"
      title="Debugging React Applications"
      description="React DevTools is the primary debugging tool — it lets you inspect the component tree, view props and state, profile renders, and identify why a component re-rendered."
      meta={['⏱ 8 min', '📄 Debugging techniques']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">React DevTools</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🌳</span><div><strong>Components tab:</strong> Inspect the full component tree. Click any component to see its current props, state, hooks, and context values.</div></div>
          <div className="key-point"><span className="key-point-icon">⏱</span><div><strong>Profiler tab:</strong> Record a session and see which components rendered, how long each took, and why (which prop/state changed).</div></div>
          <div className="key-point"><span className="key-point-icon">🔄</span><div><strong>"Why did this render?":</strong> In Profiler, click a component to see exactly which state or prop change caused the render — invaluable for performance work.</div></div>
        </div>
        <CodeBlock language="JSX">{`// Debugging techniques
console.log('render:', { props, state });   // quick check

// useEffect to trace state changes
useEffect(() => {
  console.log('count changed:', count);
}, [count]);

// React DevTools — expose custom debugging info
function useCustomHook() {
  const state = useState(0);
  // DevTools shows this label next to the hook
  useDebugValue(\`Value: \${state[0]}\`);
  return state;
}

// Error boundaries catch rendering errors
class ErrorBoundary extends Component {
  componentDidCatch(error, info) {
    logToErrorService(error, info.componentStack);
  }
}`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'React DevTools and browser-based debugging are entirely frontend tools for inspecting components in the browser.' }}
          backend={{ note: 'Backend debugging uses server logs, APM tools (Datadog, New Relic), and server-side debuggers. Completely separate from React DevTools.' }}
          both={{ note: 'Full-stack debugging requires both: DevTools for frontend component issues, server logs for API errors, and network tab for request/response inspection.' }}
          bestSide="both"
          bestPractice="Install React DevTools browser extension in development. Use the Profiler to find actual performance bottlenecks before adding optimizations. For production errors, use Sentry (captures errors from both frontend React and backend Node.js)."
        />
      </div>
    </TopicPage>
  );
}
