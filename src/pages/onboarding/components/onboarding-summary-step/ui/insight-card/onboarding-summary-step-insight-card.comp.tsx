import React from "react";
import { Card, Flex, Typography } from "antd";
import { useStyles } from "./onboarding-summary-step-insight-card.comp.styles";

const { Text } = Typography;

interface Props {
  text: string;
}

export const OnboardingSummaryStepInsightCard: React.FC<Props> = ({ text }) => {
  const classes = useStyles();

  if (!text) return null;

  return (
    <Card>
      <Flex vertical gap="small" align="flex-start">
        <Text className={classes.insightLabel}>Personal insight</Text>
        <Text className={classes.insightText}>{text}</Text>
      </Flex>
    </Card>
  );
};
