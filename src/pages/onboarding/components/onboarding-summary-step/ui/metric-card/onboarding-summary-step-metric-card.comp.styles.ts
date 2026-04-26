import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  metricCard: {
    height: "100%",
    width: "100%",
    transition: "transform 0.2s ease",
    "&:hover": {
      transform: "translateY(-2px)",
    },
    borderTop: "none",
    borderRight: "none",
    borderBottom: "none",
    borderLeft: `6px solid transparent`,
  },
  cardLabel: {
    borderRadius: theme.borderRadiusSM,
    padding: [theme.paddingXXS, theme.paddingXS],
    backgroundColor: theme.colorBgMask,
    lineHeight: 1,
    fontWeight: 700,
    textTransform: "uppercase",
  },
  cardScore: {
    display: "inline-flex",
    alignItems: "baseline",
  },
  cardValue: {
    fontSize: theme.fontSizeHeading2,
    fontWeight: 800,
    lineHeight: 1,
    color: theme.colorText,
  },
  cardMaxValue: {
    fontSize: theme.fontSizeLG,
    fontWeight: 700,
    color: theme.colorTextSecondary,
  },
  cardDescription: {
    lineHeight: 1.4,
    color: theme.colorTextSecondary,
  },
}));
