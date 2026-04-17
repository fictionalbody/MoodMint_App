import React, { useMemo, useRef, useState, useLayoutEffect } from "react";
import { Card, Flex, theme } from "antd";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import type { BaseTickContentProps } from "recharts/types/util/types";
import type { MetricItemDto } from "@/generated-base-api/data-contracts";

interface Props {
  metrics: MetricItemDto[];
  accentColors: string[];
}

function makeRadarTick(accentColors: string[]) {
  return function RadarTickLabel(props: BaseTickContentProps) {
    const { x, y, textAnchor, verticalAnchor, payload, index } = props;
    const { token } = theme.useToken();
    const textRef = useRef<SVGTextElement>(null);
    const [bbox, setBbox] = useState<{
      x: number;
      y: number;
      width: number;
      height: number;
    } | null>(null);

    const PAD_X = 8;
    const PAD_Y = 5;
    const GAP = 14;
    const color = accentColors[index % accentColors.length];
    const label = String(payload.value).toUpperCase();

    const gapX = textAnchor === "start" ? GAP : textAnchor === "end" ? -GAP : 0;
    const gapY =
      verticalAnchor === "start" ? GAP : verticalAnchor === "end" ? -GAP : 0;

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
            x={bbox.x - PAD_X}
            y={bbox.y + bbox.height / 2 - token.fontSize / 2 - PAD_Y}
            width={bbox.width + PAD_X * 2}
            height={token.fontSize + PAD_Y * 2}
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

export const OnboardingSummaryStepRadar: React.FC<Props> = ({ metrics, accentColors }) => {
  const { token } = theme.useToken();

  const radarData = useMemo(
    () =>
      metrics.map((m) => ({
        subject: m.label,
        value: m.value,
      })),
    [metrics],
  );

  const RadarTick = useMemo(() => makeRadarTick(accentColors), [accentColors]);

  return (
    <Card>
      <Flex align="center" justify="center">
        <RadarChart
          style={{
            width: "100%",
            aspectRatio: 1.8,
          }}
          outerRadius={100}
          data={radarData}
          accessibilityLayer={false}
          responsive
        >
          <PolarGrid stroke={token.colorBorderSecondary} />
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
            fill={token.colorPrimary}
            fillOpacity={0.4}
            isAnimationActive
          />
        </RadarChart>
      </Flex>
    </Card>
  );
};
