import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    paddingTop: theme.paddingSM,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: theme.marginXS,
  },
  icon_circle: {
    fill: theme.colorBorder,
  },
  icon_circle_filled: {
    stroke: theme.colorPrimary,
  },
}));
