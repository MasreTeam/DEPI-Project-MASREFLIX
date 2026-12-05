import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import PageContainer from '../../components/layout/PageContainer';
import PosterCollage from '../../components/support/PosterCollage';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import PasswordInput from '../../components/ui/PasswordInput';
import { useAuth } from '../../context/AuthContext';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({
    name: location.state?.name ?? '',
    email: location.state?.email ?? '',
    password: '',
    confirm: '',
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const setField = (field, value) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
    setFormError(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!values.email.trim()) next.email = 'Enter your email address.';
    else if (!EMAIL_PATTERN.test(values.email.trim())) next.email = 'Enter a valid email address.';
    if (values.password.length < 8) next.password = 'Use at least 8 characters.';
    if (values.confirm !== values.password) next.confirm = 'Passwords do not match.';
    if (!values.terms) next.terms = 'Please accept the terms to continue.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setFormError(null);
    const result = await signup({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      remember: true,
    });
    setSubmitting(false);

    if (result.ok) navigate('/', { replace: true });
    else setFormError(result.message);
  };

  return (
    <PageContainer className="py-10 lg:py-16">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_27rem] lg:gap-16">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Why should you join us?</p>
          <h1 className="mt-2 font-display text-5xl uppercase leading-[0.92] tracking-display sm:text-6xl">
            Great stories.<br />Your own collection.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Create your account to save the movies you love, build a tier list, and pick up the game where you left off.
          </p>
          <div className="mt-8 max-w-lg"><PosterCollage count={6} columns={3} /></div>
        </div>

        <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-display text-3xl uppercase leading-none tracking-display sm:text-4xl">Create your account</h2>
          <p className="mt-2 text-sm text-muted">Your collection starts here.</p>

          <form noValidate onSubmit={submit} className="mt-6 space-y-4">
            <Input
              label="Full name"
              autoComplete="name"
              placeholder="Enter your full name"
              value={values.name}
              onChange={(e) => setField('name', e.target.value)}
              error={errors.name}
            />
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={values.email}
              onChange={(e) => setField('email', e.target.value)}
              error={errors.email}
            />
            <PasswordInput
              label="Password"
              autoComplete="new-password"
              placeholder="Create a password"
              value={values.password}
              onChange={(e) => setField('password', e.target.value)}
              error={errors.password}
            />
            <PasswordInput
              label="Confirm password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={values.confirm}
              onChange={(e) => setField('confirm', e.target.value)}
              error={errors.confirm}
            />

            <div>
              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted">
                <input
                  type="checkbox"
                  checked={values.terms}
                  onChange={(e) => setField('terms', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                  aria-invalid={errors.terms ? 'true' : undefined}
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="rounded font-semibold text-primary hover:underline">Terms of Use</Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="rounded font-semibold text-primary hover:underline">Privacy Policy</Link>.
                </span>
              </label>
              {errors.terms && <p className="mt-1.5 text-xs text-danger">{errors.terms}</p>}
            </div>

            {formError && (
              <p role="alert" className="rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
                {formError}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Creating account…' : 'Create account'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            Already have an account?{' '}
            <Link to="/login" className="rounded font-semibold text-primary transition-colors hover:underline">Sign in</Link>
          </p>
          <p className="mt-4 border-t border-line/60 pt-4 text-center text-xs leading-relaxed text-muted">
            Your password is hashed on our server and never stored in your browser.
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
