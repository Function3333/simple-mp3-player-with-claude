import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendEmailVerification as firebaseSendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  User as FirebaseUser,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from './firebase';
import { AuthCredentials, SignUpCredentials, User } from '../types';

export const createUser = async (credentials: SignUpCredentials): Promise<FirebaseUser> => {
  if (credentials.password !== credentials.confirmPassword) {
    throw new Error('Passwords do not match');
  }
  
  if (credentials.password.length < 6) {
    throw new Error('Password should be at least 6 characters long');
  }

  const userCredential = await createUserWithEmailAndPassword(
    auth,
    credentials.email,
    credentials.password
  );

  // Update display name
  if (credentials.displayName && userCredential.user) {
    await updateProfile(userCredential.user, {
      displayName: credentials.displayName,
    });
  }

  return userCredential.user;
};

export const signInUser = async (credentials: AuthCredentials): Promise<FirebaseUser> => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    credentials.email,
    credentials.password
  );
  return userCredential.user;
};

export const signOutUser = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

export const sendEmailVerification = async (): Promise<void> => {
  if (auth.currentUser) {
    await firebaseSendEmailVerification(auth.currentUser);
  } else {
    throw new Error('No user is currently signed in');
  }
};

export const resetPassword = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email);
};

export const onAuthStateChange = (callback: (user: FirebaseUser | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

export const convertFirebaseUser = (firebaseUser: FirebaseUser): User => {
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email || '',
    displayName: firebaseUser.displayName || undefined,
    emailVerified: firebaseUser.emailVerified,
    photoURL: firebaseUser.photoURL || undefined,
  };
};