import { useMemo, useRef } from "react";

import { MoodDto } from "@/generated-base-api/data-contracts";
import dayjs from "dayjs";
import { moodsTypes } from "@/core/entities/mood";

export const MOOD_BAR_ITEMS = [
  { name: "mood1", label: "down", rating: 1 },
  { name: "mood2", label: "tired", rating: 2 },
  { name: "mood3", label: "okay", rating: 3 },
  { name: "mood4", label: "good", rating: 4 },
  { name: "mood5", label: "great", rating: 5 },
] as const;

interface MoodStatsResult {
  swingsChartData: ReturnType<typeof getMoodSwingsChartData>;
  moodBarData: ReturnType<typeof getMoodStatsBarData>;
}

export function useMoodStats(moods: MoodDto[], selectedMonth?: string) {
  // ключ для кешу
  const key = selectedMonth || "all";
  const cache = useRef<Map<string, MoodStatsResult>>(new Map());

  // завжди рахуємо через useMemo, але використовуємо кеш як оптимізацію
  const result = useMemo(() => {
    if (cache.current.has(key) && cache.current.get(key)) {
      return cache.current.get(key)!;
    }
    const from = selectedMonth ? dayjs(selectedMonth).startOf("month") : null;
    const to = selectedMonth ? dayjs(selectedMonth).endOf("month") : null;
    const filteredMoods =
      from && to
        ? moods.filter((mood) => {
            const date = dayjs(mood.createdAt);
            return (
              (date.isAfter(from) || date.isSame(from, "day")) &&
              (date.isBefore(to) || date.isSame(to, "day"))
            );
          })
        : moods;

    const swingsChartData = getMoodSwingsChartData(filteredMoods).reverse();
    const moodBarData = getMoodStatsBarData(filteredMoods);

    const computed: MoodStatsResult = { swingsChartData, moodBarData };
    cache.current.set(key, computed);
    return computed;
  }, [moods, selectedMonth]);

  return result;
}

function getMoodSwingsChartData(moods: MoodDto[]) {
  return moods.map((mood) => ({
    day: dayjs(mood.createdAt).date(),
    mood: mood.rating,
  }));
}

function getMoodStatsBarData(
  moods: MoodDto[]
): { name: moodsTypes.TMoodAliases; label: string; percent: number }[] {
  const total = moods.length;
  if (total === 0) {
    return MOOD_BAR_ITEMS.map(({ name, label }) => ({
      name,
      label,
      percent: 0,
    }));
  }

  // Порахувати кількість для кожного рейтингу одним проходом
  const countByRating = new Array(6).fill(0); // [0, ... 5]
  for (let i = 0; i < total; i++) {
    countByRating[moods[i].rating]++;
  }

  // Знайти скільки унікальних настроїв є
  const uniqueRatings = MOOD_BAR_ITEMS.filter(
    (item) => countByRating[item.rating] > 0
  );
  const uniqueCount = uniqueRatings.length;

  if (uniqueCount > 0 && total === uniqueCount) {
    // Якщо всі оцінки різні (наприклад 3 оцінки різного настрою), розподіли рівно
    const percent = Math.floor(100 / uniqueCount);
    return MOOD_BAR_ITEMS.map(({ name, label, rating }) => ({
      name,
      label,
      percent: countByRating[rating] > 0 ? percent : 0,
    }));
  }
  let itemsWithRaw = MOOD_BAR_ITEMS.map((item) => {
    const raw = (countByRating[item.rating] / total) * 100;
    return { ...item, raw, percent: Math.floor(raw) };
  });

  let sum = itemsWithRaw.reduce((s, i) => s + i.percent, 0);
  let diffs = itemsWithRaw.map((i, idx) => ({
    idx,
    diff: i.raw - i.percent,
  }));
  diffs.sort((a, b) => b.diff - a.diff);

  for (let i = 0; sum < 100 && i < diffs.length; i++) {
    itemsWithRaw[diffs[i].idx].percent++;
    sum++;
  }

  return itemsWithRaw.map(({ name, label, percent }) => ({
    name,
    label,
    percent,
  }));
}
