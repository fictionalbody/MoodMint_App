import { Flex, Typography } from "antd";
import { useStyles } from "./onboarding-what-get-step.comp.styles";

const { Title } = Typography;

export const OnboardingWhatGetStep: React.FC = () => {
  const classes = useStyles();

  return (
    <Flex align="center" gap={"large"} className={classes.root} vertical>
      <Title level={3} className={classes.title}>
        WHAT YOU GET
      </Title>
      <img
        src="/onboarding/steps/what-get1.webp"
        alt="What you get"
        className={classes.image}
      />
      <img
        src="/onboarding/steps/what-get2.webp"
        alt="What you get"
        className={classes.image}
      />
      <img
        src="/onboarding/steps/what-get3.webp"
        alt="What you get"
        className={classes.image}
      />
      <img
        src="/onboarding/steps/what-get4.webp"
        alt="What you get"
        className={classes.image}
      />
    </Flex>
  );
};
