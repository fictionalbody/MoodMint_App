import { Col, Row } from "antd";
import { MoodCalendar } from "@/components";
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
      <WellnessOverview />
    </Row>
  );
};
// <IntitTourProvider>
// {
//   /* <div>
//         <Divider orientation="center">
//           <Title level={4}>Hi, {user.fullName}!😸</Title>
//         </Divider>
//         <Mood />
//         <Divider orientation="center">
//           <Title level={4}>Thoughts</Title>
//         </Divider>
//         <Thoughts />
//       </div> */
// }
// </IntitTourProvider>
