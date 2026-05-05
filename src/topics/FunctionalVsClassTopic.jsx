import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import DemoContainer from '../components/DemoContainer';
import WhereUsed from '../components/WhereUsed';
import FunctionalVsClass from '../examples/FunctionalVsClass';

export default function FunctionalVsClassTopic({ onTopicSelect }) {
  return (
    <TopicPage id="functional-vs-class" icon="🔲" iconBg="rgba(255,107,107,0.12)"
      tag="Beginner · Topic 4 of 20"
      title="Functional vs Class Components"
      description="React has had two ways to write components: class components (the original way) and functional components (the modern standard since Hooks were introduced in React 16.8)."
      meta={['⏱ 8 min', '💻 Live demo', '📁 examples/FunctionalVsClass.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Difference at a Glance</div>
        <CodeBlock language="JSX">{`// ─ CLASS COMPONENT (old style) ──────────────────────────────────
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };   // state stored in this.state
  }

  componentDidMount() {          // lifecycle method
    document.title = 'Counter';
  }

  render() {
    return (
      <button onClick={() => this.setState({ count: this.state.count + 1 })}>
        Count: {this.state.count}
      </button>
    );
  }
}

// ─ FUNCTIONAL COMPONENT (modern) ────────────────────────────────
function Counter() {
  const [count, setCount] = useState(0);  // useState hook

  useEffect(() => {                        // lifecycle via hook
    document.title = 'Counter';
  }, []);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Why Functional Won</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">📉</span><div><strong>Less boilerplate.</strong> No constructor, no <em>this</em>, no <em>super(props)</em>.</div></div>
          <div className="key-point"><span className="key-point-icon">♻️</span><div><strong>Logic reuse.</strong> Custom Hooks let you extract and share stateful logic — class components required HOCs or render props.</div></div>
          <div className="key-point"><span className="key-point-icon">🧪</span><div><strong>Easier to test.</strong> Pure functions with inputs/outputs are simpler to unit test than class instances.</div></div>
          <div className="key-point"><span className="key-point-icon">🔮</span><div><strong>React's future.</strong> New features like Concurrent Mode, Server Components, and React 18+ are designed for functional components.</div></div>
        </div>
        <Callout type="warn">Class components still work and are not deprecated. But <strong>all new code should use functional components</strong>. You need to understand class components to maintain legacy codebases.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Both functional and class components are purely a frontend concept — they render UI in the browser.' }}
          backend={{ can: false, note: 'These are React-specific concepts. Backend code in Node/Python/Go does not use React components.' }}
          both={{ can: false, note: 'Components themselves are frontend. With Next.js Server Components, the server renders React to HTML — but the component model is still React.' }}
          bestSide="frontend"
          bestPractice="Always write functional components for all new React code. Reserve class component knowledge for reading/maintaining existing codebases. Both execute on the frontend."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/FunctionalVsClass.jsx">
          <FunctionalVsClass />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
