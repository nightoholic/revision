import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function FolderStructureTopic({ onTopicSelect }) {
  return (
    <TopicPage id="folder-structure" icon="📁" iconBg="rgba(245,200,66,0.12)"
      tag="Experienced · Topic 14 of 20"
      title="Scalable Folder Structure"
      description="As React apps grow, file organization becomes critical. Feature-based (co-location) structure scales better than type-based structure as the codebase grows."
      meta={['⏱ 8 min', '📄 Architecture']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Type-based vs Feature-based</div>
        <CodeBlock language="bash">{`# ❌ Type-based — hard to navigate as app grows
src/
  components/   # all components mixed together
  hooks/        # all hooks mixed together
  utils/        # all utils mixed together
  pages/

# ✅ Feature-based (co-location) — everything for a feature together
src/
  features/
    auth/
      components/     LoginForm.jsx, RegisterForm.jsx
      hooks/          useAuth.js, useLogin.js
      api/            authApi.js
      store/          authSlice.js
      index.js        # public API — import from 'features/auth'
    dashboard/
      components/     Dashboard.jsx, MetricsCard.jsx
      hooks/          useDashboard.js
      api/            dashboardApi.js
  shared/             # cross-feature reusables
    components/       Button.jsx, Modal.jsx
    hooks/            useDebounce.js
    utils/            formatDate.js
  app/
    App.jsx
    router.jsx`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Frontend folder structure organization is a React project concern. It affects developer experience and maintainability.' }}
          backend={{ note: 'Backends also benefit from feature-based structure (Domain-Driven Design, Clean Architecture). Similar principles apply.' }}
          both={{ note: 'Both frontend and backend benefit from feature-based co-location. A full-stack Next.js app might use the same feature folder for API routes and React components.' }}
          bestSide="both"
          bestPractice="Start with simple type-based structure for small apps. Switch to feature-based when you have 3+ developers or 10+ features. Co-locate tests next to the code they test. Use barrel files (index.js) to create clean import boundaries between features."
        />
      </div>
    </TopicPage>
  );
}
