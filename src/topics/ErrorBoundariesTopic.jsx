import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function ErrorBoundariesTopic({ onTopicSelect }) {
  return (
    <TopicPage id="error-boundaries" icon="🛡️" iconBg="rgba(78,201,148,0.12)"
      tag="Experienced · Topic 5 of 20"
      title="Error Boundaries"
      description="Error boundaries are class components that catch JavaScript errors in their component subtree and display a fallback UI instead of crashing the entire app."
      meta={['⏱ 8 min', '📄 Error handling']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Implementation</div>
        <CodeBlock language="JSX">{`class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  // Called when a child component throws during render
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // Called after the error is caught — use for logging
  componentDidCatch(error, info) {
    logErrorToService(error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <FallbackUI error={this.state.error} />;
    }
    return this.props.children;
  }
}

// Usage — wrap any subtree
<ErrorBoundary fallback={<ErrorPage />}>
  <Dashboard />
</ErrorBoundary>

// react-error-boundary library — functional API
import { ErrorBoundary } from 'react-error-boundary';
<ErrorBoundary FallbackComponent={ErrorFallback} onError={logError}>
  <Dashboard />
</ErrorBoundary>`}</CodeBlock>
        <Callout type="warn">Error boundaries do NOT catch: errors in event handlers (use try/catch), async errors (wrap in try/catch), errors in the boundary itself, or SSR errors.</Callout>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Error boundaries are a React frontend feature that prevents render errors from crashing the whole app. They catch errors that occur during rendering.' }}
          backend={{ note: 'Backend error handling uses try/catch, middleware error handlers, and HTTP error responses. Conceptually similar but implemented differently.' }}
          both={{ note: 'Use error boundaries on the frontend for UI resilience. Use Sentry to collect errors from both frontend (React error boundaries) and backend (Node.js exceptions) in one dashboard.' }}
          bestSide="both"
          bestPractice="Wrap major app sections (routes, feature areas) in error boundaries so a crash in one area doesn\'t bring down the whole app. Log caught errors to Sentry. Use the react-error-boundary library for a cleaner API than writing class components manually."
        />
      </div>
    </TopicPage>
  );
}
