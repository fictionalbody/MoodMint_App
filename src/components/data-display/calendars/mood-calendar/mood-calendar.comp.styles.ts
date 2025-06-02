import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  calendar: {
    "& .ant-picker-panel": {
      borderRadius: "inherit",
      borderTop: "none",
      "& .ant-picker-body": {
        // height: 120,
        // overflowY: "scroll",
      },
      "& .ant-picker-content": {
        "& th": {
          opacity: 0.5,
          padding: { bottom: theme.paddingSM },
        },
        "& td": {
          position: "relative",
        },
      },
      "& .ant-picker-cell": {
        "&:hover": {
          "& .ant-picker-cell-inner": {
            background: "transparent !important",
            "& $moodIconFocus": {
              opacity: 1,
            },
          },
        },
        "&.ant-picker-cell-selected": {
          fontWeight: 600,
          "& .ant-picker-cell-inner": {
            background: "transparent",
            "&.ant-picker-calendar-date-today": {
              color: "#FFEB3B",
            },
          },
          "& $moodIconFocus": {
            opacity: 1,
          },
        },
      },
    },
    "& .ant-picker-calendar-date-value": {
      fontWeight: 600,
    },
    "& .ant-picker-calendar-date-today": {
      color: "#FFEB3B",
      "&:before": {
        display: "none",
      },
    },
  },
  calendarHeader: {
    padding: 12,
  },
  calendarHeaderArrow: {
    color: theme.colorPrimary,
    fontSize: 11,
  },
  calendarHeaderTitle: {
    margin: "0!important",
  },
  moodIcon: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: -1,
    fontSize: 34,
    opacity: 0.5,
  },
  moodIconFocus: {
    opacity: 0,
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: -1,
    fontSize: 34,
    color: theme.colorPrimary,
    transition: "opacity 0.4s",
  },

  skeleton: {
    backgroundColor: theme.colorSecondary,
    borderRadius: theme.borderRadiusLG,
    padding: theme.paddingMD,
  },
}));
