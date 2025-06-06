import { Alert, Button, Divider, Flex, Form, Input, notification } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { formDefaultValues, loginFormFields } from "./login-form.comp.const";
import { useCallback, useState } from "react";

import { APP_URLS } from "@/configs";
import { Link } from "react-router-dom";
import ReactGA from "react-ga4";
import { ResetPasswordFormModal } from "./components";
import { TLoginForm } from "./login-form.comp.types";
import { authMutations } from "@/core/shared/auth";
import { generalHooks } from "@/core/shared/general";

const redirectURL =
  import.meta.env.VITE_API_URL +
  "/api/v1.0/auth/oauth/google/init?redirect_uri=" +
  document.location.origin +
  APP_URLS.today;
const { useInAppBrowser } = generalHooks;

export const LoginForm = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { isInAppBrowser, browser } = useInAppBrowser();

  const [isModalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm<TLoginForm>();
  const { isPending, mutate } = authMutations.useLoginMutation({
    redirectUrl: APP_URLS.today,
  });
  const { isPending: isPendingOtp, mutate: mutateOtp } =
    authMutations.useOtpMutation();

  const handleForgotPass = useCallback(async () => {
    const values = await form.validateFields(["email"]);
    mutateOtp(
      { email: values.email },
      {
        onSuccess: () => {
          setModalOpen(true);
          notification.success({
            message: "Check your email",
            description: "OTP code sent to your email.",
            placement: "bottomRight",
          });
        },
      }
    );
  }, [form]);

  const onFinish = async (values: TLoginForm) => {
    const { email, password } = values;
    ReactGA.event({
      category: "Auth",
      action: "Submit",
      label: "Login form",
    });
    mutate({ email, password });
  };

  const userEmail = form.getFieldValue("email");

  return (
    <>
      <Form
        form={form}
        name="login"
        initialValues={formDefaultValues}
        layout="vertical"
        variant="filled"
        // size="large"
        requiredMark={false}
        onFinish={onFinish}
        validateTrigger="onSubmit"
      >
        <Form.Item<TLoginForm> {...loginFormFields.email}>
          <Input prefix={<UserOutlined />} placeholder="Email" />
        </Form.Item>
        <Form.Item<TLoginForm> {...loginFormFields.password}>
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Password"
            visibilityToggle={{
              visible: passwordVisible,
              onVisibleChange: setPasswordVisible,
            }}
          />
        </Form.Item>
        <Form.Item>
          <Flex gap="middle" justify="flex-end">
            <Button
              type="link"
              onClick={handleForgotPass}
              loading={isPendingOtp}
            >
              Forgot password
            </Button>
          </Flex>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block disabled={isPending}>
            Log in
          </Button>
        </Form.Item>
        <Divider plain>or continue with</Divider>
        {/*TODO: ADD CLEAR STORE*/}
        <Form.Item>
          {isInAppBrowser ? (
            <Alert
              type="warning"
              showIcon
              message="Limited functionality"
              description={
                <>
                  It looks like you’re using an in-app browser (
                  <strong>{browser}</strong>). For the best experience, please
                  open this page in your default browser such as Safari or
                  Chrome.
                </>
              }
              style={{ marginBottom: 16 }}
            />
          ) : (
            <Button type="default" href={redirectURL} block>
              <img
                src="/google.svg"
                alt="Google logo"
                style={{ width: 16, height: 16 }}
              />
              Sign in with Google
            </Button>
          )}
        </Form.Item>
        <Flex gap="middle" justify="center">
          <Link to={APP_URLS.signup}>Sign up</Link>
          {/* <Typography.Link href={APP_URLS.signup}>Sign up</Typography.Link> */}
        </Flex>
      </Form>
      <ResetPasswordFormModal
        open={isModalOpen && userEmail}
        onCancel={() => setModalOpen(false)}
        email={userEmail}
      />
    </>
  );
};
