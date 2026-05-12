import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  question_option: {
    display: "flex !important",
    alignItems: "center",
    marginBottom: 8,
  },
  result_icon: {
    color: `${theme.colorPrimary}!important`,
  },
}));
