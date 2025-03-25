import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => {
  return {
    mainWrap: {
      maxWidth: 600,
      width: "100%",
      padding: {
        top: theme.paddingLG,
        left: theme.paddingLG,
        right: theme.paddingLG,
        bottom: 100,
      },
      margin: [0, "auto"],
    },
    header: {
      marginBottom: theme.marginLG,
      padding: theme.paddingSM,
      background: theme.colorBgContainer,
      boxShadow: theme.boxShadowPrimary,
      borderRadius: theme.borderRadiusLG,
    },
    logo_icon: {
      color: theme.colorPrimary,
      fontSize: 40,
    },
    menu: {
      // display: "block",
      position: "fixed",
      left: "50%",
      bottom: theme.marginLG,
      transform: "translateX(-50%)",
      borderRadius: theme.borderRadiusLG,
      padding: [0, theme.paddingXL],
      // boxShadow: theme.boxShadowSecondary,
      boxShadow: theme.boxShadowPrimary,
    },
  };
});
