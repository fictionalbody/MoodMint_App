import React from "react";
import { Flex, Typography } from "antd";
import { Bar, BarChart, LabelList } from "recharts";
import {
  BAR_VALUES,
  GOAL_BAR_INDEX,
  PLAN_STEP_BAR_ANIMATION_MS,
  PLAN_STEP_BAR_GAP,
} from "../../model/onboarding-plan-step.const";
import { OnboardingPlanStepGoalLabel } from "./onboarding-plan-step-goal-label.comp";
import { OnboardingPlanStepRoundedBarBackground } from "./onboarding-plan-step-rounded-bar-background.comp";
import { useOnboardingPlanStepChartStyles } from "./onboarding-plan-step-chart.comp.styles";

const { Text } = Typography;

export interface OnboardingPlanStepChartProps {
  barRadius: number;
  barColors: string[];
  goalDotColor: string;
  startMonth: string;
  endMonth: string;
}

export const OnboardingPlanStepChart: React.FC<
  OnboardingPlanStepChartProps
> = ({ barRadius, barColors, goalDotColor, startMonth, endMonth }) => {
  const classes = useOnboardingPlanStepChartStyles();
  const barData = BAR_VALUES.map((value, i) => ({
    value,
    fill: barColors[i],
  }));

  return (
    <div className={classes.chartCard}>
      <div className={classes.barChartWrap}>
        <BarChart
          className={classes.barChart}
          responsive
          data={barData}
          barGap={PLAN_STEP_BAR_GAP}
          accessibilityLayer={false}
        >
          <Bar
            dataKey="value"
            radius={barRadius}
            background={
              <OnboardingPlanStepRoundedBarBackground barRadius={barRadius} />
            }
            isAnimationActive={true}
            animationDuration={PLAN_STEP_BAR_ANIMATION_MS}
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
      </div>

      <Flex justify="space-between" className={classes.monthLabels}>
        <Text className={classes.monthLabel}>{startMonth}</Text>
        <Text className={classes.monthLabel}>{endMonth}</Text>
      </Flex>
      <Text className={classes.disclaimer}>
        Chart is illustrative. Your actual progress unfolds check-in by
        check-in.
      </Text>
    </div>
  );
};
