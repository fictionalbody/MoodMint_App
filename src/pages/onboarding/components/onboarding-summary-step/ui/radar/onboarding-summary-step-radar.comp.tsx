import React, { useMemo } from "react";
import { Card, Flex, theme } from "antd";
import { Radar, RadarChart, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import { usePrefersReducedMotion } from "./hooks/use-prefers-reduced-motion.hook";
import { buildOnboardingRadarAriaLabel } from "./model/build-onboarding-radar-aria-label";
import { buildOnboardingRadarChartData } from "./model/build-onboarding-radar-chart-data";
import { RING_LEVELS } from "./onboarding-summary-step-radar.const";
import { createOnboardingSummaryStepRadarSphereMarker } from "./onboarding-summary-step-radar-sphere-marker.comp";
import { createOnboardingSummaryStepRadarTickLabel } from "./onboarding-summary-step-radar-tick-label.comp";
import { useOnboardingSummaryStepRadarStyles } from "./onboarding-summary-step-radar.comp.styles";
import type { OnboardingSummaryStepRadarProps } from "./onboarding-summary-step-radar.types";

export const OnboardingSummaryStepRadar: React.FC<
  OnboardingSummaryStepRadarProps
> = ({ metrics, accentColors }) => {
  const { token } = theme.useToken();
  const classes = useOnboardingSummaryStepRadarStyles();
  const prefersReducedMotion = usePrefersReducedMotion();

  const radarData = useMemo(
    () => buildOnboardingRadarChartData(metrics),
    [metrics],
  );

  const chartAriaLabel = useMemo(
    () => buildOnboardingRadarAriaLabel(metrics),
    [metrics],
  );

  const RadarTick = useMemo(
    () => createOnboardingSummaryStepRadarTickLabel(accentColors, token),
    [accentColors, token],
  );

  const SphereMarker = useMemo(
    () => createOnboardingSummaryStepRadarSphereMarker(accentColors, token),
    [accentColors, token],
  );

  if (metrics.length === 0) {
    return null;
  }

  return (
    <Card>
      <Flex align="center" justify="center">
        <figure
          className={classes.figure}
          role="img"
          aria-label={chartAriaLabel}
          onMouseDownCapture={(e) => e.preventDefault()}
        >
          <RadarChart
            className={classes.chartRoot}
            outerRadius={100}
            data={radarData}
            accessibilityLayer={false}
            responsive
          >
            {RING_LEVELS.map((ring) => (
              <Radar
                key={ring.key}
                dataKey={ring.key}
                fill={"#000"}
                fillOpacity={ring.fillOpacity}
                activeDot={false}
              />
            ))}
            <PolarAngleAxis dataKey="subject" tick={RadarTick} />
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
              strokeOpacity={0.4}
              fill={token.colorPrimary}
              fillOpacity={0.1}
              strokeWidth={2}
              dot={SphereMarker}
              activeDot={false}
              isAnimationActive={!prefersReducedMotion}
            />
          </RadarChart>
        </figure>
      </Flex>
    </Card>
  );
};
