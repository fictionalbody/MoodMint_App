import React from "react";
import { Card, Col, Flex, Row, theme, Typography } from "antd";
import type { FunnelScreenStep } from "@/core/entities/funnel";
import { useOnboardingPlanStepStyles } from "./onboarding-plan-step.comp.styles";
import {
  getGoalMonthLabel,
  getMonthLabels,
} from "./model/get-onboarding-plan-month-labels";
import { OnboardingPlanStepChart } from "./ui/chart/onboarding-plan-step-chart.comp";
import { OnboardingStepHeader } from "../onboarding-step-header";

const { Text, Title } = Typography;

const PLAN_WEEKS = [
  {
    label: "Week 1",
    text: "Build awareness",
    titleClassName: "weekOneTitle",
  },
  {
    label: "Week 2",
    text: "Notice triggers",
    titleClassName: "weekTwoTitle",
  },
  {
    label: "Week 3",
    text: "Find patterns",
    titleClassName: "weekThreeTitle",
  },
  {
    label: "Week 4",
    text: "See what helps",
    titleClassName: "weekFourTitle",
  },
] as const;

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
    token.green7,
    token.green7,
    token.green8,
  ];

  const goalDotColor = token.green7;
  const subtitle = description?.replace("{goalMonth}", getGoalMonthLabel());

  return (
    <div>
      {title && <OnboardingStepHeader title={title} subtitle={subtitle} />}
      <Flex vertical gap="large" className={classes.root}>
        <OnboardingPlanStepChart
          barRadius={barRadius}
          barColors={barColors}
          goalDotColor={goalDotColor}
          startMonth={startMonth}
          endMonth={endMonth}
        />

        <Row gutter={[16, 16]}>
          {PLAN_WEEKS.map((week) => (
            <Col span={12} key={week.label}>
              <Card size="small">
                <Title
                  level={5}
                  className={`${classes.weekTitle} ${classes[week.titleClassName]}`}
                >
                  {week.label}
                </Title>
                <Text>{week.text}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </Flex>
    </div>
  );
};
