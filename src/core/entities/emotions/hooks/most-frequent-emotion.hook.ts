import { UserEmotionDto } from "@/generated-base-api/data-contracts";
import { emotionsQueries } from "..";
import { getMostFrequent } from "@/utils";
import { useMemo } from "react";

//TEMPORARY SOLUTION. TYPE MUST BE IN DATABASE
const emotionTypes = {
  Calm: "positive",
  Happy: "positive",
  Energetic: "positive",
  Frisky: "positive",

  "Mood swings": "negative",
  Irritated: "negative",
  Sad: "negative",
  Anxious: "negative",
  Depressed: "negative",
  "Feeling guilty": "negative",
  "Obsessive thoughts": "negative",
  "Low energy": "negative",
  Apathetic: "negative",
  Confused: "negative",
  "Very self-critical": "negative",
} as const;

type EmotionName = keyof typeof emotionTypes;

function getEmotionType(emotionName: EmotionName): "positive" | "negative" {
  return emotionTypes[emotionName as EmotionName] ?? undefined;
}

export const useMostFrequentEmotion = (emotions?: UserEmotionDto[]) => {
  const {
    data: emotionsDict,
    isLoading: isDictLoading,
    error,
  } = emotionsQueries.useEmotionsDictQuery();
  const isLoading = isDictLoading || emotions === undefined;

  const mostFrequentEmotion = useMemo(() => {
    if (!emotions?.length || !emotionsDict?.length) return null;
    const mostFrequentEmotionId = getMostFrequent(emotions, "emotionId");
    if (!mostFrequentEmotionId) return null;

    const found = emotionsDict.find(
      (emotion) => emotion.id === mostFrequentEmotionId
    );
    return found ?? null;
  }, [emotionsDict, emotions]);

  return {
    mostFrequentEmotion: mostFrequentEmotion
      ? {
          name: mostFrequentEmotion?.name,
          type: getEmotionType(mostFrequentEmotion?.name as EmotionName),
        }
      : null,
    isLoading,
    error,
  };
};
