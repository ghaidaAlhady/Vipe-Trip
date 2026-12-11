/**
 * Registration form. Creates a Firebase Auth account and a private profile document.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import FormField from '../components/common/FormField';
import { useAuth } from '../hooks/useAuth';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';
import {
  hasNoErrors,
  validateEmail,
  validatePassword,
  validateRequired,
} from '../utils/validators';

const EMPTY_FORM = { displayName: '', email: '', password: '', confirmPassword: '' };

function RegisterPage() {
  const navigate = useNavigate();
  const { isFirebaseConfigured, register } = useAuth();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function validate() {
    return {
      displayName: validateRequired(form.displayName, 'Name'),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: !form.confirmPassword
        ? 'Please confirm your password.'
        : form.confirmPassword !== form.password
          ? 'Passwords do not match.'
          : '',
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (!hasNoErrors(newErrors)) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await register({
        displayName: form.displayName.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate('/explore', { replace: true });
    } catch (error) {
      setSubmitError(getFirebaseErrorMessage(error));
      setSubmitting(false);
    }
  }

  return (
    <section className="card auth-card">
      <h1>Create your account</h1>
      <Alert type="error">{submitError}</Alert>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField
          id="displayName"
          name="displayName"
          label="Name"
          autoComplete="name"
          value={form.displayName}
          onChange={handleChange}
          error={errors.displayName}
        />
        <FormField
          id="email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          id="password"
          name="password"
          type="password"
          label="Password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <FormField
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <Button type="submit" disabled={submitting || !isFirebaseConfigured}>
          {submitting ? 'Creating account...' : 'Sign up'}
        </Button>
      </form>

      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
