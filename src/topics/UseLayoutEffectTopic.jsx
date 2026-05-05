import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function UseLayoutEffectTopic({ onTopicSelect }) {
  return (
    <TopicPage id="use-layout-effect" icon="⏱️" iconBg="rgba(176,124,255,0.12)"
      tag="Intermediate · Topic 20 of 20"
      title="useEffect vs useLayoutEffect"
      description="Both hooks run side effects, but at different times in the render cycle. The timing difference matters when you need to read or modify the DOM before the user sees the update."
      meta={['⏱ 7 min', '📄 Timing deep-dive']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Timing Difference</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">⚡</span><div><strong>useEffect:</strong> Fires <em>asynchronously</em> after the browser paints the screen. The user may briefly see the un-effected state (flicker). Safe for data fetching, subscriptions.</div></div>
          <div className="key-point"><span className="key-point-icon">🔒</span><div><strong>useLayoutEffect:</strong> Fires <em>synchronously</em> after DOM mutations but <em>before</em> the browser paints. Blocks paint — guaranteed no flicker. Use for DOM measurements.</div></div>
        </div>
        <CodeBlock language="JSX">{`// useLayoutEffect — DOM measurement before paint (no flicker)
function Tooltip({ targetRef }) {
  const tooltipRef = useRef();

  useLayoutEffect(() => {
    const rect = targetRef.current.getBoundingClientRect();
    // Position tooltip based on target's position
    // This runs BEFORE paint — user never sees wrong position
    tooltipRef.current.style.top = \`\${rect.bottom}px\`;
  }, []);

  return <div ref={tooltipRef} className="tooltip">...</div>;
}

// useEffect — fine for everything that doesn't need pre-paint timing
useEffect(() => {
  document.title = 'New page';  // no visible flicker concern
}, [title]);`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Both hooks are frontend-only. useLayoutEffect is specifically for browser DOM interactions before the screen updates.' }}
          backend={{ can: false, note: 'Backend has no paint cycle. These hooks don\'t apply.' }}
          both={{ can: false, note: 'These are purely frontend React hooks.' }}
          bestSide="frontend"
          bestPractice="Default to useEffect for all side effects. Only switch to useLayoutEffect when you observe visible flicker caused by DOM measurements or mutations (tooltip positioning, scroll restoration, animation start positions). Note: useLayoutEffect causes a warning in SSR environments."
        />
      </div>
    </TopicPage>
  );
}
