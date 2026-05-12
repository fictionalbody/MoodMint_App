import { Alert, Button, Flex } from "antd";
import { Link } from "react-router-dom";

import { APP_URLS } from "@/configs";

import { ACTIVATION_STATUS_STEP_COPY } from "../onboarding-activation-status-step.copy";

interface ActivationErrorViewProps {
  message: string;
  canChangeEmail: boolean;
  onChangeEmail: () => void;
}

export function ActivationErrorView({
  message,
  canChangeEmail,
  onChangeEmail,
}: ActivationErrorViewProps) {
  return (
    <Flex vertical gap="large" align="center">
      <Alert type="error" showIcon description={message} />
      <Link to={APP_URLS.login}>
        <Button type="primary">
          {ACTIVATION_STATUS_STEP_COPY.error.signInCta}
        </Button>
      </Link>
      {canChangeEmail && (
        <Button type="link" onClick={onChangeEmail}>
          {ACTIVATION_STATUS_STEP_COPY.error.changeEmailCta}
        </Button>
      )}
    </Flex>
  );
}
