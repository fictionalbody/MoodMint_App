import { Flex, Space, Tag, Typography } from "antd";

import { TProps } from "./summary-card.comp.types";
import { useStyles } from "./summary-card.comp.styles";

const { Title } = Typography;
export const SummaryCard: React.FC<TProps> = ({
  title,
  iconTitle,
  summary,
  children,
}) => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Flex justify="space-between" align="center">
        <Space>
          {iconTitle && <div className={classes.iconTitle}> {iconTitle}</div>}
          <Title level={5} className={classes.title}>
            {title}
          </Title>
        </Space>
        <Tag className={classes.summary} bordered={false}>
          {summary}
        </Tag>
      </Flex>
      <div className={classes.content}>{children}</div>
    </div>
  );
};
