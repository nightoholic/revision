import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function AuthTopic({ onTopicSelect }) {
  return (
    <TopicPage id="auth" icon="🔐" iconBg="rgba(78,201,148,0.12)"
      tag="Experienced · Topic 17 of 20"
      title="Authentication in React"
      description="React handles the frontend side of authentication: storing tokens, protecting routes, and managing auth state. The backend handles credential verification, token issuance, and session management."
      meta={['⏱ 12 min', '📄 Auth patterns']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">JWT Token Flow</div>
        <CodeBlock language="JSX">{`// 1. Login → get JWT from backend
async function login(email, password) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  const { token, user } = await res.json();

  // Store token — localStorage (simpler) or httpOnly cookie (more secure)
  localStorage.setItem('token', token);
  setUser(user);  // update auth context
}

// 2. Authenticated requests — send token in Authorization header
async function fetchProtectedData() {
  const token = localStorage.getItem('token');
  return fetch('/api/protected', {
    headers: { Authorization: \`Bearer \${token}\` },
  });
}

// 3. Protected routes — redirect if not authenticated
function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

// 4. AuthContext — share auth state across the app
const AuthContext = createContext(null);
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
const useAuth = () => useContext(AuthContext);`}</CodeBlock>
        <Callout type="warn">Never store sensitive data in localStorage in production. Use httpOnly cookies (server sets them — JavaScript can't read them) to prevent XSS token theft. Use libraries like NextAuth.js or Clerk for production auth.</Callout>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'React handles: storing auth tokens, attaching them to API requests, protecting routes, showing/hiding UI based on user role, and managing the auth Context.' }}
          backend={{ note: 'Backend handles: credential validation, JWT signing/verification, session management, role-based access control, and token refresh. This MUST be backend-only.' }}
          both={{ note: 'Auth is a full-stack concern. Frontend manages UX of auth flows; backend enforces security. Never trust frontend auth alone — backend must always re-verify.' }}
          bestSide="both"
          bestPractice="Backend: issue httpOnly cookies or short-lived JWTs with refresh tokens. Frontend: store tokens securely, protect routes with PrivateRoute, use AuthContext for auth state. For production, use NextAuth.js (Next.js), Clerk, or Auth0 — don't implement auth from scratch."
        />
      </div>
    </TopicPage>
  );
}
