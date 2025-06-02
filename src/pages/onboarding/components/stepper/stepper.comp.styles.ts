import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  stepperHeader: {
    padding: [theme.paddingMD, 0],
  },
  stepperHeaderBtn: {
    padding: 0,
  },
  stepperHeaderBtnIcon: {
    fontSize: 22,
  },
  stepperHeaderTitle: {
    marginBottom: "0 !important",
  },
  stepperHeaderIcon: {
    fontSize: 18,
    color: theme.colorText,
  },
  stepperCounter: {
    width: 50,
    textAlign: "right",
    color: theme.colorPrimary,
    fontSize: theme.fontSizeLG,
  },
}));
