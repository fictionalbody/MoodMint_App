import {
  BarChartOutlined,
  BookOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { APP_URLS } from "@/configs";
import { MenuProps } from "antd";

const items = [
  // {
  //   key: APP_URLS.index,
  //   icon: <HomeOutlined />,
  //   label: `Home`,
  // },

  {
    key: APP_URLS.today,
    icon: <BookOutlined />,
    label: `Today`,
  },
  {
    key: APP_URLS.assessments,
    icon: <BarChartOutlined />,
    label: `Assessment`,
  },
  {
    key: APP_URLS.profile,
    icon: <UserOutlined />,
    label: `Profile`,
  },
];

export const useMenu = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeItems, setActiveItems] = useState<string[]>([]);

  useEffect(() => {
    const activePath = items.find(
      (menuItem) => menuItem.key === location.pathname
    );
    setActiveItems(activePath ? [activePath.key] : []);
  }, [location.pathname]);

  const onClickMenu: MenuProps["onClick"] = (e) => {
    setActiveItems([e.key]);
    navigate(e.key);
  };

  return { items, activeItems, onClickMenu };
};
