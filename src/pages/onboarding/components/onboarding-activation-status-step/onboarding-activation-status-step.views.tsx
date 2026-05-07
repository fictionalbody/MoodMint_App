import { Alert, Button, Flex, Spin, Typography } from "antd";
import { Link } from "react-router-dom";

import { APP_URLS } from "@/configs";

import { OnboardingStepHeader } from "../onboarding-step-header";
import { ACTIVATION_STATUS_STEP_COPY } from "./onboarding-activation-status-step.copy";
import type {
  ActivationStatusStepHeader,
  ActivationStatusStepView,
} from "./onboarding-activation-status-step.types";

const CONTENT_MIN_HEIGHT = 280;
const ALERT_MAX_WIDTH = 420;

export interface OnboardingActivationStatusStepViewProps {
  view: ActivationStatusStepView;
  stepHeader: ActivationStatusStepHeader;
  actions: {
    changeEmail: () => void;
    checkAgain: () => void;
  };
}

export function OnboardingActivationStatusStepView({
  view,
  stepHeader,
  actions,
}: OnboardingActivationStatusStepViewProps) {
  switch (view.kind) {
    case "error":
      return (
        <Flex vertical gap="large" align="center">
          <Alert type="error" showIcon description={view.message} />
          <Link to={APP_URLS.login}>
            <Button type="primary">
              {ACTIVATION_STATUS_STEP_COPY.error.signInCta}
            </Button>
          </Link>
          <Button type="link" onClick={actions.changeEmail}>
            {ACTIVATION_STATUS_STEP_COPY.error.changeEmailCta}
          </Button>
        </Flex>
      );

    case "timeout":
      return (
        <Flex vertical gap="large" align="center">
          <Alert
            type="warning"
            showIcon
            description={ACTIVATION_STATUS_STEP_COPY.timeout.message}
          />
          <Button type="primary" onClick={actions.checkAgain}>
            {ACTIVATION_STATUS_STEP_COPY.timeout.checkAgainCta}
          </Button>
          <Link to={APP_URLS.login}>
            {ACTIVATION_STATUS_STEP_COPY.timeout.signInLink}
          </Link>
        </Flex>
      );

    case "paid":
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
          <Alert
            type="success"
            showIcon
            title={ACTIVATION_STATUS_STEP_COPY.paid.alertMessage}
            description={ACTIVATION_STATUS_STEP_COPY.paid.alertDescription}
            style={{ maxWidth: ALERT_MAX_WIDTH }}
          />
          <Typography.Paragraph
            style={{ textAlign: "center", marginBottom: 0 }}
          >
            {ACTIVATION_STATUS_STEP_COPY.paid.emailPrefix}{" "}
            <Typography.Text strong>{view.emailLine}</Typography.Text>.
          </Typography.Paragraph>
        </Flex>
      );

    case "awaiting_payment":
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
          <Typography.Paragraph
            style={{ textAlign: "center", marginBottom: 0 }}
          >
            {ACTIVATION_STATUS_STEP_COPY.awaitingPayment.emailPrefix}{" "}
            <Typography.Text strong>{view.emailLine}</Typography.Text>{" "}
            {ACTIVATION_STATUS_STEP_COPY.awaitingPayment.emailSuffix}
          </Typography.Paragraph>
        </Flex>
      );

    default: {
      const _exhaustive: never = view;
      return _exhaustive;
    }
  }
}
