import React from "react";
import { theme } from "antd";

export interface OnboardingPlanStepRoundedBarBackgroundProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  barRadius?: number;
}

export const OnboardingPlanStepRoundedBarBackground: React.FC<
  OnboardingPlanStepRoundedBarBackgroundProps
> = ({ x = 0, y = 0, width = 0, height = 0, barRadius = 8 }) => {
  const { token } = theme.useToken();
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={barRadius}
      ry={barRadius}
      fill={token.colorBgBlur}
    />
  );
};
