import { Flex, Typography } from "antd";

import { ImprintLogoIcon } from "@/icons";
import React from "react";
import { useStyles } from "./mood-select.comp.styles";

const { Title, Text } = Typography;

interface MoodSelectProps {
  saveMood: (rating: number) => void;
}

export const MoodSelect: React.FC<MoodSelectProps> = ({ saveMood }) => {
  const classes = useStyles();
  return (
    <div className={`${classes.moodEstimation} `}>
      <img
        className={classes.moodImg}
        src="/elephant-stickers/casual.webp"
        alt="Elephant"
      />
      <Title className={classes.moodHeader} level={5}>
        How are you today?
      </Title>
      <Flex gap="middle" justify="center">
        <Flex align="center" vertical onClick={() => saveMood(1)}>
          <ImprintLogoIcon className={`${classes.imprintIcon} mood1`} />
          <Text className={classes.imprintIconTitle}>down</Text>
        </Flex>
        <Flex align="center" vertical onClick={() => saveMood(2)}>
          <ImprintLogoIcon className={`${classes.imprintIcon} mood2`} />
          <Text className={classes.imprintIconTitle}>tired</Text>
        </Flex>
        <Flex align="center" vertical onClick={() => saveMood(3)}>
          <ImprintLogoIcon className={`${classes.imprintIcon} mood3`} />
          <Text className={classes.imprintIconTitle}>okay</Text>
        </Flex>
        <Flex align="center" vertical onClick={() => saveMood(4)}>
          <ImprintLogoIcon className={`${classes.imprintIcon} mood4`} />
          <Text className={classes.imprintIconTitle}>good</Text>
        </Flex>
        <Flex align="center" vertical onClick={() => saveMood(5)}>
          <ImprintLogoIcon className={`${classes.imprintIcon} mood5`} />
          <Text className={classes.imprintIconTitle}>great</Text>
        </Flex>
      </Flex>
    </div>
  );
};
