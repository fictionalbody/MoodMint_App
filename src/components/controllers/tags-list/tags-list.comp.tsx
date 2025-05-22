import { Space, Tag } from "antd";

import clsx from "clsx";
import { useMemo } from "react";
import { useStyles } from "./tags-list.comp.styles";

export type TTagsListItem = { id: string; name: string; emoji: string };
interface Props {
  isDisabled?: boolean;
  onToggle: (id: string) => void;
  selected: string[];
  data: TTagsListItem[];
}

export const TagsList: React.FC<Props> = ({
  selected,
  onToggle,
  isDisabled = false,
  data,
}) => {
  const classes = useStyles();

  const listRender = useMemo(() => {
    return data.map(({ id, name, emoji }) => {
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
  }, [data, selected]);

  return <Space wrap>{listRender}</Space>;
};
