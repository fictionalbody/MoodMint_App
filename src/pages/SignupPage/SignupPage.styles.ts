import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    [`@media (max-width: ${theme.screenMD}px)`]: {
      height: "auto",
      display: "block",
      padding: [theme.paddingSM, theme.paddingXS],
    },
  },
  card: {
    width: 500,
    [`@media (max-width: ${theme.screenMD}px)`]: {
      width: "100%",
    },
  },
}));
