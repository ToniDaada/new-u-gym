import { create } from 'zustand';

type GymState = {
  occupancy: number;
  /** ISO timestamps of this member's visits */
  visits: string[];
  lastCheckInAt: string | null;
};

type GymActions = {
  checkIn: () => void;
};

export const useGymStore = create<GymState & GymActions>((set) => ({
  occupancy: 32,
  visits: [],
  lastCheckInAt: null,
  checkIn: () =>
    set((s) => {
      const now = new Date().toISOString();
      return { occupancy: s.occupancy + 1, visits: [...s.visits, now], lastCheckInAt: now };
    }),
}));
