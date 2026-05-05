import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function CssStylesTopic({ onTopicSelect }) {
  return (
    <TopicPage id="css-styles" icon="🎨" iconBg="rgba(255,107,107,0.12)"
      tag="Beginner · Topic 20 of 20"
      title="Styling in React"
      description="React supports multiple styling approaches: inline styles, global CSS, CSS Modules, and utility frameworks like Tailwind CSS. Each has trade-offs in scoping, performance, and DX."
      meta={['⏱ 8 min', '📄 Styling strategies']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Four Main Approaches</div>
        <CodeBlock language="JSX">{`// 1. Inline styles — JS object, camelCase, no pseudo-classes
<div style={{ backgroundColor: 'blue', fontSize: 16, marginTop: '8px' }}>

// 2. Global CSS — import a .css file
import './Button.css';
<button className="btn btn-primary">Click</button>

// 3. CSS Modules — scoped locally to the component
import styles from './Button.module.css';
<button className={styles.btn}>Click</button>
// Generated class: .Button_btn__abc123 — never conflicts globally

// 4. Tailwind CSS — utility classes in JSX
<button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
  Click
</button>`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Which to Use When</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🎨</span><div><strong>Inline styles:</strong> Quick dynamic styles (color from props). Bad for pseudo-classes (:hover) and media queries.</div></div>
          <div className="key-point"><span className="key-point-icon">📄</span><div><strong>Global CSS:</strong> Base resets, typography, design tokens. Avoid for component-specific styles — naming conflicts arise in large apps.</div></div>
          <div className="key-point"><span className="key-point-icon">🔒</span><div><strong>CSS Modules:</strong> Best for traditional CSS with automatic local scoping. Works with all CSS features including media queries and pseudo-classes.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>Tailwind CSS:</strong> Most popular in modern React. Fast development, consistent design system, no CSS files to maintain. Requires knowing class names.</div></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'All styling in React is a frontend concern — it affects what users see in the browser.' }}
          backend={{ note: 'Backend can influence styling indirectly — e.g. returning theme preferences or user settings that the frontend applies as CSS variables.' }}
          both={{ note: 'Design tokens (colors, spacing) can be managed backend as a CMS or config, then applied as CSS custom properties on the frontend.' }}
          bestSide="frontend"
          bestPractice="For most React projects: use Tailwind CSS for component styles (fast, consistent) + global CSS for resets and design tokens. Use CSS Modules if your team prefers traditional CSS with scoping. Avoid overusing inline styles — they can't use media queries or pseudo-selectors."
        />
      </div>
    </TopicPage>
  );
}
