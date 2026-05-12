import React from "react";
import { Alert, Button, Flex, Spin, Typography } from "antd";

const { Text } = Typography;

interface Props {
  pollExpired: boolean;
  onRetry: () => void;
}

export const SubscriptionActivating: React.FC<Props> = ({ pollExpired, onRetry }) => {
  if (pollExpired) {
    return (
      <Flex vertical align="center" gap={12}>
        <Alert
          type="warning"
          message="Payment verification is taking longer than expected."
          showIcon
        />
        <Button onClick={onRetry}>Check again</Button>
      </Flex>
    );
  }

  return (
    <Flex vertical align="center" gap={12}>
      <Spin />
      <Text type="secondary">Verifying payment…</Text>
    </Flex>
  );
};
