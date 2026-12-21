import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { clearToken, saveToken } from '@/lib/secure-session';
import type { AuthSession, AuthUser } from '@/types/auth';

type AuthState = {
  user: AuthUser | null;
  hasHydrated: boolean;
};

type AuthActions = {
  setSession: (session: AuthSession) => Promise<void>;
  signOut: () => Promise<void>;
  setHasHydrated: (value: boolean) => void;
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      user: null,
      hasHydrated: false,
      setSession: async ({ token, user }) => {
        await saveToken(token);
        set({ user });
      },
      signOut: async () => {
        await clearToken();
        set({ user: null });
      },
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ user: s.user }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
