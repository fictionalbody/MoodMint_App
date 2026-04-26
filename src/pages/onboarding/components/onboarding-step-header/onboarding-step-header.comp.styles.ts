import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    marginBottom: theme.paddingLG,
  },
  left: {
    textAlign: "left",
  },
  center: {
    textAlign: "center",
  },
}));
