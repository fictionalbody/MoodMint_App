import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  timeline: {
    "& .ant-timeline-item": {
      "&-content": {
        minHeight: "auto!important",
      },
      "&-label": {
        color: theme.colorTextSecondary,
        fontStyle: "italic",
        fontWeight: "bold",
      },
    },
  },
}));
