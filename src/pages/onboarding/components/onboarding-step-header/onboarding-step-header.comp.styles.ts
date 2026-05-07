import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    marginBottom: theme.paddingLG,
  },
  titleWithoutSubtitle: {
    marginBottom: "0 !important",
  },
  /** Honors `\n` in titles from flow config (e.g. email step). */
  titleMultiline: {
    whiteSpace: "pre-line",
  },
  left: {
    textAlign: "left",
  },
  center: {
    textAlign: "center",
  },
}));
