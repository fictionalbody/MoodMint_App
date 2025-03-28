import { Flex, Typography } from "antd";

import { APP_URLS } from "@/configs";
import { Link } from "react-router-dom";
import { useStyles } from "./Logo.styles";

const { Title } = Typography;

export const Logo: React.FC = () => {
  const classes = useStyles();
  return (
    <Flex className={classes.root} justify="center" align="center" vertical>
      <Link to={APP_URLS.index}>
        <div className={classes.logo_icon}>🐘</div>
      </Link>
      <Link to={APP_URLS.index}>
        <Title className={classes.logo_title} level={4}>
          MoodPhant
        </Title>
      </Link>
    </Flex>
  );
};
