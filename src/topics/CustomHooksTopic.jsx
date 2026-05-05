import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import CustomHooksExample from '../examples/CustomHooksExample';

export default function CustomHooksTopic({ onTopicSelect }) {
  return (
    <TopicPage id="custom-hooks" icon="🪝" iconBg="rgba(78,201,148,0.12)"
      tag="Intermediate · Topic 2 of 20"
      title="Custom Hooks"
      description="A custom hook is a JavaScript function whose name starts with 'use' that can call other hooks. It lets you extract and reuse stateful logic across components without changing the component hierarchy."
      meta={['⏱ 10 min', '💻 Live demo', '📁 examples/CustomHooksExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Anatomy of a Custom Hook</div>
        <CodeBlock language="JSX">{`// Extract logic that would otherwise be repeated in multiple components
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);  // cleanup on every value change
  }, [value, delay]);

  return debounced;  // return the debounced value
}

// Usage — clean component with no timeout logic
function SearchInput() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) fetchResults(debouncedQuery);
  }, [debouncedQuery]);

  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Rules for Custom Hooks</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🏷️</span><div><strong>Must start with "use".</strong> This is how React (and linting tools) identify it as a hook and enforce the Rules of Hooks on it.</div></div>
          <div className="key-point"><span className="key-point-icon">🔗</span><div><strong>Can call other hooks.</strong> Custom hooks can use useState, useEffect, useRef, and even other custom hooks inside them.</div></div>
          <div className="key-point"><span className="key-point-icon">🧪</span><div><strong>Logic is shared, state is not.</strong> Each component that calls a custom hook gets its own isolated state — hooks don't share state between callers.</div></div>
          <div className="key-point"><span className="key-point-icon">♻️</span><div><strong>Replaces HOCs and render props.</strong> Custom hooks achieve the same logic-sharing goal with much less complexity and indirection.</div></div>
        </div>
        <Callout type="tip">If you find yourself copying useEffect + useState logic between two components, that's a sign to extract a custom hook.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Custom hooks are a purely frontend React abstraction for reusing stateful UI logic across components.' }}
          backend={{ can: false, note: 'Backend services do not use React hooks. They have their own patterns for reusable logic (middleware, service layers).' }}
          both={{ note: 'A custom hook like useFetch wraps a network call (frontend) that talks to a backend API. The hook is frontend; the API is backend.' }}
          bestSide="frontend"
          bestPractice="Custom hooks belong in the frontend. They are the cleanest way to share stateful logic. Build a hook library (useAuth, useFetch, useDebounce, useLocalStorage) that your entire frontend can reuse."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/CustomHooksExample.jsx">
          <CustomHooksExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
