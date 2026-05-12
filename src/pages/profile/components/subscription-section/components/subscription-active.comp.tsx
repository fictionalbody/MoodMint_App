import React from "react";
import { Button, Flex } from "antd";

interface Props {
  managePending: boolean;
  onManage: () => void;
}

export const SubscriptionActive: React.FC<Props> = ({
  managePending,
  onManage,
}) => (
  <Flex vertical align="center">
    <Button loading={managePending} onClick={onManage}>
      Manage Plan
    </Button>
  </Flex>
);
