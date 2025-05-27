import { ASSESSMENT_KEY, useMenu } from "./hooks";
import { Button, Flex, Layout, Menu, Typography } from "antd";
import { EstimationModal, PredictionModal } from "./components";
import { Link, Outlet } from "react-router-dom";

import { APP_URLS } from "@/configs";
import { BalloonIcon } from "./icons/balloon.icon";
import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";
import { predictionStores } from "@/core/entities";
import { useStyles } from "./InternalLayout.styles";

const { Content, Header } = Layout;
const { Title } = Typography;

export const InternalLayout: React.FC = () => {
  const classes = useStyles();
  const { items, activeItems, onClickMenu } = useMenu({
    onClickMenuItem: (key: string) => {
      if (key === ASSESSMENT_KEY) openEstimationModal();
    },
  });
  const {
    date: estimationDate,
    clearDate: clearEstimationDate,
    setDate: setEstimationDate,
  } = generalStores.useEstimationManageStore();
  const { togglePrediction, isPredictionOpen } =
    predictionStores.usePredictionVisitStore();

  const closeEstimationModal = () => {
    clearEstimationDate();
  };
  const openEstimationModal = () => {
    setEstimationDate(dayjs().startOf("day").toISOString());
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
            onClick={togglePrediction}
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
      <PredictionModal isOpen={isPredictionOpen} close={togglePrediction} />
      {!!estimationDate && (
        <EstimationModal isOpen={true} onClose={closeEstimationModal} />
      )}
    </Layout>
  );
};
