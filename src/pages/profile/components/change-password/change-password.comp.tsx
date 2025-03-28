import { Button, Flex, Form, Input, notification } from "antd";
import { TChangePasswordForm, TProps } from "./change-password.comp.types";

import { authMutations } from "@/core/shared/auth";
import { changePasswordFormRules } from "./change-password.comp.const";

export const ChangePasswordForm: React.FC<TProps> = () => {
  const [form] = Form.useForm();
  const { isPending, mutate } = authMutations.useChangePasswordMutation();

  const onFinish = async (values: TChangePasswordForm) => {
    const { currentPassword, newPassword } = values;

    mutate(
      {
        currentPassword,
        newPassword,
      },
      {
        onSuccess: () => {
          notification.success({
            message: "Password changed successfully",
            placement: "bottomRight",
          });
          form.resetFields();
        },
      }
    );
  };

  return (
    <Form
      form={form}
      name="change-password"
      onFinish={onFinish}
      scrollToFirstError
      size="small"
      layout="vertical"
      validateTrigger="onSubmit"
    >
      <Form.Item {...changePasswordFormRules.currentPassword}>
        <Input.Password />
      </Form.Item>

      <Form.Item {...changePasswordFormRules.newPassword}>
        <Input.Password />
      </Form.Item>

      <Form.Item>
        <Flex justify="end">
          <Button type="primary" htmlType="submit" disabled={isPending}>
            Change
          </Button>
        </Flex>
      </Form.Item>
    </Form>
  );
};
