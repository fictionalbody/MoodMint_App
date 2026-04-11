import React, { useEffect, useRef, useState } from "react";
import { Card, Flex, theme, Typography } from "antd";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
import { useStyles } from "./personal-summary-calculating.comp.styles";

const { Title, Text } = Typography;

interface Props {
  onComplete: () => void;
}

const STEPS = [
  "Reading your answers",
  "Detecting emotional patterns",
  "Measuring mental load",
  "Writing personal feedback",
] as const;

const STAGGER_MS = 1000;
const BAR_DURATION_MS = 2000;
const TOTAL_DURATION_MS = 8000;

function easeOutQuad(t: number): number {
  return 1 - (1 - t) * (1 - t);
}

export const PersonalSummaryCalculating: React.FC<Props> = ({ onComplete }) => {
  const { token } = theme.useToken();
  const classes = useStyles();

  const [progress, setProgress] = useState<number[]>([0, 0, 0, 0]);
  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const animate = (timestamp: number) => {
      const startTime = startTimeRef.current ?? timestamp;
      if (startTimeRef.current === null) {
        startTimeRef.current = startTime;
      }

      const elapsed = timestamp - startTime;

      const nextProgress = STEPS.map((_, i) => {
        const offset = i * STAGGER_MS;
        const barElapsed = Math.max(0, elapsed - offset);
        const progress = Math.min(1, barElapsed / BAR_DURATION_MS);

        return Math.round(easeOutQuad(progress) * 100);
      });

      setProgress(nextProgress);

      if (elapsed < TOTAL_DURATION_MS) {
        rafRef.current = requestAnimationFrame(animate);
      } else if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [onComplete]);

  const FILLS = [
    token.colorMood1,
    token.colorMood2,
    token.colorMood3,
    token.colorMood5,
  ];

  const chartData = STEPS.map((step, i) => ({
    fill: FILLS[i],
    name: step,
    value: progress[i],
  }));

  return (
    <div className={classes.root}>
      <Title level={3}>Analyzing your profile</Title>
      <Card className={classes.card}>
        <RadialBarChart
          style={{
            width: "100%",
            aspectRatio: 2,
          }}
          responsive
          barCategoryGap="10%"
          outerRadius="210%"
          cx="50%"
          cy="100%"
          endAngle={180}
          innerRadius={80}
          layout="radial"
          data={chartData}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            dataKey="value"
            angleAxisId={0}
            isAnimationActive={false}
          />
        </RadialBarChart>
        <Flex className={classes.stepList} gap="small" vertical>
          {STEPS.map((step, i) => (
            <Flex key={step} justify="space-between">
              <Text style={{ color: FILLS[i] }} strong>
                {step}
              </Text>
              <Text style={{ color: FILLS[i] }} strong>
                {progress[i]}%
              </Text>
            </Flex>
          ))}
        </Flex>
      </Card>
    </div>
  );
};
