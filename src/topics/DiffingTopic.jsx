import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function DiffingTopic({ onTopicSelect }) {
  return (
    <TopicPage id="diffing" icon="🔎" iconBg="rgba(255,107,107,0.12)"
      tag="Experienced · Topic 15 of 20"
      title="The Diffing Algorithm"
      description="React's diffing algorithm compares old and new virtual DOM trees in O(n) time using two key heuristics. Understanding it helps you write code that minimizes expensive re-renders."
      meta={['⏱ 8 min', '📄 Algorithm deep-dive']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">The Two Heuristics</div>
        <CodeBlock language="JSX">{`// Heuristic 1: Different element type → full subtree rebuild
// Before:
<div>
  <Counter />
</div>

// After (type changed from div to section):
<section>     {/* new type! → Counter unmounts, new Counter mounts */}
  <Counter />
</section>

// Heuristic 2: Same type → update attributes, recurse into children
// Before: <Button color="blue" label="Save" />
// After:  <Button color="red"  label="Save" />
// → only the 'color' prop is updated, Button stays mounted`}</CodeBlock>
        <CodeBlock language="JSX">{`// List diffing — keys enable O(n) list reconciliation
// Before: [A(1), B(2), C(3)]
// After:  [A(1), C(3), B(2)]  ← B and C swapped

// Without keys: React compares by position
// Position 2: B→C (update), Position 3: C→B (update) — 2 operations

// With keys: React matches by key identity
// key=2 (B) moved from position 2 to 3 — 1 DOM move operation`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'The diffing algorithm runs client-side in React\'s reconciler to compute minimal DOM updates.' }}
          backend={{ can: false, note: 'Backend has no DOM diffing.' }}
          both={{ can: false, note: 'This is an internal React frontend optimization.' }}
          bestSide="frontend"
          bestPractice="Help the diffing algorithm by: (1) using stable keys in lists, (2) keeping component types stable (don't render Button in one branch and Link in another for the same logical element), (3) using React.memo to short-circuit subtree diffing when props haven't changed."
        />
      </div>
    </TopicPage>
  );
}
