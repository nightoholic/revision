import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function FragmentTopic({ onTopicSelect }) {
  return (
    <TopicPage id="fragment" icon="🗂️" iconBg="rgba(176,124,255,0.12)"
      tag="Beginner · Topic 18 of 20"
      title="React.Fragment"
      description="React.Fragment (shorthand: <></>) lets you group multiple sibling elements without adding an extra DOM node. This keeps your HTML output clean and avoids unnecessary wrapper divs."
      meta={['⏱ 5 min', '📄 Concept']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Problem it Solves</div>
        <CodeBlock language="JSX">{`// ❌ Without Fragment — extra div added to DOM
function Row() {
  return (
    <div>          {/* meaningless wrapper */}
      <td>Name</td>
      <td>Age</td>
    </div>
    // This breaks table layout! <div> inside <tr> is invalid HTML
  );
}

// ✅ With Fragment — no extra DOM node
function Row() {
  return (
    <>
      <td>Name</td>
      <td>Age</td>
    </>
  );
}

// Full syntax (needed when you need a key prop)
function List({ items }) {
  return items.map(item => (
    <React.Fragment key={item.id}>
      <dt>{item.term}</dt>
      <dd>{item.desc}</dd>
    </React.Fragment>
  ));
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Fragments are a React JSX concern — they affect the component tree structure and final DOM output in the browser.' }}
          backend={{ can: false, note: 'Backend code doesn\'t deal with React component trees.' }}
          both={{ can: false, note: 'This is a purely frontend JSX pattern.' }}
          bestSide="frontend"
          bestPractice="Use the shorthand <></> by default. Use the full <React.Fragment key={id}> syntax when you need to add a key prop (e.g. mapping to fragment pairs like <dt>/<dd>). Avoid adding unnecessary wrapper <div>s — they pollute the DOM and can break semantic HTML."
        />
      </div>
    </TopicPage>
  );
}
