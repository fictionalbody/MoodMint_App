import { EditorMd, TEditorMdProps } from "../EditorMd";

type TEditorMdAntFormItemProps = {
  value?: string;
  onChange?: (e: string) => void;
} & Omit<TEditorMdProps, "markdown" | "onChange">;

export const EditorMdAntFormItem: React.FC<TEditorMdAntFormItemProps> = ({
  value,
  onChange,
}) => {
  const onChangeEditor = (value: string) => {
    onChange && onChange(value);
  };
  return <EditorMd markdown={value} onChange={onChangeEditor} />;
};
