import {
  BoldOutlined,
  CheckSquareOutlined,
  ItalicOutlined,
  OrderedListOutlined,
  RedoOutlined,
  UnderlineOutlined,
  UndoOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { Button, Divider, Select, Space } from "antd";

import { Editor } from "@tiptap/react";
import { useCallback } from "react";
import { useStyles } from "./editor-menu-bar.comp.styles";

const { Option } = Select;

export const EditorMenuBar = ({ editor }: { editor: Editor }) => {
  const classes = useStyles();
  if (!editor) return null;

  // === Handlers ===
  const handleUndo = useCallback(
    () => editor.chain().focus().undo().run(),
    [editor]
  );
  const handleRedo = useCallback(
    () => editor.chain().focus().redo().run(),
    [editor]
  );

  const handleSetHeading = useCallback(
    (value: string) => {
      const chain = editor.chain().focus();
      value === "paragraph"
        ? chain.setParagraph().run()
        : chain.toggleHeading({ level: parseInt(value) as 1 | 2 }).run();
    },
    [editor]
  );

  const handleBold = useCallback(
    () => editor.chain().focus().toggleBold().run(),
    [editor]
  );
  const handleItalic = useCallback(
    () => editor.chain().focus().toggleItalic().run(),
    [editor]
  );
  const handleUnderline = useCallback(
    () => editor.chain().focus().toggleUnderline().run(),
    [editor]
  );

  const handleBulletList = useCallback(
    () => editor.chain().focus().toggleBulletList().run(),
    [editor]
  );
  const handleOrderedList = useCallback(
    () => editor.chain().focus().toggleOrderedList().run(),
    [editor]
  );
  const handleTaskList = useCallback(
    () => editor.chain().focus().toggleTaskList().run(),
    [editor]
  );

  const currentHeading = editor.isActive("heading", { level: 1 })
    ? "1"
    : editor.isActive("heading", { level: 2 })
    ? "2"
    : "paragraph";

  return (
    <Space wrap style={{ marginBottom: 8 }}>
      <Button icon={<UndoOutlined />} onClick={handleUndo} />
      <Button icon={<RedoOutlined />} onClick={handleRedo} />

      <Divider className={classes.menu_divider} type="vertical" />

      <Select value={currentHeading} onChange={handleSetHeading}>
        <Option value="paragraph">Paragraph</Option>
        <Option value="1">Heading 1</Option>
        <Option value="2">Heading 2</Option>
      </Select>

      <Divider className={classes.menu_divider} type="vertical" />

      <Button
        icon={<BoldOutlined />}
        type={editor.isActive("bold") ? "primary" : "default"}
        onClick={handleBold}
      />
      <Button
        icon={<ItalicOutlined />}
        type={editor.isActive("italic") ? "primary" : "default"}
        onClick={handleItalic}
      />
      <Button
        icon={<UnderlineOutlined />}
        type={editor.isActive("underline") ? "primary" : "default"}
        onClick={handleUnderline}
      />

      <Divider className={classes.menu_divider} type="vertical" />

      <Button
        icon={<UnorderedListOutlined />}
        type={editor.isActive("bulletList") ? "primary" : "default"}
        onClick={handleBulletList}
      />
      <Button
        icon={<OrderedListOutlined />}
        type={editor.isActive("orderedList") ? "primary" : "default"}
        onClick={handleOrderedList}
      />
      <Button
        icon={<CheckSquareOutlined />}
        type={editor.isActive("taskList") ? "primary" : "default"}
        onClick={handleTaskList}
      />
    </Space>
  );
};
