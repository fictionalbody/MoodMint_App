import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  moodRatingItem: {
    animationName: "fadeIn",
    animationDuration: "1s",
    animationFillMode: "forwards",
  },
  moodIcon: {
    fontSize: 47,
  },
  moodTitle: {
    color: theme.colorAccent,
    fontStyle: "italic",
    marginBottom: theme.marginXS,
  },
  moodBar: {
    height: 30,
    alignItems: "center",
    width: "100%",
    animationName: "slideUp",
    animationDuration: "1s",
    animationFillMode: "forwards",
  },
  moodBarItem: {
    height: "100%",
    flex: "0 0 0",
    "&:first-child": {
      borderTopLeftRadius: theme.borderRadiusSM,
      borderBottomLeftRadius: theme.borderRadiusSM,
    },
    "&:last-child": {
      borderTopRightRadius: theme.borderRadiusSM,
      borderBottomRightRadius: theme.borderRadiusSM,
    },
    "&.mood1": {
      background: theme.colorMood1,
    },
    "&.mood2": {
      background: theme.colorMood2,
    },
    "&.mood3": {
      background: theme.colorMood3,
    },
    "&.mood4": {
      background: theme.colorMood4,
    },
    "&.mood5": {
      background: theme.colorMood5,
    },
  },
  moodBarItemMax: {
    transform: "scale3d(1.03, 1.2, 1)",
    zIndex: 1,
    boxShadow: theme.boxShadow,
    borderRadius: theme.borderRadiusSM,
  },
}));
