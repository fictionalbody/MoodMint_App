import { Flex, Typography } from "antd";
import { useStyles } from "./Logo.styles";

const { Title } = Typography;

export const Logo: React.FC = () => {
  const classes = useStyles();
  return (
    <Flex justify="center" align="center" vertical>
      <div className={classes.logo_icon}>🐘</div>

      <Title level={4}>MoodPhant</Title>
    </Flex>
  );
};
