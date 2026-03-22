import { Flex, Input, Typography } from "antd";

import { useStyles } from "./onboarding-input-step.comp.styles";

const { Title, Text } = Typography;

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
      <Flex vertical gap="middle" align="flex-start">
        <Title className={classes.title} level={3}>
          {title}
        </Title>
        {description && (
          <Text className={classes.description}>{description}</Text>
        )}
        <Input
          className={classes.input}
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
