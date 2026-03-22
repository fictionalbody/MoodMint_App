import { Button, Flex, Typography } from "antd";

import type { PaywallPlan } from "@/core/entities/funnel";

import { useStyles } from "./onboarding-paywall-step.comp.styles";

const { Title, Text } = Typography;

interface PaywallStepProps {
  title: string;
  description?: string;
  plans: PaywallPlan[];
  trialText?: string;
  selectedPlanId?: string;
  onSelectPlan: (planId: string) => void;
}

export const OnboardingPaywallStep: React.FC<PaywallStepProps> = ({
  title,
  description,
  plans,
  trialText,
  selectedPlanId,
  onSelectPlan,
}) => {
  const classes = useStyles();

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
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`${classes.planCard} ${
                selectedPlanId === plan.id ? classes.planCardSelected : ""
              }`}
              onClick={() => onSelectPlan(plan.id)}
            >
              <Flex justify="space-between" align="center">
                <Flex vertical>
                  <Text strong>{plan.name}</Text>
                  <Text className={classes.planPrice}>{plan.price}</Text>
                </Flex>
                {plan.isPopular && (
                  <div className={classes.badge}>Popular</div>
                )}
              </Flex>
            </div>
          ))}
        </Flex>

        {trialText && (
          <Text className={classes.trialText}>{trialText}</Text>
        )}

        <Button
          type="primary"
          size="large"
          block
          disabled={!selectedPlanId}
          onClick={() => selectedPlanId && onSelectPlan(selectedPlanId)}
        >
          Continue
        </Button>
      </Flex>
    </div>
  );
};
