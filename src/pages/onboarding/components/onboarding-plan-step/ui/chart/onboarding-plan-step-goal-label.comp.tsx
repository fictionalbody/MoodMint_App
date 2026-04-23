import React from "react";
import { theme } from "antd";
import {
  GOAL_BAR_INDEX,
  GOAL_LABEL_BUBBLE_GAP,
  GOAL_LABEL_BUBBLE_H,
  GOAL_LABEL_BUBBLE_RX,
  GOAL_LABEL_BUBBLE_W,
  GOAL_LABEL_DOT_R,
} from "../../model/onboarding-plan-step.const";

export interface OnboardingPlanStepGoalLabelProps {
  x?: number;
  y?: number;
  width?: number;
  index?: number;
  goalBarIndex?: number;
  dotColor?: string;
}

/**
 * Dot at the bar peak with a "Goal" bubble above. Offsets are relative to the
 * dot center so layout stays consistent for any chosen bar index.
 */
export const OnboardingPlanStepGoalLabel: React.FC<
  OnboardingPlanStepGoalLabelProps
> = ({
  x = 0,
  y = 0,
  width = 0,
  index = 0,
  goalBarIndex = GOAL_BAR_INDEX,
  dotColor,
}) => {
  const { token } = theme.useToken();

  if (index !== goalBarIndex) return null;

  const cx = x + width / 2;
  const dotTop = y;

  const bubbleBottom = dotTop - GOAL_LABEL_DOT_R - GOAL_LABEL_BUBBLE_GAP;
  const bubbleTop = bubbleBottom - GOAL_LABEL_BUBBLE_H;
  const bubbleLeft = cx - GOAL_LABEL_BUBBLE_W / 2;
  const textY = bubbleTop + GOAL_LABEL_BUBBLE_H / 2 + token.fontSizeSM / 3;

  return (
    <g>
      <rect
        x={bubbleLeft}
        y={bubbleTop}
        width={GOAL_LABEL_BUBBLE_W}
        height={GOAL_LABEL_BUBBLE_H}
        rx={GOAL_LABEL_BUBBLE_RX}
        fill={token.colorBgMask}
      />
      <text
        x={cx}
        y={textY}
        textAnchor="middle"
        fill="#fff"
        fontSize={token.fontSize}
        fontWeight={600}
      >
        Goal
      </text>
      <circle
        cx={cx}
        cy={dotTop}
        r={GOAL_LABEL_DOT_R}
        fill={dotColor}
        stroke="#fff"
        strokeWidth={1.5}
      />
    </g>
  );
};
