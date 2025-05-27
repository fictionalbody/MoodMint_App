import {
  BarChartOutlined,
  BookOutlined,
  CalendarOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { APP_URLS } from "@/configs";
import { ImprintLogoIcon } from "@/icons";
import { MenuProps } from "antd";

export const ASSESSMENT_KEY = "estimation";

const items = [
  {
    key: APP_URLS.today,
    icon: <CalendarOutlined />,
  },
  {
    key: APP_URLS.assessments,
    icon: <BarChartOutlined />,
  },
  {
    key: ASSESSMENT_KEY,
    icon: <ImprintLogoIcon />,
    className: "menu-item-logo",
  },
  {
    key: APP_URLS.calendar,
    icon: <BookOutlined />,
  },

  {
    key: APP_URLS.profile,
    icon: <UserOutlined />,
  },
];

type TProps = {
  onClickMenuItem?: (key: string) => void;
};

export const useMenu = ({ onClickMenuItem }: TProps) => {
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
    if (e.key !== ASSESSMENT_KEY) {
      setActiveItems([e.key]);
      navigate(e.key);
    }
    onClickMenuItem?.(e.key);
  };

  return { items, activeItems, onClickMenu };
};
