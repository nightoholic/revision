import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function ReconciliationTopic({ onTopicSelect }) {
  return (
    <TopicPage id="reconciliation" icon="🔬" iconBg="rgba(255,154,60,0.12)"
      tag="Experienced · Topic 1 of 20"
      title="React's Reconciliation Algorithm"
      description="Reconciliation is how React updates the DOM efficiently. When state changes, React creates a new virtual DOM tree and diffs it against the previous one using a heuristic O(n) algorithm."
      meta={['⏱ 10 min', '📄 Algorithm deep-dive']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Two Core Heuristics</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">1️⃣</span><div><strong>Different element types → full subtree rebuild.</strong> If a <em>div</em> becomes a <em>span</em>, React destroys the entire subtree and creates a new one from scratch.</div></div>
          <div className="key-point"><span className="key-point-icon">2️⃣</span><div><strong>Same type → update attributes.</strong> If the type stays the same, React only updates the changed props and recurses into children.</div></div>
          <div className="key-point"><span className="key-point-icon">3️⃣</span><div><strong>Keys for lists.</strong> Keys allow React to match list children across renders, enabling insertions and reorders without rebuilding everything.</div></div>
        </div>
        <CodeBlock language="JSX">{`// Type change → full rebuild (old component unmounts, new mounts)
// Before: <Button color="blue" />
// After:  <Link href="/" />    → Button destroyed, Link created

// Same type → prop update (component stays mounted)
// Before: <Button color="blue" />
// After:  <Button color="red" />  → just updates the color prop

// List reconciliation with keys
// Before: [A(key=1), B(key=2), C(key=3)]
// After:  [A(key=1), C(key=3), B(key=2)]
// React matches by key → reorders DOM nodes (no rebuild)`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Reconciliation is React\'s internal browser-side algorithm for efficient DOM updates. It\'s an implementation detail you influence through code structure and keys.' }}
          backend={{ can: false, note: 'Backend services don\'t reconcile DOM trees.' }}
          both={{ can: false, note: 'This is a React frontend internal.' }}
          bestSide="frontend"
          bestPractice="You can\'t call the reconciler directly, but you influence it: use stable keys in lists, avoid changing element types unnecessarily (conditional className is better than swapping element types), and use React.memo to prevent unnecessary reconciliation of subtrees."
        />
      </div>
    </TopicPage>
  );
}
