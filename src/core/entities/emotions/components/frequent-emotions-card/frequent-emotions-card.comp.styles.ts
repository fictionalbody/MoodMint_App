import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  cardTitle: {
    marginBottom: `${theme.marginSM}px !important`,
  },
  emotionFrequentIndex: {
    width: 24,
    height: 24,
    borderRadius: "50%",
    fontWeight: "bold",
    color: theme.colorPrimary,
    fontSize: theme.fontSizeLG,
    border: `2px solid ${theme.colorPrimary}`,
  },
  emotionItem: {
    animationName: "slideUp",
    animationDuration: "1s",
    animationFillMode: "forwards",
  },
}));
