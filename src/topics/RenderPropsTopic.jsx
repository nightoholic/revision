import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function RenderPropsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="render-props" icon="🎭" iconBg="rgba(176,124,255,0.12)"
      tag="Intermediate · Topic 14 of 20"
      title="Render Props"
      description="Render Props is a pattern where a component receives a function as a prop and calls it to determine what to render. It allows sharing stateful logic without HOCs or inheritance."
      meta={['⏱ 7 min', '📄 Pattern explanation']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">The Pattern</div>
        <CodeBlock language="JSX">{`// MouseTracker provides mouse position via a render prop
function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={e => setPos({ x: e.clientX, y: e.clientY })}>
      {render(pos)}  {/* call the function prop with data */}
    </div>
  );
}

// Usage — consumer decides what to render with that data
<MouseTracker render={({ x, y }) => (
  <p>Mouse: {x}, {y}</p>
)} />

// Alternative: 'children as function' pattern
<MouseTracker>
  {({ x, y }) => <p>Mouse: {x}, {y}</p>}
</MouseTracker>`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Render props are a frontend React pattern for sharing component logic. Libraries like React Router and Formik historically used this pattern.' }}
          backend={{ can: false, note: 'Backend code doesn\'t use React component patterns.' }}
          both={{ can: false, note: 'This is a purely frontend React pattern.' }}
          bestSide="frontend"
          bestPractice="Custom hooks have largely replaced render props in modern React — they're simpler and avoid the extra component nesting. Learn render props to understand older codebases and libraries, but write new shared logic as custom hooks."
        />
      </div>
    </TopicPage>
  );
}
