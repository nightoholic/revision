import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function CraVsViteTopic({ onTopicSelect }) {
  return (
    <TopicPage id="cra-vs-vite" icon="⚡" iconBg="rgba(245,200,66,0.12)"
      tag="Beginner · Topic 10 of 20"
      title="CRA vs Vite"
      description="Create React App (CRA) was the original official React bootstrapping tool. Vite is the modern, fast alternative. Today, Vite is the recommended choice for all new React projects."
      meta={['⏱ 6 min', '📄 Tooling comparison']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">The Difference</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🐢</span><div><strong>CRA (Create React App):</strong> Uses Webpack under the hood. Slow dev server startup (bundles everything upfront). Large, hard-to-configure setup. No longer actively maintained.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>Vite:</strong> Uses native ES Modules in development (no bundling). Instant server start, lightning-fast HMR. Highly configurable, uses Rollup for production builds.</div></div>
        </div>
        <CodeBlock language="bash">{`# CRA (legacy — avoid for new projects)
npx create-react-app my-app

# Vite (recommended)
npm create vite@latest my-app -- --template react

# Or with TypeScript
npm create vite@latest my-app -- --template react-ts

# Next.js (if you need SSR/SSG)
npx create-next-app@latest my-app`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Both CRA and Vite are frontend build tools. They set up your React development environment and bundle your code for production.' }}
          backend={{ can: false, note: 'These are frontend build tools only. Backend servers use different tools (webpack for Node.js, Go compiler, etc.).' }}
          both={{ note: 'Vite can also bundle backend Node.js code (server-side libraries). But its primary use is frontend React apps.' }}
          bestSide="frontend"
          bestPractice="Use Vite for all new React projects — it is significantly faster and better maintained. Use Next.js if you need SSR, SSG, or a full-stack framework. Avoid CRA for new projects."
        />
      </div>
    </TopicPage>
  );
}
