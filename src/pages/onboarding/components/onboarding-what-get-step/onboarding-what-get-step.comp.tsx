import { Flex } from "antd";
import type { FunnelScreenStep } from "@/core/entities/funnel";
import { OnboardingStepHeader } from "../onboarding-step-header";
import { useStyles } from "./onboarding-what-get-step.comp.styles";

interface OnboardingWhatGetStepProps {
  title?: FunnelScreenStep["title"];
}

export const OnboardingWhatGetStep: React.FC<OnboardingWhatGetStepProps> = ({
  title,
} = {}) => {
  const classes = useStyles();

  return (
    <Flex vertical>
      {title && <OnboardingStepHeader title={title} />}
      <Flex align="center" gap={"large"} vertical>
        <img
          src="/onboarding/steps/what-get1.webp"
          alt="What you get"
          className={classes.image}
        />
        <img
          src="/onboarding/steps/what-get2.webp"
          alt="What you get"
          className={classes.image}
        />
        <img
          src="/onboarding/steps/what-get3.webp"
          alt="What you get"
          className={classes.image}
        />
        <img
          src="/onboarding/steps/what-get4.webp"
          alt="What you get"
          className={classes.image}
        />
      </Flex>
    </Flex>
  );
};
