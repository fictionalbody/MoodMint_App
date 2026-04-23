import { Card, Flex, Typography } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

import { useStyles } from "./comparison-card.comp.styles";

const { Text } = Typography;

const MOOD_SAD_SRC = "/elephant-stickers/mood1.webp";
const MOOD_HAPPY_SRC = "/elephant-stickers/mood5.webp";

const COMPARISON = [
  { label: "Mood clarity", now: "Foggy", goal: "Crystal clear" },
  { label: "Emotional balance", now: "Up & down", goal: "Steady" },
  { label: "Self-awareness", now: "Guessing", goal: "Finally clicking" },
];

export const ComparisonCard: React.FC = () => {
  const classes = useStyles();

  return (
    <Card>
      <Flex align="center" className={classes.baTabBar}>
        <Text className={classes.baTab}>Now</Text>
        <div className={classes.baTabDivider} />
        <Text className={classes.baTab}>Your Goal</Text>
      </Flex>

      <Flex align="center" justify="center" className={classes.baImagesRow}>
        <img className={classes.baMascot} src={MOOD_SAD_SRC} alt="Now" />
        <DoubleRightOutlined className={classes.baArrow} />
        <img
          className={classes.baMascot}
          src={MOOD_HAPPY_SRC}
          alt="Your Goal"
        />
      </Flex>

      <Flex vertical className={classes.baStats}>
        {COMPARISON.map(({ label, now, goal }) => (
          <Flex key={label} align="flex-start" className={classes.baStatRow}>
            <Flex vertical className={classes.baStatSide}>
              <Text className={classes.baStatLabel}>{label}</Text>
              <Text className={classes.baStatValueNow}>{now}</Text>
            </Flex>
            <div className={classes.baStatDivider} />
            <Flex vertical className={classes.baStatSide}>
              <Text className={classes.baStatLabel}>{label}</Text>
              <Text className={classes.baStatValueGoal}>{goal}</Text>
            </Flex>
          </Flex>
        ))}
      </Flex>
    </Card>
  );
};
