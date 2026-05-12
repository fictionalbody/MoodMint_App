import { Button, Card, Divider, Flex, Typography } from "antd";

import { OnboardingStepHeader } from "../../onboarding-step-header";
import { useInstructionStepStyles } from "../onboarding-instruction-step.comp.styles";
import { INSTRUCTION_STEP_COPY } from "../onboarding-instruction-step.copy";
import type {
  InstructionStepHeader,
  InstructionStepView,
} from "../onboarding-instruction-step.types";

interface InstructionMobileViewProps {
  view: Extract<InstructionStepView, { kind: "mobile" }>;
  stepHeader: InstructionStepHeader;
}

export function InstructionMobileView({
  view,
  stepHeader,
}: InstructionMobileViewProps) {
  const classes = useInstructionStepStyles();
  const { mobile } = INSTRUCTION_STEP_COPY;

  return (
    <Flex vertical align="center">
      <OnboardingStepHeader
        title={stepHeader.title}
        subtitle={stepHeader.subtitle}
      />

      <Button type="primary" size="large" block onClick={view.onComplete}>
        {mobile.ctaLabel}
      </Button>

      <Divider className={classes.divider}>
        <Typography.Text type="secondary">{mobile.dividerOr}</Typography.Text>
      </Divider>

      <div className={classes.mobileInstallCardContent}>
        <Typography.Title level={4}>
          {mobile.installCard.title}
        </Typography.Title>
        <Typography.Text type="secondary">
          {mobile.installCard.description}
        </Typography.Text>
      </div>

      <Card>
        <Flex justify="center" className={classes.mobileImageWrapper}>
          <div
            className={classes.mobileClipboardOverlay}
            onClick={view.onCopy}
          />
          <img
            src="/onboarding/steps/instruction.webp"
            alt={mobile.installCard.imageAlt}
            className={classes.mobileInstructionImage}
          />
        </Flex>
      </Card>
    </Flex>
  );
}
