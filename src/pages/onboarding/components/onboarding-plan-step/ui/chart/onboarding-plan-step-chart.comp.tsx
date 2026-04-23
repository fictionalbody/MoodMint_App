import React, { useMemo } from "react";
import { Flex, Typography } from "antd";
import { Bar, BarChart, LabelList } from "recharts";
import { BAR_VALUES, GOAL_BAR_INDEX } from "../../model/onboarding-plan-step.const";
import { OnboardingPlanStepGoalLabel } from "./onboarding-plan-step-goal-label.comp";
import { OnboardingPlanStepRoundedBarBackground } from "./onboarding-plan-step-rounded-bar-background.comp";

const { Text } = Typography;

export interface OnboardingPlanStepChartProps {
  chartCardClassName: string;
  monthLabelsClassName: string;
  monthLabelClassName: string;
  barRadius: number;
  barColors: string[];
  goalDotColor: string;
  startMonth: string;
  endMonth: string;
}

export const OnboardingPlanStepChart: React.FC<OnboardingPlanStepChartProps> = ({
  chartCardClassName,
  monthLabelsClassName,
  monthLabelClassName,
  barRadius,
  barColors,
  goalDotColor,
  startMonth,
  endMonth,
}) => {
  const barData = useMemo(
    () => BAR_VALUES.map((value, i) => ({ value, fill: barColors[i] })),
    [barColors],
  );

  return (
    <div className={chartCardClassName}>
      <BarChart
        responsive
        style={{
          width: "100%",
          maxHeight: 300,
          aspectRatio: 1,
        }}
        data={barData}
        barGap="10%"
        accessibilityLayer={false}
      >
        <Bar
          dataKey="value"
          radius={barRadius}
          background={
            <OnboardingPlanStepRoundedBarBackground barRadius={barRadius} />
          }
          isAnimationActive={true}
          animationDuration={1200}
          animationEasing="ease-out"
        >
          <LabelList
            content={
              <OnboardingPlanStepGoalLabel
                goalBarIndex={GOAL_BAR_INDEX}
                dotColor={goalDotColor}
              />
            }
          />
        </Bar>
      </BarChart>

      <Flex justify="space-between" className={monthLabelsClassName}>
        <Text className={monthLabelClassName}>{startMonth}</Text>
        <Text className={monthLabelClassName}>{endMonth}</Text>
      </Flex>
    </div>
  );
};
