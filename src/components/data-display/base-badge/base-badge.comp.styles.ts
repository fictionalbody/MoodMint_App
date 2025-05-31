import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    background: theme.colorBgMask,
    color: theme.colorAccent,
    fontWeight: "bold",
    padding: [0, theme.paddingSM],
    borderRadius: 30,
  },
}));
