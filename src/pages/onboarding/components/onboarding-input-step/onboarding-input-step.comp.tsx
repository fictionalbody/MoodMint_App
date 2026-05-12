import { Flex, Input, Typography } from "antd";
import { useEffect, useState } from "react";

import type { FunnelInputStep } from "@/core/entities/funnel";

import { OnboardingStepHeader } from "../onboarding-step-header";
import { useStyles } from "./onboarding-input-step.comp.styles";
import {
  funnelInputStepHasValidationRules,
  getFunnelInputValidationError,
} from "./onboarding-input-step.validation";

interface InputStepProps {
  title: string;
  description?: string;
  placeholder?: string;
  inputType: "email" | "text" | "name";
  value: string;
  onChange: (value: string) => void;
  validation?: FunnelInputStep["validation"];
  setOnBeforeContinue?: (fn: (() => Promise<void>) | null) => void;
  footer?: React.ReactNode;
}

export const OnboardingInputStep: React.FC<InputStepProps> = ({
  title,
  description,
  placeholder,
  inputType,
  value,
  onChange,
  validation,
  setOnBeforeContinue,
  footer,
}) => {
  const classes = useStyles();
  const [errorText, setErrorText] = useState<string | null>(null);

  const htmlType = inputType === "email" ? "email" : "text";

  const handleChange = (next: string) => {
    setErrorText(null);
    onChange(next);
  };

  useEffect(() => {
    if (!setOnBeforeContinue) return;

    if (!funnelInputStepHasValidationRules(validation)) {
      setOnBeforeContinue(null);
      return;
    }

    setOnBeforeContinue(async () => {
      const err = getFunnelInputValidationError(value, validation);
      if (err) {
        setErrorText(err);
        throw new Error("input_validation_failed");
      }
      setErrorText(null);
    });

    return () => setOnBeforeContinue(null);
  }, [setOnBeforeContinue, validation, value]);

  return (
    <div className={classes.root}>
      <OnboardingStepHeader title={title} subtitle={description} />
      <Flex vertical gap="middle" align="flex-start">
        <Input
          type={htmlType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          size="large"
          autoFocus
          status={errorText ? "error" : undefined}
          aria-invalid={errorText ? true : undefined}
          aria-describedby={errorText ? "onboarding-input-error" : undefined}
        />
        {errorText ? (
          <Typography.Text id="onboarding-input-error" type="danger">
            {errorText}
          </Typography.Text>
        ) : null}
        {footer}
      </Flex>
    </div>
  );
};
