import { Flex, Input } from "antd";

import { OnboardingStepHeader } from "../onboarding-step-header";
import { useStyles } from "./onboarding-input-step.comp.styles";

interface InputStepProps {
  title: string;
  description?: string;
  placeholder?: string;
  inputType: "email" | "text" | "name";
  value: string;
  onChange: (value: string) => void;
}

export const OnboardingInputStep: React.FC<InputStepProps> = ({
  title,
  description,
  placeholder,
  inputType,
  value,
  onChange,
}) => {
  const classes = useStyles();

  const htmlType = inputType === "email" ? "email" : "text";

  return (
    <div className={classes.root}>
      <OnboardingStepHeader title={title} subtitle={description} />
      <Flex vertical gap="middle" align="flex-start">
        <Input
          type={htmlType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          size="large"
          autoFocus
        />
      </Flex>
    </div>
  );
};
