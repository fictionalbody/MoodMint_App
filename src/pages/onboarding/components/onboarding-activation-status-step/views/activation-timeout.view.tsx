import { Alert, Button, Flex } from "antd";
import { Link } from "react-router-dom";

import { APP_URLS } from "@/configs";

import { ACTIVATION_STATUS_STEP_COPY } from "../onboarding-activation-status-step.copy";

interface ActivationTimeoutViewProps {
  onCheckAgain: () => void;
}

export function ActivationTimeoutView({
  onCheckAgain,
}: ActivationTimeoutViewProps) {
  return (
    <Flex vertical gap="large" align="center">
      <Alert
        type="warning"
        showIcon
        description={ACTIVATION_STATUS_STEP_COPY.timeout.message}
      />
      <Button type="primary" onClick={onCheckAgain}>
        {ACTIVATION_STATUS_STEP_COPY.timeout.checkAgainCta}
      </Button>
      <Link to={APP_URLS.login}>
        {ACTIVATION_STATUS_STEP_COPY.timeout.signInLink}
      </Link>
    </Flex>
  );
}
