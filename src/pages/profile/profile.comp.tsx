import { Divider, Typography } from "antd";

const { Title } = Typography;

export const ProfilePage: React.FC = () => {
  return (
    <div>
      <Divider orientation="center"></Divider>

      <Divider orientation="center">
        <Title level={4}>Thoughts</Title>
      </Divider>
    </div>
  );
};
