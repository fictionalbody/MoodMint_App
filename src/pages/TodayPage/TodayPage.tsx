import { Divider, Typography } from "antd";

import { IntitTourProvider } from "./providers";
import { Mood } from "./Mood";
import { Thoughts } from "./Thoughts";
import { tokenUtils } from "@/utils";

const { Title } = Typography;

export const TodayPage: React.FC = () => {
  const user = tokenUtils.getUser();

  if (!user) return null;

  return (
    <IntitTourProvider>
      <div>
        <Divider orientation="center">
          <Title level={4}>Hi, {user.fullName}!😸</Title>
        </Divider>
        <Mood />

        <Divider orientation="center">
          <Title level={4}>Thoughts</Title>
        </Divider>
        <Thoughts />
      </div>
    </IntitTourProvider>
  );
};
