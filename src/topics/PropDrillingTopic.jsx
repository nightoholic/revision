import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function PropDrillingTopic({ onTopicSelect }) {
  return (
    <TopicPage id="prop-drilling" icon="⛏️" iconBg="rgba(78,201,148,0.12)"
      tag="Intermediate · Topic 7 of 20"
      title="Prop Drilling"
      description="Prop drilling is when props are passed through many layers of components just to reach a deeply nested child that actually needs them. It makes code harder to maintain and refactor."
      meta={['⏱ 8 min', '📄 Problem + solutions']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Problem</div>
        <CodeBlock language="JSX">{`// user prop drilled through 3 levels — middle components don't even use it
function App() {
  const [user] = useState({ name: 'Alice', role: 'admin' });
  return <Page user={user} />;
}

function Page({ user }) {       // doesn't use user, just passes it
  return <Sidebar user={user} />;
}

function Sidebar({ user }) {    // doesn't use user, just passes it
  return <UserBadge user={user} />;
}

function UserBadge({ user }) {  // finally uses user!
  return <span>{user.name}</span>;
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Solutions</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>Context API:</strong> Create a UserContext, provide it at the top, consume it directly in UserBadge. No drilling through Page/Sidebar.</div></div>
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>State manager (Zustand/Redux):</strong> UserBadge subscribes to the global store directly. Best for complex apps with many consumers.</div></div>
          <div className="key-point"><span className="key-point-icon">🏗️</span><div><strong>Component composition:</strong> Pass components as children/props instead of raw data — avoids drilling by restructuring the component hierarchy.</div></div>
        </div>
        <Callout type="tip">2–3 levels of prop passing is fine and often clearer than Context. Only reach for Context or a state manager when drilling genuinely hurts maintainability.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Prop drilling is a frontend React problem — it\'s about how data flows through the component tree.' }}
          backend={{ can: false, note: 'Backend services share data through function arguments, dependency injection, and databases — not component props.' }}
          both={{ can: false, note: 'This is a purely frontend React architecture concern.' }}
          bestSide="frontend"
          bestPractice="Start with prop drilling — it's explicit and easy to trace. When you reach 3+ levels, lift to Context. For truly global state shared across unrelated parts of the app, use Zustand. Context + useReducer is a solid middle ground without external dependencies."
        />
      </div>
    </TopicPage>
  );
}
