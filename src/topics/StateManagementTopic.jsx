import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function StateManagementTopic({ onTopicSelect }) {
  return (
    <TopicPage id="state-management" icon="🗂️" iconBg="rgba(97,218,251,0.12)"
      tag="Experienced · Topic 4 of 20"
      title="State Management Strategies"
      description="As React apps grow, managing state across many components becomes complex. The ecosystem offers several solutions: Context, Redux, Zustand, Recoil, and React Query — each suited to different needs."
      meta={['⏱ 12 min', '📄 Library comparison']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Choosing the Right Tool</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>Context API:</strong> Built-in, no deps. Best for low-frequency global data (theme, auth, locale). Avoid for high-frequency updates — causes broad re-renders.</div></div>
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>Redux Toolkit:</strong> Industry standard for complex apps with many devs. DevTools, time-travel debugging, middleware (Thunk/Saga). Opinionated but powerful.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>Zustand:</strong> Minimal, zero-boilerplate, fast. Just a hook. Works without providers. Best for most apps that need more than Context. Highly recommended.</div></div>
          <div className="key-point"><span className="key-point-icon">🔬</span><div><strong>Recoil/Jotai:</strong> Atomic state — fine-grained subscriptions. Only components that use specific atoms re-render. Great for complex interdependent derived state.</div></div>
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>React Query / SWR:</strong> Not a state manager — a <em>server state</em> manager. Handles fetching, caching, background refetch, optimistic updates. Replace most data-fetching useEffect code.</div></div>
        </div>
        <CodeBlock language="JSX">{`// Zustand — minimal store definition
import { create } from 'zustand';

const useCartStore = create((set) => ({
  items: [],
  add:   (item) => set(s => ({ items: [...s.items, item] })),
  clear: ()     => set({ items: [] }),
}));

// Usage — anywhere in the tree, no Provider needed
function Cart() {
  const { items, clear } = useCartStore();
  return <div>{items.length} items <button onClick={clear}>Clear</button></div>;
}`}</CodeBlock>
        <Callout type="tip">Separate concerns: Zustand/Redux for UI/client state; React Query for server state. Don't store API responses in Redux — React Query does it better with automatic cache invalidation.</Callout>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'State management libraries are frontend tools managing data in the browser. Redux, Zustand, and Recoil all run client-side.' }}
          backend={{ note: 'Backend manages state through databases, sessions, and Redis. These are the persistent counterparts to frontend state stores.' }}
          both={{ note: 'Frontend state often mirrors backend data (a Zustand store might hold the logged-in user from a backend JWT). React Query bridges this: it caches backend data locally.' }}
          bestSide="both"
          bestPractice="Backend owns persistent/authoritative data. Frontend mirrors only what\'s needed for the current session. Use React Query for server state and Zustand for client-only UI state. Avoid treating your frontend store as the source of truth — the database is."
        />
      </div>
    </TopicPage>
  );
}
