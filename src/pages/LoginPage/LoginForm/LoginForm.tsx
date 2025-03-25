import { Button, Flex, Form, Input, Typography } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { formDefaultValues, loginFormFields } from "./LoginForm.constants";

import { APP_URLS } from "@/configs";
import ReactGA from "react-ga4";
import { TLoginForm } from "./LoginForm.types";
import { authMutations } from "@/core/shared/auth";

export const LoginForm = () => {
  const [form] = Form.useForm();
  const { isPending, mutate } = authMutations.useLoginMutation({
    redirectUrl: APP_URLS.today,
  });

  const onFinish = async (values: TLoginForm) => {
    const { email, password } = values;
    ReactGA.event({
      category: "Auth",
      action: "Submit",
      label: "Login form",
    });
    mutate({ email, password });
  };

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
        <Button type="primary" htmlType="submit" block disabled={isPending}>
          Log in
        </Button>
      </Form.Item>
      <Flex gap="middle" justify="center">
        <Typography.Link href={APP_URLS.signup}>SIGN UP</Typography.Link>
      </Flex>
    </Form>
  );
};
