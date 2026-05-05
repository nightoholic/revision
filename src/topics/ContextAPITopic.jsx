import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import ContextAPIExample from '../examples/ContextAPIExample';

export default function ContextAPITopic({ onTopicSelect }) {
  return (
    <TopicPage id="context-api" icon="🌐" iconBg="rgba(176,124,255,0.12)"
      tag="Intermediate · Topic 3 of 20"
      title="Context API"
      description="The Context API creates a provider-consumer relationship that lets you share data through the component tree without manually passing props at every level — solving the 'prop drilling' problem."
      meta={['⏱ 10 min', '💻 Live demo', '📁 examples/ContextAPIExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Three Steps to Use Context</div>
        <CodeBlock language="JSX">{`// Step 1: Create the context
const ThemeContext = createContext('light'); // default value

// Step 2: Provide the value — wrap the tree that needs it
function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />  {/* any child can now consume this */}
    </ThemeContext.Provider>
  );
}

// Step 3: Consume the context anywhere in the tree
function DeepChild() {
  const { theme, setTheme } = useContext(ThemeContext);
  return <div className={theme}>Current theme: {theme}</div>;
}
// No props needed through Page → Section → DeepChild!`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">When to Use Context vs Alternatives</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">✅</span><div><strong>Good for: </strong>Theme, locale, authentication status, user preferences — data that changes infrequently and is consumed in many places.</div></div>
          <div className="key-point"><span className="key-point-icon">⚠️</span><div><strong>Bad for: </strong>High-frequency updates (e.g. mouse position, real-time counters) — every consumer re-renders when context value changes.</div></div>
          <div className="key-point"><span className="key-point-icon">🔄</span><div><strong>Alternative: </strong>For complex or high-frequency global state, use Zustand or Redux — they have optimized subscription models that don't cause unnecessary re-renders.</div></div>
        </div>
        <Callout type="warn">Context causes all consumers to re-render when value changes. Memoize the context value or split contexts by update frequency to avoid performance issues.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Context API is a frontend React mechanism for sharing data across the component tree without prop drilling.' }}
          backend={{ can: false, note: 'Backend services do not use React Context. They share data via databases, environment variables, and dependency injection.' }}
          both={{ note: 'Context often holds data from the backend (e.g. authenticated user from a JWT). The data comes from backend; context manages its availability on the frontend.' }}
          bestSide="frontend"
          bestPractice="Use Context for low-frequency global UI data (theme, auth, locale). Put your context providers high in the tree. For server state (data from APIs), use React Query instead — it handles caching and stale data automatically."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/ContextAPIExample.jsx">
          <ContextAPIExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
