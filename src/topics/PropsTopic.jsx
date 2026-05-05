import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import PropsExample from '../examples/PropsExample';

export default function PropsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="props" icon="📦" iconBg="rgba(97,218,251,0.12)"
      tag="Beginner · Topic 7 of 20"
      title="Props — Passing Data to Components"
      description="Props (short for properties) are the mechanism React uses to pass data from a parent component down to its children. They are the primary means of communication in React's unidirectional data flow."
      meta={['⏱ 7 min', '💻 Live demo', '📁 examples/PropsExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Props vs State</div>
        <CodeBlock language="JSX">{`// Props: passed IN from the parent, READ-ONLY inside child
function Button({ label, color, onClick }) {
  return <button style={{ color }} onClick={onClick}>{label}</button>;
}

// State: created INSIDE the component, can be mutated
function App() {
  const [count, setCount] = useState(0);   // internal state

  return (
    // Pass state values as props to child components
    <Button
      label={\`Clicked \${count} times\`}
      color="cyan"
      onClick={() => setCount(c => c + 1)}
    />
  );
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Key Rules</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🔒</span><div><strong>Props are read-only.</strong> A component must never modify its own props — this would break React's unidirectional data flow.</div></div>
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>Any value can be a prop:</strong> strings, numbers, booleans, arrays, objects, functions, even other React elements.</div></div>
          <div className="key-point"><span className="key-point-icon">✂️</span><div><strong>Destructure for clarity.</strong> <em>function Card({'{'} title, body {'}'}</em>) is cleaner than <em>function Card(props)</em>.</div></div>
          <div className="key-point"><span className="key-point-icon">🔧</span><div><strong>Default values.</strong> Use <em>function Card({'{'} color = 'blue' {'}'}</em>) or <em>Component.defaultProps</em> for optional props.</div></div>
          <div className="key-point"><span className="key-point-icon">👶</span><div><strong>Children prop.</strong> Content between JSX tags is available as <em>props.children</em>, enabling composition patterns.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Props are a React-specific concept for passing data between components. They exist only in the frontend React component tree.' }}
          backend={{ can: false, note: 'Props do not exist in backend code. However, the DATA that flows through props typically comes from your backend API.' }}
          both={{ note: 'Data from backend APIs flows into your React app and is passed down the component tree via props. The prop system is frontend; the data source is backend.' }}
          bestSide="frontend"
          bestPractice="Props manage data flow within the frontend component tree. Fetch data from the backend (in useEffect or server components), then pass it down as props to presentational child components."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/PropsExample.jsx">
          <PropsExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
