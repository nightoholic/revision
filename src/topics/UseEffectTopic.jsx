import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import UseEffectExample from '../examples/UseEffectExample';

export default function UseEffectTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-effect" icon="⚡" iconBg="rgba(176,124,255,0.12)"
      tag="Beginner · Topic 13 of 20"
      title="useEffect Hook"
      description="useEffect lets you synchronize your component with external systems — fetching data, subscribing to events, updating the document title, and more. It's React's mechanism for handling side effects."
      meta={['⏱ 12 min', '💻 Live demo', '📁 examples/UseEffectExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Four Patterns</div>
        <CodeBlock language="JSX">{`// 1. No dependency array → runs after EVERY render
useEffect(() => {
  console.log('rendered');
});

// 2. Empty array [] → runs ONCE on mount
useEffect(() => {
  fetch('/api/user').then(...)
}, []);

// 3. [dep] → runs when dep changes
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);

// 4. Cleanup function → runs before next effect OR on unmount
useEffect(() => {
  const id = setInterval(() => tick(), 1000);
  return () => clearInterval(id);  // ← cleanup
}, []);`}</CodeBlock>
        <Callout type="warn">Forgetting to add a cleanup function for subscriptions and timers is one of the most common bugs in React — it causes <strong>memory leaks</strong>.</Callout>
      </div>

      <div className="section">
        <div className="section-title">The Dependency Array Rules</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">📋</span><div><strong>Include every value used inside the effect</strong> that comes from the component scope (state, props, functions). The ESLint plugin <em>exhaustive-deps</em> helps enforce this.</div></div>
          <div className="key-point"><span className="key-point-icon">❌</span><div><strong>Don't lie to React</strong> about deps. Omitting a dep that's used can cause stale closures — the effect references old values.</div></div>
          <div className="key-point"><span className="key-point-icon">🔄</span><div><strong>Effects run after paint.</strong> The browser updates the screen before effects fire — use <em>useLayoutEffect</em> if you need to prevent visible flicker.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'useEffect runs in the browser after render. It is the standard way to trigger side effects like API calls, DOM manipulation, and subscriptions.' }}
          backend={{ can: false, note: 'Backend code executes synchronously per request — there is no concept of "after render". Side effects are handled differently (middleware, lifecycle hooks).' }}
          both={{ note: 'useEffect often bridges frontend and backend: it fires after render, then calls a backend API, and updates local state with the response.' }}
          bestSide="frontend"
          bestPractice="useEffect is a frontend-only hook. For data fetching specifically, prefer React Query or SWR over raw useEffect — they handle caching, retries, and loading states automatically. useEffect shines for subscriptions, timers, and DOM manipulations."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/UseEffectExample.jsx">
          <UseEffectExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
