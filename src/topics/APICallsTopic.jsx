import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import APICallsExample from '../examples/APICallsExample';

export default function APICallsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="api-calls" icon="🔌" iconBg="rgba(255,107,107,0.12)"
      tag="Intermediate · Topic 11 of 20"
      title="API Calls in React"
      description="Fetching data from a backend API is one of the most common tasks in React. The standard approach uses useEffect with fetch or axios, but libraries like React Query provide a far more robust solution."
      meta={['⏱ 12 min', '💻 Live demo (real API)', '📁 examples/APICallsExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Standard Pattern</div>
        <CodeBlock language="JSX">{`function UserProfile({ userId }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;  // prevent race conditions
    setLoading(true);

    fetch(\`/api/users/\${userId}\`)
      .then(res => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then(data  => { if (!cancelled) setUser(data); })
      .catch(err  => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };  // cleanup
  }, [userId]);

  if (loading) return <Spinner />;
  if (error)   return <ErrorView message={error} />;
  return <UserCard user={user} />;
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">React Query — The Better Way</div>
        <CodeBlock language="JSX">{`// React Query handles loading, error, caching, refetching automatically
import { useQuery } from '@tanstack/react-query';

function UserProfile({ userId }) {
  const { data: user, isLoading, error } = useQuery({
    queryKey: ['user', userId],  // cache key
    queryFn: () => fetch(\`/api/users/\${userId}\`).then(r => r.json()),
  });

  if (isLoading) return <Spinner />;
  if (error)     return <ErrorView />;
  return <UserCard user={user} />;
}
// Benefits: automatic caching, background refetch, stale-while-revalidate,
// deduplication, optimistic updates, infinite queries...`}</CodeBlock>
        <Callout type="tip">React Query (TanStack Query) or SWR should be your default for data fetching. Raw useEffect is fine for learning but becomes painful at scale.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'The fetch call and state management happen on the frontend. React components request data and manage loading/error/data states.' }}
          backend={{ note: 'The backend exposes the API endpoints that the frontend calls. It handles authentication, database queries, validation, and returning JSON responses.' }}
          both={{ note: 'API calls are the bridge between frontend and backend. Frontend makes HTTP requests; backend processes and responds. Both layers have responsibilities.' }}
          bestSide="both"
          bestPractice="Frontend (React): use React Query or SWR to fetch and cache data. Backend: expose well-documented RESTful or GraphQL APIs with proper authentication, rate limiting, and error responses. Always validate data on both sides."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example — Real API</div>
        <DemoContainer title="examples/APICallsExample.jsx">
          <APICallsExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
