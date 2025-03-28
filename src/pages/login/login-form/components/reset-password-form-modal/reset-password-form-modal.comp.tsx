import { Form, Input, Modal, notification } from "antd";
import {
  Props,
  TResetPasswordForm,
} from "./reset-password-form-modal.comp.types";

import { authMutations } from "@/core/shared/auth";
import { resetPasswordFormRules } from "./reset-password-form-modal.comp.const";

export const ResetPasswordFormModal = ({ open, email, onCancel }: Props) => {
  const [form] = Form.useForm<TResetPasswordForm>();
  const { isPending, mutate } = authMutations.useResetPasswordMutation();

  const onFinish = (data: TResetPasswordForm) => {
    const { otp, newPassword } = data;

    mutate(
      { email, code: otp, newPassword },
      {
        onSuccess: () => {
          notification.success({
            message: "Password changed successfully",
            placement: "bottomRight",
          });
          form.resetFields();
          onCancel?.();
        },
      }
    );
  };
  return (
    <Modal
      open={open}
      title="Reset Password"
      onCancel={onCancel}
      onOk={form.submit}
      okText="Change Password"
      confirmLoading={isPending}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        validateTrigger="onSubmit"
      >
        <Form.Item {...resetPasswordFormRules.otp}>
          <Input placeholder="Enter 6-digit code" maxLength={6} />
        </Form.Item>

        <Form.Item {...resetPasswordFormRules.newPassword}>
          <Input.Password />
        </Form.Item>

        <Form.Item {...resetPasswordFormRules.confirmPassword}>
          <Input.Password />
        </Form.Item>
      </Form>
    </Modal>
  );
};
