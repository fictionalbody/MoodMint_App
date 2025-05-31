import { EmojiTag } from "@/components/data-display";
import { Space } from "antd";
import { useMemo } from "react";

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
  const listRender = useMemo(() => {
    return data.map(({ id, name, emoji }) => {
      const isActive = selected.includes(id);

      return (
        <EmojiTag
          key={id}
          data-id={id}
          checked={isActive}
          onChange={() => onToggle(id)}
          emoji={emoji}
          name={name}
          disabled={isDisabled}
        />
      );
    });
  }, [data, selected]);

  return <Space wrap>{listRender}</Space>;
};
