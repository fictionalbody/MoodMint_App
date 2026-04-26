import React from "react";
import { Flex, theme, Typography } from "antd";
import type { FunnelScreenStep } from "@/core/entities/funnel";
import { useOnboardingPlanStepStyles } from "./onboarding-plan-step.comp.styles";
import {
  getGoalMonthLabel,
  getMonthLabels,
} from "./model/get-onboarding-plan-month-labels";
import { OnboardingPlanStepChart } from "./ui/chart/onboarding-plan-step-chart.comp";
import { OnboardingStepHeader } from "../onboarding-step-header";

const { Text } = Typography;

interface OnboardingPlanStepProps {
  title?: FunnelScreenStep["title"];
  description?: FunnelScreenStep["description"];
}

export const OnboardingPlanStep: React.FC<OnboardingPlanStepProps> = ({
  title,
  description,
} = {}) => {
  const { token } = theme.useToken();
  const classes = useOnboardingPlanStepStyles();
  const [startMonth, endMonth] = getMonthLabels();

  const barRadius = token.borderRadiusSM;

  const barColors: string[] = [
    token.red7,
    token.red8,
    token.volcano8,
    token.orange8,
    token.green7,
    token.green8,
  ];

  const goalDotColor = token.green7;
  const subtitle = description?.replace("{goalMonth}", getGoalMonthLabel());

  return (
    <Flex vertical gap="large" className={classes.root}>
      {title && <OnboardingStepHeader title={title} subtitle={subtitle} />}

      <OnboardingPlanStepChart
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
