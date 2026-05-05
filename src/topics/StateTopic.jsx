import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function StateTopic({ onTopicSelect }) {
  return (
    <TopicPage id="state" icon="🔄" iconBg="rgba(245,200,66,0.12)"
      tag="Beginner · Topic 6 of 20"
      title="State in React"
      description="State is local data that belongs to a component. When state changes, React automatically re-renders the component to reflect the new data. It's the core mechanism that makes React UIs interactive and dynamic."
      meta={['⏱ 7 min', '📄 Concept (see useState for code)']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">What is State?</div>
        <div className="explanation-card">
          <p>State is data that can change over time and that affects what is rendered. Unlike a regular JavaScript variable (which React doesn't track), state is managed by React — when it changes, React knows to re-render the component.</p>
          <p>Think of state as a component's <strong>memory</strong>. A counter remembers its count, a form remembers input values, a dropdown remembers whether it's open.</p>
        </div>
        <CodeBlock language="JSX">{`// Regular variable — React doesn't track this, no re-render
let count = 0;
count++;  // UI doesn't update!

// State — React tracks this, triggers re-render on change
const [count, setCount] = useState(0);
setCount(count + 1);  // React re-renders with new value`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Rules of State</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">📍</span><div><strong>Local by default.</strong> Each component instance has its own independent state. Two counters don't share their count.</div></div>
          <div className="key-point"><span className="key-point-icon">🚫</span><div><strong>Never mutate state directly.</strong> Always use the setter function returned by useState. Mutations don't trigger re-renders.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>Updates are batched.</strong> React batches multiple setState calls in event handlers into a single re-render (React 18 batches async too).</div></div>
          <div className="key-point"><span className="key-point-icon">📤</span><div><strong>Lift state up</strong> when sibling components need the same data. Move state to their closest common ancestor.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'React state is a purely frontend concept. It manages the dynamic, interactive data of your UI components in the browser.' }}
          backend={{ note: 'Backends have their own state management — databases, sessions, server-side caches. "State" there means persistent application data, not UI state.' }}
          both={{ note: 'Frontend UI state (open/closed dropdowns, form values) is purely frontend. Application data state (user list, product catalog) bridges both — backend stores it, frontend mirrors it in component state.' }}
          bestSide="both"
          bestPractice="Split concerns: use React state for UI/ephemeral state (loading flags, form inputs, open/closed). Use React Query or a state manager for server state (data fetched from APIs). Keep backend as the single source of truth for persistent data."
        />
      </div>
    </TopicPage>
  );
}
