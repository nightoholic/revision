import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import WhereUsed from '../components/WhereUsed';

export default function TestingTopic({ onTopicSelect }) {
  return (
    <TopicPage id="testing" icon="🧪" iconBg="rgba(255,154,60,0.12)"
      tag="Experienced · Topic 13 of 20"
      title="Testing (Jest, RTL, Cypress)"
      description="React testing has three layers: unit tests with Jest, integration/component tests with React Testing Library (RTL), and end-to-end (E2E) tests with Cypress or Playwright."
      meta={['⏱ 12 min', '📄 Testing strategies']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">The Testing Pyramid</div>
        <div className="key-points">
          <div className="key-point"><span className="key-point-icon">🏗️</span><div><strong>Unit tests (Jest):</strong> Test individual functions, reducers, and utilities in isolation. Fast, cheap, no browser needed. Best ROI for pure functions.</div></div>
          <div className="key-point"><span className="key-point-icon">🧩</span><div><strong>Component tests (RTL):</strong> Test components from the user's perspective — query by role/label, not by implementation details. Better than shallow rendering.</div></div>
          <div className="key-point"><span className="key-point-icon">🌐</span><div><strong>E2E tests (Cypress/Playwright):</strong> Test full user flows in a real browser. Most expensive but most confidence. Cover critical paths (checkout, login).</div></div>
        </div>
        <CodeBlock language="JSX">{`// React Testing Library — test user behavior, not implementation
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('counter increments on click', async () => {
  const user = userEvent.setup();
  render(<Counter />);

  const button = screen.getByRole('button', { name: /increment/i });
  await user.click(button);

  expect(screen.getByText('1')).toBeInTheDocument();
});

// ✅ Query by user-visible text/role
screen.getByRole('button', { name: 'Submit' });
screen.getByLabelText('Email');
screen.getByText('Welcome back');

// ❌ Avoid querying by implementation details
screen.getByTestId('submit-btn'); // fragile — breaks on rename`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'RTL and Cypress test the frontend React components and user flows in the browser. They validate that UI renders correctly and interactions work.' }}
          backend={{ note: 'Backend is tested with separate tools: Jest for unit tests, Supertest for API integration tests, and database test suites. Different concerns.' }}
          both={{ note: 'E2E tests (Cypress) test the full stack — they hit real API endpoints and validate the complete flow from frontend to backend. Mock services only for external dependencies.' }}
          bestSide="both"
          bestPractice="Frontend: write RTL component tests for complex UI logic. Mock API calls with msw (Mock Service Worker). Write Cypress E2E tests for critical user flows that hit real backend APIs. Backend: write API integration tests separately. Aim for high unit test coverage on business logic."
        />
      </div>
    </TopicPage>
  );
}
