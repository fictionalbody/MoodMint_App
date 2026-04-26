import { Button, Card, Flex, Slider, Space, Typography } from "antd";
import { useEmotionsList, useFeelingsList } from "./hooks";

import { MOOD_ICONS } from "@/core/constants";
import { TagsList } from "@/components";
import { emotionsMutations } from "@/core/entities/emotions";
import { feelingsMutations } from "@/core/entities/feelings";
import { moodsMutations } from "@/core/entities/mood";
import { useState } from "react";
import { useStyles } from "./mood-estimate.comp.styles";

const { Title } = Typography;
export const MoodEstimate = () => {
  const classes = useStyles();
  const [moodRate, setMoodRate] = useState(6);
  const { feelings, selectedFeelings, toggleFeeling } = useFeelingsList();
  const { emotions, selectedEmotions, toggleEmotion } = useEmotionsList();

  const {
    isSuccess: isSuccessEmotions,
    isPending: isPendingEmotions,
    mutate: mutateEmotions,
  } = emotionsMutations.useEmotionsMutation();

  const {
    isSuccess: isSuccessFeelings,
    isPending: isPendingFeelings,
    mutate: mutateFeelings,
  } = feelingsMutations.useFeelingsMutation();

  const {
    isSuccess,
    isPending: isPendingMoodMutation,
    mutate: mutateMood,
  } = moodsMutations.useMoodMutation();

  const saveMood = () => {
    const createdAt = new Date().toISOString();

    mutateMood(
      { rating: moodRate, createdAt },
      {
        onSuccess: () => {
          mutateEmotions({ emotions: selectedEmotions, createdAt });
          mutateFeelings({ feelings: selectedFeelings, createdAt });
        },
      }
    );
  };
  return (
    <Card loading={isPendingMoodMutation || isSuccess}>
      <Title level={4}>What's your mood like today?</Title>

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
        <Space direction="vertical" size="middle">
          {emotions && (
            <div>
              <Title level={5}>Emotions</Title>
              <TagsList
                data={emotions}
                isDisabled={selectedEmotions.length >= 3}
                onToggle={toggleEmotion}
                selected={selectedEmotions}
              />
            </div>
          )}
          {feelings && (
            <div>
              <Title level={5}>Feelings</Title>
              <TagsList
                data={feelings}
                isDisabled={selectedFeelings.length >= 3}
                onToggle={toggleFeeling}
                selected={selectedFeelings}
              />
            </div>
          )}
        </Space>

        <Button
          className={classes.btn}
          type="primary"
          onClick={saveMood}
          loading={
            isPendingMoodMutation || isPendingEmotions || isPendingFeelings
          }
          disabled={
            isPendingMoodMutation ||
            isSuccess ||
            isSuccessEmotions ||
            !selectedEmotions.length ||
            isSuccessFeelings ||
            !selectedFeelings.length
          }
        >
          Apply
        </Button>
      </Flex>
    </Card>
  );
};
