import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { submitSupportRequest } from '../../services/supportService';
import { COUNTRIES, flagFor } from './countries';
import { validateSupportForm } from './validateSupport';

const INITIAL = { firstName: '', lastName: '', email: '', countryCode: 'EG', phone: '', message: '', consent: false };
const required = <span aria-hidden="true" className="text-danger"> *</span>;

/** Same form on Home and Support. `onSubmit(values)` must resolve to { message }; it defaults to the mock service. */
export default function SupportForm({ onSubmit = submitSupportRequest }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | invalid | pending | success | error
  const [notice, setNotice] = useState('');
  const submitting = useRef(false);
  const fields = useRef({});
  const consentErrorId = useId();

  const refFor = (name) => (el) => { fields.current[name] = el; };
  const showError = (name, next) => {
    const message = validateSupportForm(next)[name];
    setErrors((e) => { const copy = { ...e }; if (message) copy[name] = message; else delete copy[name]; return copy; });
  };
  const setField = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) showError(name, next); // clear an error as soon as it is fixed
  };
  const bind = (name) => ({
    ref: refFor(name),
    value: values[name],
    error: errors[name],
    onChange: (e) => setField(name, e.target.value),
    onBlur: () => showError(name, values),
    'aria-required': name === 'phone' ? undefined : 'true',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return; // blocks a second submit while one is pending
    const found = validateSupportForm(values);
    setErrors(found);
    const names = Object.keys(found);
    if (names.length) {
      setStatus('invalid');
      setNotice(`Please fix ${names.length} ${names.length === 1 ? 'field' : 'fields'} before sending.`);
      fields.current[names[0]]?.focus();
      return;
    }
    submitting.current = true;
    setStatus('pending');
    setNotice('');
    try {
      const result = await onSubmit(values);
      setValues(INITIAL); // reset only after success
      setErrors({});
      setStatus('success');
      setNotice(result.message);
    } catch {
      setStatus('error'); // values stay so the visitor can retry
      setNotice('We couldn’t submit the form. Your details are still here, so please try again.');
    } finally {
      submitting.current = false;
    }
  };

  const pending = status === 'pending';
  return (
    <form noValidate aria-label="Contact support" onSubmit={handleSubmit} className="rounded-xl border border-line bg-surface p-6 sm:p-8">
      <div role="status" aria-live="polite">
        {notice && status !== 'error' && (
          <div className={`mb-6 rounded-lg border px-4 py-3 text-sm ${status === 'success' ? 'border-success/50 bg-success/10' : 'border-danger/50 bg-danger/10'}`}>
            {status === 'success' && <p className="font-semibold">Form validated</p>}
            <p>{notice}</p>
          </div>
        )}
      </div>
      {status === 'error' && <div role="alert" className="mb-6 rounded-lg border border-danger/50 bg-danger/10 px-4 py-3 text-sm">{notice}</div>}

      <div className="grid gap-6 sm:grid-cols-2">
        <Input label={<>First Name{required}</>} placeholder="Enter First Name" autoComplete="given-name" {...bind('firstName')} />
        <Input label={<>Last Name{required}</>} placeholder="Enter Last Name" autoComplete="family-name" {...bind('lastName')} />
        <Input label={<>Email{required}</>} type="email" placeholder="Enter your Email" autoComplete="email" {...bind('email')} />

        <div>
          <label htmlFor="support-phone" className="mb-2 block text-sm font-medium">Phone Number <span className="font-normal text-muted">(optional)</span></label>
          <div className="flex gap-2">
            <select aria-label="Country code" value={values.countryCode} onChange={(e) => setField('countryCode', e.target.value)} className="w-28 shrink-0 rounded-lg border border-line bg-field px-2 py-3 text-sm text-ink transition-colors focus:border-primary">
              {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{flagFor(c.code)} {c.dial}</option>)}
            </select>
            <input
              id="support-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="Enter Phone Number"
              aria-invalid={errors.phone ? 'true' : undefined}
              aria-describedby={errors.phone ? 'support-phone-error' : undefined}
              {...(({ error, ...rest }) => rest)(bind('phone'))}
              className={`min-w-0 flex-1 rounded-lg border bg-field px-4 py-3 text-sm text-ink transition-colors placeholder:text-muted focus:border-primary ${errors.phone ? 'border-danger' : 'border-line'}`}
            />
          </div>
          {errors.phone && <p id="support-phone-error" className="mt-1.5 text-sm text-danger">{errors.phone}</p>}
        </div>

        <Input as="textarea" rows={5} label={<>Message{required}</>} placeholder="Enter your Message" className="sm:col-span-2" {...bind('message')} />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <label className="flex items-start gap-3 text-sm text-ink/85">
            <input
              ref={refFor('consent')}
              type="checkbox"
              checked={values.consent}
              onChange={(e) => setField('consent', e.target.checked)}
              aria-required="true"
              aria-invalid={errors.consent ? 'true' : undefined}
              aria-describedby={errors.consent ? consentErrorId : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
            />
            <span>
              I agree with{' '}
              <Link to="/terms" target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-primary">Terms of Use<span className="sr-only"> (opens in a new tab)</span></Link>
              {' '}and{' '}
              <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-primary">Privacy Policy<span className="sr-only"> (opens in a new tab)</span></Link>
            </span>
          </label>
          {errors.consent && <p id={consentErrorId} className="mt-1.5 text-sm text-danger">{errors.consent}</p>}
        </div>
        <Button type="submit" disabled={pending} aria-busy={pending}>{pending ? 'Sending…' : 'Send Message'}</Button>
      </div>
    </form>
  );
}
