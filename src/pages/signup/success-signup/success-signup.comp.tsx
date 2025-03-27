import { TProps } from "./success-signup.comp.types";
import { Typography } from "antd";

const { Title, Paragraph, Text } = Typography;

export const SuccessSignup: React.FC<TProps> = ({ email }) => {
  return (
    <>
      <Title level={3}>Thank you for signing up!</Title>
      <Paragraph>
        We've sent a confirmation email to <Text strong>{email}</Text>.
      </Paragraph>
      <Paragraph>
        Please check your inbox and click the verification link to complete your
        registration.
      </Paragraph>
      <Paragraph>
        If you don't see the email, check your spam folder or try resending the
        confirmation email.
      </Paragraph>
      `
    </>
  );
};
