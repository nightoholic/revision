import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import DemoContainer from '../components/DemoContainer';
import WhereUsed from '../components/WhereUsed';
import UseTransitionExample from '../examples/UseTransitionExample';

export default function UseDeferredValueTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-deferred-value" icon="⏳" iconBg="rgba(176,124,255,0.12)"
      tag="Experienced · Topic 12 of 20"
      title="useDeferredValue"
      description="useDeferredValue accepts a value and returns a deferred copy that 'lags behind'. React renders with the old value first, then re-renders in the background with the new value — deferring expensive child updates."
      meta={['⏱ 7 min', '📄 Deferred rendering']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">useDeferredValue vs useTransition</div>
        <CodeBlock language="JSX">{`// useDeferredValue — when you receive a value you don't control the setter of
function SearchResults({ query }) {
  // 'query' comes from a parent — we can't wrap its setter in startTransition
  const deferredQuery = useDeferredValue(query);

  // This component renders twice:
  // 1. With old deferredQuery (immediate — shows stale results)
  // 2. With new deferredQuery (in background — shows fresh results)
  return <HeavyList query={deferredQuery} />;
}

// useTransition — when you OWN the state setter
function SearchBox() {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  return <input onChange={e =>
    startTransition(() => setQuery(e.target.value))
  } />;
}

// Both achieve similar results — choose based on where the state lives`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'useDeferredValue is a React 18 frontend hook for deferring expensive renders without blocking the UI.' }}
          backend={{ can: false, note: 'No backend equivalent.' }}
          both={{ can: false, note: 'This is purely a frontend React performance hook.' }}
          bestSide="frontend"
          bestPractice="Use useDeferredValue when you receive a fast-changing value as a prop and need to defer expensive child renders. Use useTransition when you own the setter. Both make the UI responsive during heavy rendering."
        />
      </div>
    </TopicPage>
  );
}
