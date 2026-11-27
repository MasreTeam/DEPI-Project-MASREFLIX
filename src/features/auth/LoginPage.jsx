import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageContainer from '../../components/layout/PageContainer';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import PasswordInput from '../../components/ui/PasswordInput';
import { useAuth } from '../../context/AuthContext';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});

  const setField = (field, value) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!values.email.trim()) next.email = 'Enter your email address.';
    else if (!EMAIL_PATTERN.test(values.email.trim())) next.email = 'Enter a valid email address.';
    if (!values.password) next.password = 'Enter your password.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    // Demo only: the password is checked for presence, never stored or sent.
    login({ email: values.email.trim(), remember: values.remember });
    navigate('/', { replace: true });
  };

  return (
    <PageContainer className="py-12 lg:py-20">
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <h1 className="font-display text-4xl uppercase leading-none tracking-display">Welcome back</h1>
          <p className="mt-2 text-sm text-muted">Log in to pick up where you left off.</p>

          <form noValidate onSubmit={submit} className="mt-6 space-y-4">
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
              autoComplete="current-password"
              placeholder="Enter your password"
              value={values.password}
              onChange={(e) => setField('password', e.target.value)}
              error={errors.password}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-muted">
                <input
                  type="checkbox"
                  checked={values.remember}
                  onChange={(e) => setField('remember', e.target.checked)}
                  className="h-4 w-4 shrink-0 accent-primary"
                />
                Remember me
              </label>
              <Link to="/support" className="rounded text-xs font-semibold text-primary transition-colors hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" size="lg" className="w-full">Log in</Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            New to MASREFLIX?{' '}
            <Link to="/signup" className="rounded font-semibold text-primary transition-colors hover:underline">Sign up</Link>
          </p>
        </div>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted">
          Demo sign-in: your password is never stored or sent anywhere.
        </p>
      </div>
    </PageContainer>
  );
}
