import { Fragment, useMemo } from "react";
import { Badge, Button, Flex, Typography } from "antd";

import { APP_URLS } from "@/configs";
import type { PaywallPlan } from "@/core/entities/funnel";
import { OptionCard } from "@/components/controllers/option-card/option-card.comp";
import type { PriceInfo } from "../../../services/paddle.service";
import { useStyles } from "./plans-list.comp.styles";

const { Text, Title, Link } = Typography;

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
        const planDescription = isYearly
          ? (priceInfo?.priceDescription ?? null)
          : null;

        const planCard = (
            <OptionCard
              type="checkable"
              value={plan.id}
              checked={isSelected}
              onClick={onSelectPlan}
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
              {planDescription && (
                <Text className={classes.planDescription}>{planDescription}</Text>
              )}
            </OptionCard>
        );

        return (
          <Fragment key={plan.id}>
            {plan.badge ? (
              <Badge.Ribbon className={classes.planBadge} text={plan.badge}>
                {planCard}
              </Badge.Ribbon>
            ) : (
              planCard
            )}
          </Fragment>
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
        By tapping &quot;GET MY PLAN&quot;, you agree to auto-renewal, our
        <br />
        <Link href={APP_URLS.terms}>Terms of Service</Link>
        {" and "}
        <Link href={APP_URLS.privacy}>Privacy Policy</Link>. Cancel anytime in
        the app.
      </Text>
    </Flex>
  );
};
