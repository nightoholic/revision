import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function SuspenseTopic({ onTopicSelect }) {
  return (
    <TopicPage id="suspense" icon="⏳" iconBg="rgba(97,218,251,0.12)"
      tag="Intermediate · Topic 18 of 20"
      title="Suspense"
      description="Suspense lets you declaratively show a fallback UI while waiting for something to load — lazy components, data, or images. In React 18+, it integrates with concurrent features and SSR streaming."
      meta={['⏱ 8 min', '📄 Suspense API']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Two Main Uses</div>
        <CodeBlock language="JSX">{`// 1. With React.lazy — code splitting
const HeavyPage = lazy(() => import('./HeavyPage'));

<Suspense fallback={<Spinner />}>
  <HeavyPage />
</Suspense>

// 2. With data fetching (React 18+ / React Query / Next.js)
// React Query's useSuspenseQuery integrates with Suspense
function UserProfile({ id }) {
  const { data } = useSuspenseQuery({ // throws promise if loading
    queryKey: ['user', id],
    queryFn: () => fetchUser(id),
  });
  return <div>{data.name}</div>; // always has data here
}

// Parent wraps with Suspense — no loading state needed in child!
<Suspense fallback={<ProfileSkeleton />}>
  <UserProfile id={1} />
</Suspense>`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Suspense is a React frontend feature for declarative loading states. It eliminates manual isLoading state in components.' }}
          backend={{ note: 'In Next.js, Suspense integrates with streaming SSR — the server streams HTML chunks as they\'re ready instead of waiting for everything. This is a backend optimization.' }}
          both={{ note: 'Next.js\'s React Server Components + Suspense enable streaming — the server sends progressive HTML while components await data, improving perceived performance.' }}
          bestSide="both"
          bestPractice="Use Suspense with React.lazy for all lazy-loaded routes. For data fetching, use React Query's useSuspenseQuery or Next.js Server Components — they integrate Suspense natively. Provide meaningful skeleton UIs as fallbacks, not just spinners."
        />
      </div>
    </TopicPage>
  );
}
