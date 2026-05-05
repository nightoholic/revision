import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function PortalsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="portals" icon="🌀" iconBg="rgba(255,107,107,0.12)"
      tag="Experienced · Topic 9 of 20"
      title="Portals"
      description="Portals render a component's children into a DOM node outside the parent component's DOM hierarchy, while still maintaining React's event bubbling and context flow."
      meta={['⏱ 7 min', '📄 DOM portal pattern']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">The Pattern</div>
        <CodeBlock language="JSX">{`import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  // Renders into document.body, NOT inside the parent div
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body  // target DOM node
  );
}

// Usage — even though Modal is "inside" a div with overflow:hidden,
// the portal escapes to document.body, avoiding CSS clipping
function App() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ overflow: 'hidden' }}>
      <button onClick={() => setOpen(true)}>Open Modal</button>
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        I render in document.body!
      </Modal>
    </div>
  );
}`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Use Cases</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🪟</span><div><strong>Modals & dialogs:</strong> Need to render above all other content, outside overflow:hidden containers.</div></div>
          <div className="key-point"><span className="key-point-icon">💬</span><div><strong>Tooltips & popovers:</strong> Must appear at viewport level to avoid z-index and overflow issues.</div></div>
          <div className="key-point"><span className="key-point-icon">🔔</span><div><strong>Notifications/toasts:</strong> Always render at the top of the document body regardless of where they're triggered.</div></div>
        </div>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Portals are a React frontend feature for DOM placement. They escape the normal component tree position in the DOM while keeping React\'s event system intact.' }}
          backend={{ can: false, note: 'Backend doesn\'t deal with DOM positioning.' }}
          both={{ can: false, note: 'This is a purely frontend React DOM concept.' }}
          bestSide="frontend"
          bestPractice="Use portals for modals, tooltips, and notification toasts. Event bubbling still works through the React tree (not the DOM tree), so handlers in parent components still receive portal events. Libraries like Radix UI handle portals internally."
        />
      </div>
    </TopicPage>
  );
}
