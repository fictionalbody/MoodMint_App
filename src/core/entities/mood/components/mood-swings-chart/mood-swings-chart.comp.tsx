import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GlobalToken, theme } from "antd";

import { ImprintSvg } from "@/icons";
import { MAP_MOOD_CLASSNAME } from "@/core/constants";
import { MoodSwingsChartProps } from "./mood-swings-chart.comp.types";

const ticks = [1, 8, 15, 22, 29];
const CHART_HEIGHT = 180;
const CHART_MARGIN = { top: 12, right: 8, left: 0, bottom: 5 };
const Y_AXIS_WIDTH = 30;
const ACTIVE_DOT = {
  r: 4,
};

const renderCustomAxisTick = ({
  x,
  y,
  payload,
}: {
  x?: number | string;
  y?: number | string;
  payload?: { value?: keyof typeof MAP_MOOD_CLASSNAME };
}) => {
  if (x === undefined || y === undefined || payload?.value === undefined) {
    return null;
  }

  return (
    <ImprintSvg
      x={Number(x) - 22}
      y={Number(y) - 12}
      className={MAP_MOOD_CLASSNAME[payload.value]}
      fontSize={20}
    />
  );
};

const getTooltipStyle = (token: GlobalToken) => ({
  backgroundColor: token.colorBgMask,
  border: "none",
});

const getXAxisTick = (token: GlobalToken) => ({
  fill: token.colorAccent,
  fontSize: token.fontSize,
});

const getDot = (token: GlobalToken) => ({
  r: 2,
  fill: token.colorPrimary,
});

export const MoodSwingsChart = ({ data }: MoodSwingsChartProps) => {
  const { token } = theme.useToken();

  return (
    <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
      <LineChart data={data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} stroke={token.colorAccent} />
        <XAxis
          dataKey="day"
          tick={getXAxisTick(token)}
          axisLine={false}
          tickLine={false}
          tickMargin={token.marginXS}
          type="number"
          ticks={ticks}
          tickSize={11}
        />
        <YAxis
          width={Y_AXIS_WIDTH}
          domain={[1, 5]}
          axisLine={false}
          tickLine={false}
          tick={renderCustomAxisTick}
        />
        <Tooltip
          labelFormatter={(day) => `Day ${day}`}
          contentStyle={getTooltipStyle(token)}
        />
        <Line
          type="monotone"
          dataKey="mood"
          stroke={token.colorPrimary}
          strokeWidth={2}
          dot={getDot(token)}
          activeDot={ACTIVE_DOT}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
