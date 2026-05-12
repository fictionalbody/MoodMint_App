import { Flex, Skeleton } from "antd";

export const PlansListSkeleton: React.FC = () => (
  <Flex vertical gap={8}>
    <Skeleton.Node active style={{ width: "100%" }} />
    <Skeleton.Node active style={{ width: "100%" }} />
    <Skeleton.Button active block size="large" />
  </Flex>
);
