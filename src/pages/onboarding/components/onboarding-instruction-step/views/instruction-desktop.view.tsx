import { DownloadOutlined } from "@ant-design/icons";
import { Button, Card, Divider, Flex, Typography } from "antd";

import { OnboardingStepHeader } from "../../onboarding-step-header";
import { useInstructionStepStyles } from "../onboarding-instruction-step.comp.styles";
import { INSTRUCTION_STEP_COPY } from "../onboarding-instruction-step.copy";
import type {
  InstructionStepHeader,
  InstructionStepView,
} from "../onboarding-instruction-step.types";

type DesktopView =
  | Extract<InstructionStepView, { kind: "desktop_with_prompt" }>
  | Extract<InstructionStepView, { kind: "desktop_no_prompt" }>;

interface InstructionDesktopViewProps {
  view: DesktopView;
  stepHeader: InstructionStepHeader;
}

export function InstructionDesktopView({
  view,
  stepHeader,
}: InstructionDesktopViewProps) {
  const classes = useInstructionStepStyles();
  const { desktop } = INSTRUCTION_STEP_COPY;

  return (
    <Flex vertical align="center">
      <OnboardingStepHeader
        title={stepHeader.title}
        subtitle={stepHeader.subtitle}
      />

      <Flex vertical align="center" gap="middle" className={classes.container}>
        <Button type="primary" size="large" block onClick={view.onComplete}>
          {desktop.ctaLabel}
        </Button>

        {view.kind === "desktop_with_prompt" && (
          <>
            <Divider className={classes.divider}>
              <Typography.Text type="secondary">
                {desktop.dividerOr}
              </Typography.Text>
            </Divider>

            <Card className={classes.desktopInstallCard}>
              <Flex vertical align="center">
                <Typography.Title level={4}>
                  {desktop.installCard.title}
                </Typography.Title>
                <Flex vertical align="center" gap="large">
                  <Typography.Text type="secondary">
                    {desktop.installCard.description}
                  </Typography.Text>

                  <Button
                    size="large"
                    icon={<DownloadOutlined />}
                    onClick={view.onInstall}
                  >
                    {desktop.installCard.installButton}
                  </Button>
                </Flex>
              </Flex>
            </Card>
          </>
        )}

        {view.kind === "desktop_no_prompt" && (
          <Typography.Text
            type="secondary"
            className={classes.desktopNoPromptHint}
          >
            {desktop.noPromptHint}
          </Typography.Text>
        )}
      </Flex>
    </Flex>
  );
}
