import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  card: {
    width: "100%",
    "& .ant-card-body": {
      padding: theme.paddingSM,
    },
    "&:before": {
      content: "''",
      position: "absolute",
      left: -20,
      bottom: 10,
      width: 25,
      height: 20,
      backgroundColor: theme.colorSecondary,
      clipPath: "polygon(0 0, 100% 100%, 100% 30%)",
    },
  },
  tasksImg: {
    width: 115,
  },
  tasksItem: {
    cursor: "pointer",
  },
  done: {
    color: theme.colorAccent,
    fontSize: 16,
  },
  notDone: {
    width: 16,
    height: 16,
    borderRadius: "50%",
    border: `2px solid ${theme.colorAccent}`,
  },
}));
