import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => {
  return {
    // header: {
    //   marginBottom: theme.marginLG,
    //   padding: theme.paddingSM,
    //   background: theme.colorBgContainer,
    //   boxShadow: theme.boxShadowPrimary,
    //   borderRadius: theme.borderRadiusLG,
    // },
    logo_icon: {
      color: theme.colorPrimary,
      fontSize: 40,
    },
  };
});
