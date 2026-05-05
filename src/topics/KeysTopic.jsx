import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import KeysExample from '../examples/KeysExample';

export default function KeysTopic({ onTopicSelect }) {
  return (
    <TopicPage id="keys" icon="🔑" iconBg="rgba(255,154,60,0.12)"
      tag="Beginner · Topic 8 of 20"
      title="The Key Prop in Lists"
      description="The key prop gives each list item a stable, unique identity. React uses keys to efficiently track which items changed, were added, or were removed during re-renders — without them, React falls back to slow full-list reconciliation."
      meta={['⏱ 7 min', '💻 Live demo', '📁 examples/KeysExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Why Keys Matter</div>
        <CodeBlock language="JSX">{`// Without keys — React re-renders all items when list changes
// ❌ This forces destruction and recreation of every child component
users.map(u => <UserRow user={u} />)

// With index as key — fine for STATIC lists only
// ❌ Breaks when list is filtered/sorted/reordered
users.map((u, i) => <UserRow key={i} user={u} />)

// ✅ Use a STABLE UNIQUE ID — React can track each item precisely
users.map(u => <UserRow key={u.id} user={u} />)`}</CodeBlock>
        <Callout type="warn">Using array index as key causes bugs with state — checking a checkbox, then filtering the list, shows the checkbox on the wrong item because React matched by position, not identity.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Keys Must Be Unique Among Siblings</div>
        <CodeBlock language="JSX">{`// Keys only need to be unique within the same array — not globally
<ul>
  {categories.map(cat => (
    <li key={cat.id}>        {/* unique among categories */}
      {cat.items.map(item => (
        <span key={item.id}> {/* unique among items in THIS category */}
          {item.name}
        </span>
      ))}
    </li>
  ))}
</ul>`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'The key prop is a React-specific frontend concept. It\'s part of React\'s reconciliation process in the browser.' }}
          backend={{ can: false, note: 'Backend APIs typically provide IDs in their data — those IDs become the source for stable keys in the frontend.' }}
          both={{ note: 'Backend provides stable entity IDs (UUID, integer ID). Frontend uses those IDs as keys. Good API design includes IDs on every entity.' }}
          bestSide="both"
          bestPractice="Always use stable IDs from your backend API as key props. Never use Math.random() (re-creates components) or index (breaks with reordering). If your backend data doesn't have IDs, that's a backend design issue to fix."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example — Notice Checkbox State</div>
        <DemoContainer title="examples/KeysExample.jsx">
          <KeysExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
