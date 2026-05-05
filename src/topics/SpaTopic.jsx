import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function SpaTopic({ onTopicSelect }) {
  return (
    <TopicPage id="spa" icon="🌐" iconBg="rgba(176,124,255,0.12)"
      tag="Beginner · Topic 9 of 20"
      title="Single Page Application (SPA)"
      description="An SPA loads one HTML page and dynamically updates content via JavaScript as users navigate — no full page reloads. React is the most popular library for building SPAs."
      meta={['⏱ 6 min', '📄 Concept']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">SPA vs Multi-Page App (MPA)</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>MPA:</strong> Each page is a separate HTML document served by the server. Navigation causes full page reloads. Traditional websites (PHP, Django templates) work this way.</div></div>
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>SPA:</strong> One HTML file. JavaScript intercepts navigation, fetches data from APIs, and re-renders only the changed parts. Feels like a native app.</div></div>
          <div className="key-point"><span className="key-point-icon">🔀</span><div><strong>Hybrid (Next.js):</strong> Server renders initial HTML (MPA behavior for fast first load), then React hydrates and takes over as an SPA for subsequent navigation.</div></div>
        </div>
        <CodeBlock language="JSX">{`// In a SPA, React Router handles navigation client-side
// No page reload — React just swaps out components

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/"      element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'SPAs are entirely frontend-driven. JavaScript handles routing, rendering, and state. The backend becomes a pure API server (REST or GraphQL).' }}
          backend={{ note: 'In a SPA architecture, the backend is an API — it serves JSON, not HTML pages. It handles auth, database queries, and business logic.' }}
          both={{ note: 'SPAs split responsibilities: frontend owns the UI/routing; backend owns data and auth. Communication is via HTTP APIs.' }}
          bestSide="both"
          bestPractice="Pure SPAs (CRA, Vite) are great for dashboards and admin tools where SEO doesn't matter. For public-facing sites (blogs, e-commerce), use Next.js which adds SSR/SSG for better SEO and faster first load while keeping React's SPA feel for subsequent navigation."
        />
      </div>
    </TopicPage>
  );
}
