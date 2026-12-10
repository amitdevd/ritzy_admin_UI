import React, { createContext, useContext, useMemo, useState } from 'react';
import { Platform } from 'react-native';

export type Role = 'admin' | 'subadmin';
type User = { name: string; role: Role };
interface AuthState {
  user: User | null;
  signIn: (role: Role) => void;
  signOut: () => void;
}

const KEY = 'ritzy.admin.session';
const Ctx = createContext<AuthState>({ user: null, signIn: () => {}, signOut: () => {} });

// Web keeps the session across refreshes. On native, plug in expo-secure-store with your real token.
const store = {
  get(): User | null {
    if (Platform.OS !== 'web') return null;
    try {
      const raw = globalThis.localStorage?.getItem(KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  },
  set(u: User | null) {
    if (Platform.OS !== 'web') return;
    try {
      if (u) globalThis.localStorage?.setItem(KEY, JSON.stringify(u));
      else globalThis.localStorage?.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
  },
};

/** Demo session. Replace signIn with your OTP/password API calls. */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => store.get());
  const value = useMemo(
    () => ({
      user,
      signIn: (role: Role) => {
        const u = { name: role === 'admin' ? 'System Admin' : 'Sub Admin · Noida', role };
        store.set(u);
        setUser(u);
      },
      signOut: () => {
        store.set(null);
        setUser(null);
      },
    }),
    [user],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
