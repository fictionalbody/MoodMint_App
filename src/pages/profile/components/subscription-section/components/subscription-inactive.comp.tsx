import React from "react";
import { Button, Flex, Typography } from "antd";
import type { SubscriberDto } from "@/generated-base-api/data-contracts";

const { Text } = Typography;

interface StatusCopy {
  message: string;
  body: string;
  cta: string;
}

const STATUS_COPY: Record<string, StatusCopy> = {
  past_due: {
    message: "Let's fix your payment",
    body: "Your payment didn't go through. Update your payment method to restore access — your data is safe.",
    cta: "Update Payment",
  },
  paused: {
    message: "Your access is paused",
    body: "Ready to pick back up? Your mood history and progress are right where you left them.",
    cta: "Resume Access",
  },
  canceled: {
    message: "Welcome back",
    body: "Your subscription ended, but your mood history is still here. Resubscribe anytime to pick up where you left off.",
    cta: "Reactivate",
  },
};

const DEFAULT_COPY: StatusCopy = {
  message: "Your access is paused",
  body: "Reactivate anytime — your data and progress are still here.",
  cta: "Restore Access",
};

interface Props {
  status: SubscriberDto["status"];
  managePending: boolean;
  onManage: () => void;
}

export const SubscriptionInactive: React.FC<Props> = ({ status, managePending, onManage }) => {
  const copy = STATUS_COPY[status] ?? DEFAULT_COPY;

  return (
    <Flex vertical align="center" gap={12}>
      <Flex vertical gap={4} align="center">
        <Text strong style={{ textAlign: "center" }}>
          {copy.message}
        </Text>
        <Text type="secondary" style={{ textAlign: "center" }}>
          {copy.body}
        </Text>
      </Flex>
      <Button type="primary" loading={managePending} onClick={onManage}>
        {copy.cta}
      </Button>
    </Flex>
  );
};
