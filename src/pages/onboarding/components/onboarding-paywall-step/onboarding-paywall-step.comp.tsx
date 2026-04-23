import { Flex, Spin, Typography } from "antd";

import type { PaywallPlan } from "@/core/entities/funnel";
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
}

export const OnboardingPaywallStep: React.FC<PaywallStepProps> = ({
  title,
  description,
  plans,
  trialText,
  selectedPlanId,
  email,
  onSelectPlan,
  setOnBeforeContinue,
}) => {
  const { prices, loading } = usePaddlePrices(plans);

  usePaywallCheckout({ selectedPlanId, plans, email, setOnBeforeContinue });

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

      <ComparisonCard />

      <PlansList
        plans={plans}
        prices={prices}
        selectedPlanId={selectedPlanId}
        trialText={trialText}
        onSelectPlan={onSelectPlan}
      />

      <FeaturesCard />
    </Flex>
  );
};
