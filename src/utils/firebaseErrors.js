/**
 * Converts Firebase error codes into friendly messages for the user.
 */
const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-email': 'The email address is not valid.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'Network error. Check your internet connection.',
  'permission-denied': 'You do not have permission to do this.',
};

export function getFirebaseErrorMessage(error) {
  return MESSAGES[error?.code] || 'Something went wrong. Please try again.';
}
