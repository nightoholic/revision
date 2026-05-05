import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function ReactFiberTopic({ onTopicSelect }) {
  return (
    <TopicPage id="react-fiber" icon="🧵" iconBg="rgba(245,200,66,0.12)"
      tag="Experienced · Topic 2 of 20"
      title="React Fiber"
      description="Fiber is React's internal reconciliation engine (rewritten in React 16). It represents work as a linked list of 'fiber' nodes that can be paused, prioritized, and resumed — enabling Concurrent Mode."
      meta={['⏱ 10 min', '📄 Internals']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">What Fiber Changed</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🌳</span><div><strong>Before Fiber (Stack Reconciler):</strong> Reconciliation was synchronous and recursive. Once started, it couldn't be interrupted — long trees froze the UI (janky animations, dropped frames).</div></div>
          <div className="key-point"><span className="key-point-icon">🧵</span><div><strong>Fiber Reconciler:</strong> Work is split into units (fiber nodes). React processes one unit at a time, yielding control to the browser between units. This enables pausing, aborting, and restarting work.</div></div>
          <div className="key-point"><span className="key-point-icon">🎯</span><div><strong>Priority scheduling:</strong> Fiber assigns priorities to work — user interactions (high priority) preempt background work (low priority) like rendering large lists.</div></div>
        </div>
        <CodeBlock language="JSX">{`// Each component instance has a fiber node internally:
{
  type: MyComponent,       // component function or DOM element type
  pendingProps: { ... },   // props for this render
  memoizedState: { ... },  // hooks linked list (useState, useEffect, ...)
  alternate: fiberNode,    // previous fiber (for diffing)
  child: fiberNode,        // first child
  sibling: fiberNode,      // next sibling
  return: fiberNode,       // parent
}
// This linked-list structure enables pausing/resuming unlike a call stack`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Fiber is React\'s internal browser-side rendering engine. It powers everything you see in React — it\'s an implementation detail, not a public API.' }}
          backend={{ can: false, note: 'Backend React rendering (SSR) uses a different code path (ReactDOMServer) — no Fiber scheduling is needed there.' }}
          both={{ can: false, note: 'Fiber is a client-side React internal.' }}
          bestSide="frontend"
          bestPractice="You don\'t interact with Fiber directly, but understanding it explains why: hooks must be called in order (linked list), keys matter in lists (fiber identity), and features like useTransition work (priority scheduling). This knowledge helps you make better architectural decisions."
        />
      </div>
    </TopicPage>
  );
}
