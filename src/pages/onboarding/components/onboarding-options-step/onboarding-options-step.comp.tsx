import * as CustomIcons from "@/icons";

import { Flex, Typography } from "antd";

import type { FunnelOptionType } from "@/core/entities/funnel";
import { OptionCard } from "@/components";
import clsx from "clsx";
import { useStyles } from "./onboarding-options-step.comp.styles";

function isIconName(name: string): name is keyof typeof CustomIcons {
  return name in CustomIcons;
}

function renderIcon(iconName?: string) {
  if (!iconName || !isIconName(iconName)) return null;
  const IconComp = CustomIcons[iconName];
  return <IconComp style={{ fontSize: 24 }} />;
}
const { Title } = Typography;
type TProps = {
  title: string;
  description?: string;
  options: {
    value: string;
    title: string;
    subTitle?: string;
    icon?: string;
    type: FunnelOptionType;
    checked?: boolean;
    isRecommended?: boolean;
  }[];
  onClick: (value: string, type: "default" | "checkable") => void;
  className?: string;
};
export const OnbordingOptionsStep: React.FC<TProps> = ({
  title,
  description,
  options,
  onClick,
  className,
}) => {
  const classes = useStyles();
  return (
    <div className={clsx(className)}>
      <div className={classes.header}>
        <Title className={classes.title} level={3}>
          {title}
        </Title>
        {description && (
          <div className={classes.description}>{description}</div>
        )}
      </div>
      <Flex vertical gap="middle">
        {options.map((option) => (
          <OptionCard
            key={option.value}
            type={option.type}
            subtitle={option.subTitle}
            value={option.value}
            onClick={onClick}
            icon={renderIcon(option.icon)}
            badge={option.isRecommended ? "recommended" : undefined}
            checked={!!option.checked}
          >
            {option.title}
          </OptionCard>
        ))}
      </Flex>
    </div>
  );
};
