import { WellnessTipConfig, WellnessTipsData } from "../wellness-overview.comp";
import { useEffect, useState } from "react";

import dayjs from "dayjs";

const CARE_RESULT_STORE_KEY = "careResultTip";

const saveTipIdxToStorage = (idx: number, date: string) => {
  localStorage.setItem(CARE_RESULT_STORE_KEY, JSON.stringify({ idx, date }));
};

const getTipIdxFromStorage = (): { idx: number; date: string } | null => {
  try {
    const stored = localStorage.getItem(CARE_RESULT_STORE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    if (typeof parsed.idx === "number" && typeof parsed.date === "string") {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
};

function getNextAvailableTipIdx(
  currentIdx: number,
  tipsConfig: WellnessTipConfig[],
  data: WellnessTipsData
): number {
  const total = tipsConfig.length;
  for (let i = 1; i <= total; i++) {
    const nextIdx = (currentIdx + i) % total;
    if (tipsConfig[nextIdx].canShow(data)) return nextIdx;
  }
  return -1;
}

export function useCareResultTip(
  data: WellnessTipsData,
  tipsConfig: WellnessTipConfig[]
) {
  const [activeTipIndex, setActiveTipIndex] = useState<number>(0);

  useEffect(() => {
    const now = dayjs();
    const stored = getTipIdxFromStorage();
    let idx = 0;

    if (!tipsConfig.some((tip) => tip.canShow(data))) {
      setActiveTipIndex(-1);
      return;
    }

    if (!stored || !dayjs(stored.date).isSame(now, "day")) {
      idx = getNextAvailableTipIdx(stored?.idx ?? -1, tipsConfig, data);
    } else {
      if (tipsConfig[stored.idx]?.canShow(data)) {
        idx = stored.idx;
      } else {
        idx = getNextAvailableTipIdx(stored.idx, tipsConfig, data);
      }
    }

    setActiveTipIndex(idx);
    if (idx !== -1) saveTipIdxToStorage(idx, now.toISOString());
  }, [data, tipsConfig]);

  return { activeTipIndex };
}
