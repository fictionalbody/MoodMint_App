import { Flex, Skeleton, Typography } from "antd";

import { useStyles } from "./onboarding-feedback.step.comp.styles";

const { Title, Text } = Typography;

interface FeedbackProps {
  img: string;
  title: string;
  description: string;
  isLoading?: boolean;
}

export const OnbordingFeedbackStep: React.FC<FeedbackProps> = ({
  img,
  title,
  description,
  isLoading = false,
}) => {
  const classes = useStyles();
  return (
    <div className={classes.feedback}>
      <Flex align="center" justify="center">
        <img src={img} alt="Feedback" className={classes.feedbackImg} />
      </Flex>
      <Flex align="flex-start" gap={"middle"} vertical>
        <div className={classes.feedbackTag} color="primary">
          Your personal feedback
        </div>
        <Title className={classes.feedbackTitle} level={3}>
          {title}
        </Title>
        {isLoading ? (
          <Skeleton active paragraph={{ rows: 3 }} title={false} />
        ) : (
          <Text className={classes.feedbackContent}>{description}</Text>
        )}
      </Flex>
    </div>
  );
};
