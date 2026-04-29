import { Flex, message } from "antd";
import type { FunnelScreenStep } from "@/core/entities/funnel";
import { OnboardingStepHeader } from "../onboarding-step-header";

interface OnboardingInstructionStepProps {
  title?: FunnelScreenStep["title"];
  description?: FunnelScreenStep["description"];
}

export const OnboardingInstructionStep: React.FC<
  OnboardingInstructionStepProps
> = ({
  title = "Your journey starts in 5 sec",
  description = "Install MoodPhant like an app for quick access, or simply continue in your browser.",
} = {}) => {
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
        <OnboardingStepHeader title={title} subtitle={description} />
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
