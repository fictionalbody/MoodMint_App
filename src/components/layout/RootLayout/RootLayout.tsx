import { Layout } from 'antd';

import { Outlet } from 'react-router-dom';
import { useStyles } from './RootLayout.styles';

export const RootLayout: React.FC = () => {
  const classes = useStyles();
  return (
    <Layout className={classes.layoutRoot}>
      <Outlet />
    </Layout>
  );
};
