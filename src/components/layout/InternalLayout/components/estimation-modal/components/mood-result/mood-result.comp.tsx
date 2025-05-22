import { Card, Flex, Row, Col, Tag, Typography } from "antd";
import React from "react";
import { useStyles } from "./mood-result.comp.styles";

export const moodStickers: Record<number, string> = {
  1: "/elephant-stickers/mood1.webp",
  2: "/elephant-stickers/mood2.webp",
  3: "/elephant-stickers/mood3.webp",
  4: "/elephant-stickers/mood4.webp",
  5: "/elephant-stickers/mood5.webp",
} as const;

interface MoodResultProps {
  rating: number;
  isCalculatedRating: boolean;
}

const { Title } = Typography;

export const MoodResult: React.FC<MoodResultProps> = ({
  rating,
  isCalculatedRating,
}) => {
  const classes = useStyles();
  return (
    <Card className={classes.moodResult} loading={!isCalculatedRating}>
      <Row>
        <Col span={12}>
          <img
            className={classes.moodResultSticker}
            src={moodStickers[Math.round(+rating)]}
            alt="Elephant"
          />
        </Col>
        <Col span={12}>
          <Flex justify="center" align="center" vertical>
            <Title level={5}>Your mood is</Title>
            <Tag className={classes.moodResultRating} bordered={false}>
              {rating}/5
            </Tag>
          </Flex>
        </Col>
      </Row>
    </Card>
  );
};
