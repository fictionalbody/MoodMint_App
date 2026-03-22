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
    textAlign: "center",
    marginBottom: "0 !important",
  },
  description: {
    fontSize: theme.fontSizeLG,
    color: theme.colorTextSecondary,
    textAlign: "center",
  },
  plans: {
    width: "100%",
    marginTop: theme.marginMD,
  },
  planCard: {
    padding: theme.paddingMD,
    borderRadius: theme.borderRadiusLG,
    border: `2px solid ${theme.colorBorderSecondary}`,
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      borderColor: theme.colorPrimary,
    },
  },
  planCardSelected: {
    borderColor: theme.colorPrimary,
    backgroundColor: theme.colorPrimaryBg,
  },
  planPrice: {
    fontSize: theme.fontSizeSM,
    color: theme.colorTextSecondary,
  },
  badge: {
    padding: [2, theme.paddingXS],
    backgroundColor: theme.colorPrimary,
    color: theme.colorSecondaryText,
    fontSize: theme.fontSizeSM,
    borderRadius: theme.borderRadius,
    fontWeight: "bold",
  },
  trialText: {
    fontSize: theme.fontSizeSM,
    color: theme.colorTextSecondary,
    textAlign: "center",
  },
}));
