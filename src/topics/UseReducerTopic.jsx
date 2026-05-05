import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import UseReducerExample from '../examples/UseReducerExample';

export default function UseReducerTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-reducer" icon="⚙️" iconBg="rgba(97,218,251,0.12)"
      tag="Intermediate · Topic 6 of 20"
      title="useReducer Hook"
      description="useReducer manages complex state logic using a pure reducer function — similar to Redux but built into React. It's preferable over useState when state has multiple sub-values or when the next state depends on complex logic."
      meta={['⏱ 10 min', '💻 Live demo', '📁 examples/UseReducerExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Pattern</div>
        <CodeBlock language="JSX">{`// 1. Define the reducer — pure function: (state, action) => newState
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT': return { count: state.count + 1 };
    case 'DECREMENT': return { count: state.count - 1 };
    case 'RESET':     return { count: 0 };
    default:          return state;
  }
}

// 2. Use the reducer in your component
function Counter() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <>
      <span>{state.count}</span>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>reset</button>
    </>
  );
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">useState vs useReducer</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">📊</span><div><strong>Use useState</strong> for simple, independent values (boolean, string, number).</div></div>
          <div className="key-point"><span className="key-point-icon">⚙️</span><div><strong>Use useReducer</strong> when: state has multiple related sub-values, next state depends on previous, you need multiple actions that modify the same state object, or you want testable pure functions.</div></div>
          <div className="key-point"><span className="key-point-icon">🧪</span><div><strong>Reducers are easy to test</strong> in isolation — they're pure functions with predictable input/output.</div></div>
        </div>
        <Callout type="info">useReducer + Context is a lightweight Redux alternative for medium-complexity global state without installing external dependencies.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'useReducer is a frontend React hook for managing complex local component state. The reducer pattern itself also inspired backend event sourcing architectures.' }}
          backend={{ note: 'The reducer pattern exists on the backend too — event sourcing and CQRS use similar (state, event) => newState logic. But useReducer itself is frontend-only.' }}
          both={{ can: false, note: 'The hook is frontend-only, though the pattern is universal.' }}
          bestSide="frontend"
          bestPractice="Use useReducer for local complex state in a single component or feature. For global complex state across many components, pair it with Context or switch to Zustand/Redux. Keep reducers pure — no API calls inside them."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example — Shopping Cart</div>
        <DemoContainer title="examples/UseReducerExample.jsx">
          <UseReducerExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
