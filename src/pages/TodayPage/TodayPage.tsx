import { Divider, Typography } from "antd";

import { Mood } from "./Mood";
import { tokenUtils } from "@/utils";
import { Thoughts } from "./Thoughts";

const { Title } = Typography;

export const TodayPage: React.FC = () => {
  const user = tokenUtils.getUser();

  if (!user) return null;

  return (
    <div>
      <Divider orientation="center">
        <Title level={4}>Hi, {user.fullName.trim()}!😸</Title>
      </Divider>
      <Mood />

      <Divider orientation="center">
        <Title level={4}>Thoughts</Title>
      </Divider>
      <Thoughts />
    </div>
  );
};
