import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import DemoContainer from '../components/DemoContainer';
import { getAdjacentTopics } from './topicsConfig';
import JSXBasics from '../examples/JSXBasics';

// ─── Code snippets (raw strings for display) ─────────────────────────────────

const snippet_whatIsJSX = `// Without JSX (what React actually runs)
React.createElement('h1', { className: 'title' }, 'Hello World')

// With JSX (what YOU write — much cleaner!)
<h1 className="title">Hello World</h1>`;

const snippet_rules = `// ✅ RULE 1 — Must have ONE root element
function Good() {
  return (
    <div>           {/* ← single root */}
      <h1>Title</h1>
      <p>Body</p>
    </div>
  );
}

// ❌ WRONG — two sibling root elements
function Bad() {
  return (
    <h1>Title</h1>   {/* ← TWO roots = error */}
    <p>Body</p>
  );
}

// ✅ Use a Fragment when you don't want an extra div
function WithFragment() {
  return (
    <>
      <h1>Title</h1>
      <p>Body</p>
    </>
  );
}`;

const snippet_expressions = `const user = { name: 'Bucky', score: 42 };
const items = ['React', 'Vue', 'Svelte'];

function Card() {
  return (
    <div>
      {/* String interpolation */}
      <h2>Hello, {user.name}!</h2>

      {/* Arithmetic */}
      <p>Double score: {user.score * 2}</p>

      {/* Ternary (conditional) */}
      <p>{user.score > 40 ? '🏆 High score!' : 'Keep going'}</p>

      {/* Map over array */}
      <ul>
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>

      {/* Function call */}
      <p>{new Date().toLocaleDateString()}</p>
    </div>
  );
}`;

const snippet_classAndStyle = `// ❌ HTML                 ✅ JSX
<div class="box">     →  <div className="box">
<label for="inp">     →  <label htmlFor="inp">

// Inline styles: use a JS OBJECT with camelCase properties
<div style={{ backgroundColor: 'blue', fontSize: 16 }}>

// Dynamic styles
const active = true;
<button style={{ color: active ? 'cyan' : 'gray' }}>Click</button>`;

const snippet_selfClose = `// ❌ In HTML this is valid:
<input type="text">
<img src="photo.jpg">
<br>

// ✅ In JSX every tag must be closed
<input type="text" />
<img src="photo.jpg" />
<br />

// ✅ Custom components must close too
<MyComponent />
<MyComponent></MyComponent>   // both work`;

// ─── Topic page ──────────────────────────────────────────────────────────────

