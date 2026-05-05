import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function HooksInternalsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="hooks-internals" icon="⚙️" iconBg="rgba(97,218,251,0.12)"
      tag="Experienced · Topic 20 of 20"
      title="How Hooks Work Internally"
      description="Hooks are stored as a linked list on the component's Fiber node. Each call to useState or useEffect appends to this list. This is why hooks must always be called in the same order."
      meta={['⏱ 10 min', '📄 Internals deep-dive']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">The Hook Linked List</div>
        <CodeBlock language="jsx">{`// This component has 3 hooks:
function MyComponent() {
  const [a, setA] = useState(0);       // Hook 1
  const [b, setB] = useState('hello'); // Hook 2
  useEffect(() => {}, []);             // Hook 3
}

// React internally stores these as a linked list on the fiber node:
// fiber.memoizedState → { state: 0, next →
//                        { state: 'hello', next →
//                        { effect: fn, deps: [], next: null }}}

// On EVERY render, React reads hooks by index (position in the list)
// Hook index 0 → state value 0 (for setA)
// Hook index 1 → state value 'hello' (for setB)

// WHY CALL ORDER MATTERS:
function BadComponent({ condition }) {
  if (condition) {
    useState(0); // Hook 1 when condition=true, MISSING when false!
  }
  useState('hello'); // Hook 1 (false) or Hook 2 (true) — inconsistent!
  // React reads wrong state → BUGS
}`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">useEffect Lifecycle via Fiber</div>
        <CodeBlock language="jsx">{`// Each useEffect creates an effect object on the fiber:
{ create: () => { /* your effect fn */ }, deps: [...], destroy: null }

// React's commit phase:
// 1. Run cleanup (call destroy from previous render's effect)
// 2. Run new effect (call create, store the returned cleanup as destroy)

// React 18 strict mode:
// Intentionally runs effects twice in development to help detect
// missing cleanup functions (unmount → remount simulation)`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Hook internals are entirely React client-side implementation details. They explain why certain constraints (call order) must be followed.' }}
          backend={{ can: false, note: 'Backend code doesn\'t use React hooks.' }}
          both={{ can: false, note: 'This is a React client-side internals topic.' }}
          bestSide="frontend"
          bestPractice="Understanding hook internals explains the rules (call order), the behavior of StrictMode (double invocation), and why stale closures happen. This knowledge makes you a more effective debugger. In practice, follow the ESLint rules and the rules will enforce themselves."
        />
      </div>
    </TopicPage>
  );
}
