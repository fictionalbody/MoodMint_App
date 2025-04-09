import { Editor } from "@tiptap/react";
import { Flex } from "antd";
import { useStyles } from "./editor-counter.comp.styles";

type TProps = {
  editor: Editor;
  maxLength: number;
};
export const EditorCouter = ({ editor, maxLength }: TProps) => {
  const classes = useStyles();
  const charCount = editor.storage.characterCount.characters();
  const percentage = Math.round((100 / maxLength) * charCount);

  return (
    <Flex className={classes.root} justify="end">
      <svg className={classes.icon} viewBox="0 0 20 20">
        <circle className={classes.icon_circle} r="10" cx="10" cy="10" />
        <circle
          className={classes.icon_circle_filled}
          r="5"
          cx="10"
          cy="10"
          fill="transparent"
          strokeWidth="10"
          strokeDasharray={`calc(${percentage} * 31.4 / 100) 31.4`}
          transform="rotate(-90) translate(-20)"
        />
        <circle r="6" cx="10" cy="10" fill="white" />
      </svg>
      {editor.storage.characterCount.characters()} / {maxLength} characters
    </Flex>
  );
};
