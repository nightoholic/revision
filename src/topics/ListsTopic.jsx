import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import ListsExample from '../examples/ListsExample';

export default function ListsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="lists" icon="📋" iconBg="rgba(78,201,148,0.12)"
      tag="Beginner · Topic 17 of 20"
      title="Rendering Lists"
      description="In React, arrays of data are rendered into JSX using Array.map(). Each rendered item must have a unique key prop so React can efficiently track changes in the list."
      meta={['⏱ 7 min', '💻 Live demo', '📁 examples/ListsExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Basic List Pattern</div>
        <CodeBlock language="JSX">{`const users = [
  { id: 1, name: 'Alice', role: 'admin' },
  { id: 2, name: 'Bob',   role: 'user' },
];

function UserList() {
  return (
    <ul>
      {users.map(user => (
        // key MUST be unique and stable — use an ID, never array index
        <li key={user.id}>
          {user.name} — {user.role}
        </li>
      ))}
    </ul>
  );
}

// ✅ Use stable IDs as keys
users.map(u => <Item key={u.id} />)

// ⚠️  Index as key — OK only for static lists that never reorder/filter
users.map((u, i) => <Item key={i} />)

// ❌ Random keys — re-creates component on every render (kills state)
users.map(u => <Item key={Math.random()} />)`}</CodeBlock>
        <Callout type="warn">Using array index as key causes bugs when the list is filtered, sorted, or items are inserted/removed — React can't distinguish moved items from changed items.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'List rendering with .map() is a frontend React pattern. The array comes from state or props, and each item is rendered as a JSX element.' }}
          backend={{ note: 'Backends generate lists too — e.g. returning an array of user objects from a REST API or database query. The data is backend; the rendering is frontend.' }}
          both={{ note: 'Backend provides the data array via API; frontend maps it to JSX elements and displays them.' }}
          bestSide="both"
          bestPractice="Backend generates and paginates the data. Frontend fetches it and renders with .map(). For large datasets, implement pagination or infinite scroll — never fetch thousands of items at once."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/ListsExample.jsx">
          <ListsExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
