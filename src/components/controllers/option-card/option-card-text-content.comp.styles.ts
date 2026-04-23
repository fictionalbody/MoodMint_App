import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  subtitle: {
    marginTop: theme.marginXXS,
    fontSize: theme.fontSizeSM,
    color: theme.colorText,
  },
}));
