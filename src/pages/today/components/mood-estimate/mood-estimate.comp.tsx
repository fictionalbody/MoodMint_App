import { Button, Card, Flex, Slider, Typography } from "antd";

import { MOOD_ICONS } from "@/core/constants";
import { moodsMutations } from "@/core/entities/mood";
import { useState } from "react";
import { useStyles } from "./mood-estimate.comp.styles";

const { Title } = Typography;
export const MoodEstimate = () => {
  const classes = useStyles();
  const [moodRate, setMoodRate] = useState(6);

  const {
    isSuccess,
    isPending: isPendingMoodMutation,
    mutate: mutateMood,
  } = moodsMutations.useMoodMutation();

  const saveMood = () => {
    mutateMood({ rating: moodRate });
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
        <Button
          className={classes.btn}
          type="primary"
          onClick={saveMood}
          loading={isPendingMoodMutation}
          disabled={isPendingMoodMutation || isSuccess}
        >
          Save mood
        </Button>
      </Flex>
    </Card>
  );
};
