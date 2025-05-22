import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  moodEstimation: {
    position: "relative",
    paddingTop: 36,
  },
  moodImg: {
    height: 123,
    position: "absolute",
    top: "-100%",
    left: "50%",
    transform: "translate(-50%, 30%)",
  },
  moodHeader: {
    marginBottom: `${theme.marginSM}px !important`,
    textAlign: "center",
  },
  imprintIcon: {
    fontSize: 46,
    cursor: "pointer",
  },
  imprintIconTitle: {
    color: theme.colorAccent,
  },
}));
