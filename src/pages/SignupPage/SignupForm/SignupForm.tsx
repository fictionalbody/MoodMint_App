import { Button, Checkbox, Form, Input } from "antd";
import { TProps, TRegisterForm } from "./SignupForm.types";
import {
  formItemLayout,
  registerFormRules,
  tailFormItemLayout,
} from "./SignupForm.constants";

import { authMutations } from "@/core/shared/auth";
import { useEffect } from "react";
import { tokenUtils } from "@/utils";

export const SignupForm: React.FC<TProps> = ({ cbSubmit }) => {
  const [form] = Form.useForm();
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
        <Input.Password />
      </Form.Item>

      <Form.Item {...registerFormRules.confirmPassword}>
        <Input.Password />
      </Form.Item>

      <Form.Item {...registerFormRules.agreement} {...tailFormItemLayout}>
        <Checkbox>
          I have read the <a href="">agreement</a>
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
