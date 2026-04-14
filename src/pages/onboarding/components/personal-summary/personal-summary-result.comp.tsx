import React from "react";
import { Card, Flex, theme, Typography } from "antd";
import { createUseStyles } from "react-jss";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { MetricItemDto } from "@/generated-base-api/data-contracts";

const { Title, Text, Paragraph } = Typography;

interface Props {
  metrics: MetricItemDto[];
  personalInsight: string;
}

const METRIC_ICONS: Record<string, string> = {
  energy: "⚡",
  clarity: "🔍",
  resilience: "🌱",
  balance: "⚖️",
};

const useStyles = createUseStyles((theme: any) => ({
  root: {
    padding: [0, theme.paddingMD, theme.paddingLG],
  },
  header: {
    textAlign: "center",
    marginBottom: theme.marginMD,
  },
  title: {
    fontWeight: "bold",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    marginBottom: "0 !important",
  },
  subtitle: {
    color: theme.colorTextSecondary,
    fontSize: theme.fontSizeSM,
  },
  radarWrapper: {
    width: "100%",
    height: 350,
    minHeight: 350,
    marginBottom: theme.marginMD,
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: theme.marginSM,
    marginBottom: theme.marginMD,
  },
  metricCard: {
    borderRadius: theme.borderRadiusLG,
    transition: "transform 0.2s ease",
    "&:hover": {
      transform: "translateY(-2px)",
    },
  },
  cardInner: {
    display: "flex",
    flexDirection: "column",
    gap: theme.marginXXS,
  },
  cardIcon: {
    fontSize: 20,
    lineHeight: 1,
  },
  cardLabel: {
    fontSize: theme.fontSizeSM,
    color: theme.colorTextSecondary,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  cardValue: {
    fontSize: 32,
    fontWeight: 800,
    lineHeight: 1,
    color: theme.colorText,
  },
  cardDescription: {
    fontSize: theme.fontSizeSM,
    color: theme.colorTextSecondary,
    margin: "0 !important",
  },
  insightSection: {
    marginTop: theme.marginXS,
    padding: theme.paddingMD,
    borderRadius: theme.borderRadiusLG,
    backgroundColor: theme.colorBgElevated,
    border: `1px solid ${theme.colorBorderSecondary}`,
  },
  insightLabel: {
    fontSize: theme.fontSizeSM,
    fontWeight: 700,
    color: theme.colorTextSecondary,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    display: "block",
    marginBottom: theme.marginXS,
  },
  insightText: {
    margin: "0 !important",
    fontSize: theme.fontSizeSM,
    color: theme.colorText,
  },
}));

export const PersonalSummaryResult: React.FC<Props> = ({
  metrics,
  personalInsight,
}) => {
  const { token } = theme.useToken();
  const classes = useStyles();

  const radarData = metrics.map((m) => ({
    subject: m.label,
    value: m.value,
  }));

  const accentColors = [
    token.colorMood4,
    token.colorMood2,
    token.colorMood3,
    token.colorMood1,
  ];

  return (
    <div className={classes.root}>
      <Flex vertical align="center" gap="small" className={classes.header}>
        <Title level={3} className={classes.title}>
          Personal Summary
        </Title>
        <Text className={classes.subtitle}>
          Based on your answers, here is your mental profile
        </Text>
      </Flex>

      <div className={classes.radarWrapper}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} outerRadius="70%">
            <PolarGrid stroke={token.colorBorderSecondary} />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: token.colorTextSecondary, fontSize: 11 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <Radar
              name="metrics"
              dataKey="value"
              stroke={token.colorPrimary}
              fill={token.colorPrimary}
              fillOpacity={0.4}
              isAnimationActive
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className={classes.cardGrid}>
        {metrics.map((metric, i) => {
          const icon = METRIC_ICONS[metric.id] ?? "📊";
          const accentColor = accentColors[i % accentColors.length];
          return (
            <Card
              key={metric.id}
              className={classes.metricCard}
              style={{ borderLeft: `3px solid ${accentColor}` }}
            >
              <div className={classes.cardInner}>
                <span className={classes.cardIcon}>{icon}</span>
                <Text className={classes.cardLabel}>{metric.label}</Text>
                <span className={classes.cardValue}>{metric.value}</span>
                <Paragraph className={classes.cardDescription}>
                  {metric.description}
                </Paragraph>
              </div>
            </Card>
          );
        })}
      </div>

      {personalInsight && (
        <div className={classes.insightSection}>
          <Text className={classes.insightLabel}>💬 Personal insight</Text>
          <Paragraph className={classes.insightText}>
            {personalInsight}
          </Paragraph>
        </div>
      )}
    </div>
  );
};
