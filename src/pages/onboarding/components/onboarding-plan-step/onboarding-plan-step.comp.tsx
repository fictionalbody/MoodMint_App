import React from "react";
import { Flex, theme, Typography } from "antd";
import { useOnboardingPlanStepStyles } from "./onboarding-plan-step.comp.styles";
import {
  getGoalMonthLabel,
  getMonthLabels,
} from "./model/get-onboarding-plan-month-labels";
import { OnboardingPlanStepChart } from "./ui/chart/onboarding-plan-step-chart.comp";

const { Title, Text } = Typography;

export const OnboardingPlanStep: React.FC = () => {
  const { token } = theme.useToken();
  const classes = useOnboardingPlanStepStyles();
  const [startMonth, endMonth] = getMonthLabels();

  const barRadius = token.borderRadiusSM;
  const t = token as unknown as {
    red7: string;
    red8: string;
    volcano8: string;
    orange8: string;
    green7: string;
    green8: string;
  };

  const barColors: string[] = [
    t.red7,
    t.red8,
    t.volcano8,
    t.orange8,
    t.green7,
    t.green8,
  ];

  const goalDotColor = t.green7;

  return (
    <Flex vertical gap="large" className={classes.root}>
      <Title level={2} className={classes.title}>
        Your mood has a brighter path ahead
      </Title>

      <Text className={classes.subtitle} type="secondary">
        Based on your answers, people like you typically feel a real shift by{" "}
        {getGoalMonthLabel()}
      </Text>

      <OnboardingPlanStepChart
        chartCardClassName={classes.chartCard}
        monthLabelsClassName={classes.monthLabels}
        monthLabelClassName={classes.monthLabel}
        barRadius={barRadius}
        barColors={barColors}
        goalDotColor={goalDotColor}
        startMonth={startMonth}
        endMonth={endMonth}
      />

      <Text className={classes.disclaimer}>
        Chart is illustrative. Your actual progress unfolds check-in by
        check-in.
      </Text>
    </Flex>
  );
};
