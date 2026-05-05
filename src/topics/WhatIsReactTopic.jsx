import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import DemoContainer from '../components/DemoContainer';
import WhereUsed from '../components/WhereUsed';
import WhatIsReact from '../examples/WhatIsReact';

export default function WhatIsReactTopic({ onTopicSelect }) {
  return (
    <TopicPage
      id="what-is-react"
      icon="⚛️"
      iconBg="rgba(97,218,251,0.12)"
      tag="Beginner · Topic 1 of 20"
      title="What is React?"
      description="React is a JavaScript library built by Meta for building user interfaces. It introduced a component-based model, declarative rendering, and the Virtual DOM — fundamentally changing how frontend development works."
      meta={['⏱ 8 min read', '💻 Live demo', '📁 examples/WhatIsReact.jsx']}
      onTopicSelect={onTopicSelect}
    >
      <div className="section">
        <div className="section-title">Core Philosophy</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🧩</span><div><strong>Component-based:</strong> Break UI into small, reusable pieces. Each component manages its own logic and rendering.</div></div>
          <div className="key-point"><span className="key-point-icon">📢</span><div><strong>Declarative:</strong> You describe <em>what</em> the UI should look like for a given state — React figures out <em>how</em> to update the DOM.</div></div>
          <div className="key-point"><span className="key-point-icon">⬇️</span><div><strong>Unidirectional data flow:</strong> Data flows from parent to child via props. This makes state changes predictable and easy to trace.</div></div>
          <div className="key-point"><span className="key-point-icon">🌳</span><div><strong>Virtual DOM:</strong> React maintains an in-memory copy of the DOM and only applies the minimum changes needed — making updates very fast.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">React is a Library, Not a Framework</div>
        <div className="explanation-card">
          <p>React only handles the <strong>view layer</strong> (the "V" in MVC). You choose your own router (React Router), state manager (Redux, Zustand), and data-fetching solution (React Query, SWR). This flexibility is a feature — but requires architectural decisions.</p>
          <p>Frameworks built on React (like <strong>Next.js</strong>) add routing, SSR, and conventions on top of it.</p>
        </div>
        <CodeBlock filename="examples/WhatIsReact.jsx" language="JSX">{`// Declarative: describe WHAT, not HOW
function LikeButton() {
  const [liked, setLiked] = useState(false);

  // React handles the DOM update — you just describe the desired state
  return <button onClick={() => setLiked(l => !l)}>
    {liked ? '❤️ Liked' : '🤍 Like'}
  </button>;
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'React runs entirely in the browser. All components, rendering, and state management happen on the client side.' }}
          backend={{ can: false, note: 'React itself does not run on the backend. However, React can be rendered server-side via frameworks like Next.js using Node.js.' }}
          both={{ note: 'With Next.js or Remix, React components can run on both server (for HTML generation) and client (for interactivity).' }}
          bestSide="frontend"
          bestPractice="React is fundamentally a frontend library. Use it purely client-side for SPAs, or pair it with Next.js to get server-side rendering benefits while keeping React as the UI layer."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/WhatIsReact.jsx">
          <WhatIsReact />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
