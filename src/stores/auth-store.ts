import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { clearToken, saveToken } from '@/lib/secure-session';
import type { AuthSession, AuthUser } from '@/types/auth';

type AuthState = {
  user: AuthUser | null;
  hasHydrated: boolean;
  /** Face ID / fingerprint unlock is switched on for this device. */
  biometricEnabled: boolean;
  /** The one-time "Enable Face ID?" offer has been shown. */
  biometricPrompted: boolean;
  /** Runtime only: session exists but needs a biometric unlock. */
  locked: boolean;
};

type AuthActions = {
  setSession: (session: AuthSession) => Promise<void>;
  signOut: () => Promise<void>;
  setHasHydrated: (value: boolean) => void;
  setBiometricEnabled: (value: boolean) => void;
  setBiometricPrompted: () => void;
  lock: () => void;
  unlock: () => void;
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      user: null,
      hasHydrated: false,
      biometricEnabled: false,
      biometricPrompted: false,
      locked: false,
      setSession: async ({ token, user }) => {
        await saveToken(token);
        set({ user, locked: false });
      },
      signOut: async () => {
        await clearToken();
        set({ user: null, locked: false, biometricEnabled: false, biometricPrompted: false });
      },
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setBiometricEnabled: (biometricEnabled) => set({ biometricEnabled }),
      setBiometricPrompted: () => set({ biometricPrompted: true }),
      lock: () => set((s) => (s.user && s.biometricEnabled ? { locked: true } : s)),
      unlock: () => set({ locked: false }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        user: s.user,
        biometricEnabled: s.biometricEnabled,
        biometricPrompted: s.biometricPrompted,
      }),
      onRehydrateStorage: () => (state) => {
        // A returning member with biometrics on must unlock before seeing the app.
        state?.lock();
        state?.setHasHydrated(true);
      },
    },
  ),
);
