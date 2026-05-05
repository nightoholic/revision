import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function RulesOfHooksTopic({ onTopicSelect }) {
  return (
    <TopicPage id="rules-of-hooks" icon="📏" iconBg="rgba(97,218,251,0.12)"
      tag="Intermediate · Topic 1 of 20"
      title="Rules of Hooks"
      description="React enforces two strict rules about where and how hooks can be called. Violating them causes subtle bugs that are hard to trace, because React relies on hooks being called in the same order every render."
      meta={['⏱ 7 min', '📄 Rules & rationale']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Rule 1 — Only Call at the Top Level</div>
        <CodeBlock language="JSX">{`// ❌ WRONG — hook inside a condition
function SearchBox({ enabled }) {
  if (enabled) {
    const [query, setQuery] = useState(''); // breaks call order!
  }
}

// ❌ WRONG — hook inside a loop
for (let i = 0; i < 3; i++) {
  const [val, setVal] = useState(i); // different count each render!
}

// ✅ CORRECT — hook always at top level, condition inside
function SearchBox({ enabled }) {
  const [query, setQuery] = useState(''); // always called

  if (!enabled) return null; // conditional return is fine
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Rule 2 — Only Call from React Functions</div>
        <CodeBlock language="JSX">{`// ✅ OK — inside a function component
function MyComponent() {
  const [count, setCount] = useState(0);
}

// ✅ OK — inside a custom hook (name starts with 'use')
function useCounter() {
  const [count, setCount] = useState(0);
  return [count, () => setCount(c => c + 1)];
}

// ❌ WRONG — inside a plain helper function
function formatData(data) {
  const [result, setResult] = useState(data); // NOT a hook-compatible function
}`}</CodeBlock>
        <Callout type="info">The ESLint plugin <em>eslint-plugin-react-hooks</em> enforces these rules automatically. It's included in most React project templates.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Why These Rules Exist</div>
        <div className="explanation-card">
          <p>React stores hook state in a <strong>linked list</strong> attached to each component's fiber node. On every render, React reads hooks in order by index: hook 1, hook 2, hook 3…</p>
          <p>If you call hooks conditionally, the order changes between renders — React reads the wrong state from the list, causing the wrong data to appear in the wrong hook. This is a silent but catastrophic bug.</p>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Rules of Hooks are a React-specific frontend constraint. They only apply to React function components and custom hooks.' }}
          backend={{ can: false, note: 'Backend code has no concept of React hooks.' }}
          both={{ can: false, note: 'This is purely a frontend React concern.' }}
          bestSide="frontend"
          bestPractice="Install eslint-plugin-react-hooks in every React project. Enable the recommended rules. This catches violations at development time before they cause runtime bugs."
        />
      </div>
    </TopicPage>
  );
}
