import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  feedback: {
    animationDuration: "0.6s",
    animationFillMode: "forwards",
    animationName: "slideLeft",
  },
  feedbackImg: {
    width: "100%",
    maxWidth: 400,
    margin: "0 auto",
    objectFit: "cover",
    marginBottom: theme.marginLG,
  },
  feedbackTag: {
    padding: [0, theme.paddingXS],
    backgroundColor: theme.colorPrimary,
    fontSize: theme.fontSizeSM,
    borderRadius: theme.borderRadius,
    lineHeight: 1.6,
    color: theme.colorSecondaryText,
  },
  feedbackTitle: {
    fontWeight: "bold",
    marginBottom: "0 !important",
  },
  feedbackContent: {
    fontWeight: "600",
    fontSize: theme.fontSizeLG,
  },
}));
