import TopicPage from '../components/TopicPage';
import CodeBlock from '../components/CodeBlock';
import Callout from '../components/Callout';
import WhereUsed from '../components/WhereUsed';

export default function FormsTopic({ onTopicSelect }) {
  return (
    <TopicPage id="forms" icon="📃" iconBg="rgba(176,124,255,0.12)"
      tag="Intermediate · Topic 8 of 20"
      title="Forms in React"
      description="React forms combine controlled inputs, validation, and submission handling. Libraries like React Hook Form simplify this significantly for complex forms."
      meta={['⏱ 10 min', '📄 Form patterns']}
      onTopicSelect={onTopicSelect}>
      <div className="section">
        <div className="section-title">Basic Controlled Form</div>
        <CodeBlock language="JSX">{`function SignUpForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.email.includes('@')) errs.email = 'Invalid email';
    if (form.password.length < 8)  errs.password = 'Min 8 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    await api.signUp(form);
  };

  const handleChange = (field) => (e) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <form onSubmit={handleSubmit}>
      <input value={form.email}    onChange={handleChange('email')} />
      {errors.email && <span>{errors.email}</span>}
      <input value={form.password} onChange={handleChange('password')} type="password" />
      {errors.password && <span>{errors.password}</span>}
      <button type="submit">Sign Up</button>
    </form>
  );
}`}</CodeBlock>
      </div>
      <div className="section">
        <div className="section-title">React Hook Form (Recommended)</div>
        <CodeBlock language="JSX">{`import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email:    z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 characters'),
});

function SignUpForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(data => api.signUp(data))}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}
      <input {...register('password')} type="password" />
      {errors.password && <span>{errors.password.message}</span>}
      <button type="submit">Sign Up</button>
    </form>
  );
  // ✅ Uncontrolled internally (fast), controlled API, Zod validation
}`}</CodeBlock>
        <Callout type="tip">React Hook Form + Zod is the modern industry standard for complex forms. It uses uncontrolled inputs internally for performance but gives you a clean API.</Callout>
      </div>
      <div className="section">
        <div className="section-title">Where Is This Used?</div>
        <WhereUsed
          frontend={{ note: 'Form rendering, validation, and state management is frontend work — collecting user input and validating format before submission.' }}
          backend={{ note: 'Backend MUST re-validate all form data — frontend validation is just UX, not security. Always validate server-side too.' }}
          both={{ note: 'Frontend validates for UX (instant feedback); backend validates for security (never trust client input). Both layers essential.' }}
          bestSide="both"
          bestPractice="Always validate on both sides. Frontend: use React Hook Form + Zod for DX. Backend: use the same Zod schema or server-side validation library. Share schemas between frontend and backend in a monorepo for consistency."
        />
      </div>
    </TopicPage>
  );
}
