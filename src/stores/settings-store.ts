import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemePreference = 'system' | 'light' | 'dark';

type SettingsState = {
  theme: ThemePreference;
  weeklyGoal: number;
  notifications: boolean;
};

type SettingsActions = {
  setTheme: (theme: ThemePreference) => void;
  setWeeklyGoal: (goal: number) => void;
  setNotifications: (on: boolean) => void;
};

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    (set) => ({
      theme: 'system',
      weeklyGoal: 4,
      notifications: true,
      setTheme: (theme) => set({ theme }),
      setWeeklyGoal: (weeklyGoal) => set({ weeklyGoal }),
      setNotifications: (notifications) => set({ notifications }),
    }),
    { name: 'settings', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
