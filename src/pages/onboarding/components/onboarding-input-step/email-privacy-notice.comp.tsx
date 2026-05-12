import { Flex, Typography, theme } from "antd";
import { LockOutlined } from "@ant-design/icons";

export const EmailPrivacyNotice: React.FC = () => {
  const { token } = theme.useToken();

  return (
    <Flex gap="small" align="center" justify="center">
      <LockOutlined style={{ fontSize: 18, color: token.colorTextSecondary }} />
      <Typography.Text type="secondary">
        We respect your privacy and are committed to protecting your personal
        data. We treat your data the way we'd want ours treated.
      </Typography.Text>
    </Flex>
  );
};
