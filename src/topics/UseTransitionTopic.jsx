import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import UseTransitionExample from '../examples/UseTransitionExample';

export default function UseTransitionTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-transition" icon="🔀" iconBg="rgba(78,201,148,0.12)"
      tag="Experienced · Topic 11 of 20"
      title="useTransition"
      description="useTransition marks state updates as non-urgent, allowing React to keep the UI responsive while rendering the expensive update in the background. It's part of React 18's Concurrent Mode."
      meta={['⏱ 8 min', '💻 Live demo', '📁 examples/UseTransitionExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The API</div>
        <CodeBlock language="JSX">{`const [isPending, startTransition] = useTransition();

function handleSearch(query) {
  setQuery(query);              // URGENT: update the input immediately
  startTransition(() => {
    setResults(filter(query));  // NON-URGENT: can be deferred
  });
}

// isPending is true while React is processing the transition
{isPending && <LoadingIndicator />}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">useTransition vs useDeferredValue</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🔀</span><div><strong>useTransition:</strong> You control which setState calls are non-urgent by wrapping them in startTransition. Best when you own the state setter.</div></div>
          <div className="key-point"><span className="key-point-icon">⏳</span><div><strong>useDeferredValue:</strong> You defer a prop or value you receive (don't own the setter). Best for deferring expensive child re-renders based on a changing input.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>Both are React 18+ features</strong> that work with Concurrent Mode. They have no effect in React 17 and below.</div></div>
        </div>
        <Callout type="info">React can interrupt a non-urgent render if a more urgent update comes in (like a new keypress). The old render is discarded and React starts fresh with the latest value.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'useTransition is a React 18 frontend hook for keeping the UI responsive during expensive rendering — filtering lists, navigating pages, complex UI transitions.' }}
          backend={{ can: false, note: 'Backend services process requests synchronously per request. They have no concept of urgent vs non-urgent renders.' }}
          both={{ can: false, note: 'This is a purely frontend React performance hook.' }}
          bestSide="frontend"
          bestPractice="Use useTransition for expensive state updates that would block the UI — large list filtering, route transitions, search results. Don't use it for network requests (use loading states for that). Pair with React Query for server state."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example — Filter 5000 Items</div>
        <DemoContainer title="examples/UseTransitionExample.jsx">
          <UseTransitionExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
