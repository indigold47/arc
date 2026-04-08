import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  type User,
} from 'firebase/auth'
import { auth } from './firebase'
import { createUserProfile, deleteUserProfile, getUserProfile } from './firestore'

const googleProvider = new GoogleAuthProvider()

export async function signUp(email: string, password: string) {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  await createUserProfile(credential.user.uid)
  return credential.user
}

export async function signIn(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password)
  return credential.user
}

export async function signInWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider)
  const existing = await getUserProfile(credential.user.uid)
  if (!existing) {
    await createUserProfile(credential.user.uid)
  }
  return credential.user
}

export async function signOut() {
  await firebaseSignOut(auth)
}

export async function sendPasswordReset(email: string) {
  await sendPasswordResetEmail(auth, email)
}

export async function deleteAccount(user: User) {
  await deleteUserProfile(user.uid)
  await user.delete()
}

export function getFirebaseAuthErrorMessage(code: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists'
    case 'auth/invalid-email':
      return 'Please enter a valid email address'
    case 'auth/weak-password':
      return 'Password should be at least 6 characters'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later'
    case 'auth/requires-recent-login':
      return 'For security, please log out and log back in before deleting your account'
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed'
    default:
      return 'Something went wrong. Please try again'
  }
}
