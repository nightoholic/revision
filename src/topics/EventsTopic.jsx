import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';
import DemoContainer from '../components/DemoContainer';
import EventsExample from '../examples/EventsExample';

export default function EventsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="events" icon="🖱️" iconBg="rgba(245,200,66,0.12)"
      tag="Beginner · Topic 15 of 20"
      title="Event Handling in React"
      description="React wraps native browser events in a SyntheticEvent system that provides a consistent API across browsers. You handle events by passing functions as props using camelCase names."
      meta={['⏱ 8 min', '💻 Live demo', '📁 examples/EventsExample.jsx']}
      onTopicSelect={onTopicSelect}>

      <div className="section">
        <div className="section-title">Syntax Differences from HTML</div>
        <CodeBlock language="JSX">{`// HTML                          React JSX
onclick="doSomething()"     →   onClick={doSomething}
onchange="handleChange()"   →   onChange={handleChange}
onsubmit="handleSubmit()"   →   onSubmit={handleSubmit}

// ❌ Never pass a string in React:
<button onClick="doSomething()">  // wrong
// ✅ Pass a function reference:
<button onClick={doSomething}>    // correct
<button onClick={() => doSomething(id)}>  // inline arrow for arguments`}</CodeBlock>
      </div>

      <div className="section">
        <div className="section-title">SyntheticEvent & Event Object</div>
        <CodeBlock language="JSX">{`function handleClick(event) {
  event.preventDefault();      // prevent default browser behavior
  event.stopPropagation();     // stop event bubbling up

  console.log(event.target);          // the element that fired the event
  console.log(event.currentTarget);   // the element with the handler
  console.log(event.type);            // 'click'
}

// Common events by category
// Mouse:    onClick, onDoubleClick, onMouseEnter, onMouseLeave, onMouseMove
// Keyboard: onKeyDown, onKeyUp, onKeyPress
// Form:     onChange, onSubmit, onFocus, onBlur
// Clipboard: onCopy, onPaste, onCut`}</CodeBlock>
        <Callout type="info">React's SyntheticEvent is pooled in older React versions. In React 17+, the pooling was removed — you can safely access event properties asynchronously.</Callout>
      </div>

      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Event handling is entirely a frontend browser concept. onClick, onChange etc. respond to user interactions on the page.' }}
          backend={{ can: false, note: 'Backend services receive HTTP requests, not DOM events. They do not use onClick or onChange.' }}
          both={{ note: 'A form onSubmit handler is frontend, but it typically calls a backend API to process data. The event handling is frontend; the processing is backend.' }}
          bestSide="frontend"
          bestPractice="All event handlers are frontend code. Keep them minimal — collect input or trigger an action, then delegate business logic to service functions, API calls, or reducers."
        />
      </div>

      <div className="section">
        <div className="section-title">Live Example</div>
        <DemoContainer title="examples/EventsExample.jsx">
          <EventsExample />
        </DemoContainer>
      </div>
    </TopicPage>
  );
}
