import { create } from "zustand";

type EstimationTodayStore = {
  date: string | null;
  //ISO
  setDate: (date: string) => void;
  clearDate: () => void;
};

export const useEstimationManageStore = create<EstimationTodayStore>((set) => ({
  date: null,
  setDate: (date) => set({ date: date }),
  clearDate: () => set({ date: null }),
}));
