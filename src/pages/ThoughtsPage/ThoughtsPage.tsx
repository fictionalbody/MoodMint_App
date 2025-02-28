import { tokenUtils } from "@/utils";
import { Divider, Typography } from "antd";

const { Title } = Typography;

export const ThoughtsPage: React.FC = () => {
  const user = tokenUtils.getUser();

  if (!user) return null;

  return (
    <div>
      <Divider orientation="center">
        <Title level={4}>Thoughts</Title>
      </Divider>
    </div>
  );
};
