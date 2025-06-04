import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    padding: theme.paddingSM,
    backgroundColor: theme.colorAccent,
    animationName: "slideBottom",
    animationDuration: "0.6s",
    animationFillMode: "forwards",
  },
  inner: {
    maxWidth: 1024,
    margin: "0 auto",
  },
}));
