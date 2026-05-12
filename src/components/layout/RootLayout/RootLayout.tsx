import { Layout, theme } from "antd";
import { Outlet, ScrollRestoration, useNavigation } from "react-router-dom";
import { useEffect, useRef } from "react";

import LoadingBar from "react-top-loading-bar";
import { useStyles } from "./RootLayout.styles";

export const RootLayout: React.FC = () => {
  const progressRef = useRef<any>(null);
  const navigation = useNavigation();
  const classes = useStyles();
  const { token } = theme.useToken();

  useEffect(() => {
    if (navigation.state === "loading") {
      progressRef.current?.continuousStart();
    } else {
      progressRef.current?.complete();
    }
  }, [navigation.state]);

  return (
    <Layout className={classes.layoutRoot}>
      <ScrollRestoration />
      <LoadingBar color={token.colorPrimary} ref={progressRef} height={2} />
      <Outlet />
    </Layout>
  );
};
