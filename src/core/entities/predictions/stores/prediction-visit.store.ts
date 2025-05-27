import { LOCAL_STORAGE_KEYS } from "@/configs";
import { create } from "zustand";
import dayjs from "dayjs";
import { persist } from "zustand/middleware";

type PredictionPopupStore = {
  isPredictionOpen: boolean;
  isVisitedToday: boolean;
  lastVisitDate: string | null;
  togglePrediction: () => void;
};

export const usePredictionVisitStore = create<PredictionPopupStore>()(
  persist(
    (set, get) => ({
      isPredictionOpen: false,
      isVisitedToday: false,
      lastVisitDate: null,

      togglePrediction: () => {
        const { isPredictionOpen } = get();
        const now = dayjs();

        if (!isPredictionOpen) {
          set({
            isPredictionOpen: true,
            isVisitedToday: true,
            lastVisitDate: now.toISOString(),
          });
        } else {
          set({ isPredictionOpen: false });
        }
      },
    }),
    {
      name: LOCAL_STORAGE_KEYS.zustandPredictionVisit,
      onRehydrateStorage: () => (state) => {
        if (!state) return;

        const isToday =
          !!state.lastVisitDate &&
          dayjs(state.lastVisitDate).isSame(dayjs(), "day");

        state.isVisitedToday = isToday;
        state.isPredictionOpen = false;
      },
    }
  )
);
