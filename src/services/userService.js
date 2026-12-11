/**
 * Firestore helpers for user profiles (collection: "users").
 */
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

/** Creates the profile document right after registration. */
export async function createUserProfile(uid, { displayName, email }) {
  await setDoc(doc(db, 'users', uid), {
    displayName,
    email,
    city: '',
    bio: '',
    favoriteMood: '',
    isPublic: false, // Privacy: profiles are not public by default (proposal section 5).
    createdAt: serverTimestamp(),
  });
}

export async function getUserProfile(uid) {
  const snapshot = await getDoc(doc(db, 'users', uid));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function updateUserProfile(uid, changes) {
  await updateDoc(doc(db, 'users', uid), changes);
}
