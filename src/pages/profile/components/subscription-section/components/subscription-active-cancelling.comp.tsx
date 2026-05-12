import React from "react";
import { Button, Flex, Typography } from "antd";
import type { SubscriberDto } from "@/generated-base-api/data-contracts";

const { Text } = Typography;

interface Props {
  cancelAt: NonNullable<SubscriberDto["cancelAt"]>;
  managePending: boolean;
  onManage: () => void;
}

export const SubscriptionActiveCancelling: React.FC<Props> = ({ cancelAt, managePending, onManage }) => (
  <Flex vertical align="center" gap={12}>
    <Flex vertical gap={4} align="center">
      <Text strong style={{ textAlign: "center" }}>
        Your access ends {new Date(cancelAt).toLocaleDateString()}
      </Text>
      <Text type="secondary" style={{ textAlign: "center" }}>
        After this date you'll lose access to your mood history and insights.
        Stay subscribed to keep your progress.
      </Text>
    </Flex>
    <Button type="primary" loading={managePending} onClick={onManage}>
      Keep My Access
    </Button>
  </Flex>
);
