import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function MicrofrontendsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="microfrontends" icon="🏗️" iconBg="rgba(176,124,255,0.12)"
      tag="Experienced · Topic 18 of 20"
      title="Micro-Frontends"
      description="Micro-frontends extend microservices thinking to the frontend — breaking a large app into independently deployable frontend modules that can be built by separate teams using potentially different frameworks."
      meta={['⏱ 10 min', '📄 Architecture pattern']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Implementation Approaches</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>Module Federation (Webpack 5):</strong> The standard approach. Each app exposes components as remote modules. A shell app loads them dynamically at runtime — different teams deploy independently.</div></div>
          <div className="key-point"><span className="key-point-icon">🖼️</span><div><strong>iFrames:</strong> Complete isolation but poor UX (no shared state, performance overhead). Only use when strict isolation is legally required.</div></div>
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>Web Components:</strong> Framework-agnostic custom elements. A React team and Vue team can each expose Web Components, consumed by a shell app.</div></div>
          <div className="key-point"><span className="key-point-icon">🛤️</span><div><strong>Route-based splitting:</strong> Different apps served at different URL paths via a reverse proxy (Nginx). Simplest approach — each URL path serves a separate React app.</div></div>
        </div>
        <CodeBlock language="javascript">{`// Webpack Module Federation config — exposing a React component
// Team A's webpack.config.js
new ModuleFederationPlugin({
  name: 'teamA',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductCard': './src/components/ProductCard',
  },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
});

// Shell app consuming it
new ModuleFederationPlugin({
  remotes: {
    teamA: 'teamA@https://team-a-cdn.com/remoteEntry.js',
  },
});

// Usage in shell — loaded at runtime
const ProductCard = lazy(() => import('teamA/ProductCard'));`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Micro-frontends are a frontend architecture pattern. Module Federation loads remote React modules in the browser at runtime.' }}
          backend={{ note: 'Backend services are deployed independently (microservices). Micro-frontends mirror this on the frontend — each sub-app may call its own backend service.' }}
          both={{ note: 'A full micro-frontend architecture has both: independent frontend modules AND independent backend microservices. Each frontend team may own their API endpoints too.' }}
          bestSide="both"
          bestPractice="Only adopt micro-frontends when you have multiple large independent teams that need to deploy without coordination. The complexity cost is high. For most organizations, a well-structured monorepo with feature-based folders serves better. Use Module Federation if you must."
        />
      </div>
    </TopicPage>
  );
}
