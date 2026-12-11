/**
 * Provides the current Firebase user to the whole app.
 * Firebase keeps the session (persisted in the browser), and
 * onAuthStateChanged tells us whenever the user logs in or out.
 */
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../config/firebase';
import { AuthContext } from './authContext';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // While true, we do not yet know if a user is signed in (avoids wrong redirects).
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
    });
    return unsubscribe; // Stop listening when the provider unmounts.
  }, []);

  const value = { user, authLoading, isFirebaseConfigured };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
