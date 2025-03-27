import { Button, Card, Flex, Slider, Typography } from "antd";

import { MOOD_ICONS } from "@/core/constants";
import { moodsMutations } from "@/core/entities/mood";
import { useState } from "react";

const { Title } = Typography;
export const MoodEstimate = () => {
  const [moodRate, setMoodRate] = useState(6);

  const { isPending: isPendingMoodMutation, mutate: mutateMood } =
    moodsMutations.useMoodMutation();

  const saveMood = () => {
    mutateMood({ rating: moodRate });
  };
  return (
    <Card>
      <Title level={4}>How are you feeling today?</Title>

      <Flex align="center" vertical>
        <div style={{ fontSize: 48 }}>{MOOD_ICONS[moodRate]}</div>
        <div style={{ width: "100%" }}>
          <Slider
            min={1}
            max={10}
            step={1}
            value={moodRate}
            onChange={(val) => setMoodRate(val)}
          />
        </div>
        <Button
          type="primary"
          onClick={saveMood}
          loading={isPendingMoodMutation}
          style={{ marginTop: 16 }}
        >
          Save mood
        </Button>
      </Flex>
    </Card>
  );
};
