import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  insightLabel: {
    borderRadius: theme.borderRadiusSM,
    padding: [theme.paddingXXS, theme.paddingXS],
    backgroundColor: theme.colorBgMask,
    lineHeight: 1,
    fontWeight: 700,
    textTransform: "uppercase",
  },
  insightText: {
    lineHeight: 1.4,
    color: theme.colorTextSecondary,
  },
}));
