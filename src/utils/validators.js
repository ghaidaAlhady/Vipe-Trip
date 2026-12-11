/**
 * Simple form validation helpers.
 * Each function returns an error message string, or '' when the value is valid.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  if (!email.trim()) return 'Email is required.';
  if (!EMAIL_PATTERN.test(email)) return 'Please enter a valid email address.';
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

export function validateRequired(value, fieldName) {
  if (!String(value ?? '').trim()) return `${fieldName} is required.`;
  return '';
}

/** Returns true when an errors object contains no messages. */
export function hasNoErrors(errors) {
  return Object.values(errors).every((message) => !message);
}
