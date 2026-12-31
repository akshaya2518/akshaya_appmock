import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  deleteUserAccount,
  getLocalSessionUser,
  isFirebaseConfigured,
  loginWithEmail,
  logoutUser,
  refreshCurrentUser,
  registerWithEmail,
  resendVerificationEmail,
  resetPassword,
  updateUserDisplayName,
} from '../services';

interface AuthContextValue {
  user: User | null;
  isGuest: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  continueAsGuest: () => void;
  logout: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateDisplayName: (name: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      getLocalSessionUser()
        .then((sessionUser) => {
          setUser(sessionUser);
        })
        .finally(() => {
          setLoading(false);
        });
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setIsGuest(false);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isGuest,
      loading,
      login: async (email, password) => {
        const loggedInUser = await loginWithEmail(email, password);
        setIsGuest(false);
        setUser(loggedInUser);
      },
      register: async (name, email, password) => {
        const createdUser = await registerWithEmail(name, email, password);
        setIsGuest(false);
        setUser(createdUser);
      },
      continueAsGuest: () => {
        setIsGuest(true);
      },
      logout: async () => {
        if (isGuest) {
          setIsGuest(false);
          return;
        }
        await logoutUser();
        setUser(null);
      },
      sendPasswordReset: async (email) => {
        await resetPassword(email);
      },
      resendVerification: async () => {
        if (auth.currentUser) {
          await resendVerificationEmail(auth.currentUser);
        }
      },
      refreshUser: async () => {
        if (auth.currentUser) {
          const updated = await refreshCurrentUser(auth.currentUser);
          setUser(updated);
        }
      },
      updateDisplayName: async (name: string) => {
        if (user && name.trim()) {
          const updated = await updateUserDisplayName(user, name.trim());
          setUser(updated);
        }
      },
      deleteAccount: async () => {
        if (user) {
          await deleteUserAccount(user);
          setUser(null);
        }
      },
    }),
    [isGuest, loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
