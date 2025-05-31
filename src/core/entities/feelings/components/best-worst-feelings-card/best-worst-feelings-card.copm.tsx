import { BaseBadge, EmojiTag } from "@/components";
import { Card, Flex, Space, Typography } from "antd";
import { DislikeFilled, LikeFilled } from "@ant-design/icons";

import { BestWorstFeelingsDto } from "@/generated-base-api/data-contracts";
import { EMOJI_FEELINGS_MAP } from "@/core/constants";
import { useStyles } from "./best-worst-feelings-card.comp.styles";

type Tprops = {
  data: BestWorstFeelingsDto;
  loading?: boolean;
};

const { Title } = Typography;
export const BestWorstFeelingsCard: React.FC<Tprops> = ({
  data,
  loading = false,
}) => {
  const classes = useStyles();
  const { best, worst } = data;
  return (
    <Card loading={loading}>
      <Title className={classes.cardTitle} level={5}>
        Best & worst feelings
      </Title>
      <Flex gap="middle" vertical>
        {best && best.score >= 8 && (
          <Space className={classes.feelingItem}>
            <LikeFilled className={classes.feelingLike} />
            <EmojiTag
              emoji={EMOJI_FEELINGS_MAP[best.name]}
              name={best.name}
              checked
            />
            <BaseBadge value={best.date} />
          </Space>
        )}
        {worst && worst.score <= 7 && (
          <Space className={classes.feelingItem}>
            <DislikeFilled className={classes.feelingDislike} />
            <EmojiTag
              emoji={EMOJI_FEELINGS_MAP[worst.name]}
              name={worst.name}
              checked
            />
            <BaseBadge value={worst.date} />
          </Space>
        )}
      </Flex>
    </Card>
  );
};
