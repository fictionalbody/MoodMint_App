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
      margin: [25, "auto"],
      background: "#f5f5f5",
      borderRadius: theme.borderRadiusLG,
      [`@media (max-width: ${theme.screenMD}px)`]: {
        margin: "0 auto",
        borderRadius: 0,
        padding: {
          top: theme.paddingMD,
          left: theme.paddingSM,
          right: theme.paddingSM,
          bottom: 100,
        },
      },
    },
    header: {
      marginBottom: theme.marginLG,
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
