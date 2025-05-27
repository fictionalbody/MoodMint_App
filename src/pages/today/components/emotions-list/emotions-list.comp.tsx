import { Space, Tag } from "antd";

import { EMOJI_EMOTIONS_MAP } from "@/core/constants";
import clsx from "clsx";
import { emotionsQueries } from "@/core/entities/emotions";
import { useMemo } from "react";
import { useStyles } from "./emotions-list.comp.styles";

interface Props {
  isDisabled?: boolean;
  onToggle: (id: string) => void;
  selected: string[];
}

export const EmotionsList: React.FC<Props> = ({
  selected,
  onToggle,
  isDisabled = false,
}) => {
  const classes = useStyles();
  const { data: emotions } = emotionsQueries.useEmotionsDictQuery({
    select: (data) =>
      data?.map((item) => ({ ...item, emoji: EMOJI_EMOTIONS_MAP[item.name] })),
  });

  const emotionsRender = useMemo(() => {
    return emotions?.map(({ id, name, emoji }) => {
      const isActive = selected.includes(id);

      return (
        <Tag.CheckableTag
          className={clsx(classes.tag, {
            [classes.tag_disable]: !isActive && isDisabled,
          })}
          key={id}
          data-id={id}
          checked={isActive}
          onChange={() => onToggle(id)}
        >
          <span>{emoji}</span>
          <span>{name}</span>
        </Tag.CheckableTag>
      );
    });
  }, [emotions, selected]);

  return <Space wrap>{emotionsRender}</Space>;
};
