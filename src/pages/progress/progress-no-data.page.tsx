import { Flex, Typography } from "antd";

const { Title, Text } = Typography;

export const ProgressPageNoData = () => (
  <Flex
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: -1,
    }}
    align="center"
    justify="center"
    vertical
  >
    <Title level={4} type="secondary">
      The journey begins here
    </Title>
    <Text type="secondary">
      Start tracking to see your unique story unfold.
    </Text>
  </Flex>
);
