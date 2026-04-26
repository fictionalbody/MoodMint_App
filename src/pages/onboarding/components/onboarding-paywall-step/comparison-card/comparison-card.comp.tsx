import { Card, Flex, Typography } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

import type { ComparisonItemDto } from "@/generated-base-api/data-contracts";
import type { ComparisonScore } from "./model/comparison-score";
import { useStyles } from "./comparison-card.comp.styles";

const { Text } = Typography;

const MOOD_SAD_SRC = "/elephant-stickers/mood1.webp";
const MOOD_HAPPY_SRC = "/elephant-stickers/mood5.webp";

export const FALLBACK_COMPARISON_ITEMS: ComparisonItemDto[] = [
  { label: "Mood clarity", now: "Foggy", goal: "Crystal clear" },
  { label: "Emotional balance", now: "Up & down", goal: "Steady" },
  { label: "Self-awareness", now: "Guessing", goal: "Finally clicking" },
];

interface ComparisonCardProps {
  items?: ComparisonItemDto[];
  score?: ComparisonScore;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({ items, score }) => {
  const classes = useStyles();
  const rows =
    items && items.length > 0 ? items : FALLBACK_COMPARISON_ITEMS;

  return (
    <Card>
      <Flex align="center" className={classes.baTabBar}>
        <Flex vertical align="center" className={classes.baTab}>
          <Text className={classes.baTabTitle}>Now</Text>
          {score && (
            <Text className={classes.baTabScoreNow}>{score.now}/100</Text>
          )}
        </Flex>
        <div className={classes.baTabDivider} />
        <Flex vertical align="center" className={classes.baTab}>
          <Text className={classes.baTabTitle}>Your Goal</Text>
          {score && (
            <Text className={classes.baTabScoreGoal}>{score.goal}/100</Text>
          )}
        </Flex>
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
        {rows.map(({ label, now, goal }) => (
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
