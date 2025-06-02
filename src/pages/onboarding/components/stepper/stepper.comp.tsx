import { Flex, Progress, Typography } from "antd";

import { ImprintLogoIcon } from "@/icons";
import React from "react";
import { useStyles } from "./stepper.comp.styles";

interface StepperProps {
  indxCurrentStep: number;
  stepsLength: number;
  onBack: () => void;
  isProgress?: boolean;
}

const { Title } = Typography;

export const Stepper: React.FC<StepperProps> = ({
  indxCurrentStep,
  stepsLength,
  onBack,
  isProgress = true,
}) => {
  const classes = useStyles();
  const percent = React.useMemo(
    () => Math.round((indxCurrentStep / stepsLength) * 100),
    [indxCurrentStep, stepsLength]
  );

  return (
    <div>
      <Flex align="center" justify="center" className={classes.stepperHeader}>
        {/* <Button
            className={classes.stepperHeaderBtn}
            onClick={onBack}
            type="link"
            disabled={indxCurrentStep <= 1}
            >
            <LeftIcon className={classes.stepperHeaderBtnIcon} />
            Back
            </Button> */}
        <Flex align="center" gap="small">
          <ImprintLogoIcon className={classes.stepperHeaderIcon} />
          <Title className={classes.stepperHeaderTitle} level={5}>
            MoodPhant
          </Title>
        </Flex>
        {/* <span className={classes.stepperCounter}>
          {indxCurrentStep}/{stepsLength}
        </span> */}
      </Flex>
      {isProgress && (
        <Progress
          percent={percent}
          type="line"
          showInfo={false}
          status="normal"
        />
      )}
    </div>
  );
};
