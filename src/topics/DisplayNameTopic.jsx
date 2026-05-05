import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

// Batch: Several shorter explanation-only intermediate topics

export default function DisplayNameTopic({ onTopicSelect }) {
  return (
    <TopicPage id="display-name" icon="🏷️" iconBg="rgba(255,154,60,0.12)"
      tag="Intermediate · Topic 9 of 20"
      title="displayName"
      description="displayName is a string property you can set on a component to give it a meaningful label in React DevTools and error stack traces — especially useful for HOCs and components created with forwardRef."
      meta={['⏱ 5 min', '📄 DevTools concept']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">When You Need displayName</div>
        <CodeBlock language="JSX">{`// HOC — without displayName, DevTools shows "Component"
function withAuth(WrappedComponent) {
  function AuthWrapper(props) {
    const user = useAuth();
    return user ? <WrappedComponent {...props} /> : <Login />;
  }
  // ✅ Set displayName for readable DevTools tree
  AuthWrapper.displayName = \`withAuth(\${WrappedComponent.displayName || WrappedComponent.name})\`;
  return AuthWrapper;
}

// forwardRef — without displayName, shows "ForwardRef"
const Input = forwardRef((props, ref) => <input ref={ref} {...props} />);
Input.displayName = 'Input';  // now shows "Input" in DevTools

// memo — without displayName, shows "Memo(Component)"
const MemoButton = memo(Button);
MemoButton.displayName = 'MemoButton';`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'displayName is a React debugging aid that appears in DevTools component trees and error messages — purely frontend.' }}
          backend={{ can: false, note: 'Backend services don\'t use React component metadata.' }}
          both={{ can: false, note: 'This is a frontend React debugging concept only.' }}
          bestSide="frontend"
          bestPractice="Set displayName on any component created with forwardRef, memo, or HOC wrappers. It costs nothing and makes debugging significantly easier, especially in production where function names are minified."
        />
      </div>
    </TopicPage>
  );
}
