import { Flex, Rate, Typography } from "antd";

import type { SocialProofReview } from "@/core/entities/funnel";

import { useStyles } from "./onboarding-social-proof-step.comp.styles";

const { Title, Text } = Typography;

interface SocialProofStepProps {
  title: string;
  description?: string;
  reviews: SocialProofReview[];
  overallRating?: number;
  totalReviews?: number;
}

export const OnboardingSocialProofStep: React.FC<SocialProofStepProps> = ({
  title,
  description,
  reviews,
  overallRating,
  totalReviews,
}) => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Flex vertical gap="middle" align="center">
        <Title className={classes.title} level={3}>
          {title}
        </Title>
        {description && (
          <Text className={classes.description}>{description}</Text>
        )}

        {overallRating != null && (
          <Flex align="center" gap="small">
            <Rate disabled allowHalf value={overallRating} />
            <Text strong>{overallRating.toFixed(1)}</Text>
            {totalReviews != null && (
              <Text className={classes.totalReviews}>
                ({totalReviews.toLocaleString()} reviews)
              </Text>
            )}
          </Flex>
        )}

        <Flex vertical gap="small" className={classes.reviews}>
          {reviews.map((review, idx) => (
            <div key={idx} className={classes.reviewCard}>
              <Flex vertical gap={4}>
                <Flex justify="space-between" align="center">
                  <Text strong>{review.author}</Text>
                  <Rate disabled allowHalf value={review.rating} className={classes.reviewRating} />
                </Flex>
                <Text>{review.text}</Text>
              </Flex>
            </div>
          ))}
        </Flex>
      </Flex>
    </div>
  );
};
