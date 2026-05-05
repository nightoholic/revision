import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function CompositionTopic({ onTopicSelect }) {
  return (
    <TopicPage id="composition" icon="🔗" iconBg="rgba(97,218,251,0.12)"
      tag="Experienced · Topic 16 of 20"
      title="Composition vs Inheritance"
      description="React favors composition over inheritance. Instead of extending class hierarchies, build complex UIs from small, composable components that receive children, render props, or slot components."
      meta={['⏱ 8 min', '📄 Design philosophy']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Composition Patterns</div>
        <CodeBlock language="JSX">{`// 1. Children prop — most common composition
function Card({ children, className }) {
  return <div className={\`card \${className}\`}>{children}</div>;
}
<Card className="featured"><UserProfile /> <Stats /></Card>

// 2. Slot pattern — named children
function Layout({ sidebar, main }) {
  return (
    <div className="layout">
      <aside>{sidebar}</aside>
      <main>{main}</main>
    </div>
  );
}
<Layout sidebar={<Navigation />} main={<ArticleList />} />

// 3. Compound components — shared implicit state
function Select({ children, onChange }) {
  const [value, setValue] = useState('');
  return (
    <SelectContext.Provider value={{ value, onChange: val => { setValue(val); onChange(val); }}}>
      {children}
    </SelectContext.Provider>
  );
}
Select.Option = function Option({ value, children }) { ... }

// Usage reads naturally
<Select onChange={setLang}>
  <Select.Option value="js">JavaScript</Select.Option>
  <Select.Option value="ts">TypeScript</Select.Option>
</Select>`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Composition is the primary React design pattern for building UIs from reusable pieces.' }}
          backend={{ note: 'Backend uses similar patterns — middleware composition in Express, service composition in microservices, function composition in FP.' }}
          both={{ can: false, note: 'Composition is universal but React\'s component composition is specific to the frontend.' }}
          bestSide="frontend"
          bestPractice="Prefer composition over inheritance for component reuse. Use children and slots for flexible layouts. Use compound components (like Radix UI) for complex interactive widgets. Never extend React.Component for logic sharing — use custom hooks instead."
        />
      </div>
    </TopicPage>
  );
}
