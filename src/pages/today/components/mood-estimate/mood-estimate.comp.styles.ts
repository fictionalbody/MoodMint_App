import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  slider: {
    width: "100%",
  },
  iconMood: {
    fontSize: 60,
  },
  btn: {
    marginTop: theme.marginMD,
  },
}));