export default function JSXTopic({ onTopicSelect }) {
  const { prev, next } = getAdjacentTopics('jsx');

  return (
    <div className="topic-page">
      {/* Hero */}
      <div className="topic-hero">
        <div className="topic-hero-icon" style={{ background: 'rgba(97,218,251,0.12)' }}>
          ⚛️
        </div>
        <div className="topic-hero-content">
          <div className="topic-hero-tag">Core Fundamentals · Topic 1</div>
          <h1 className="topic-hero-title">JSX — JavaScript XML</h1>
          <p className="topic-hero-desc">
            JSX is the HTML-like syntax you write inside React components. It's not
            real HTML — it's a syntax extension that compiles to plain JavaScript.
            Understanding JSX rules is the first step to writing React confidently.
          </p>
          <div className="topic-hero-meta">
            <span className="meta-chip">⏱ 10 min read</span>
            <span className="meta-chip">💻 Interactive demo</span>
            <span className="meta-chip">📁 examples/JSXBasics.jsx</span>
          </div>
        </div>
      </div>

      {/* ── Section 1: What is JSX ── */}
      <div className="section">
        <div className="section-title">What is JSX?</div>

        <div className="explanation-card">
          <p>
            <strong>JSX</strong> stands for <strong>JavaScript XML</strong>. It lets you
            write UI structure that looks like HTML directly inside your JavaScript/TypeScript
            files. However, browsers don't understand JSX — it's transformed by tools like
            <em>Babel</em> or <em>Vite</em> into regular{' '}
            <em>React.createElement()</em> calls before your code runs.
          </p>
          <p>
            This means JSX is just <strong>syntactic sugar</strong> — a nicer way to write
            the same thing. Both lines below produce identical output:
          </p>
        </div>

        <CodeBlock filename="JSXBasics.jsx" language="JSX">
          {snippet_whatIsJSX}
        </CodeBlock>

        <Callout type="info">
          JSX is optional — you could write <code>React.createElement</code> directly,
          but nobody does. JSX is the universal standard in the React ecosystem.
        </Callout>
      </div>

      {/* ── Section 2: Core Rules ── */}
      <div className="section">
        <div className="section-title">The Core Rules</div>

        <div className="key-points">
          <div className="key-point">
            <span className="key-point-icon">1️⃣</span>
            <div>
              <strong>Single root element.</strong> Every JSX expression must return
              exactly one parent element. Use a <em>&lt;&gt;…&lt;/&gt;</em> Fragment
              to avoid adding extra DOM nodes.
            </div>
          </div>
          <div className="key-point">
            <span className="key-point-icon">2️⃣</span>
            <div>
              <strong>All tags must close.</strong> Unlike HTML, you cannot write{' '}
              <em>&lt;input&gt;</em> — it must be <em>&lt;input /&gt;</em>.
            </div>
          </div>
          <div className="key-point">
            <span className="key-point-icon">3️⃣</span>
            <div>
              <strong>camelCase attributes.</strong> HTML's <em>class</em> becomes{' '}
              <em>className</em>, <em>for</em> becomes <em>htmlFor</em>,{' '}
              <em>onclick</em> becomes <em>onClick</em>, and so on.
            </div>
          </div>
          <div className="key-point">
            <span className="key-point-icon">4️⃣</span>
            <div>
              <strong>Expressions in curly braces.</strong> Use <em>{'{ }'}</em> to
              embed any valid JavaScript expression — variables, ternaries, function
              calls, arithmetic.
            </div>
          </div>
        </div>

        <CodeBlock filename="examples/JSXBasics.jsx" language="JSX">
          {snippet_rules}
        </CodeBlock>
      </div>

      {/* ── Section 3: Embedding Expressions ── */}
      <div className="section">
        <div className="section-title">Embedding JavaScript Expressions</div>

        <div className="explanation-card">
          <p>
            Anything inside <em>{'{ }'}</em> is evaluated as a JavaScript expression.
            You can embed variables, arithmetic, ternaries, function calls, and{' '}
            <em>.map()</em> loops. You <strong>cannot</strong> use statements like{' '}
            <em>if</em>, <em>for</em>, or <em>while</em> directly inside JSX —
            use ternaries or helper functions instead.
          </p>
        </div>

        <CodeBlock filename="examples/JSXBasics.jsx" language="JSX">
          {snippet_expressions}
        </CodeBlock>

        <Callout type="warn">
          You can only use <strong>expressions</strong> (things that return a value)
          inside <code>{'{}'}</code>. Statements like <code>if</code>, <code>for</code>,
          and <code>while</code> are not allowed directly in JSX.
        </Callout>
      </div>

      {/* ── Section 4: className and style ── */}
      <div className="section">
        <div className="section-title">className & Inline Styles</div>

        <div className="explanation-card">
          <p>
            Because JSX compiles to JavaScript, attribute names that conflict with
            JS reserved words are renamed. <strong>class</strong> → <em>className</em>,{' '}
            <strong>for</strong> → <em>htmlFor</em>.
          </p>
          <p>
            Inline styles use a <strong>JavaScript object</strong> with camelCased
            property names (e.g. <em>backgroundColor</em> instead of{' '}
            <em>background-color</em>). The value is always a number or string.
          </p>
        </div>

        <CodeBlock filename="examples/JSXBasics.jsx" language="JSX">
          {snippet_classAndStyle}
        </CodeBlock>
      </div>

      {/* ── Section 5: Self-closing tags ── */}
      <div className="section">
        <div className="section-title">Self-closing Tags</div>

        <CodeBlock filename="examples/JSXBasics.jsx" language="JSX">
          {snippet_selfClose}
        </CodeBlock>

        <Callout type="tip">
          A good rule of thumb: if a tag has no children, self-close it with{' '}
          <code>/&gt;</code>. This applies to both HTML elements (<code>input</code>,{' '}
          <code>img</code>, <code>br</code>) and custom React components.
        </Callout>
      </div>

      {/* ── Section 6: Live Demo ── */}
      <div className="section">
        <div className="section-title">Live Example — examples/JSXBasics.jsx</div>

        <div className="explanation-card" style={{ marginBottom: 12 }}>
          <p>
            The demo below is the actual code running from{' '}
            <em>src/examples/JSXBasics.jsx</em>. It combines all three concepts:
            a <strong>Greeting</strong> component showing expressions and className,
            a <strong>DynamicBox</strong> showing dynamic inline styles, and a{' '}
            <strong>Fragment</strong> example showing siblings without a wrapper div.
            Click the button to see JSX expressions react to state changes.
          </p>
        </div>

        <DemoContainer title="src/examples/JSXBasics.jsx">
          <JSXBasics />
        </DemoContainer>
      </div>

      {/* ── Navigation ── */}
      <div className="topic-nav-footer">
        {prev ? (
          <button className="topic-nav-btn" onClick={() => onTopicSelect(prev.id)}>
            <span className="topic-nav-btn-arrow">←</span>
            <div>
              <div className="topic-nav-btn-label">Previous</div>
              <div className="topic-nav-btn-title">{prev.title}</div>
            </div>
          </button>
        ) : <div />}

        {next && (
          <button className="topic-nav-btn next" onClick={() => onTopicSelect(next.id)}>
            <span className="topic-nav-btn-arrow">→</span>
            <div>
              <div className="topic-nav-btn-label">Next</div>
              <div className="topic-nav-btn-title">{next.title}</div>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
