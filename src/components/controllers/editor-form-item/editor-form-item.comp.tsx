import { Editor } from "../editor/editor.comp";
import { Form } from "antd";
import { FormItemProps } from "antd";

interface EditorFormItemProps extends Omit<FormItemProps, "children"> {
  name: string;
  maxLength?: number;
}

export const EditorFormItem = ({
  name,
  maxLength = 1000,
  ...rest
}: EditorFormItemProps) => {
  const form = Form.useFormInstance(); // Refactored to use Form.useFormInstance()
  const value = Form.useWatch(name, form);

  const handleChange = (val: string) => {
    form.setFieldValue(name, val);
    form.validateFields([name]);
  };

  return (
    <Form.Item name={name} {...rest}>
      <div>
        <Editor value={value} onChange={handleChange} maxLength={maxLength} />
      </div>
    </Form.Item>
  );
};
