import { create } from "zustand";

export const useGameStore = create((set) => ({
  page: true,          // true = welcome screen, false = start screen
  time: 0,

  // actions
  togglePage: () => set((state) => ({ page: !state.page })),
  setPage: (value) => set({ page: value }),
  setTime: (value) => set({ time: value }),
  incrementTime: (amount) => set((state) => ({ time: state.time + amount })),
}));
