import { Flex, Skeleton } from "antd";

import { useStyles } from "./mood-calendar.comp.styles";

export const MoodCalendarSkeleton: React.FC = () => {
  const classes = useStyles();
  return (
    <Flex className={classes.skeleton} vertical gap="middle" align="center">
      <Skeleton.Button size="small" active shape="round" />
      <Skeleton round active paragraph={{ rows: 8 }} title={false} />
    </Flex>
  );
};
