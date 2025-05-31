import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  cardTitle: {
    marginBottom: `${theme.marginSM}px !important`,
  },
  feelingLike: { color: theme.colorError, fontSize: 24 },
  feelingDislike: { color: theme.colorInfo, fontSize: 24 },
  feelingItem: {
    animationName: "slideUp",
    animationDuration: "1s",
    animationFillMode: "forwards",
  },
}));
