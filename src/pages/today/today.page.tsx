import { Col, Row } from "antd";

import { MoodCalendar } from "@/components";
import { TasksToday } from "./components";
import { WellnessOverview } from "./components/wellness-overview";
import { tokenUtils } from "@/utils";

export const TodayPage: React.FC = () => {
  const user = tokenUtils.getUser();

  if (!user) return null;
  return (
    <Row gutter={[18, 18]}>
      <Col span={24}>
        <MoodCalendar />
      </Col>
      <Col span={24}>
        <WellnessOverview />
      </Col>
      <Col span={24}>
        <TasksToday />
      </Col>
    </Row>
  );
};
