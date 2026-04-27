import { Flex, Typography, message } from "antd";

const { Title, Text } = Typography;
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
    <div className="">
      <Flex justify="flex-start" align="center" vertical>
        <Title
          level={3}
          style={{ textAlign: "center", marginBottom: 16, fontWeight: "bold" }}
        >
          Your journey starts in 5 sec
        </Title>
        <Text
          style={{
            maxWidth: 300,
            textAlign: "center",
            display: "block",
            marginBottom: 20,
            fontWeight: "600",
          }}
        >
          Just add to home screen — no download, quick sign-up!
        </Text>
      </Flex>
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
            cursor: "pointer",
          }}
          onClick={handleCopy}
        ></div>
        <img
          src="/onboarding/steps/instruction.webp"
          alt="instruction"
          style={{ width: "100%", maxWidth: 390 }}
        />
      </Flex>
    </div>
  );
};
