import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  tag: {
    fontSize: theme.fontSize,
    padding: [theme.paddingXXS, theme.paddingXS],
    borderRadius: 24,
    backgroundColor: theme.colorAccent,
    margin: 0,
    border: "none",
    "&:hover": {
      opacity: 0.8,
      color: theme.colorText + " !important",
      backgroundColor: theme.colorAccent + " !important",
    },
    "&.ant-tag-checkable-checked": {
      "&:hover": {
        backgroundColor: theme.colorAccent + " !important",
      },
      boxShadow: `inset 0 0 0 2px ${theme.colorPrimary}`,
    },
  },
  tag_disable: {
    cursor: "not-allowed",
    opacity: 0.5,
  },
}));
