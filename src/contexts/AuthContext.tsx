import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, isFirebaseEnabled } from '../lib/firebase';
import type { UserProfile } from '../types';

interface AuthContextValue {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, profile: Partial<UserProfile>) => Promise<void>;
  signOut: () => Promise<void>;
  signInDemo: () => void;
  isAdmin: boolean;
  isCoach: boolean;
  isParent: boolean;
  isPlayer: boolean;
  isFirebaseAvailable: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);
  const firebaseAvailable = isFirebaseEnabled();

  useEffect(() => {
    if (demoMode) {
      setLoading(false);
      return;
    }
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser && db) {
        try {
          const profileRef = doc(db, 'users', firebaseUser.uid);
          const snap = await getDoc(profileRef);
          setProfile(snap.exists() ? { uid: firebaseUser.uid, ...snap.data() } as UserProfile : null);
        } catch {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [demoMode]);

  const signIn = async (email: string, password: string) => {
    if (!auth) {
      throw new Error('Firebase no está configurado. Usa "Entrar en modo demostración".');
    }
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUp = async (email: string, password: string, profileData: Partial<UserProfile>) => {
    if (!auth || !db) {
      throw new Error('Firebase no está configurado. Configura las variables de entorno.');
    }
    const { user: newUser } = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', newUser.uid), {
      uid: newUser.uid,
      email: newUser.email,
      displayName: profileData.displayName ?? '',
      role: profileData.role ?? 'parent',
      playerId: profileData.playerId,
      childrenIds: profileData.childrenIds ?? [],
    });
  };

  const signOut = async () => {
    if (demoMode) {
      setDemoMode(false);
      setUser(null);
      setProfile(null);
      return;
    }
    if (auth) await firebaseSignOut(auth);
  };

  const signInDemo = () => {
    const demoProfile: UserProfile = {
      uid: 'demo-uid',
      email: 'demo@equipo.local',
      displayName: 'Entrenador Demo',
      role: 'coach',
    };
    setUser({ uid: demoProfile.uid, email: demoProfile.email } as FirebaseUser);
    setProfile(demoProfile);
    setDemoMode(true);
    setLoading(false);
  };

  const value: AuthContextValue = {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    signInDemo,
    isAdmin: profile?.role === 'admin',
    isCoach: profile?.role === 'coach' || profile?.role === 'admin',
    isParent: profile?.role === 'parent',
    isPlayer: profile?.role === 'player',
    isFirebaseAvailable: firebaseAvailable,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
