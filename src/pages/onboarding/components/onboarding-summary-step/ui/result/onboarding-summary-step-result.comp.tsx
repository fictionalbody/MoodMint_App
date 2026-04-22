import React, { useMemo } from "react";
import { Col, Flex, Grid, Row, theme, Typography } from "antd";
import type { MetricItemDto } from "@/generated-base-api/data-contracts";
import { OnboardingSummaryStepMetricCard } from "../metric-card/onboarding-summary-step-metric-card.comp";
import { OnboardingSummaryStepInsightCard } from "../insight-card/onboarding-summary-step-insight-card.comp";
import { OnboardingSummaryStepRadar } from "../radar/onboarding-summary-step-radar.comp";
import { useStyles } from "../../onboarding-summary-step.comp.styles";
const { Title, Text } = Typography;

interface Props {
  metrics: MetricItemDto[];
  personalInsight: string;
  className?: string;
}

export const OnboardingSummaryStepResult: React.FC<Props> = ({
  metrics,
  personalInsight,
  className,
}) => {
  const { token } = theme.useToken();
  const screens = Grid.useBreakpoint();
  const classes = useStyles();
  const accentColors = useMemo(
    () => [
      token.colorMood1,
      token.colorMood2,
      token.colorMood3,
      token.colorMood5,
    ],
    [token],
  );

  return (
    <Flex vertical className={className}>
      <Flex className={classes.summaryHeader} vertical align="center">
        <Title style={{ textAlign: "center" }} level={2}>
          Personal Summary
        </Title>
        <Text>Based on your answers, here is your mental profile</Text>
      </Flex>
      <Flex gap="middle" vertical>
        {screens.sm && (
          <OnboardingSummaryStepRadar
            metrics={metrics}
            accentColors={accentColors}
          />
        )}
        <Row gutter={[16, 16]}>
          {metrics.map((metric, i) => (
            <Col xs={24} sm={12} key={metric.id} style={{ display: "flex" }}>
              <OnboardingSummaryStepMetricCard
                label={metric.label}
                value={metric.value}
                description={metric.description}
                accentColor={accentColors[i % accentColors.length]}
              />
            </Col>
          ))}
        </Row>
        <OnboardingSummaryStepInsightCard text={personalInsight} />
      </Flex>
    </Flex>
  );
};
