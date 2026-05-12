import { Flex, Spin, Typography } from "antd";

import { OnboardingStepHeader } from "../../onboarding-step-header";
import { ACTIVATION_STATUS_STEP_COPY } from "../onboarding-activation-status-step.copy";
import type { ActivationStatusStepHeader } from "../onboarding-activation-status-step.types";
import { EmailAccessNotice } from "./email-access-notice";

const CONTENT_MIN_HEIGHT = 280;

interface ActivationAwaitingPaymentViewProps {
  emailLine: string;
  stepHeader: ActivationStatusStepHeader;
}

export function ActivationAwaitingPaymentView({
  emailLine,
  stepHeader,
}: ActivationAwaitingPaymentViewProps) {
  return (
    <Flex
      vertical
      gap="large"
      align="center"
      style={{ minHeight: CONTENT_MIN_HEIGHT }}
    >
      <OnboardingStepHeader
        title={stepHeader.title}
        subtitle={stepHeader.subtitle}
      />
      <Spin size="large" />
      <Typography.Paragraph style={{ textAlign: "center", marginBottom: 0 }}>
        {ACTIVATION_STATUS_STEP_COPY.awaitingPayment.loadingHint}
      </Typography.Paragraph>
      <Typography.Paragraph style={{ textAlign: "center", marginBottom: 0 }}>
        {ACTIVATION_STATUS_STEP_COPY.awaitingPayment.emailPrefix}{" "}
        <Typography.Text strong>{emailLine}</Typography.Text>{" "}
        {ACTIVATION_STATUS_STEP_COPY.awaitingPayment.emailSuffix}
      </Typography.Paragraph>
      <EmailAccessNotice email={emailLine} />
    </Flex>
  );
}
