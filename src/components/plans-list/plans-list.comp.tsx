import { Fragment, useMemo } from "react";
import { Badge, Button, Flex, Typography } from "antd";

import { APP_URLS } from "@/configs";
import { OptionCard } from "@/components/controllers/option-card/option-card.comp";
import { PlansListSkeleton } from "./plans-list-skeleton.comp";
import { useStyles } from "./plans-list.comp.styles";

const { Text, Title, Link } = Typography;

export interface PlanItem {
  id: string;
  label: string;
  price: string;
  interval: string;
  originalPrice?: string | null;
  description?: string | null;
  badge?: string | null;
  isSelected: boolean;
  onSelect: () => void;
}

interface PlansListProps {
  plans: PlanItem[];
  loading: boolean;
  skeleton?: boolean;
  buttonLabel?: string;
  showConsent?: boolean;
  onSubmit: () => void;
}

export const PlansList: React.FC<PlansListProps> = ({
  plans,
  loading,
  skeleton,
  buttonLabel = "GET MY PLAN",
  showConsent = true,
  onSubmit,
}) => {
  const classes = useStyles();

  const sortedPlans = useMemo(
    () =>
      [...plans].sort((a, b) => {
        if (a.interval === "year") return -1;
        if (b.interval === "year") return 1;
        return 0;
      }),
    [plans],
  );

  if (skeleton) return <PlansListSkeleton />;

  return (
    <Flex vertical className={classes.plans}>
      {sortedPlans.map((plan) => {
        const planCard = (
          <OptionCard
            type="checkable"
            value={plan.id}
            checked={plan.isSelected}
            onClick={() => plan.onSelect()}
          >
            <Title className={classes.planName} level={5}>
              {plan.label}
            </Title>
            <Flex className={classes.planPriceRow} align="center">
              {plan.originalPrice && (
                <Text
                  className={classes.planOriginalPrice}
                  type="danger"
                  delete
                >
                  {plan.originalPrice}
                </Text>
              )}
              <Flex align="baseline">
                <Text className={classes.planPrice}>{plan.price}</Text>
                <Text className={classes.planInterval}>/ {plan.interval}</Text>
              </Flex>
            </Flex>
            {plan.description && (
              <Text className={classes.planDescription}>{plan.description}</Text>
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
        loading={loading}
        onClick={onSubmit}
      >
        {buttonLabel}
      </Button>
      {showConsent && (
        <Text className={classes.consentText}>
          By tapping &quot;{buttonLabel}&quot;, you agree to auto-renewal, our
          <br />
          <Link href={APP_URLS.terms}>Terms of Service</Link>
          {" and "}
          <Link href={APP_URLS.privacy}>Privacy Policy</Link>. Cancel anytime in
          the app.
        </Text>
      )}
    </Flex>
  );
};
