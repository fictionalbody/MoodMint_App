import { Button, Divider, Flex, Typography } from "antd";

import { APP_URLS } from "@/configs";
import { ChangePasswordForm } from "./components";
import { authMutations } from "@/core/shared/auth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { isSuccess: logoutIsSuccess, mutate: logoutMutation } =
    authMutations.useLogoutMutation();

  useEffect(() => {
    logoutIsSuccess && navigate(APP_URLS.login);
  }, [logoutIsSuccess]);
  return (
    <div>
      <Divider orientation="center">
        <Title level={4}>Change password</Title>
      </Divider>
      <ChangePasswordForm />
      <Divider orientation="center">
        <Title level={4}>Session</Title>
      </Divider>
      <Flex justify="center">
        <Button onClick={() => logoutMutation()} color="danger" variant="solid">
          Logout
        </Button>
      </Flex>
    </div>
  );
};
