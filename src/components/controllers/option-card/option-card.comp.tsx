import { Flex } from "antd";
import React, { useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { CheckCircleFilled } from "@ant-design/icons";
import clsx from "clsx";
import { useStyles } from "./option-card.comp.styles";

const CHECK_ICON_MOTION_TRANSITION = { duration: 0.2 };

const checkIconMotionProps = {
  initial: { opacity: 0, scale: 0.5 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.5 },
  transition: CHECK_ICON_MOTION_TRANSITION,
};

export interface OptionCardBaseProps {
  type: OptionType;
  value: string;
  children: React.ReactNode;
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
    [onClick, value, type],
  );

  return (
    <motion.div
      style={{ width: "100%" }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.1 }}
    >
      <Flex
        className={clsx(
          classes.root,
          {
            selected: checked,
            checkable: isCheckable,
            disabled: disabled,
          },
          className,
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
          {children}
        </div>
        {isCheckable && (
          <Flex align="center" justify="center" className={classes.wrapCircle}>
            <AnimatePresence mode="wait" initial={false}>
              {checked ? (
                <motion.div
                  key="checked"
                  {...checkIconMotionProps}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckCircleFilled className={classes.iconCircle} />
                </motion.div>
              ) : (
                <motion.div
                  key="unchecked"
                  {...checkIconMotionProps}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div className={classes.circle} />
                </motion.div>
              )}
            </AnimatePresence>
          </Flex>
        )}
        {badge && <div className={classes.badge}>{badge}</div>}
      </Flex>
    </motion.div>
  );
};
