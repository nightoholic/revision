import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function SsrSsgTopic({ onTopicSelect }) {
  return (
    <TopicPage id="ssr-ssg" icon="🖥️" iconBg="rgba(176,124,255,0.12)"
      tag="Experienced · Topic 6 of 20"
      title="SSR vs SSG"
      description="Two server-side rendering strategies: SSR (Server-Side Rendering) generates HTML per-request; SSG (Static Site Generation) generates HTML at build time. Next.js supports both, plus ISR."
      meta={['⏱ 10 min', '📄 Rendering strategies']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">The Three Strategies</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">📦</span><div><strong>CSR (Client-Side Rendering):</strong> Browser downloads empty HTML + JS bundle, React renders everything client-side. Slowest first load, but fastest navigation (SPA). Best for: dashboards, admin panels.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>SSG (Static Site Generation):</strong> HTML generated at build time, served as static files from CDN. Fastest possible first load, but content is stale until next build. Best for: blogs, docs, marketing pages.</div></div>
          <div className="key-point"><span className="key-point-icon">🔄</span><div><strong>SSR (Server-Side Rendering):</strong> HTML generated on every request with fresh data. Better SEO than CSR, fresh data vs SSG, but slower than SSG (server compute per request). Best for: e-commerce, user-specific pages.</div></div>
          <div className="key-point"><span className="key-point-icon">♻️</span><div><strong>ISR (Incremental Static Regeneration):</strong> Next.js hybrid — static pages that revalidate in the background after a set interval. Best of SSG + SSR.</div></div>
        </div>
        <CodeBlock language="JSX">{`// Next.js 14+ App Router — default is Server Components (SSR)
// app/products/page.tsx
async function ProductsPage() {
  const products = await db.query.products.findMany(); // runs on server
  return <ProductList products={products} />;
}

// Static generation — revalidate every 60 seconds (ISR)
export const revalidate = 60;

// Force static at build time
export const dynamic = 'force-static';`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'CSR is purely frontend. React runs in the browser, fetches data from APIs, and renders everything client-side.' }}
          backend={{ note: 'SSR runs React on the server (Node.js) to generate HTML per request. The server does React rendering — this is backend work.' }}
          both={{ note: 'SSR/SSG bridge both: server generates initial HTML (backend); React hydrates and handles interactivity (frontend). Next.js orchestrates both.' }}
          bestSide="both"
          bestPractice="Default to SSG for content that doesn\'t change per-user. Use SSR (Next.js Server Components) for user-specific or frequently-updated data. Use CSR only for highly interactive areas (dashboards) where SEO isn\'t needed. ISR covers most middle-ground cases."
        />
      </div>
    </TopicPage>
  );
}
