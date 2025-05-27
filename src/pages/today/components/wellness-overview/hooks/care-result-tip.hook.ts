import { useCallback, useEffect, useMemo, useState } from "react";

import dayjs from "dayjs";

const DEFAULT_TIP_INDEX = 0;
const indexTips = [0, 1, 2, 3];
const careResultStoreKey = "careResult";

const getCareResultStore = () => {
  const now = dayjs();
  const defaultStore = { index: DEFAULT_TIP_INDEX, date: now.toISOString() };

  try {
    const stored = localStorage.getItem(careResultStoreKey);
    if (!stored) return { careResultStore: defaultStore, now, stored: null };

    const parsed = JSON.parse(stored);

    const isValidIndex =
      typeof parsed.index === "number" && indexTips.includes(parsed.index);
    const isValidDate =
      typeof parsed.date === "string" && dayjs(parsed.date).isValid();

    if (!isValidIndex || !isValidDate) {
      return { careResultStore: defaultStore, now, stored: null };
    }

    return { careResultStore: parsed, now, stored };
  } catch {
    // у випадку помилки JSON.parse
    return { careResultStore: defaultStore, now, stored: null };
  }
};

const setCareResultStore = (store: { index: number; date: string }) => {
  localStorage.setItem(careResultStoreKey, JSON.stringify(store));
};

const getNextTipIndex = (currentIndex: number) => {
  const next = currentIndex + 1;
  return next >= indexTips.length ? DEFAULT_TIP_INDEX : next;
};

const updateCareResultStore = (newIndex: number) => {
  const now = dayjs();
  const updatedStore = { index: newIndex, date: now.toISOString() };
  setCareResultStore(updatedStore);
  return updatedStore;
};

export function useCareResultTip() {
  const [indexTip, setIndexTip] = useState<null | number>(null);
  const [seenCount, setSeenCount] = useState<number>(0);

  useEffect(() => {
    const { careResultStore, now, stored } = getCareResultStore();
    const isSameDay = dayjs(careResultStore.date).isSame(now, "day");
    let updatedStore = careResultStore;
    if (!isSameDay) {
      const nextIndex = getNextTipIndex(careResultStore.index);
      updatedStore = updateCareResultStore(nextIndex);
    } else if (!stored) {
      setCareResultStore(careResultStore);
    }
    setIndexTip(updatedStore.index);
    setSeenCount(1);
  }, []);

  const handleEmptyData = useCallback(() => {
    setSeenCount((prevCount) => {
      const newCount = prevCount + 1;

      if (newCount >= indexTips.length) {
        setIndexTip(null);
        updateCareResultStore(DEFAULT_TIP_INDEX);
        return 0;
      } else {
        setIndexTip((prevIndex) => {
          const current = prevIndex === null ? DEFAULT_TIP_INDEX : prevIndex;
          const next = getNextTipIndex(current);
          updateCareResultStore(next);
          return next;
        });
        return newCount;
      }
    });
  }, []);

  const isAllStepsEmpty = useMemo((): boolean => {
    return seenCount >= indexTips.length;
  }, [seenCount]);

  return { indexTip, handleEmptyData, isAllStepsEmpty };
}
