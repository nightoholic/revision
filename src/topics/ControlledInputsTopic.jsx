import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import ControlledInputsExample from '../examples/ControlledInputsExample';

export default function ControlledInputsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="controlled-inputs" icon="📝" iconBg="rgba(255,154,60,0.12)"
      tag="Beginner · Topic 19 of 20"
      title="Controlled vs Uncontrolled Inputs"
      description="In React, form inputs can be managed in two ways: controlled (React owns the value via state) or uncontrolled (the DOM owns the value, read via a ref). Controlled is the recommended approach."
      meta={['⏱ 8 min', '💻 Live demo', '📁 examples/ControlledInputsExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Controlled Input</div>
        <CodeBlock language="JSX">{`function ControlledForm() {
  const [name, setName] = useState('');

  return (
    <input
      value={name}                        // React controls the value
      onChange={e => setName(e.target.value)}  // update state on change
      placeholder="Enter name"
    />
  );
  // ✅ React is the single source of truth
  // ✅ Can validate/transform input in real time
  // ✅ Easy to reset, pre-fill, or disable
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Uncontrolled Input</div>
        <CodeBlock language="JSX">{`function UncontrolledForm() {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputRef.current.value);  // read value on demand
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} defaultValue="Initial value" />
      <button type="submit">Submit</button>
    </form>
  );
  // ⚠️ DOM is the source of truth
  // ⚠️ Harder to validate or react to input in real time
  // ✅ Simpler for large forms where you only need values on submit
  // ✅ Used by React Hook Form for performance
}`}</CodeBlock>
        <Callout type="tip">React Hook Form uses uncontrolled inputs internally for performance — but gives you a controlled-like API with validation. It's the best of both worlds for complex forms.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Form input management is entirely frontend. The controlled/uncontrolled distinction refers to who manages the value — React state or the DOM.' }}
          backend={{ note: 'Backend receives form data as HTTP request body after submission. It does not know or care whether the form was controlled or uncontrolled.' }}
          both={{ note: 'Frontend collects and validates the form data; backend processes, validates server-side, and persists it. Both layers should validate.' }}
          bestSide="both"
          bestPractice="Use controlled inputs for most cases — they make validation, resetting, and conditional logic easy. Always validate form data on both frontend (for UX) and backend (for security)."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/ControlledInputsExample.jsx">
          <ControlledInputsExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
