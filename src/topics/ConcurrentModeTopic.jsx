import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function ConcurrentModeTopic({ onTopicSelect }) {
  return (
    <TopicPage id="concurrent-mode" icon="⚡" iconBg="rgba(97,218,251,0.12)"
      tag="Experienced · Topic 10 of 20"
      title="Concurrent Mode (React 18+)"
      description="Concurrent Mode lets React prepare multiple versions of the UI simultaneously without blocking the main thread. It enables features like automatic batching, useTransition, and streaming SSR."
      meta={['⏱ 10 min', '📄 React 18 internals']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Key Concurrent Features</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>Automatic batching:</strong> React 18 batches all state updates (including in setTimeout, Promise callbacks) into a single re-render. React 17 only batched inside event handlers.</div></div>
          <div className="key-point"><span className="key-point-icon">🔀</span><div><strong>useTransition:</strong> Mark state updates as non-urgent so React can keep the UI responsive during expensive re-renders.</div></div>
          <div className="key-point"><span className="key-point-icon">⏳</span><div><strong>useDeferredValue:</strong> Defer a prop/value so expensive child renders happen after urgent renders complete.</div></div>
          <div className="key-point"><span className="key-point-icon">🌊</span><div><strong>Streaming SSR:</strong> Server sends HTML in chunks as Suspense boundaries resolve, improving Time to First Byte.</div></div>
        </div>
        <CodeBlock language="JSX">{`// Opt into concurrent rendering with createRoot (React 18+)
import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById('root'));
root.render(<App />);
// Legacy: ReactDOM.render(<App />, ...) — no concurrent features

// Automatic batching — React 18 batches these into ONE re-render
setTimeout(() => {
  setA(1);    // }
  setB(2);    // } → one re-render (React 17 would trigger two)
}, 1000);

// Opt out of batching for a specific update
import { flushSync } from 'react-dom';
flushSync(() => setA(1));  // forces immediate render
setB(2);                   // separate render`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Concurrent Mode is a React client-side rendering model. All concurrent features (useTransition, useDeferredValue) run in the browser.' }}
          backend={{ note: 'Streaming SSR is concurrent on the server — Next.js uses React\'s streaming APIs to send HTML progressively. This is a backend/SSR concern.' }}
          both={{ note: 'Concurrent features improve both: frontend responsiveness (useTransition) and server performance (streaming HTML). Next.js exposes both as a unified model.' }}
          bestSide="both"
          bestPractice="Ensure your app uses createRoot (React 18) to unlock concurrent features. Use useTransition for expensive UI updates. For SSR, use Next.js App Router which leverages React\'s streaming APIs automatically."
        />
      </div>
    </TopicPage>
  );
}
