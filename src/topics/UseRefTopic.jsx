import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import UseRefExample from '../examples/UseRefExample';

export default function UseRefTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-ref" icon="🎯" iconBg="rgba(255,107,107,0.12)"
      tag="Intermediate · Topic 5 of 20"
      title="useRef Hook"
      description="useRef returns a mutable object whose .current property persists across renders without triggering re-renders. It has two main uses: accessing DOM elements directly, and storing mutable values that shouldn't cause re-renders."
      meta={['⏱ 8 min', '💻 Live demo', '📁 examples/UseRefExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Two Use Cases</div>
        <CodeBlock language="JSX">{`// 1. DOM Access — focus, scroll, measure elements
function FocusExample() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}

// 2. Mutable value store — doesn't trigger re-renders
function TimerExample() {
  const intervalRef = useRef(null);  // stores interval ID

  const start = () => {
    intervalRef.current = setInterval(tick, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);  // access stored ID
  };
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">useRef vs useState</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🔄</span><div><strong>useState triggers re-renders;</strong> changing <em>ref.current</em> does NOT. Use ref when you need to persist a value but don't need to display it.</div></div>
          <div className="key-point"><span className="key-point-icon">📝</span><div><strong>Refs are synchronous.</strong> You can read the latest <em>ref.current</em> immediately after setting it — unlike state which is captured at render time.</div></div>
          <div className="key-point"><span className="key-point-icon">🎯</span><div><strong>Don't use refs as a workaround for state.</strong> If a change should cause a re-render, use state. Refs are for things you need to "remember" without affecting the UI.</div></div>
        </div>
        <Callout type="tip">Previous value tracking is a common useRef pattern: save the value in an effect after each render, and the ref always holds the previous render's value.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'useRef is a frontend React hook. DOM access only makes sense in the browser; server-side rendering will have null refs.' }}
          backend={{ can: false, note: 'Backend code does not interact with the DOM and has no concept of refs.' }}
          both={{ note: 'With SSR (Next.js), refs must be handled carefully — DOM refs are null during server rendering. Guard with checks like if (ref.current) or use useEffect.' }}
          bestSide="frontend"
          bestPractice="useRef is frontend-only. For DOM manipulation, always prefer React's declarative model first (state/props controlling className, style). Reach for refs only when you genuinely need imperative DOM access (focus management, media controls, measuring dimensions)."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/UseRefExample.jsx">
          <UseRefExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
