import { Flex, Skeleton } from "antd";

import { useStyles } from "./summary-card.comp.styles";

export const SummaryCardSkeleton = () => {
  const classes = useStyles();
  return (
    <Flex className={classes.skeleton} gap="middle" vertical>
      <Flex gap="small">
        <Skeleton.Button size="small" active shape="square" />
        <Skeleton.Input size="small" active block />
        <Skeleton.Button size="small" active shape="round" />
      </Flex>
      <Skeleton active title={false} />
    </Flex>
  );
};
