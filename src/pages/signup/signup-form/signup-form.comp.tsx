import { Button, Checkbox, Form, Input, Typography } from "antd";
import { TProps, TRegisterForm } from "./signup-form.comp.types";
import {
  formItemLayout,
  registerFormRules,
  tailFormItemLayout,
} from "./signup-form.comp.const";
import { useEffect, useState } from "react";

import { authMutations } from "@/core/shared/auth";
import { tokenUtils } from "@/utils";

export const SignupForm: React.FC<TProps> = ({ cbSubmit }) => {
  const [form] = Form.useForm();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { data, isPending, mutate } = authMutations.useRegisterMutation();

  useEffect(() => {
    if (!data) return;

    //TODO get user in tokenUtils, not use decode
    const user = tokenUtils.decodeToken(data.access_token);

    //TODO: GENERATE TYPE FOR USER
    //@ts-ignore
    cbSubmit && cbSubmit(user.email);
  }, [data]);

  const onFinish = async (values: TRegisterForm) => {
    const { firstName, lastName, email, password } = values;

    mutate({
      email,
      firstName,
      lastName,
      password,
    });
  };

  return (
    <Form
      {...formItemLayout}
      form={form}
      name="register"
      onFinish={onFinish}
      scrollToFirstError
      validateTrigger="onSubmit"
      size="small"
    >
      <Form.Item {...registerFormRules.firstName}>
        <Input />
      </Form.Item>
      <Form.Item {...registerFormRules.lastName}>
        <Input />
      </Form.Item>
      <Form.Item {...registerFormRules.email}>
        <Input />
      </Form.Item>

      <Form.Item {...registerFormRules.password}>
        <Input.Password
          visibilityToggle={{
            visible: passwordVisible,
            onVisibleChange: setPasswordVisible,
          }}
        />
      </Form.Item>

      <Form.Item {...registerFormRules.confirmPassword}>
        <Input.Password
          visibilityToggle={{
            visible: passwordVisible,
            onVisibleChange: setPasswordVisible,
          }}
        />
      </Form.Item>

      <Form.Item {...registerFormRules.agreement} {...tailFormItemLayout}>
        <Checkbox>
          <Typography.Text>
            {" "}
            I have read and accept the{" "}
            <Typography.Link
              href="/MoodPhant_Agreement_and_Privacy_Policy.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              User Agreement.
            </Typography.Link>
          </Typography.Text>
        </Checkbox>
      </Form.Item>

      <Form.Item {...tailFormItemLayout}>
        <Button type="primary" htmlType="submit" disabled={isPending}>
          Register
        </Button>
      </Form.Item>
    </Form>
  );
};
