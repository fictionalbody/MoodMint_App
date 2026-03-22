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
  totalReviews: {
    color: theme.colorTextSecondary,
    fontSize: theme.fontSizeSM,
  },
  reviews: {
    width: "100%",
    marginTop: theme.marginSM,
  },
  reviewCard: {
    padding: theme.paddingMD,
    borderRadius: theme.borderRadiusLG,
    backgroundColor: theme.colorBgContainer,
    border: `1px solid ${theme.colorBorderSecondary}`,
  },
  reviewRating: {
    fontSize: theme.fontSizeSM,
  },
}));
