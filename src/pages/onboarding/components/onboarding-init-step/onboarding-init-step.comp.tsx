import { Flex } from "antd";

export const OnboardingInitStep: React.FC = () => {
  return (
    <Flex
      style={{ paddingTop: 20 }}
      vertical
      justify="flex-start"
      align="center"
    >
      <img
        src="/onboarding/steps/init.webp"
        alt="Hello"
        style={{ width: "100%", maxWidth: 390, marginBottom: 20 }}
      />
      <Flex
        style={{ textAlign: "center", color: "#fff" }}
        gap={"middle"}
        vertical
      >
        <h3 style={{ fontSize: 24, fontWeight: "bold" }}>
          Gentle Mood Tracker
        </h3>
        <p style={{ fontSize: 16, fontWeight: 600, lineHeight: "1.5" }}>
          Awareness, uncovering hidden patterns, and meaningful daily insights
        </p>
        <p style={{ fontSize: 14 }}>1‑min quiz to get closer to yourself</p>
      </Flex>
    </Flex>
  );
};
