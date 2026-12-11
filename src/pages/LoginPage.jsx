/**
 * Login form with validation, loading state and friendly error messages.
 */
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import FormField from '../components/common/FormField';
import { useAuth } from '../hooks/useAuth';
import { loginUser } from '../services/authService';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';
import { hasNoErrors, validateEmail, validateRequired } from '../utils/validators';

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isFirebaseConfigured } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Page the user tried to open before being redirected here (see ProtectedRoute).
  const redirectTo = location.state?.from || '/explore';

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {
      email: validateEmail(form.email),
      password: validateRequired(form.password, 'Password'),
    };
    setErrors(newErrors);
    if (!hasNoErrors(newErrors)) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await loginUser(form);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setSubmitError(getFirebaseErrorMessage(error));
      setSubmitting(false);
    }
  }

  return (
    <section className="card auth-card">
      <h1>Log in</h1>
      <Alert type="error">{submitError}</Alert>

      <form className="form" onSubmit={handleSubmit} noValidate>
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
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Button type="submit" disabled={submitting || !isFirebaseConfigured}>
          {submitting ? 'Logging in...' : 'Log in'}
        </Button>
      </form>

      <p>
        New to VibeTrip? <Link to="/register">Create an account</Link>
      </p>
    </section>
  );
}

export default LoginPage;
