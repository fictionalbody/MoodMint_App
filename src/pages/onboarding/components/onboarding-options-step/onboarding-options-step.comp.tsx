import * as CustomIcons from "@/icons";

import { Flex } from "antd";

import type { FunnelOptionType } from "@/core/entities/funnel";
import { OptionCard, OptionCardTextContent } from "@/components";
import clsx from "clsx";
import { OnboardingStepHeader } from "../onboarding-step-header";

function isIconName(name: string): name is keyof typeof CustomIcons {
  return name in CustomIcons;
}

function renderIcon(iconName?: string) {
  if (!iconName || !isIconName(iconName)) return null;
  const IconComp = CustomIcons[iconName];
  return <IconComp style={{ fontSize: 24 }} />;
}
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
  return (
    <div className={clsx(className)}>
      <OnboardingStepHeader title={title} subtitle={description} />
      <Flex vertical gap="middle">
        {options.map((option) => (
          <OptionCard
            key={option.value}
            type={option.type}
            value={option.value}
            onClick={onClick}
            icon={renderIcon(option.icon)}
            badge={option.isRecommended ? "recommended" : undefined}
            checked={!!option.checked}
          >
            <OptionCardTextContent subtitle={option.subTitle}>
              {option.title}
            </OptionCardTextContent>
          </OptionCard>
        ))}
      </Flex>
    </div>
  );
};
