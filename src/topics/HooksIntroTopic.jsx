import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function HooksIntroTopic({ onTopicSelect }) {
  return (
    <TopicPage id="hooks-intro" icon="🪝" iconBg="rgba(97,218,251,0.12)"
      tag="Beginner · Topic 11 of 20"
      title="What are Hooks?"
      description="Hooks are special functions (introduced in React 16.8) that let you use state and other React features inside functional components. They were created to eliminate the need for class components."
      meta={['⏱ 6 min', '📄 Introduction']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Built-in Hooks Overview</div>
        <CodeBlock language="JSX">{`// State Hooks
useState        // local state
useReducer      // complex state with actions

// Context Hooks
useContext      // read context value

// Ref Hooks
useRef          // DOM access & mutable values

// Effect Hooks
useEffect       // side effects after render
useLayoutEffect // side effects before paint

// Performance Hooks (React 18+)
useMemo         // cache expensive values
useCallback     // cache function references
useTransition   // mark updates as non-urgent
useDeferredValue // defer re-rendering expensive children

// React 19+
useActionState  // form actions
useOptimistic   // optimistic UI updates`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Two Rules of Hooks</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">1️⃣</span><div><strong>Only call at top level.</strong> Never inside loops, conditions, or nested functions. React relies on call order being stable across renders.</div></div>
          <div className="key-point"><span className="key-point-icon">2️⃣</span><div><strong>Only call from React functions.</strong> Only use hooks in functional components or custom hooks — never in plain JS functions or class components.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Hooks are a React-specific frontend concept. They only work inside React functional components running in the browser (or during SSR).' }}
          backend={{ can: false, note: 'Backend Node.js or other server code does not use React hooks.' }}
          both={{ can: false, note: 'Hooks are frontend-only. Even when using Next.js server components, hooks only work in client components (marked with "use client").' }}
          bestSide="frontend"
          bestPractice="Hooks are the foundation of modern React development. Learn useState and useEffect first — they cover 80% of use cases. Then learn useRef, useContext, and useMemo. Build custom hooks to share logic across components."
        />
      </div>
    </TopicPage>
  );
}
