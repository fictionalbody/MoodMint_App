import { useEffect, useState } from "react";
import { Flex, Spin, Typography } from "antd";

import type { PaywallPlan } from "@/core/entities/funnel";
import { PaddleService, type PriceInfo } from "../../services/paddle.service";

import { useStyles } from "./onboarding-paywall-step.comp.styles";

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
  const classes = useStyles();
  const [prices, setPrices] = useState<Record<string, PriceInfo>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const priceIds = plans.map((p) => p.providerPriceId).filter(Boolean);

    if (priceIds.length === 0) {
      setLoading(false);
      return;
    }

    PaddleService.fetchPrices(priceIds, import.meta.env.VITE_PADDLE_DISCOUNT_ID)
      .then((result) => {
        const map: Record<string, PriceInfo> = {};
        for (const info of result) {
          map[info.priceId] = info;
        }
        setPrices(map);
      })
      .catch((err) => console.error("[Paddle] Failed to fetch prices:", err))
      .finally(() => setLoading(false));
  }, [plans]);

  useEffect(() => {
    setOnBeforeContinue(async () => {
      if (!selectedPlanId) throw new Error("No plan selected");

      const plan = plans.find((p) => p.id === selectedPlanId);
      if (!plan) throw new Error(`Plan not found: ${selectedPlanId}`);

      const priceId = plan.providerPriceId;
      if (!priceId) throw new Error(`Missing providerPriceId for plan: ${plan.id}`);

      if (!email) throw new Error("Email is required for checkout");

      await PaddleService.openCheckout({
        priceId,
        email,
        customData: { email },
        discountId: import.meta.env.VITE_PADDLE_DISCOUNT_ID,
      });
    });

    return () => {
      setOnBeforeContinue(null);
    };
  }, [selectedPlanId, plans, email, setOnBeforeContinue]);

  if (loading) {
    return (
      <div className={classes.root}>
        <Flex
          vertical
          gap="middle"
          align="center"
          justify="center"
          style={{ minHeight: 200 }}
        >
          <Spin size="large" />
        </Flex>
      </div>
    );
  }

  return (
    <div className={classes.root}>
      <Flex vertical gap="middle" align="center">
        <Title className={classes.title} level={3}>
          {title}
        </Title>
        {description && (
          <Text className={classes.description}>{description}</Text>
        )}

        <Flex vertical gap="small" className={classes.plans}>
          {plans.map((plan) => {
            const priceInfo = prices[plan.providerPriceId];
            const displayName =
              plan.name ?? priceInfo?.priceName ?? plan.interval;
            const displayDescription = priceInfo?.priceDescription ?? null;
            const displayPrice = plan.price ?? priceInfo?.price ?? "";
            const originalPrice = priceInfo?.originalPrice ?? null;
            const discount = priceInfo?.discount ?? null;
            const trial = plan.trialDays ?? priceInfo?.trialDays ?? null;

            return (
              <div
                key={plan.id}
                className={`${classes.planCard} ${
                  selectedPlanId === plan.id ? classes.planCardSelected : ""
                }`}
                onClick={() => onSelectPlan(plan.id)}
              >
                <Flex justify="space-between" align="center">
                  <Flex vertical>
                    <Text strong>{displayName}</Text>
                    {displayDescription && (
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {displayDescription}
                      </Text>
                    )}
                    <Flex gap={6} align="center">
                      {originalPrice && (
                        <Text delete type="secondary" style={{ fontSize: 13 }}>
                          {originalPrice}
                        </Text>
                      )}
                      <Text className={classes.planPrice}>
                        {displayPrice}
                        {priceInfo?.billingInterval &&
                          ` / ${priceInfo.billingInterval}`}
                      </Text>
                    </Flex>
                    {plan.priceNote && (
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {plan.priceNote}
                      </Text>
                    )}
                  </Flex>
                  <Flex gap={4} align="center">
                    {trial && (
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {trial}-day trial
                      </Text>
                    )}
                    {discount && (
                      <div className={classes.badge}>-{discount}</div>
                    )}
                    {plan.badge && (
                      <div className={classes.badge}>{plan.badge}</div>
                    )}
                  </Flex>
                </Flex>
              </div>
            );
          })}
        </Flex>

        {trialText && <Text className={classes.trialText}>{trialText}</Text>}
      </Flex>
    </div>
  );
};
