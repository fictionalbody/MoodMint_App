import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  header: {
    marginBottom: theme.paddingLG,
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
  },
  description: {
    width: "100%",
    textAlign: "center",
    fontSize: theme.fontSizeLG,
    lineHeight: 1.4,
    color: theme.colorText,
  },
}));
