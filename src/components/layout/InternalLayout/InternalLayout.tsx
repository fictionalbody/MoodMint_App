import { ASSESSMENT_KEY, useMenu } from "./hooks";
import { Button, Flex, Layout, Menu, Typography } from "antd";
import { EstimationModal, PredictionModal } from "./components";
import { Link, Outlet } from "react-router-dom";

import { APP_URLS } from "@/configs";
import { BalloonIcon } from "./icons/balloon.icon";
import { useState } from "react";
import { useStyles } from "./InternalLayout.styles";

const { Content, Header } = Layout;
const { Title } = Typography;

export const InternalLayout: React.FC = () => {
  const { items, activeItems, onClickMenu } = useMenu({
    onClickMenuItem: (key: string) => {
      if (key === ASSESSMENT_KEY) openEstimationModal();
    },
  });
  const classes = useStyles();
  const [isOpenPredictionModal, setIsOpenPredictionModal] = useState(false);
  const [isOpenEstimationModal, setIsOpenEstimationModal] = useState(false);

  const closeEstimationModal = () => {
    setIsOpenEstimationModal(false);
  };
  const openEstimationModal = () => {
    setIsOpenEstimationModal(true);
  };
  const closePredictionModal = () => {
    setIsOpenPredictionModal(false);
  };
  const openPredictionModal = () => {
    setIsOpenPredictionModal(true);
  };

  return (
    <Layout className={classes.mainWrap}>
      <Header className={classes.header}>
        <Link to={APP_URLS.index}>
          <Title level={3} className={classes.header_logo}>
            MoodPhant
          </Title>
        </Link>
        <Flex>
          <Button
            type="text"
            shape="circle"
            className={classes.header_btn}
            icon={<BalloonIcon />}
            onClick={openPredictionModal}
          />
        </Flex>
      </Header>
      <Content className={classes.content}>
        <Outlet />
      </Content>

      <Menu
        className={classes.menu}
        mode="horizontal"
        items={items}
        selectedKeys={activeItems}
        onClick={onClickMenu}
      />
      <PredictionModal
        isOpen={isOpenPredictionModal}
        close={closePredictionModal}
      />
      {isOpenEstimationModal && (
        <EstimationModal isOpen={true} onClose={closeEstimationModal} />
      )}
    </Layout>
  );
};
