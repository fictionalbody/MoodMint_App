import { EditorContent, useEditor } from "@tiptap/react";

import Bold from "@tiptap/extension-bold";
import BulletList from "@tiptap/extension-bullet-list";
import CharacterCount from "@tiptap/extension-character-count";
import Document from "@tiptap/extension-document";
import { EditorCouter } from "./components";
import { EditorMenuBar } from "./components/editor-menu-bar";
import Heading from "@tiptap/extension-heading";
import History from "@tiptap/extension-history";
import Italic from "@tiptap/extension-italic";
import ListItem from "@tiptap/extension-list-item";
import OrderedList from "@tiptap/extension-ordered-list";
import Paragraph from "@tiptap/extension-paragraph";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import Text from "@tiptap/extension-text";
import Underline from "@tiptap/extension-underline";
import { useEffect } from "react";
import { useStyles } from "./editor.comp.styles";

type Props = {
  value?: string;
  onChange?: (value: string) => void;
  maxLength?: number;
};

export const Editor = ({ value, onChange, maxLength }: Props) => {
  const classes = useStyles();

  const editor = useEditor({
    content: value || "",
    extensions: [
      History,
      Document,
      Text,
      ListItem,
      Paragraph,
      Heading.configure({ levels: [1, 2] }),
      Bold,
      Italic,
      Underline,
      BulletList,
      OrderedList,
      TaskList,
      TaskItem.configure({ nested: true }),
      ...(maxLength !== undefined
        ? [CharacterCount.configure({ limit: maxLength })]
        : []),
    ],
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange?.(html);
    },
  });
  if (!editor) return null;
  useEffect(() => {
    if (editor && value !== undefined && editor.getHTML() !== value) {
      editor.commands.setContent(value, false); // другий параметр: false = не пушити в undo stack
    }
  }, [value, editor]);
  return (
    <div>
      <EditorMenuBar editor={editor} />
      <EditorContent className={classes.editor} editor={editor} />
      {maxLength && <EditorCouter editor={editor} maxLength={maxLength} />}
    </div>
  );
};
