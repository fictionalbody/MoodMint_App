import { Typography } from "antd";
import React from "react";
import { useStyles } from "./option-card-text-content.comp.styles";

const { Text } = Typography;

interface OptionCardTextContentProps {
  children: string;
  subtitle?: string;
}

export const OptionCardTextContent: React.FC<OptionCardTextContentProps> = ({
  children,
  subtitle,
}) => {
  const classes = useStyles();
  return (
    <>
      <Text>{children}</Text>
      {subtitle && <div className={classes.subtitle}>{subtitle}</div>}
    </>
  );
};
