import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import ConditionalRenderingExample from '../examples/ConditionalRenderingExample';

export default function ConditionalRenderingTopic({ onTopicSelect }) {
  return (
    <TopicPage id="conditional-rendering" icon="🔀" iconBg="rgba(97,218,251,0.12)"
      tag="Beginner · Topic 16 of 20"
      title="Conditional Rendering"
      description="Conditional rendering means displaying different UI based on conditions — showing a loading spinner while data fetches, hiding a button when a form is invalid, or rendering admin controls only for admins."
      meta={['⏱ 7 min', '💻 Live demo', '📁 examples/ConditionalRenderingExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Four Common Patterns</div>
        <CodeBlock language="JSX">{`// 1. Ternary operator — choose between two options
{isLoggedIn ? <UserGreeting /> : <LoginPrompt />}

// 2. && short-circuit — render nothing or render something
{hasError && <ErrorMessage />}

// 3. if/else OUTSIDE of JSX (cleaner for complex conditions)
function StatusBanner({ status }) {
  if (status === 'loading') return <Spinner />;
  if (status === 'error')   return <ErrorView />;
  return <DataView />;
}

// 4. Object map — clean switch-like pattern
const VIEWS = {
  idle:    <IdleScreen />,
  loading: <Spinner />,
  success: <DataView />,
  error:   <ErrorView />,
};
function Page({ status }) {
  return VIEWS[status] ?? null;
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Common Pitfalls</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">⚠️</span><div><strong>0 renders as text.</strong> <em>{'{'}{0} && {'<'}X {'/>'}</em>{'}'} renders "0" in the DOM! Always use a boolean: <em>{'{'}{`count > 0`} && {'<'}X {'/>'}</em>{'}'}</div></div>
          <div className="key-point"><span className="key-point-icon">🧹</span><div><strong>null, undefined, false are safe.</strong> React renders nothing for these — perfect for conditional rendering without empty nodes.</div></div>
          <div className="key-point"><span className="key-point-icon">📖</span><div><strong>Readability matters.</strong> Deeply nested ternaries become unreadable. Prefer object maps or early returns for complex conditions.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Conditional rendering is a React-specific frontend pattern. It controls what UI elements appear in the browser based on state.' }}
          backend={{ note: 'Backends also have conditional logic — e.g. returning different API responses based on user role or query params. But this is server-side templating, not React.' }}
          both={{ note: 'Frontend conditional rendering often depends on backend data — show admin panel if user.role === "admin" (role comes from backend JWT).' }}
          bestSide="frontend"
          bestPractice="Conditional rendering is frontend code. The conditions may depend on data from the backend (user roles, feature flags), but the rendering decision happens in React components."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/ConditionalRenderingExample.jsx">
          <ConditionalRenderingExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
