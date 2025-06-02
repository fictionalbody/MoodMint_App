import { Flex } from "antd";

export const OnboardingPlanStep: React.FC = () => {
  return (
    <Flex justify="center">
      <img
        src="/onboarding/steps/plan.webp"
        alt="Plan"
        style={{ width: "100%", maxWidth: 390 }}
      />
    </Flex>
  );
};
