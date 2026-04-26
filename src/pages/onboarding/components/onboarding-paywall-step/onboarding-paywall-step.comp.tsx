import { Flex, Spin, Typography } from "antd";
import { useMemo, useState } from "react";

import type { PaywallPlan } from "@/core/entities/funnel";
import { getCachedFeedback } from "@/core/entities/ai";
import { ComparisonCard } from "./comparison-card";
import { FeaturesCard } from "./features-card";
import { usePaddlePrices } from "./hooks/use-paddle-prices.hook";
import { usePaywallCheckout } from "./hooks/use-paywall-checkout.hook";
import { PlansList } from "./plans-list";

const { Title, Text } = Typography;

interface PaywallStepProps {
  title: string;
  description?: string;
  plans: PaywallPlan[];
  trialText?: string;
  selectedPlanId?: string;
  email?: string;
  onSelectPlan: (planId: string) => void;
  setOnBeforeContinue: (fn: (() => Promise<void>) | null) => void;
  onContinue: () => Promise<void>;
}

export const OnboardingPaywallStep: React.FC<PaywallStepProps> = ({
  title,
  description,
  plans,
  selectedPlanId,
  email,
  onSelectPlan,
  setOnBeforeContinue,
  onContinue,
}) => {
  const { prices, loading } = usePaddlePrices(plans);
  const [pending, setPending] = useState(false);

  usePaywallCheckout({ selectedPlanId, plans, email, setOnBeforeContinue });

  const comparisonItems = useMemo(() => {
    const cached = getCachedFeedback();
    return cached?.data?.comparisonItems;
  }, []);

  const handleClick = async () => {
    setPending(true);
    try {
      await onContinue();
    } finally {
      setPending(false);
    }
  };

  if (loading) {
    return (
      <Flex vertical align="center" justify="center" style={{ minHeight: 400 }}>
        <Spin size="large" />
      </Flex>
    );
  }

  return (
    <Flex gap="large" vertical>
      <Flex vertical align="center">
        <Title level={3}>{title}</Title>
        {description && <Text>{description}</Text>}
      </Flex>

      <PlansList
        plans={plans}
        prices={prices}
        selectedPlanId={selectedPlanId}
        onSelectPlan={onSelectPlan}
        isLoading={pending || loading}
        onClick={handleClick}
      />

      <ComparisonCard items={comparisonItems} />

      <PlansList
        plans={plans}
        prices={prices}
        selectedPlanId={selectedPlanId}
        onSelectPlan={onSelectPlan}
        isLoading={pending || loading}
        onClick={handleClick}
      />
      <FeaturesCard />
    </Flex>
  );
};
