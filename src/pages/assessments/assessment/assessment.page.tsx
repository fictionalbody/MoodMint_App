import {
  Button,
  Flex,
  Form,
  Progress,
  Radio,
  Result,
  Space,
  Spin,
  Typography,
} from "antd";
import { Link, useParams } from "react-router-dom";
import React, { useState } from "react";

import { APP_URLS } from "@/configs";
import { SolutionOutlined } from "@ant-design/icons";
import { useAssessmentById } from "../hooks/assessment-by-id.hook";
import { useStyles } from "./assessment.page.styles";

const { Title, Text } = Typography;
const ANSWER_ITEM = {
  name: "answer",
  rules: [{ required: true, message: "Please select an option!" }],
};
export const AssessmentPage: React.FC = () => {
  const classes = useStyles();
  const { assessmentId } = useParams<{ assessmentId: string }>();
  const { assessment, error } = useAssessmentById(assessmentId || "");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [form] = Form.useForm();

  if (error) return <Result status="error" title="Error" subTitle={error} />;
  if (!assessment) return <Spin size="large" />;

  const handleNext = (value: number) => {
    setAnswers((prev) => [...prev, value]);
    if (currentStep < assessment.questions.length - 1) {
      setCurrentStep(currentStep + 1);
      form.resetFields();
    } else {
      setIsCompleted(true);
    }
  };

  const calculateResult = () => {
    const totalScore = answers.reduce((sum, value) => sum + value, 0);
    return assessment.resultLogic.ranges.find(
      (range) => totalScore >= range.min && totalScore <= range.max,
    );
  };

  if (isCompleted) {
    const result = calculateResult();
    return (
      <Result
        icon={<SolutionOutlined className={classes.result_icon} />}
        title={
          <div>
            <h2>{result?.label || "Your Result"}</h2>
            <p>{result?.description || "Thank you for completing the test!"}</p>
          </div>
        }
        extra={
          <Space direction="vertical" size="large">
            <p>
              Remember, this is just a snapshot of your current state. If you
              need support, don't hesitate to reach out to a professional.
            </p>
            <Link to={APP_URLS.assessments}>
              <Button type="primary" size="large">
                Explore More Assessments
              </Button>
            </Link>
          </Space>
        }
      />
    );
  }

  const currentQuestion = assessment.questions[currentStep];

  return (
    <div>
      <Flex vertical gap="large">
        <Title level={4} style={{ textAlign: "center" }}>
          {assessment.title}
        </Title>
        <Flex vertical align="center" gap="small">
          <Text type="secondary">
            Question {currentStep + 1} of {assessment.questions.length}
          </Text>
          <Progress
            percent={Math.round(
              (currentStep / assessment.questions.length) * 100,
            )}
            showInfo={false}
            size={"small"}
          />
        </Flex>
        <div>
          <Space orientation="vertical">
            <Title level={4} style={{ fontWeight: 700 }}>
              {currentQuestion.text}
            </Title>
            <Form
              form={form}
              onFinish={(values) => handleNext(values.answer)}
              layout="vertical"
            >
              <Form.Item {...ANSWER_ITEM}>
                <Radio.Group>
                  {currentQuestion.options.map((option, index) => (
                    <Radio
                      key={index}
                      value={option.value}
                      className={classes.question_option}
                    >
                      {option.label}
                    </Radio>
                  ))}
                </Radio.Group>
              </Form.Item>
              <Button type="primary" htmlType="submit">
                {currentStep === assessment.questions.length - 1
                  ? "Finish"
                  : "Next"}
              </Button>
            </Form>
          </Space>
        </div>
      </Flex>
    </div>
  );
};
