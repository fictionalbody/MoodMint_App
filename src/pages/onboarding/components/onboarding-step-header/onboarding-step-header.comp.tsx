import type { FC, ReactNode } from "react";
import { Typography } from "antd";
import clsx from "clsx";
import { useStyles } from "./onboarding-step-header.comp.styles";

const { Title, Text } = Typography;

interface OnboardingStepHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export const OnboardingStepHeader: FC<OnboardingStepHeaderProps> = ({
  title,
  subtitle,
  align = "center",
  className,
}) => {
  const classes = useStyles();

  return (
    <div className={clsx(classes.root, classes[align], className)}>
      <Title
        className={clsx(
          classes.titleMultiline,
          !subtitle && classes.titleWithoutSubtitle,
        )}
        level={3}
      >
        {title}
      </Title>
      {subtitle && <Text>{subtitle}</Text>}
    </div>
  );
};
