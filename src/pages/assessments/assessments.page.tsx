import { Card, Col, Divider, Row, Typography } from "antd";

import { Link } from "react-router-dom";
import { useAssessments } from "./hooks";

const { Title, Paragraph } = Typography;

export const AssessmentsPage: React.FC = () => {
  const { assessments } = useAssessments();

  return (
    <div>
      <Divider orientation="center">
        <Title level={3}>Assessments</Title>
      </Divider>
      <Row gutter={[16, 16]}>
        {assessments.map((assessment) => (
          <Col xs={24} sm={12} key={assessment.id}>
            <Link to={`/assessments/${assessment.id}`}>
              <Card
                hoverable
                cover={
                  <img
                    alt={assessment.title}
                    src={assessment.thumbnail}
                    style={{
                      height: 300,
                      objectFit: "cover",
                      objectPosition: "top",
                    }}
                  />
                }
              >
                <Card.Meta
                  title={assessment.title}
                  description={
                    <Paragraph ellipsis={{ rows: 2 }}>
                      {assessment.description}
                    </Paragraph>
                  }
                />
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </div>
  );
};
