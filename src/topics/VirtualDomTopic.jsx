import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function VirtualDomTopic({ onTopicSelect }) {
  return (
    <TopicPage id="virtual-dom" icon="🌳" iconBg="rgba(78,201,148,0.12)"
      tag="Beginner · Topic 5 of 20"
      title="Virtual DOM"
      description="The Virtual DOM is React's in-memory representation of the real DOM. When state changes, React creates a new virtual tree, diffs it against the previous one, and applies only the minimum necessary changes to the real DOM."
      meta={['⏱ 8 min', '📄 Concept explanation']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">How It Works</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">1️⃣</span><div><strong>Render phase:</strong> State changes → React creates a new Virtual DOM tree entirely in JavaScript (cheap).</div></div>
          <div className="key-point"><span className="key-point-icon">2️⃣</span><div><strong>Diffing phase:</strong> React compares the new virtual tree against the previous one (the "reconciliation" algorithm).</div></div>
          <div className="key-point"><span className="key-point-icon">3️⃣</span><div><strong>Commit phase:</strong> Only the changed nodes are written to the real DOM (expensive operation minimized).</div></div>
        </div>
        <CodeBlock language="JSX">{`// When you call setState, React doesn't immediately touch the DOM
// It builds a new virtual tree:
const newVDOM = { type: 'div', children: [{ type: 'p', text: 'Hello' }] };

// Compares with old:
const oldVDOM = { type: 'div', children: [{ type: 'p', text: 'World' }] };

// Diff result: only the text node changed → update ONE text node in real DOM
// Instead of re-rendering the entire div`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Virtual DOM vs Real DOM</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🐢</span><div><strong>Real DOM operations are slow</strong> — querying, modifying, or re-rendering DOM nodes triggers browser layout and paint cycles.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>Virtual DOM is fast</strong> — it's just a JavaScript object tree. Diffing two JS objects is much faster than reading/writing to the real DOM.</div></div>
          <div className="key-point"><span className="key-point-icon">🎯</span><div><strong>Minimal updates</strong> — only the exact nodes that changed are updated in the real DOM, preventing unnecessary reflows and repaints.</div></div>
        </div>
        <Callout type="info">Modern frameworks like Svelte skip the Virtual DOM entirely by compiling to direct DOM updates at build time — sometimes faster for simple UIs but less flexible than React's model.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'The Virtual DOM is a browser-side React internals concept. It operates entirely in the JavaScript runtime in the user\'s browser.' }}
          backend={{ can: false, note: 'Backend servers don\'t have a DOM. With SSR (Next.js), React renders to an HTML string on the server — no Virtual DOM is needed.' }}
          both={{ note: 'In SSR, React generates HTML on the server (no VDOM needed), then hydrates on the client (VDOM takes over for updates).' }}
          bestSide="frontend"
          bestPractice="The Virtual DOM is an implementation detail you don't control directly. Focus on writing clean React code — the VDOM optimizes automatically. Help it by providing stable keys in lists and avoiding unnecessary re-renders with memoization."
        />
      </div>
    </TopicPage>
  );
}
