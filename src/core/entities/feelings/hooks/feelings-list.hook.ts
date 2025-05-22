import { EMOJI_FEELINGS_MAP } from "@/core/constants";
import { feelingsQueries } from "@/core/entities/feelings";
import { useState } from "react";

export const useFeelingsList = () => {
  const [selectedFeelings, setSelectedFeelings] = useState<string[]>([]);
  const { data: feelings } = feelingsQueries.useFeelingsDictQuery({
    select: (data) =>
      data?.map((item) => ({ ...item, emoji: EMOJI_FEELINGS_MAP[item.name] })),
  });
  const toggleFeeling = (id: string) => {
    const isSelected = selectedFeelings.includes(id);
    let newSelected;

    if (isSelected) {
      newSelected = selectedFeelings.filter((item) => item !== id);
    } else {
      newSelected = [...selectedFeelings, id];
    }

    setSelectedFeelings(newSelected);
  };

  const addSelectedFeelings = (ids: string[]) => {
    setSelectedFeelings((prev) => Array.from(new Set([...prev, ...ids])));
  };

  return { feelings, selectedFeelings, toggleFeeling, addSelectedFeelings };
};
