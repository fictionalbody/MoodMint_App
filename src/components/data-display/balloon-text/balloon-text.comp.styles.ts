import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    width: 300,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto",
    position: "relative",
  },
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontSize: theme.fontSizeLG,
    fontWeight: 500,
    position: "absolute",
    top: 63,
    left: 18,
    width: 196,
    height: 86,
    overflow: "hidden",
    padding: [0, 16],
    boxSizing: "border-box",
    color: "#79747E",
  },
  balloon: {
    width: 280,
  },
}));
