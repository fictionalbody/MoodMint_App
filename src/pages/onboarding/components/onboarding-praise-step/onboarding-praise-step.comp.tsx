import { Flex } from "antd";

export const OnboardingPraiseStep: React.FC = () => {
  return (
    <Flex justify="center">
      <img
        src="/onboarding/steps/praise.webp"
        alt="Hello"
        style={{ width: "100%", maxWidth: 390 }}
      />
    </Flex>
  );
};
