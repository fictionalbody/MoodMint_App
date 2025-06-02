import { Flex } from "antd";

export const OnboardingSummaryStep: React.FC = () => {
  return (
    <Flex justify="center">
      <img
        src="/onboarding/steps/summary.webp"
        alt="Hello"
        style={{ width: "100%", maxWidth: 390 }}
      />
    </Flex>
  );
};
