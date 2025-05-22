import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  moodResult: {
    marginTop: 15,
    position: "relative",
  },
  moodResultSticker: {
    width: 132,
    position: "absolute",
    top: "-100%",
  },
  moodResultRating: {
    fontSize: theme.fontSize,
    backgroundColor: theme.colorPrimary,
    color: theme.colorSecondaryText,
    fontWeight: 600,
    borderRadius: 30,
  },
}));
