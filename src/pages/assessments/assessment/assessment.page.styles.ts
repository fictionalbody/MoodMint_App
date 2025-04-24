import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  question_option: {
    display: "block",
  },
  result_icon: {
    color: `${theme.colorPrimary}!important`,
  },
}));
