import { Button, Flex, Form, Input, message, Typography } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { formDefaultValues, loginFormFields } from "./LoginForm.constants";

import { APP_URLS } from "@/configs";
import { TLoginForm } from "./LoginForm.types";
import { tokenUtils } from "@/utils";
import { useEffect } from "react";
import { useLoginMutation } from "@/__generated__/graphql";
import { useNavigate } from "react-router-dom";

export const LoginForm = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loginMutation, { loading, error }] = useLoginMutation();

  useEffect(() => {
    if (tokenUtils.isAuthenticated()) {
      navigate(APP_URLS.today);
      return;
    }
  }, []);

  useEffect(() => {
    if (!error) return;
    message.open({
      type: "error",
      content: error.message,
    });
  }, [error]);

  const onFinish = async (values: TLoginForm) => {
    const { email, password } = values;

    const response = await loginMutation({
      variables: {
        email,
        password,
      },
    });

    if (response.data?.login) {
      const { accessToken, refreshToken } = response.data.login;

      tokenUtils.login(accessToken, refreshToken);

      navigate(APP_URLS.today);
    }
  };

  if (loading) return "...loading...";
  return (
    <Form
      form={form}
      name="login"
      initialValues={formDefaultValues}
      layout="vertical"
      variant="filled"
      size="large"
      requiredMark={false}
      onFinish={onFinish}
    >
      <Form.Item<TLoginForm> {...loginFormFields.email}>
        <Input prefix={<UserOutlined />} placeholder="Type your email" />
      </Form.Item>
      <Form.Item<TLoginForm> {...loginFormFields.password}>
        <Input.Password
          prefix={<LockOutlined />}
          placeholder="Type your password"
        />
      </Form.Item>
      <Form.Item>
        <Flex gap="middle" justify="flex-end">
          <Typography.Link href="">Forgot password</Typography.Link>
        </Flex>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Log in
        </Button>
      </Form.Item>
      <Flex gap="middle" justify="center">
        <Typography.Link href={APP_URLS.signup}>SIGN UP</Typography.Link>
      </Flex>
    </Form>
  );
};
