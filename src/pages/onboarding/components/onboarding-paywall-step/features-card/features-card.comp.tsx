import { Flex, Typography } from "antd";
import clsx from "clsx";
import { ImprintLogoIcon } from "@/icons";
import { useStyles } from "./features-card.comp.styles";

const { Text } = Typography;

const FEATURES: {
  text: string;
  moodClass: string;
}[] = [
  {
    text: "Know exactly what you're feeling, daily",
    moodClass: "mood1",
  },
  {
    text: "Spot patterns you never noticed before",
    moodClass: "mood2",
  },
  {
    text: "Journal without the blank-page panic",
    moodClass: "mood3",
  },
  {
    text: "Feel proud of showing up for yourself",
    moodClass: "mood4",
  },
  {
    text: "Your whole mood story, always with you",
    moodClass: "mood5",
  },
];

export const FeaturesCard: React.FC = () => {
  const classes = useStyles();

  return (
    <Flex className={classes.features} gap="middle" vertical>
      {FEATURES.map(({ text, moodClass }) => (
        <Flex
          key={text}
          className={classes.featureItem}
          align="center"
          gap="small"
          vertical
        >
          <ImprintLogoIcon
            className={clsx(moodClass, classes.featureIconWrap)}
          />
          <Text className={`${classes.featureText} `}>{text}</Text>
        </Flex>
      ))}
    </Flex>
  );
};
