import Color from "color";
import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    // justifyContent: "center",
    padding: theme.paddingSM,
  },
  photo: {
    maxWidth: 600,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: theme.paddingMD,
    background: "#FFFBF2",
    marginBottom: theme.marginLG,
  },
  photoContent: {
    width: "100%",
    padding: [theme.paddingXL, 0],
    background: theme.colorSecondary,
  },
  photoTitle: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    marginTop: theme.paddingMD,
    "& .icon": {
      color: Color(theme.colorSecondary).lightness(50).string(),
      fontSize: 38,
    },
    "& .title": {
      color: Color(theme.colorSecondary).lightness(50).string(),
      fontWeight: 700,
      marginBottom: theme.marginXXS,
    },
    "& .text": {
      color: theme.colorSecondary,
      fontStyle: "italic",
    },
  },
}));
