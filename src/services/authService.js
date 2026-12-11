/**
 * Firebase Authentication helpers.
 * Passwords are handled entirely by Firebase (hashed and never stored by us).
 */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { createUserProfile } from './userService';

export async function registerUser({ displayName, email, password }) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });

  // Profile creation should not block sign-up if Firestore is not ready yet.
  try {
    await createUserProfile(credential.user.uid, { displayName, email });
  } catch (error) {
    console.error('Could not create user profile document:', error);
  }

  return credential.user;
}

export function loginUser({ email, password }) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function logoutUser() {
  return signOut(auth);
}
