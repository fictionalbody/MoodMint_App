import { Button, Flex, Progress, Typography } from "antd";

import { ImprintLogoIcon, LeftIcon } from "@/icons";
import React from "react";
import { useStyles } from "./stepper.comp.styles";

interface StepperProps {
  progress: number;
  isProgress?: boolean;
  canGoBack: boolean;
  onBack: () => void;
}

const { Title } = Typography;

export const Stepper: React.FC<StepperProps> = ({
  progress,
  isProgress = true,
  canGoBack,
  onBack,
}) => {
  const classes = useStyles();

  return (
    <div>
      <Flex align="center" justify="space-between" className={classes.stepperHeader}>
        <Button
          className={classes.stepperHeaderBtn}
          onClick={onBack}
          type="link"
          disabled={!canGoBack}
        >
          <LeftIcon className={classes.stepperHeaderBtnIcon} />
        </Button>

        <Flex align="center" gap="small">
          <ImprintLogoIcon className={classes.stepperHeaderIcon} />
          <Title className={classes.stepperHeaderTitle} level={5}>
            MoodPhant
          </Title>
        </Flex>

        {/* Spacer for visual centering (matches back button width) */}
        <span style={{ width: 40 }} />
      </Flex>

      {isProgress && (
        <Progress
          percent={progress}
          type="line"
          showInfo={false}
          status="normal"
        />
      )}
    </div>
  );
};
