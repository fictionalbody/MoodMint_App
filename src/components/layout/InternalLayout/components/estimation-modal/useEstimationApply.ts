import { Dispatch, SetStateAction, useCallback } from "react";
import { message } from "antd";
import dayjs from "dayjs";
import { TStep } from "./estimation-modal.comp.types";
import { CareTipCategoryItem } from "./care-tips";
import {
  EmotionDto,
  FeelingDto,
  ThoughtListDto,
} from "@/generated-base-api/data-contracts";

export interface Emotion {
  id: string;
  name: string;
  emoji?: string;
}

export interface Feeling {
  id: string;
  name: string;
  emoji?: string;
}

export interface Thought {
  id?: string;
  content: string;
  title?: string;
}
type CareTip = CareTipCategoryItem & { messageIndex: number };

type MutationFn<V = any> = (variables: V, options?: any) => void;

interface UseEstimationApplyArgs {
  isSuccessExistEmotions: boolean;
  isSuccessExistFeelings: boolean;
  isSuccessExistThought: boolean;

  existEmotions?: EmotionDto[];
  selectedEmotions: string[];
  emotions: Emotion[];
  mutateEmotions: MutationFn<{ emotions: string[] }>;
  mutateUpdateEmotions: MutationFn<{ emotions: string[] }>;

  existFeelings?: FeelingDto[];
  selectedFeelings: string[];
  feelings: Feeling[];
  mutateFeelings: MutationFn<{ feelings: string[] }>;
  mutateUpdateFeelings: MutationFn<{ feelings: string[] }>;

  existThoughts?: ThoughtListDto;
  thought: Thought;
  thoughtMutation: MutationFn<{ content: string; title: string }>;
  updThoughtMutation: MutationFn<{
    id: string;
    thought: { content: string; title?: string };
  }>;

  rating: number;
  setTip: Dispatch<SetStateAction<CareTip | null>>;
  setStep: Dispatch<SetStateAction<TStep | null>>;
}

export function useEstimationApply({
  isSuccessExistEmotions,
  isSuccessExistFeelings,
  isSuccessExistThought,
  existEmotions,
  selectedEmotions,
  emotions = [],
  mutateEmotions,
  mutateUpdateEmotions,
  existFeelings,
  selectedFeelings,
  feelings = [],
  mutateFeelings,
  mutateUpdateFeelings,
  existThoughts,
  thought,
  thoughtMutation,
  updThoughtMutation,
  rating = 0,
  setTip,
  setStep,
}: UseEstimationApplyArgs) {
  const handleApply = useCallback(() => {
    if (!isSuccessExistEmotions) {
      message.error(
        "Could not load 'feeling inside' options. Please try again later."
      );
      return;
    }
    if (!isSuccessExistFeelings) {
      message.error(
        "Could not load 'feeling in body' options. Please try again later."
      );
      return;
    }
    if (!isSuccessExistThought) {
      message.error("Could not load thought options. Please try again later.");
      return;
    }

    let mutationsStarted = 0;
    let mutationsCompleted = 0;

    const checkAllCompleted = async () => {
      if (mutationsCompleted === mutationsStarted) {
        const { careTips } = await import("./care-tips");
        type Tip = (typeof careTips.emotions)[string];
        type StoreTip = Tip & { messageIndex: number };
        const selectedTips: Tip[] = [];

        const selectedEmotionIds = new Set(selectedEmotions);
        const selectedEmotionNames: string[] = [];
        for (const emotion of emotions ?? []) {
          if (selectedEmotionIds.has(emotion.id)) {
            selectedEmotionNames.push(emotion.name);
          }
        }
        selectedEmotionNames.forEach((emotion) => {
          selectedTips.push(careTips.emotions[emotion]);
        });

        const selectedFeelingIds = new Set(selectedFeelings);
        const selectedFeelingNames: string[] = [];
        for (const feeling of feelings ?? []) {
          if (selectedFeelingIds.has(feeling.id)) {
            selectedFeelingNames.push(feeling.name);
          }
        }
        selectedFeelingNames.forEach((feeling) => {
          selectedTips.push(careTips.feelings[feeling]);
        });

        const mood = Math.round(+rating);
        selectedTips.push(careTips.moods[mood]);

        const lowestTip = selectedTips.reduce((min, item) =>
          item.score < min.score ? item : min
        );

        const keyTipStore = "careTip";
        const generateRandomUnique = (previous?: number) => {
          const arr = Array.from(
            { length: lowestTip.messages.length },
            (_, i) => i
          );
          const options =
            previous !== undefined ? arr.filter((n) => n !== previous) : arr;
          const index = Math.floor(Math.random() * options.length);
          return options[index];
        };
        const localStorageTip = localStorage.getItem(keyTipStore);
        const previousTip = localStorageTip
          ? (JSON.parse(localStorageTip) as StoreTip)
          : null;
        const messageIndex = generateRandomUnique(previousTip?.messageIndex);
        const newTip = { ...lowestTip, messageIndex };
        localStorage.setItem(keyTipStore, JSON.stringify(newTip));

        setTip(newTip);
        setStep(() => "result");
      }
    };

    const isExistEmotions = existEmotions?.length !== 0;
    const isSelectedEmotions = selectedEmotions.length !== 0;
    if (!(!isExistEmotions && !isSelectedEmotions)) {
      mutationsStarted++;
      const mutationFn = isExistEmotions
        ? mutateUpdateEmotions
        : mutateEmotions;
      mutationFn(
        { emotions: selectedEmotions },
        {
          onSuccess: () => {
            mutationsCompleted++;
            checkAllCompleted();
          },
        }
      );
    }

    const isExistFeelings = existFeelings?.length !== 0;
    const isSelectedFeelings = selectedFeelings.length !== 0;
    if (!(!isExistFeelings && !isSelectedFeelings)) {
      mutationsStarted++;
      const mutationFn = isExistFeelings
        ? mutateUpdateFeelings
        : mutateFeelings;
      mutationFn(
        { feelings: selectedFeelings },
        {
          onSuccess: () => {
            mutationsCompleted++;
            checkAllCompleted();
          },
        }
      );
    }

    const existThought = existThoughts?.thoughts[0];
    const isExistThought = !!existThought && existThought.content !== "";
    const isThought = thought.content.trim() !== "";
    if (!(!isExistThought && !isThought)) {
      mutationsStarted++;
      if (isExistThought) {
        updThoughtMutation(
          {
            id: thought.id!,
            thought: {
              content: thought.content,
              title: existThoughts?.thoughts[0].title,
            },
          },
          {
            onSuccess: () => {
              mutationsCompleted++;
              checkAllCompleted();
            },
          }
        );
      } else {
        thoughtMutation(
          {
            content: thought.content,
            title: dayjs().format("YYYY-MM-DD"),
          },
          {
            onSuccess: () => {
              mutationsCompleted++;
              checkAllCompleted();
            },
          }
        );
      }
    }

    checkAllCompleted();
  }, [
    isSuccessExistEmotions,
    isSuccessExistFeelings,
    isSuccessExistThought,
    existEmotions,
    selectedEmotions,
    emotions,
    mutateEmotions,
    mutateUpdateEmotions,
    existFeelings,
    selectedFeelings,
    feelings,
    mutateFeelings,
    mutateUpdateFeelings,
    existThoughts,
    thought,
    thoughtMutation,
    updThoughtMutation,
    rating,
    setTip,
    setStep,
  ]);

  return { handleApply };
}
