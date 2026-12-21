import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { MOCK_NOTIFICATIONS } from '@/lib/mock-notifications';
import type { AppNotification } from '@/types/notification';

type State = {
  items: AppNotification[];
  readIds: string[];
};

type Actions = {
  markRead: (id: string) => void;
  markAllRead: () => void;
};

export const useNotificationsStore = create<State & Actions>()(
  persist(
    (set) => ({
      items: MOCK_NOTIFICATIONS,
      readIds: ['n5', 'n6'],
      markRead: (id) => set((s) => (s.readIds.includes(id) ? s : { readIds: [...s.readIds, id] })),
      markAllRead: () => set((s) => ({ readIds: s.items.map((n) => n.id) })),
    }),
    {
      name: 'notifications',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ readIds: s.readIds }),
    },
  ),
);

export function useUnreadCount() {
  return useNotificationsStore((s) => s.items.filter((n) => !s.readIds.includes(n.id)).length);
}
