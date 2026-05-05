import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import RaceConditionsExample from '../examples/RaceConditionsExample';

export default function RaceConditionsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="race-conditions" icon="🏁" iconBg="rgba(245,200,66,0.12)"
      tag="Experienced · Topic 8 of 20"
      title="Race Conditions in useEffect"
      description="A race condition occurs when multiple async operations (e.g. search requests) are in flight simultaneously and an older one resolves after a newer one — overwriting fresh data with stale data."
      meta={['⏱ 10 min', '💻 Live demo', '📁 examples/RaceConditionsExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Problem</div>
        <CodeBlock language="JSX">{`// ❌ RACE CONDITION — fast typing triggers multiple requests
// If request 2 resolves BEFORE request 1, request 1 will overwrite fresh data

function SearchResults({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetch(\`/api/search?q=\${query}\`)
      .then(r => r.json())
      .then(data => setResults(data));  // which response wins? unpredictable!
  }, [query]);
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">The Fix — Cleanup Flag</div>
        <CodeBlock language="JSX">{`// ✅ CORRECT — cleanup flag prevents stale updates
function SearchResults({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    let cancelled = false;  // flag is local to this effect run

    fetch(\`/api/search?q=\${query}\`)
      .then(r => r.json())
      .then(data => {
        if (!cancelled) setResults(data);  // only update if still relevant
      });

    return () => { cancelled = true; };  // runs before next effect / unmount
  }, [query]);
}

// Alternative: AbortController (cancels the actual HTTP request)
useEffect(() => {
  const controller = new AbortController();

  fetch(\`/api/search?q=\${query}\`, { signal: controller.signal })
    .then(r => r.json())
    .then(data => setResults(data))
    .catch(err => { if (err.name !== 'AbortError') setError(err); });

  return () => controller.abort();
}, [query]);`}</CodeBlock>
        <Callout type="tip">React Query and SWR handle this automatically. This is one more reason to prefer them over raw useEffect for data fetching.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Race conditions in useEffect are a frontend problem — multiple async requests racing to update the same state variable.' }}
          backend={{ note: 'Backend also has race conditions in concurrent database writes. Solutions include database transactions, optimistic locking, and idempotency keys.' }}
          both={{ note: 'Both frontend and backend can have race conditions, but they require different solutions. The cleanup flag pattern is frontend-specific.' }}
          bestSide="both"
          bestPractice="Frontend: always use the cleanup flag or AbortController in useEffect data fetching, or switch to React Query which handles this automatically. Backend: use database transactions and idempotency keys to handle concurrent requests safely."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example — Type Fast to See the Difference</div>
        <DemoContainer title="examples/RaceConditionsExample.jsx">
          <RaceConditionsExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
