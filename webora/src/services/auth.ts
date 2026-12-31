import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createUserWithEmailAndPassword,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from './firebase';

const LOCAL_USERS_KEY = '@webora/local_users';
const LOCAL_SESSION_KEY = '@webora/local_session';

interface LocalUserRecord {
  uid: string;
  displayName: string;
  email: string;
  password: string;
  emailVerified: boolean;
}

function toMockUser(record: LocalUserRecord): User {
  return {
    uid: record.uid,
    email: record.email,
    displayName: record.displayName,
    emailVerified: record.emailVerified,
    isAnonymous: false,
  } as User;
}

async function loadLocalUsers(): Promise<LocalUserRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(LOCAL_USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as LocalUserRecord[];
  } catch {
    return [];
  }
}

async function saveLocalUsers(users: LocalUserRecord[]): Promise<void> {
  await AsyncStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

export async function getLocalSessionUser(): Promise<User | null> {
  if (isFirebaseConfigured) return null;
  try {
    const raw = await AsyncStorage.getItem(LOCAL_SESSION_KEY);
    if (!raw) return null;
    const record = JSON.parse(raw) as LocalUserRecord;
    return toMockUser(record);
  } catch {
    return null;
  }
}

export async function registerWithEmail(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isFirebaseConfigured) {
    const users = await loadLocalUsers();
    if (users.some((u) => u.email === normalizedEmail)) {
      throw { code: 'auth/email-already-in-use' };
    }
    const newRecord: LocalUserRecord = {
      uid: `local-${Date.now()}`,
      displayName: name.trim() || normalizedEmail.split('@')[0] || 'Webora User',
      email: normalizedEmail,
      password,
      emailVerified: true,
    };
    await saveLocalUsers([...users, newRecord]);
    await AsyncStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(newRecord));
    return toMockUser(newRecord);
  }

  const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
  if (name.trim()) {
    await updateProfile(credential.user, { displayName: name.trim() });
  }
  await sendEmailVerification(credential.user);
  return credential.user;
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isFirebaseConfigured) {
    const users = await loadLocalUsers();
    const match = users.find(
      (u) => u.email === normalizedEmail && u.password === password
    );
    if (!match) {
      throw { code: 'auth/invalid-credential' };
    }
    await AsyncStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(match));
    return toMockUser(match);
  }

  const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
  return credential.user;
}

export async function logoutUser(): Promise<void> {
  if (!isFirebaseConfigured) {
    await AsyncStorage.removeItem(LOCAL_SESSION_KEY);
    return;
  }
  await signOut(auth);
}

export async function resetPassword(email: string): Promise<void> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isFirebaseConfigured) {
    const users = await loadLocalUsers();
    if (!users.some((u) => u.email === normalizedEmail)) {
      throw { code: 'auth/user-not-found' };
    }
    return;
  }

  await sendPasswordResetEmail(auth, normalizedEmail);
}

export async function resendVerificationEmail(user: User): Promise<void> {
  if (!isFirebaseConfigured) return;
  await sendEmailVerification(user);
}

export async function refreshCurrentUser(user: User): Promise<User> {
  if (!isFirebaseConfigured) return user;
  await reload(user);
  return auth.currentUser ?? user;
}

export async function updateUserDisplayName(
  user: User,
  newName: string
): Promise<User> {
  const trimmed = newName.trim();
  if (!trimmed) return user;

  if (!isFirebaseConfigured) {
    const users = await loadLocalUsers();
    const updatedUsers = users.map((u) =>
      u.uid === user.uid ? { ...u, displayName: trimmed } : u
    );
    await saveLocalUsers(updatedUsers);
    const updatedRecord = updatedUsers.find((u) => u.uid === user.uid);
    if (updatedRecord) {
      await AsyncStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(updatedRecord));
      return toMockUser(updatedRecord);
    }
    return { ...user, displayName: trimmed } as User;
  }

  await updateProfile(user, { displayName: trimmed });
  return refreshCurrentUser(user);
}

export async function deleteUserAccount(user: User): Promise<void> {
  if (!isFirebaseConfigured) {
    const users = await loadLocalUsers();
    await saveLocalUsers(users.filter((u) => u.uid !== user.uid));
    await AsyncStorage.removeItem(LOCAL_SESSION_KEY);
    return;
  }
  const { deleteUser } = await import('firebase/auth');
  await deleteUser(user);
}

export function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/user-not-found':
      return 'No account found with this email. Please register first.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network error. Check your internet connection.';
    default:
      return 'Authentication failed. Please check your details and try again.';
  }
}
