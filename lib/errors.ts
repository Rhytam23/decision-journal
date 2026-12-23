import { FirebaseError } from 'firebase/app'

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential':     'Wrong email or password.',
  'auth/wrong-password':         'Wrong email or password.',
  'auth/user-not-found':         'Wrong email or password.',
  'auth/invalid-email':          'That email address is not valid.',
  'auth/email-already-in-use':   'An account with this email already exists. Sign in instead.',
  'auth/weak-password':          'Use a password with at least 6 characters.',
  'auth/too-many-requests':      'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
  'auth/invalid-action-code':    'This sign-in link has expired or was already used. Request a new one.',
  'auth/expired-action-code':    'This sign-in link has expired. Request a new one.',
  'permission-denied':           'You do not have access to this.',
  'unavailable':                 'No connection. Check your internet and try again.',
}

/** Turns an unknown error into a message a person can act on. */
export function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof FirebaseError) return MESSAGES[error.code] ?? fallback
  return fallback
}
