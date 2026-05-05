import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import DemoContainer from '../components/DemoContainer';
import WhereUsed from '../components/WhereUsed';
import ComponentsExample from '../examples/ComponentsExample';

export default function ComponentsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="components" icon="🧩" iconBg="rgba(176,124,255,0.12)"
      tag="Beginner · Topic 3 of 20"
      title="Components — Building Blocks of React"
      description="Components are independent, reusable pieces of UI. Every React application is a tree of components, each responsible for a part of the screen."
      meta={['⏱ 8 min', '💻 Live demo', '📁 examples/ComponentsExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Anatomy of a Component</div>
        <CodeBlock filename="examples/ComponentsExample.jsx" language="JSX">{`// A component is just a JavaScript function that returns JSX
function Greeting({ name }) {       // props destructured from first argument
  return <h1>Hello, {name}!</h1>;  // JSX — describes the UI
}

// Usage — looks like an HTML element
<Greeting name="Bucky" />

// Components can be composed inside other components
function App() {
  return (
    <div>
      <Greeting name="Alice" />
      <Greeting name="Bob" />
    </div>
  );
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Rules of Components</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">1️⃣</span><div><strong>Name must be capitalized.</strong> <em>MyButton</em> is a component; <em>myButton</em> would be treated as an HTML tag.</div></div>
          <div className="key-point"><span className="key-point-icon">2️⃣</span><div><strong>Must return JSX (or null).</strong> If a component returns nothing, return <em>null</em> explicitly.</div></div>
          <div className="key-point"><span className="key-point-icon">3️⃣</span><div><strong>Pure function behavior.</strong> Given the same props, a component should always return the same JSX. Don't mutate props or side-effect during render.</div></div>
          <div className="key-point"><span className="key-point-icon">4️⃣</span><div><strong>One component per file</strong> is a common convention for large projects, improving discoverability.</div></div>
        </div>
        <Callout type="tip">Components are reusable by design. The same <em>ProductCard</em> component below is rendered 3 times with different props — no duplicate code.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Components are a purely frontend concept. They define pieces of the UI rendered in the browser.' }}
          backend={{ can: false, note: 'Traditional backend code (Node, Python) does not use React components. However, with SSR (Next.js), components are rendered to HTML strings on the server.' }}
          both={{ note: 'With Next.js Server Components, some components execute server-side (for data access) while others are client-side (for interactivity).' }}
          bestSide="frontend"
          bestPractice="Components live in the frontend. Keep them focused on presentation. Move data-fetching and business logic to custom hooks, server actions, or API layers."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/ComponentsExample.jsx">
          <ComponentsExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
