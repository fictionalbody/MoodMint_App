import { Button, Col, Flex, Layout, Menu, Row } from 'antd';
// import {
//   UploadOutlined,
//   UserOutlined,
//   VideoCameraOutlined,
// } from '@ant-design/icons';
import { Outlet, useNavigate } from 'react-router-dom';
import { useStyles } from './InternalLayout.styles';
import { tokenUtils } from '@/utils';
import { APP_URLS } from '@/configs';

const { Header, Sider, Content } = Layout;

const items = [
  {
    key: 1,
    // icon: React.createElement(icon),
    label: `Dashboard`,
  },
];
export const InternalLayout: React.FC = () => {
  const navigate = useNavigate();
  const classes = useStyles();
  return (
    <>
      <Header className={classes.mainHeader}>
        <Row justify="end" align="middle" gutter={[100, 100]}>
          <Col span={12}>MoodMint</Col>
          <Col span={12}>
            <Flex justify="flex-end" align="center">
              <Button
                onClick={() => {
                  navigate(APP_URLS.login);
                  tokenUtils.logout();
                  return;
                }}
              >
                Logout
              </Button>
            </Flex>
          </Col>
        </Row>
      </Header>
      <Layout>
        <Sider className={classes.sider} width={200}>
          <Menu
            mode="inline"
            style={{ height: '100%', borderRight: 0 }}
            items={items}
          />
        </Sider>
        <Layout>
          {/* <Breadcrumb
            className={classes.breadcrumb}
            items={[{ title: 'dashboard/' }]}
          /> */}
          <Content className={classes.mainContent}>
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </>
  );
};
