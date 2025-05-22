import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    "& .ant-drawer-body": {
      overflowX: "auto",
      padding: 0,
    },
  },
  inner: {
    display: "inline-flex",
    height: "100%",
    paddingLeft: theme.paddingLG,
    paddingRight: theme.paddingLG,
  },
  nativeIcon: {
    fontSize: 48,
  },
}));
