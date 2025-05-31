import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  cardTitle: {
    marginBottom: `${theme.marginSM}px !important`,
  },
  selector: {
    width: 180,
  },

  feelingLike: { color: theme.colorError, fontSize: 24 },
  feelingDislike: { color: theme.colorInfo, fontSize: 24 },
}));
