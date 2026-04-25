import { useMemo } from "react";
import { Badge, Button, Flex, Typography } from "antd";

import type { PaywallPlan } from "@/core/entities/funnel";
import { OptionCard } from "@/components/controllers/option-card/option-card.comp";
import type { PriceInfo } from "../../../services/paddle.service";
import { useStyles } from "./plans-list.comp.styles";

const { Text, Title, Link } = Typography;

const TERMS_URL = "";
const PRIVACY_URL = "";

interface PlansListProps {
  plans: PaywallPlan[];
  prices: Record<string, PriceInfo>;
  selectedPlanId?: string;
  onSelectPlan: (planId: string) => void;
  isLoading: boolean;
  onClick: () => void;
}

export const PlansList: React.FC<PlansListProps> = ({
  plans,
  prices,
  selectedPlanId,
  onSelectPlan,
  isLoading,
  onClick,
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
      <Button
        type="primary"
        size="large"
        block
        loading={isLoading}
        onClick={onClick}
      >
        GET MY PLAN
      </Button>
      <Text className={classes.consentText}>
        By tapping &quot;GET MY PLAN&quot;, you agree to auto-renewal. Cancel
        anytime in the app.         <Link href={TERMS_URL} target="_blank" rel="noopener noreferrer">
          Terms of Service
        </Link>
        {" · "}
        <Link href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </Link>
      </Text>
    </Flex>
  );
};
