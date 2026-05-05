import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function ReactRouterTopic({ onTopicSelect }) {
  return (
    <TopicPage id="react-router" icon="🗺️" iconBg="rgba(245,200,66,0.12)"
      tag="Intermediate · Topic 16 of 20"
      title="React Router"
      description="React Router is the standard routing library for React SPAs. It lets you declare page routes, navigate between them, and access URL params — all without full page reloads."
      meta={['⏱ 10 min', '📄 Router API overview']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Core v6 API</div>
        <CodeBlock language="JSX">{`import { BrowserRouter, Routes, Route, Link, useNavigate, useParams, Outlet } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/users"    element={<Users />}>
          <Route path=":id"     element={<UserDetail />} />  {/* nested route */}
        </Route>
        <Route path="*"         element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Link — declarative navigation (renders as <a>)
<Link to="/users">Go to Users</Link>

// useNavigate — programmatic navigation
const navigate = useNavigate();
navigate('/dashboard', { replace: true });

// useParams — access URL params (/users/:id)
const { id } = useParams();

// Outlet — renders the matched child route
function Users() {
  return <div><UsersList /><Outlet /></div>;
}`}</CodeBlock>
        <Callout type="info">React Router v6 uses nested routes with <em>Outlet</em> instead of v5's <em>Switch/exact</em> pattern. Many tutorials still show v5 syntax — be careful to use v6 docs.</Callout>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'React Router handles client-side routing entirely in the browser — no server round-trips for navigation.' }}
          backend={{ note: 'Backend routing (Express, FastAPI) handles HTTP request routing to handlers. These are separate routing systems that coexist.' }}
          both={{ note: 'Frontend routes (React Router) handle UI navigation. Backend routes (REST API) handle data. In Next.js, file-system routing bridges both — some routes are server-rendered, some client-side.' }}
          bestSide="both"
          bestPractice="For SPAs: use React Router v6. Configure your backend server to return the same index.html for all routes (catch-all) so React Router can handle deep-linking. For SSR apps, use Next.js file-based routing instead — it handles both server and client routing."
        />
      </div>
    </TopicPage>
  );
}
