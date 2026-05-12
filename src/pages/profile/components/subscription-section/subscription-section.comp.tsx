import React from "react";

import { useSubscriptionSection } from "./hooks/use-subscription-section.hook";
import { SubscriptionLoading } from "./components/subscription-loading.comp";
import { SubscriptionActive } from "./components/subscription-active.comp";
import { SubscriptionActivating } from "./components/subscription-activating.comp";
import { SubscriptionActiveCancelling } from "./components/subscription-active-cancelling.comp";
import { SubscriptionNoPlan } from "./components/subscription-no-plan.comp";
import { SubscriptionInactive } from "./components/subscription-inactive.comp";

export const SubscriptionSection: React.FC = () => {
  const state = useSubscriptionSection();

  if (state.type === "awaiting-activation")
    return <SubscriptionActivating pollExpired={state.pollExpired} onRetry={state.onRetry} />;

  if (state.type === "loading") return <SubscriptionLoading />;

  if (state.type === "active")
    return <SubscriptionActive managePending={state.managePending} onManage={state.onManage} />;

  if (state.type === "active-cancelling")
    return (
      <SubscriptionActiveCancelling
        cancelAt={state.cancelAt}
        managePending={state.managePending}
        onManage={state.onManage}
      />
    );

  if (state.type === "no-subscription")
    return (
      <SubscriptionNoPlan
        plans={state.plans}
        skeleton={state.pricesLoading}
        loading={state.checkoutPending}
        onSubmit={state.onSubscribe}
      />
    );

  return (
    <SubscriptionInactive
      status={state.status}
      managePending={state.managePending}
      onManage={state.onManage}
    />
  );
};
