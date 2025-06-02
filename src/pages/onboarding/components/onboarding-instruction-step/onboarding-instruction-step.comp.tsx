import { Flex, message } from "antd";

export const OnboardingInstructionStep: React.FC = () => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(location.origin);
      message.success("Copied to clipboard");
    } catch (err) {
      message.error("Failed to copy to clipboard");
    }
  };
  return (
    <Flex
      justify="center"
      style={{
        position: "relative",
        maxWidth: 390,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "13.2%",
          right: 7,
          width: "26%",
          height: "4%",
        }}
        onClick={handleCopy}
      ></div>
      <img
        src="/onboarding/steps/instruction.webp"
        alt="instruction"
        style={{ width: "100%", maxWidth: 390 }}
      />
    </Flex>
  );
};
