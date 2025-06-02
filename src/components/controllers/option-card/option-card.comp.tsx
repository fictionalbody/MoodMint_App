import { Flex, Typography } from "antd";
import React, { useCallback } from "react";

import { CheckCircleFilled } from "@ant-design/icons";
import clsx from "clsx";
import { useStyles } from "./option-card.comp.styles";

const { Text } = Typography;
export interface OptionCardBaseProps {
  type: OptionType;
  value: string;
  children: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  badge?: string;
  checked?: boolean;
  onClick: (value: string, type: OptionType) => void;
}
type OptionType = "default" | "checkable";

export const OptionCard: React.FC<OptionCardBaseProps> = ({
  value,
  children,
  subtitle,
  icon,
  className,
  disabled,
  onClick,
  type,
  checked,
  badge,
}) => {
  const classes = useStyles();

  const isCheckable = type === "checkable";

  const onClickHandler = useCallback(
    () => onClick(value, type),
    [onClick, value, type]
  );

  return (
    <Flex
      className={clsx(
        classes.root,
        {
          selected: checked,
          checkable: isCheckable,
          disabled: disabled,
        },
        className
      )}
      align="center"
      gap="small"
      onClick={disabled ? undefined : onClickHandler}
    >
      {icon && (
        <Flex className={classes.wrapIcon} align="center" justify="center">
          {icon}
        </Flex>
      )}
      <div className={classes.content}>
        <Text>{children}</Text>
        {subtitle && <div className={classes.subtitle}>{subtitle}</div>}
      </div>
      {isCheckable && (
        <Flex align="center" justify="center" className={classes.wrapCircle}>
          {checked ? (
            <CheckCircleFilled className={classes.iconCircle} />
          ) : (
            <div className={classes.circle} />
          )}
        </Flex>
      )}
      {badge && <div className={classes.badge}>{badge}</div>}
    </Flex>
  );
};
