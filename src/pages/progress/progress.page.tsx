import { Card, Col, Row, Typography } from "antd";
import {
  MoodStatsBar,
  MoodSwingsChart,
  moodsQueries,
} from "@/core/entities/mood";

import { MoodDto } from "@/generated-base-api/data-contracts";
import dayjs from "dayjs";
import { useMoodStats } from "./hooks";
import { useStyles } from "./progress.page.styles";

export const MOOD_BAR_ITEMS = [
  { name: "mood1", label: "down", rating: 1 },
  { name: "mood2", label: "tired", rating: 2 },
  { name: "mood3", label: "okay", rating: 3 },
  { name: "mood4", label: "good", rating: 4 },
  { name: "mood5", label: "great", rating: 5 },
] as const;
type MoodBarItem = (typeof MOOD_BAR_ITEMS)[number];

export function getMoodSwingsChartData(
  moods: MoodDto[]
): { day: number; mood: number }[] {
  return moods.map((mood) => ({
    day: dayjs(mood.createdAt).date(),
    mood: mood.rating,
  }));
}

export function getMoodStatsBarData(moods: MoodDto[]) {
  const total = moods.length || 1; // щоб не було ділення на 0
  return MOOD_BAR_ITEMS.map((item) => {
    const count = moods.filter((m) => m.rating === item.rating).length;
    return {
      name: item.name,
      label: item.label,
      percent: Math.round((count / total) * 100),
    };
  });
}

const { Title } = Typography;
const moodParams = {
  from: dayjs().startOf("month").toISOString(),
  pageSize: 50,
  sortOrder: "ASC",
} as const;
export const ProgressPage = () => {
  const classes = useStyles();
  const { swingsChartData, moodBarData, isLoading } = useMoodStats(moodParams);

  return (
    <Row gutter={[18, 18]}>
      <Col span={24}>
        <Card loading={isLoading}>
          <Title className={classes.cardTitle} level={5}>
            Mood swings
          </Title>
          <MoodSwingsChart data={swingsChartData} />
        </Card>
      </Col>
      <Col span={24}>
        <Card loading={isLoading}>
          <Title className={classes.cardTitle} level={5}>
            Mood bar
          </Title>
          <MoodStatsBar data={moodBarData} />
        </Card>
      </Col>
    </Row>
  );
};
