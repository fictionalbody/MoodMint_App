import { Flex, Typography } from "antd";

const { Title } = Typography;
export const OnboardingWhatGetStep: React.FC = () => {
  return (
    <Flex align="center" gap={"middle"} vertical>
      <Title level={3} style={{ textAlign: "center" }}>
        WHAT YOU GET
      </Title>
      <img
        src="/onboarding/steps/what-get1.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
      <img
        src="/onboarding/steps/what-get2.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
      <img
        src="/onboarding/steps/what-get3.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
      <img
        src="/onboarding/steps/what-get4.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
    </Flex>
  );
};
