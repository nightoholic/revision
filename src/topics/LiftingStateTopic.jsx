import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import LiftingStateExample from '../examples/LiftingStateExample';

export default function LiftingStateTopic({ onTopicSelect }) {
  return (
    <TopicPage id="lifting-state" icon="⬆️" iconBg="rgba(255,107,107,0.12)"
      tag="Beginner · Topic 14 of 20"
      title="Lifting State Up"
      description="When two or more sibling components need to share data, the solution is to move (lift) that state up to their closest common ancestor. The parent owns the state and passes it down via props."
      meta={['⏱ 8 min', '💻 Live demo', '📁 examples/LiftingStateExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Pattern</div>
        <CodeBlock language="JSX">{`// ❌ PROBLEM: two siblings both need the same 'temperature' value
function CelsiusInput() {
  const [temp, setTemp] = useState(0); // local — sibling can't see this
  return <input value={temp} onChange={e => setTemp(e.target.value)} />;
}

function FahrenheitDisplay() {
  // How do I get temp? I can't reach into the sibling!
  return <p>{/* ??? */}</p>;
}

// ✅ SOLUTION: lift state to common parent
function TemperatureConverter() {
  const [celsius, setCelsius] = useState(0); // lifted to parent

  return (
    <>
      {/* Pass state DOWN and setter as callback */}
      <CelsiusInput value={celsius} onChange={setCelsius} />
      <FahrenheitDisplay celsius={celsius} />
    </>
  );
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">When to Lift vs When to Use Context</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">⬆️</span><div><strong>Lift state</strong> when two or three components at the same level need shared data. It's simple and explicit.</div></div>
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>Use Context</strong> when the shared data needs to pass through many layers — otherwise you get prop drilling.</div></div>
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>Use external state managers</strong> (Zustand, Redux) when many unrelated components need the same state globally.</div></div>
        </div>
        <Callout type="tip">Lifting state is the simplest and most predictable approach. Prefer it over Context until prop drilling becomes a real problem (more than 2-3 levels).</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Lifting state is a purely frontend React pattern. It describes how data flows between components in the browser.' }}
          backend={{ can: false, note: 'Backend services do not have this concept. They manage state through databases and sessions.' }}
          both={{ can: false, note: 'This is a client-side component composition pattern only.' }}
          bestSide="frontend"
          bestPractice="Lifting state is the first tool to reach for when siblings need to share data. It keeps the data flow explicit and easy to trace. Move to Context or a state manager only when the component tree becomes deep and prop drilling hurts maintainability."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example — RGB Color Mixer</div>
        <DemoContainer title="examples/LiftingStateExample.jsx">
          <LiftingStateExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
