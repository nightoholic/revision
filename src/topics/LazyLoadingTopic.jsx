import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function LazyLoadingTopic({ onTopicSelect }) {
  return (
    <TopicPage id="lazy-loading" icon="🦥" iconBg="rgba(255,107,107,0.12)"
      tag="Intermediate · Topic 17 of 20"
      title="Lazy Loading & Code Splitting"
      description="Lazy loading defers loading a component until it's actually needed, reducing the initial JavaScript bundle size and improving first-load performance."
      meta={['⏱ 8 min', '📄 Code splitting']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">React.lazy & Suspense</div>
        <CodeBlock language="JSX">{`import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// ✅ Lazy — component is only downloaded when the route is visited
const Dashboard  = lazy(() => import('./pages/Dashboard'));
const Settings   = lazy(() => import('./pages/Settings'));
const HeavyChart = lazy(() => import('./components/HeavyChart'));

function App() {
  return (
    // Suspense provides fallback UI while the chunk loads
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings"  element={<Settings />} />
      </Routes>
    </Suspense>
  );
}

// Each import() creates a separate chunk in the production bundle
// Users only download code for pages they actually visit`}</CodeBlock>
        <Callout type="tip">Route-based code splitting is the most impactful optimization in large React apps — users never download code for pages they don't visit.</Callout>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Lazy loading is a frontend bundle optimization. It splits the JavaScript bundle into smaller chunks that are loaded on demand.' }}
          backend={{ note: 'Backend serves the split bundles as static files. A CDN is used to serve them efficiently worldwide. Backend doesn\'t do the splitting — Vite/webpack does.' }}
          both={{ note: 'Frontend does the code splitting; backend/CDN serves the chunks. For SSR (Next.js), lazy loading also affects server rendering — use dynamic() instead of React.lazy.' }}
          bestSide="both"
          bestPractice="Apply route-based lazy loading to every large React app — it's a free performance win. Pair with a CDN (Cloudflare, CloudFront) for fast chunk delivery. Use Lighthouse to measure bundle size improvements."
        />
      </div>
    </TopicPage>
  );
}
