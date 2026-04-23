import { useMemo } from "react";
import { Badge, Flex, Typography, theme as antTheme } from "antd";

import type { PaywallPlan } from "@/core/entities/funnel";
import { OptionCard } from "@/components/controllers/option-card/option-card.comp";
import type { PriceInfo } from "../../../services/paddle.service";
import { useStyles } from "./plans-list.comp.styles";
import clsx from "clsx";

const { Text, Title } = Typography;

interface PlansListProps {
  plans: PaywallPlan[];
  prices: Record<string, PriceInfo>;
  selectedPlanId?: string;
  trialText?: string;
  onSelectPlan: (planId: string) => void;
}

export const PlansList: React.FC<PlansListProps> = ({
  plans,
  prices,
  selectedPlanId,
  trialText,
  onSelectPlan,
}) => {
  const classes = useStyles();

  const sortedPlans = useMemo(
    () =>
      [...plans].sort((a, b) => {
        if (a.interval === "yearly") return -1;
        if (b.interval === "yearly") return 1;
        return 0;
      }),
    [plans],
  );

  return (
    <Flex vertical className={classes.plans}>
      {sortedPlans.map((plan) => {
        const isSelected = selectedPlanId === plan.id;
        const isYearly = plan.interval === "yearly";
        const priceInfo = prices[plan.providerPriceId];
        const displayName = plan.name ?? priceInfo?.priceName ?? plan.interval;
        const displayPrice = plan.price ?? priceInfo?.price ?? "—";
        const originalPrice = priceInfo?.originalPrice ?? null;
        const interval =
          priceInfo?.billingInterval ?? (isYearly ? "year" : "month");
        const planDescription = priceInfo?.priceDescription ?? null;

        return (
          <Badge.Ribbon
            className={classes.planBadge}
            key={plan.id}
            text={plan.badge}
          >
            <OptionCard
              type="checkable"
              value={plan.id}
              checked={isSelected}
              onClick={(value) => onSelectPlan(value)}
            >
              <Title className={classes.planName} level={5}>
                {displayName}
              </Title>
              <Flex className={classes.planPriceRow} align="center">
                {originalPrice && (
                  <Text
                    className={classes.planOriginalPrice}
                    type="danger"
                    delete
                  >
                    {originalPrice}
                  </Text>
                )}
                <Flex align="baseline">
                  <Text className={classes.planPrice}>{displayPrice}</Text>
                  <Text className={classes.planInterval}>/ {interval}</Text>
                </Flex>
              </Flex>
              <Text className={classes.planDescription}>{planDescription}</Text>
            </OptionCard>
          </Badge.Ribbon>
        );
      })}
      <Flex justify="center">
        <Text className={classes.footerText}>
          {trialText ?? "Cancel anytime. Add POLICY!!!!"}
        </Text>
      </Flex>
    </Flex>
  );
};
