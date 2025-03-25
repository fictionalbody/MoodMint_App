import { Flex, Layout, Menu, Typography } from "antd";

import { Outlet } from "react-router-dom";
import { useMenu } from "./hooks";
import { useStyles } from "./InternalLayout.styles";

const { Content } = Layout;
const { Title } = Typography;

export const InternalLayout: React.FC = () => {
  const { items, activeItems, onClickMenu } = useMenu();
  const classes = useStyles();

  return (
    <div className={classes.mainWrap}>
      {/*TODO: Add a Logo*/}
      <Flex className={classes.header} justify="center" align="center" vertical>
        <div className={classes.logo_icon}>🐘</div>

        <Title level={4}>MoodPhant</Title>
      </Flex>
      <Content>
        <Outlet />
      </Content>
      <Menu
        className={classes.menu}
        mode="horizontal"
        items={items}
        inlineIndent={3}
        selectedKeys={activeItems}
        onClick={onClickMenu}
      />
    </div>
  );
};
