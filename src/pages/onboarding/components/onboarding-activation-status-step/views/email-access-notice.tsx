import { Alert } from "antd";

import { ACTIVATION_STATUS_STEP_COPY } from "../onboarding-activation-status-step.copy";

const NOTICE_MAX_WIDTH = 420;

interface EmailAccessNoticeProps {
  email: string;
}

export function EmailAccessNotice({ email }: EmailAccessNoticeProps) {
  return (
    <Alert
      type="info"
      showIcon
      title={ACTIVATION_STATUS_STEP_COPY.emailNotice.title}
      description={`${ACTIVATION_STATUS_STEP_COPY.emailNotice.description}: ${email}`}
      style={{ maxWidth: NOTICE_MAX_WIDTH, width: "100%" }}
    />
  );
}
