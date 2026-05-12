import { Flex, message, Spin } from "antd";
import { useMemo, useState } from "react";

import type {
  AnyFunnelStep,
  FunnelFormData,
  PaywallPlan,
} from "@/core/entities/funnel";
import { formDataToAnswers } from "@/core/entities/funnel";
import {
  stableAnswersHash,
  useOnboardingFeedbackQuery,
} from "@/core/entities/ai";
import { usePaddlePricesQuery } from "@/core/entities/products";
import { PlansList, type PlanItem } from "@/components/plans-list";
import { ComparisonCard } from "./comparison-card";
import { buildComparisonScore } from "./comparison-card/model/comparison-score";
import { FeaturesCard } from "./features-card";
import { usePaywallCheckout } from "./hooks/use-paywall-checkout.hook";
import { OnboardingStepHeader } from "../onboarding-step-header";

interface PaywallStepProps {
  title: string;
  description?: string;
  plans: PaywallPlan[];
  trialText?: string;
  selectedPlanId?: string;
  email?: string;
  activationId?: string | null;
  formData: FunnelFormData;
  steps: AnyFunnelStep[];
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
  activationId,
  formData,
  steps,
  onSelectPlan,
  setOnBeforeContinue,
  onContinue,
}) => {
  const priceIds = useMemo(
    () => plans.map((p) => p.providerPriceId).filter(Boolean),
    [plans],
  );
  const { prices, isLoading: pricesLoading } = usePaddlePricesQuery(
    priceIds,
    import.meta.env.VITE_PADDLE_DISCOUNT_ID,
  );

  const answers = useMemo(
    () => formDataToAnswers(formData, steps),
    [formData, steps],
  );
  const hash = useMemo(() => stableAnswersHash(answers), [answers]);
  const { data: feedbackData } = useOnboardingFeedbackQuery(answers, hash);

  const [pending, setPending] = useState(false);

  usePaywallCheckout({
    selectedPlanId,
    plans,
    email,
    activationId,
    setOnBeforeContinue,
  });

  const planItems = useMemo(
    (): PlanItem[] =>
      plans.map((plan) => {
        const priceInfo = prices[plan.providerPriceId];
        const isYearly = plan.interval === "yearly";
        return {
          id: plan.id,
          label: plan.name ?? priceInfo?.priceName ?? plan.interval,
          price: plan.price ?? priceInfo?.price ?? "—",
          interval: priceInfo?.billingInterval ?? (isYearly ? "year" : "month"),
          originalPrice: priceInfo?.originalPrice ?? null,
          description: isYearly ? (priceInfo?.priceDescription ?? null) : null,
          badge: plan.badge ?? null,
          isSelected: selectedPlanId === plan.id,
          onSelect: () => onSelectPlan(plan.id),
        };
      }),
    [plans, prices, selectedPlanId, onSelectPlan],
  );

  const comparisonItems = feedbackData?.comparisonItems;
  const comparisonScore = useMemo(
    () => buildComparisonScore(feedbackData?.metrics),
    [feedbackData?.metrics],
  );

  const handleClick = async () => {
    if (!activationId) {
      message.warning("Please wait — preparing checkout…");
      return;
    }
    setPending(true);
    try {
      await onContinue();
    } finally {
      setPending(false);
    }
  };

  if (pricesLoading) {
    return (
      <Flex vertical align="center" justify="center" style={{ minHeight: 400 }}>
        <Spin size="large" />
      </Flex>
    );
  }

  return (
    <Flex gap="large" vertical>
      <OnboardingStepHeader title={title} subtitle={description} />

      <PlansList
        plans={planItems}
        loading={pending || pricesLoading}
        onSubmit={handleClick}
      />

      <ComparisonCard items={comparisonItems} score={comparisonScore} />

      <PlansList
        plans={planItems}
        loading={pending || pricesLoading}
        onSubmit={handleClick}
      />
      <FeaturesCard />
    </Flex>
  );
};
