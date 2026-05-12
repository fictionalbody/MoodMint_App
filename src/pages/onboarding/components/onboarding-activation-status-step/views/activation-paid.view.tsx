import { Alert, Flex, Typography } from "antd";

import { OnboardingStepHeader } from "../../onboarding-step-header";
import { ACTIVATION_STATUS_STEP_COPY } from "../onboarding-activation-status-step.copy";
import type { ActivationStatusStepHeader } from "../onboarding-activation-status-step.types";
import { EmailAccessNotice } from "./email-access-notice";

const ALERT_MAX_WIDTH = 420;

interface ActivationPaidViewProps {
  emailLine: string;
  stepHeader: ActivationStatusStepHeader;
}

export function ActivationPaidView({
  emailLine,
  stepHeader,
}: ActivationPaidViewProps) {
  return (
    <Flex vertical>
      <OnboardingStepHeader
        title={stepHeader.title}
        subtitle={stepHeader.subtitle}
      />
      <Flex vertical gap="medium" align="center">
        <Alert
          type="success"
          showIcon
          title={ACTIVATION_STATUS_STEP_COPY.paid.alertMessage}
          description={ACTIVATION_STATUS_STEP_COPY.paid.alertDescription}
          style={{ maxWidth: ALERT_MAX_WIDTH, width: "100%" }}
        />
        <Typography.Text>
          {ACTIVATION_STATUS_STEP_COPY.paid.emailPrefix}{" "}
          <Typography.Text strong>{emailLine}</Typography.Text>.
        </Typography.Text>
        <EmailAccessNotice email={emailLine} />
      </Flex>
    </Flex>
  );
}
