import React from "react";
import { Flex, Typography } from "antd";
import { PlansList, type PlanItem } from "@/components/plans-list";

const { Text } = Typography;

interface Props {
  plans: PlanItem[];
  skeleton: boolean;
  loading: boolean;
  onSubmit: () => Promise<void>;
}

export const SubscriptionNoPlan: React.FC<Props> = ({
  plans,
  skeleton,
  loading,
  onSubmit,
}) => (
  <Flex vertical gap={16}>
    <Flex vertical gap={4} align="center">
      <Text type="secondary" style={{ textAlign: "center" }}>
        Discover what's driving your mood. Your insights are just days away.
        Most members spot a clear pattern within their first week.
      </Text>
    </Flex>
    <PlansList
      plans={plans}
      skeleton={skeleton}
      loading={loading}
      buttonLabel="GET MY PLAN"
      onSubmit={onSubmit}
    />
  </Flex>
);
