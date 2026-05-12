import React from "react";
import { Navigate } from "react-router-dom";
import { Spin } from "antd";
import { useMySubscriptionQuery } from "@/core/entities/subscribers/queries";
import { ACTIVE_SUBSCRIPTION_STATUSES } from "@/core/entities/subscribers";

interface SubscriptionRouterProps {
  children: React.ReactNode;
}

export const SubscriptionRouter = ({ children }: SubscriptionRouterProps) => {
  const { data, isPending } = useMySubscriptionQuery();

  if (isPending) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <Spin size="large" />
      </div>
    );
  }

  const isActive = data && (ACTIVE_SUBSCRIPTION_STATUSES as readonly string[]).includes(data.status);

  if (!isActive) {
    return <Navigate to="/profile?subscription=inactive" replace />;
  }

  return <>{children}</>;
};
