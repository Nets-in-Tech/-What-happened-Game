import { create } from "zustand";

interface GameState { 
    page: boolean; // true = welcome screen, false = start screen 
    time: number; 
    // actions 
    togglePage: () => void; 
    setPage: (value: boolean) => void; 
    setTime: (value: number) => void; 
    incrementTime: (amount: number) => void; 
}

export const useGameStore = create<GameState>((set) => ({
  page: true,          // true = welcome screen, false = start screen
  time: 0,

  // actions
  togglePage: () => set((state) => ({ page: !state.page })),
  setPage: (value) => set({ page: value }),
  setTime: (value) => set({ time: value }),
  incrementTime: (amount) => set((state) => ({ time: state.time + amount })),
}));