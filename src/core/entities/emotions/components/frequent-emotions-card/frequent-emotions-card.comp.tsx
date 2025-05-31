import { BaseBadge, EmojiTag } from "@/components";
import { Card, Flex, Space, Typography } from "antd";

import { EMOJI_EMOTIONS_MAP } from "@/core/constants";
import { FrequentEmotionDto } from "@/generated-base-api/data-contracts";
import { useStyles } from "./frequent-emotions-card.comp.styles";

const { Title } = Typography;
type TProps = {
  data: FrequentEmotionDto[];
  loading?: boolean;
};

export const FrequentEmotionsCard: React.FC<TProps> = ({
  data,
  loading = false,
}) => {
  const classes = useStyles();
  return (
    <Card loading={loading}>
      <Title className={classes.cardTitle} level={5}>
        Frequent emotions
      </Title>
      <Flex gap="small" vertical>
        {data.map((emotion, idx) => (
          <Space key={emotion.emotionId} className={classes.emotionItem}>
            <Flex
              className={classes.emotionFrequentIndex}
              align="center"
              justify="center"
            >
              {idx + 1}
            </Flex>
            <EmojiTag
              emoji={EMOJI_EMOTIONS_MAP[emotion.name]}
              name={emotion.name}
              checked
            />
            <BaseBadge value={"x" + String(emotion.count)} />
          </Space>
        ))}
      </Flex>
    </Card>
  );
};
