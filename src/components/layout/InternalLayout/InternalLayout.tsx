import { Layout, Menu } from "antd";

import { Logo } from "../Logo";
import { Outlet } from "react-router-dom";
import { useMenu } from "./hooks";
import { useStyles } from "./InternalLayout.styles";

const { Content } = Layout;

export const InternalLayout: React.FC = () => {
  const { items, activeItems, onClickMenu } = useMenu();
  const classes = useStyles();

  return (
    <div className={classes.mainWrap}>
      <div className={classes.header}>
        <Logo />
      </div>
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
