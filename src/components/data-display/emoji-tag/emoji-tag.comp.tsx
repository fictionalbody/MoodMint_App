import { CheckableTagProps } from "antd/es/tag";
import { Tag } from "antd";
import clsx from "clsx";
import { useStyles } from "./emoji-tag.comp.styles";

type TEmojiTagProps = {
  emoji: string;
  name: string;
  disabled?: boolean;
} & CheckableTagProps;
export const EmojiTag = ({
  emoji,
  name,
  className,
  disabled = false,
  ...props
}: TEmojiTagProps) => {
  const classes = useStyles();
  return (
    <Tag.CheckableTag
      className={clsx(className, classes.tag, {
        [classes.tag_disable]: disabled,
      })}
      {...props}
    >
      <span>{emoji}</span>
      <span>{name}</span>
    </Tag.CheckableTag>
  );
};
