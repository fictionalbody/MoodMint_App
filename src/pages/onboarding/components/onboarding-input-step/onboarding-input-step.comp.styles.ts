import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    animationDuration: "0.6s",
    animationFillMode: "forwards",
    animationName: "slideLeft",
    padding: [0, theme.paddingMD],
  },
  title: {
    fontWeight: "bold",
    marginBottom: "0 !important",
  },
  description: {
    fontSize: theme.fontSizeLG,
    color: theme.colorTextSecondary,
  },
  input: {
    marginTop: theme.marginSM,
    fontSize: theme.fontSizeLG,
  },
}));
