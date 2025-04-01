import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  tag: {
    fontSize: theme.fontSizeLG,
    padding: [theme.paddingXS, theme.paddingSM],
    borderRadius: 24,
    backgroundColor: theme.colorPrimaryBgHover,
    "&.ant-tag-checkable-checked": {
      color: "#333",
      backgroundColor: theme.colorPrimaryBorder,
      boxShadow: `inset 0 0 0 2px ${theme.colorPrimary}`,
    },
  },
  tag_disable: {
    cursor: "not-allowed",
    opacity: 0.5,
  },
}));
