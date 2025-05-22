import { EMOJI_EMOTIONS_MAP } from "@/core/constants";
import { emotionsQueries } from "@/core/entities/emotions";
import { useState } from "react";

export const useEmotionsList = () => {
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const { data: emotions } = emotionsQueries.useEmotionsDictQuery({
    select: (data) =>
      data?.map((item) => ({ ...item, emoji: EMOJI_EMOTIONS_MAP[item.name] })),
  });
  const toggleEmotion = (id: string) => {
    const isSelected = selectedEmotions.includes(id);
    let newSelected;

    if (isSelected) {
      newSelected = selectedEmotions.filter((item) => item !== id);
    } else {
      newSelected = [...selectedEmotions, id];
    }

    setSelectedEmotions(newSelected);
  };
  const addSelectedEmotions = (ids: string[]) => {
    setSelectedEmotions((prev) => Array.from(new Set([...prev, ...ids])));
  };
  return { emotions, selectedEmotions, toggleEmotion, addSelectedEmotions };
};
