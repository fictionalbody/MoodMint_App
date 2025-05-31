import { Flex, Typography } from "antd";

import { BaseBadge } from "@/components";
import { ImprintIcon } from "@/icons";
import clsx from "clsx";
import { moodsTypes } from "../..";
import { useMemo } from "react";
import { useStyles } from "./mood-stats-bar.comp.styles";

const { Text } = Typography;

export interface MoodBarItem {
  name: moodsTypes.TMoodAliases;
  label: string;
  percent: number;
}

interface MoodBarProps {
  data: readonly MoodBarItem[];
}

export const MoodStatsBar = ({ data }: MoodBarProps) => {
  const classes = useStyles();

  const { maxPercent, maxCount } = useMemo(() => {
    let maxPercent = 0;
    let maxCount = 0;

    for (const m of data) {
      if (m.percent > maxPercent) {
        maxPercent = m.percent;
        maxCount = 1;
      } else if (m.percent === maxPercent) {
        maxCount += 1;
      }
    }

    return { maxPercent, maxCount };
  }, [data]);

  const changeDataKey = JSON.stringify(data);
  return (
    <Flex vertical gap="middle">
      <Flex
        key={changeDataKey}
        className={classes.moodRatingItem}
        justify="space-between"
      >
        {data.map((mood) => (
          <Flex key={mood.name} align="center" vertical>
            <ImprintIcon className={clsx(mood.name, classes.moodIcon)} />
            <Text className={classes.moodTitle}>{mood.label}</Text>
            <BaseBadge value={`${mood.percent}%`} />
          </Flex>
        ))}
      </Flex>
      <Flex key={changeDataKey + 1} className={classes.moodBar}>
        {data.map((mood) =>
          !!mood.percent ? (
            <div
              className={clsx(
                classes.moodBarItem,
                mood.name,
                mood.percent === maxPercent &&
                  maxCount === 1 &&
                  classes.moodBarItemMax
              )}
              key={mood.name}
              style={{
                flex: `${mood.percent} 0 0`,
              }}
            />
          ) : null
        )}
      </Flex>
    </Flex>
  );
};
