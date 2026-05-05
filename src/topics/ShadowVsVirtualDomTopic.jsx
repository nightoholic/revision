import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function ShadowVsVirtualDomTopic({ onTopicSelect }) {
  return (
    <TopicPage id="shadow-vs-virtual-dom" icon="👥" iconBg="rgba(255,154,60,0.12)"
      tag="Intermediate · Topic 15 of 20"
      title="Shadow DOM vs Virtual DOM"
      description="These sound similar but are completely unrelated technologies. The Virtual DOM is React's performance optimization; the Shadow DOM is a native browser feature for Web Components encapsulation."
      meta={['⏱ 6 min', '📄 Concept clarification']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Key Differences</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🌳</span><div><strong>Virtual DOM:</strong> React's in-memory JavaScript representation of the DOM, used for diffing to minimize real DOM updates. A React-specific optimization technique.</div></div>
          <div className="key-point"><span className="key-point-icon">🌑</span><div><strong>Shadow DOM:</strong> A browser-native API for encapsulating CSS and markup in Web Components. Styles inside a shadow root don't leak out; outside styles don't leak in.</div></div>
          <div className="key-point"><span className="key-point-icon">🔑</span><div><strong>The key difference:</strong> Virtual DOM is temporary (exists only in JS memory for diffing). Shadow DOM is real (exists in the browser's actual DOM tree as an encapsulated subtree).</div></div>
        </div>
        <CodeBlock language="JSX">{`// Shadow DOM — native browser API (Web Components)
class MyElement extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = '<style>p { color: red }</style><p>Encapsulated!</p>';
    // This red color won't affect any <p> outside the shadow root
  }
}

// Virtual DOM — React's internal optimization (not directly used by you)
// React creates this JavaScript object internally:
{ type: 'div', props: { className: 'box' }, children: [...] }
// Diffs against previous tree → applies minimum DOM changes`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Both concepts are browser/frontend technologies. Virtual DOM is React-specific; Shadow DOM is a browser standard for Web Components.' }}
          backend={{ can: false, note: 'Neither technology exists on the backend.' }}
          both={{ can: false, note: 'These are browser-side technologies only.' }}
          bestSide="frontend"
          bestPractice="React and Shadow DOM can coexist — you can use Web Components inside React. React 19 improved Web Components interoperability. Most React projects don't need Shadow DOM directly."
        />
      </div>
    </TopicPage>
  );
}
