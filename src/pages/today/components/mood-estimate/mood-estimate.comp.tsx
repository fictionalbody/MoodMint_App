import { Button, Card, Flex, Slider, Typography } from "antd";

import { EmotionsList } from "../emotions-list";
import { MOOD_ICONS } from "@/core/constants";
import { emotionsMutations } from "@/core/entities/emotions";
import { moodsMutations } from "@/core/entities/mood";
import { useState } from "react";
import { useStyles } from "./mood-estimate.comp.styles";

const { Title } = Typography;
export const MoodEstimate = () => {
  const classes = useStyles();
  const [moodRate, setMoodRate] = useState(6);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);

  const toggleEmotion = (id: string) => {
    const isSelected = selectedEmotions.includes(id);
    let newSelected;

    if (isSelected) {
      newSelected = selectedEmotions.filter((item) => item !== id);
    } else {
      if (selectedEmotions.length >= 3) {
        return;
      }
      newSelected = [...selectedEmotions, id];
    }

    setSelectedEmotions(newSelected);
  };

  const {
    isSuccess: isSuccessEmotions,
    isPending: isPendingEmotions,
    mutate: mutateEmotions,
  } = emotionsMutations.useEmotionsMutation();

  const {
    isSuccess,
    isPending: isPendingMoodMutation,
    mutate: mutateMood,
  } = moodsMutations.useMoodMutation();

  const saveMood = () => {
    mutateMood({ rating: moodRate });
    mutateEmotions({ emotions: selectedEmotions });
  };
  return (
    <Card loading={isPendingMoodMutation || isSuccess}>
      <Title level={4}>How are you feeling today?</Title>

      <Flex align="center" vertical>
        <div className={classes.iconMood}>{MOOD_ICONS[moodRate]}</div>
        <div className={classes.slider}>
          <Slider
            min={1}
            max={10}
            step={1}
            value={moodRate}
            dots
            autoFocus
            onChange={(val) => setMoodRate(val)}
          />
        </div>
        <EmotionsList
          isDisabled={selectedEmotions.length >= 3}
          onToggle={toggleEmotion}
          selected={selectedEmotions}
        />
        <Button
          className={classes.btn}
          type="primary"
          onClick={saveMood}
          loading={isPendingMoodMutation || isPendingEmotions}
          disabled={
            isPendingMoodMutation ||
            isSuccess ||
            isSuccessEmotions ||
            !selectedEmotions.length
          }
        >
          Apply
        </Button>
      </Flex>
    </Card>
  );
};
