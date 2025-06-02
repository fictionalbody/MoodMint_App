import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    backgroundColor: theme.colorSecondary,
    borderRadius: theme.borderRadiusLG,
    padding: theme.paddingSM,
  },
  iconTitle: {
    fontSize: 24,
  },
  title: {
    margin: "0!important",
  },
  summary: {
    fontSize: theme.fontSize,
    backgroundColor: theme.colorPrimary,
    color: theme.colorSecondaryText,
    fontWeight: 600,
    borderRadius: 30,
    margin: 0,
  },
  content: {
    padding: [theme.paddingXS, theme.paddingSM],
    marginTop: theme.marginSM,
    backgroundColor: theme.colorAccent,
    borderRadius: theme.borderRadiusLG,
    lineHeight: 1.4,
  },
  skeleton: {
    backgroundColor: theme.colorSecondary,
    borderRadius: theme.borderRadiusLG,
    padding: theme.paddingSM,
  },
}));
