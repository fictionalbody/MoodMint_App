import { useLayoutEffect, useRef, useState } from "react";
import type { GlobalToken } from "antd";
import type { BaseTickContentProps } from "recharts/types/util/types";
import { pickOnboardingRadarAccent } from "./pick-onboarding-radar-accent.util";
import {
  RADAR_TICK_LABEL_GAP,
  RADAR_TICK_PAD_X,
  RADAR_TICK_PAD_Y,
} from "./onboarding-summary-step-radar.const";

export function createOnboardingSummaryStepRadarTickLabel(
  accentColors: string[],
  token: GlobalToken,
) {
  return function OnboardingSummaryStepRadarTickLabel(
    props: BaseTickContentProps,
  ) {
    const { x, y, textAnchor, verticalAnchor, payload, index } = props;
    const textRef = useRef<SVGTextElement>(null);
    const [bbox, setBbox] = useState<{
      x: number;
      y: number;
      width: number;
      height: number;
    } | null>(null);

    const color = pickOnboardingRadarAccent(
      accentColors,
      Number(index),
      token,
    );
    const label = String(payload.value).toUpperCase();

    const gapX =
      textAnchor === "start"
        ? RADAR_TICK_LABEL_GAP
        : textAnchor === "end"
          ? -RADAR_TICK_LABEL_GAP
          : 0;
    const gapY =
      verticalAnchor === "start"
        ? RADAR_TICK_LABEL_GAP
        : verticalAnchor === "end"
          ? -RADAR_TICK_LABEL_GAP
          : 0;

    const dominantBaseline =
      verticalAnchor === "end"
        ? "auto"
        : verticalAnchor === "start"
          ? "hanging"
          : "central";

    useLayoutEffect(() => {
      if (textRef.current) {
        const b = textRef.current.getBBox();
        setBbox({ x: b.x, y: b.y, width: b.width, height: b.height });
      }
    }, [label, x, y]);

    return (
      <g>
        {bbox && (
          <rect
            aria-hidden
            x={bbox.x - RADAR_TICK_PAD_X}
            y={bbox.y + bbox.height / 2 - token.fontSize / 2 - RADAR_TICK_PAD_Y}
            width={bbox.width + RADAR_TICK_PAD_X * 2}
            height={token.fontSize + RADAR_TICK_PAD_Y * 2}
            fill={token.colorBgMask}
            rx={token.borderRadiusSM}
          />
        )}
        <text
          ref={textRef}
          x={Number(x) + gapX}
          y={Number(y) + gapY}
          fill={color}
          fontSize={token.fontSize}
          fontWeight="bold"
          fontFamily={token.fontFamily}
          textAnchor={textAnchor}
          dominantBaseline={dominantBaseline}
        >
          {label}
        </text>
      </g>
    );
  };
}
