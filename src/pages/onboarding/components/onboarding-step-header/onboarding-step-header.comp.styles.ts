import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    marginBottom: theme.paddingLG,
  },
  titleWithoutSubtitle: {
    marginBottom: "0 !important",
  },
  left: {
    textAlign: "left",
  },
  center: {
    textAlign: "center",
  },
}));
