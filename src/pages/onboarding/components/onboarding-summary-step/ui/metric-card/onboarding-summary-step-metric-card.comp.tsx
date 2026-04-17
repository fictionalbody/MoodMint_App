import React from "react";
import { Card, Flex, Typography } from "antd";
import { useStyles } from "./onboarding-summary-step-metric-card.comp.styles";

const { Text } = Typography;

interface Props {
  label: string;
  value: number;
  description: string;
  accentColor: string;
}

export const OnboardingSummaryStepMetricCard: React.FC<Props> = ({
  label,
  value,
  description,
  accentColor,
}) => {
  const classes = useStyles();

  return (
    <Card
      className={classes.metricCard}
      style={{
        borderColor: accentColor,
      }}
    >
      <Flex align="flex-start" vertical gap="small">
        <Text style={{ color: accentColor }} className={classes.cardLabel}>
          {label}
        </Text>
        <span className={classes.cardValue}>{value}</span>
        <Text className={classes.cardDescription}>{description}</Text>
      </Flex>
    </Card>
  );
};
