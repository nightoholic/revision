import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function HocTopic({ onTopicSelect }) {
  return (
    <TopicPage id="hoc" icon="🏗️" iconBg="rgba(78,201,148,0.12)"
      tag="Intermediate · Topic 13 of 20"
      title="Higher-Order Components (HOCs)"
      description="A HOC is a function that takes a component and returns a new, enhanced component. It's a pattern for reusing cross-cutting logic like authentication checks, logging, or data fetching."
      meta={['⏱ 8 min', '📄 Pattern explanation']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Pattern</div>
        <CodeBlock language="JSX">{`// HOC signature: Component → Enhanced Component
function withAuth(WrappedComponent) {
  return function AuthGuard(props) {
    const { user } = useAuth();

    if (!user) return <Redirect to="/login" />;

    return <WrappedComponent {...props} user={user} />;
  };
}

// Usage — compose multiple HOCs
const ProtectedDashboard = withAuth(withLogger(Dashboard));

// ✅ HOC handles auth concern — Dashboard stays pure
function Dashboard({ user }) {
  return <div>Welcome, {user.name}!</div>;
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">HOCs vs Custom Hooks</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🪝</span><div><strong>Custom Hooks are preferred</strong> for sharing logic in modern React. They're simpler — no wrapper components, no "wrapper hell" in DevTools.</div></div>
          <div className="key-point"><span className="key-point-icon">🏗️</span><div><strong>HOCs are still useful</strong> when you need to wrap a third-party component you can't modify, or in class component codebases.</div></div>
          <div className="key-point"><span className="key-point-icon">⚠️</span><div><strong>Always pass through props</strong> with <em>{`{...props}`}</em> inside the HOC. Don't accidentally swallow props from the wrapped component.</div></div>
        </div>
        <Callout type="info">HOCs were the primary logic-sharing pattern before Hooks. Understanding them is important for reading older React code and libraries like Redux's connect().</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'HOCs are a frontend React component composition pattern.' }}
          backend={{ can: false, note: 'Backend has middleware patterns (Express middleware, decorators) that are conceptually similar but not React HOCs.' }}
          both={{ can: false, note: 'HOCs are a React frontend pattern.' }}
          bestSide="frontend"
          bestPractice="Prefer custom hooks over HOCs for new code — they achieve the same goal with less boilerplate and better DevTools visibility. Use HOCs when wrapping third-party components or maintaining legacy codebases."
        />
      </div>
    </TopicPage>
  );
}
