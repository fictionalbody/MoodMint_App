import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card, Flex, theme, Typography } from "antd";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
import { OnboardingStepHeader } from "../../../onboarding-step-header";
import { useStyles } from "./onboarding-summary-step-calculating.comp.styles";
import clsx from "clsx";

const { Text } = Typography;

interface Props {
  durationMs: number;
  onComplete: () => void;
  title: string;
  className?: string;
}

const STEPS = [
  "Reading your answers",
  "Detecting emotional patterns",
  "Measuring mental load",
  "Writing personal feedback",
] as const;

const STAGGER_MS = 1000;

function easeOutQuad(t: number): number {
  return 1 - (1 - t) * (1 - t);
}

export const OnboardingSummaryStepCalculating: React.FC<Props> = ({
  durationMs,
  onComplete,
  title,
  className,
}) => {
  const { token } = theme.useToken();
  const classes = useStyles();
  const barDurationMs = durationMs - (STEPS.length - 1) * STAGGER_MS;

  const [progress, setProgress] = useState<number[]>([0, 0, 0, 0]);
  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const animate = (timestamp: number) => {
      const startTime = startTimeRef.current ?? timestamp;
      if (startTimeRef.current === null) {
        startTimeRef.current = startTime;
      }

      // Throttle to ~60fps to halve React re-renders on 120Hz displays
      if (timestamp - lastFrameRef.current < 16) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }
      lastFrameRef.current = timestamp;

      const elapsed = timestamp - startTime;

      const nextProgress = STEPS.map((_, i) => {
        const offset = i * STAGGER_MS;
        const barElapsed = Math.max(0, elapsed - offset);
        const t = Math.min(1, barElapsed / barDurationMs);
        // Float value — no rounding, so Recharts bar fills smoothly to the end
        return easeOutQuad(t) * 100;
      });

      setProgress(nextProgress);

      if (elapsed < durationMs) {
        rafRef.current = requestAnimationFrame(animate);
      } else if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [durationMs]);

  const FILLS = useMemo(
    () => [
      token.colorMood1,
      token.colorMood2,
      token.colorMood3,
      token.colorMood5,
    ],
    [token],
  );

  const chartData = STEPS.map((step, i) => ({
    fill: FILLS[i],
    name: step,
    value: progress[i],
  }));

  return (
    <div className={clsx(className)}>
      <OnboardingStepHeader title={title} />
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
          startAngle={180}
          endAngle={0}
          innerRadius={80}
          layout="radial"
          data={chartData}
          accessibilityLayer={false}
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
                {Math.round(progress[i])}%
              </Text>
            </Flex>
          ))}
        </Flex>
      </Card>
    </div>
  );
};
