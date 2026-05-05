import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import UseStateExample from '../examples/UseStateExample';

export default function UseStateTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-state" icon="💾" iconBg="rgba(78,201,148,0.12)"
      tag="Beginner · Topic 12 of 20"
      title="useState Hook"
      description="useState is the most fundamental Hook in React. It lets functional components own and manage local state — a piece of data that, when changed, causes the component to re-render."
      meta={['⏱ 10 min', '💻 Live demo', '📁 examples/UseStateExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">How useState Works</div>
        <CodeBlock language="JSX">{`import { useState } from 'react';

function Counter() {
  // useState returns [currentValue, setterFunction]
  const [count, setCount] = useState(0); // 0 is the initial value

  return <button onClick={() => setCount(c => c + 1)}>
    Count: {count}
  </button>;
}

// ── Important: always use the FUNCTIONAL update form for derived state ──
setCount(c => c + 1);    // ✅ safe — based on latest state
setCount(count + 1);     // ⚠️  risky in concurrent mode or rapid updates

// ── Object state: always spread to preserve other fields ────────────
const [user, setUser] = useState({ name: 'Alice', age: 25 });
setUser(u => ({ ...u, age: 26 }));  // ✅ spread
setUser({ age: 26 });               // ❌ drops 'name'!`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Key Rules</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🔄</span><div><strong>State updates are asynchronous and batched.</strong> React may batch multiple setState calls into one render for performance.</div></div>
          <div className="key-point"><span className="key-point-icon">📸</span><div><strong>State is a snapshot.</strong> Each render captures its own state value — stale closure issues arise if you read state inside async callbacks.</div></div>
          <div className="key-point"><span className="key-point-icon">🔁</span><div><strong>Every state update triggers a re-render</strong> of the component and its children (unless memoized).</div></div>
          <div className="key-point"><span className="key-point-icon">🚫</span><div><strong>Never mutate state directly.</strong> <em>state.items.push(x)</em> does NOT trigger a re-render. Always create a new value.</div></div>
        </div>
        <Callout type="warn">Setting state to the same value React may bail out of re-rendering (optimization). But never rely on mutation to "skip" renders — it breaks React's model.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'useState is a purely frontend React hook. It manages ephemeral UI state like form inputs, toggles, and counters entirely in the browser.' }}
          backend={{ can: false, note: 'Backend languages (Node, Python) have no concept of useState. Server state is managed via databases, sessions, or caches.' }}
          both={{ note: 'Some state reflects server data (e.g. fetched posts). You initialize useState with server-fetched data and update it on user interaction.' }}
          bestSide="frontend"
          bestPractice="Use useState for local UI state (toggles, inputs, counters). For data that comes from a server, pair useState with useEffect and a fetch call, or better yet, use React Query which handles caching and synchronization."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/UseStateExample.jsx">
          <UseStateExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
