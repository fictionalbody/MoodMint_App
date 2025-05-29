import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  cardTitle: {
    marginBottom: `${theme.marginSM}px !important`,
  },
  selector: {
    width: 180,
  },
}));
