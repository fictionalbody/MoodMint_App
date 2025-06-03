import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => {
  return {
    mainWrap: {
      maxWidth: 600,
      width: "100%",
      paddingBottom: 100,
      // padding: {
      //   top: theme.paddingLG,
      //   left: theme.paddingLG,
      //   right: theme.paddingLG,
      // },
      margin: [0, "auto"],
      background: "transparent",
      borderRadius: theme.borderRadiusLG,
      [`@media (max-width: ${theme.screenMD}px)`]: {
        margin: "0 auto",
        borderRadius: 0,
        // padding: {
        //   top: theme.paddingMD,
        //   left: theme.paddingSM,
        //   right: theme.paddingSM,
        // },
      },
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: [0, theme.paddingSM],
      background: "transparent",
    },
    header_logo: {
      marginBottom: "0!important",
    },
    header_btn: {
      fill: theme.colorText,
    },
    content: {
      padding: [0, theme.paddingSM],
    },
    menu: {
      width: "100%",
      position: "fixed",
      bottom: 0,
      left: 0,
      justifyContent: "center",
      // background: ,
      borderTop: `2px solid ${theme.colorPrimary}`,
      lineHeight: "52px",
      paddingBottom: 12,
      "& .ant-menu-title-content": {
        display: "none",
      },
      "& .menu-item-logo": {
        width: 70,
        position: "relative",
        color: theme.colorPrimary,
        fill: theme.colorPrimary,
        "& .ant-menu-item-icon": {
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -76%)",
          fontSize: 70,
        },
      },
      "& .ant-menu-item": {
        fontSize: 24,
        padding: [0, 25],
        outline: "none !important",
        "& .ant-menu-item-icon": { fontSize: 24 },
        "&:hover": {
          color: `${theme.colorPrimary} !important`,
        },
        "&::after": {
          content: "none !important",
        },
      },
    },
  };
});
