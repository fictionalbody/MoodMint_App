import { Button, Flex, Form, Input } from "antd";
import { TChangePasswordForm, TProps } from "./change-password.comp.types";

import { authMutations } from "@/core/shared/auth";
import { changePasswordFormRules } from "./change-password.comp.const";
import { useEffect } from "react";

export const ChangePasswordForm: React.FC<TProps> = ({ cbSubmit }) => {
  const [form] = Form.useForm();
  const { data, isPending, mutate } = authMutations.useChangePasswordMutation();

  useEffect(() => {
    if (!data) return;

    cbSubmit && cbSubmit();
  }, [data, cbSubmit]);

  const onFinish = async (values: TChangePasswordForm) => {
    const { currentPassword, newPassword } = values;

    mutate({
      currentPassword,
      newPassword,
    });
  };

  return (
    <Form
      form={form}
      name="change-password"
      onFinish={onFinish}
      scrollToFirstError
      validateTrigger="onFinish"
      size="small"
      layout="vertical"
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
