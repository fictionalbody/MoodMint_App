import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => {
  return {
    root: {
      padding: theme.paddingXS,
    },
    logo_icon: {
      color: theme.colorPrimary,
      fontSize: 40,
      lineHeight: 1,
    },
    logo_title: {
      marginTop: theme.marginSM,
      marginBottom: "0 !important",
    },
  };
});
