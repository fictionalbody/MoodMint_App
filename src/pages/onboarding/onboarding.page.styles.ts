import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    width: "100%",
    maxWidth: 600,
    margin: "0 auto",
    padding: {
      top: 0,
      left: theme.paddingMD,
      right: theme.paddingMD,
      bottom: 100,
    },
  },
  fadeLeft: {
    animationDuration: "0.6s",
    animationFillMode: "forwards",
    animationName: "slideLeft",
  },
  step: {
    animationDuration: "0.6s",
    animationFillMode: "forwards",
    "&.backward": {
      animationName: "slideRight",
    },
    "&.forward": {
      animationName: "slideLeft",
    },
  },
  btnContinueWrap: {
    maxWidth: 600,
    margin: "0 auto",
    display: "flex",
    justifyContent: "center",
    alignContent: "center",
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.paddingMD,
    paddingTop: theme.paddingMD + 20,
    background: `linear-gradient(180deg, rgba(105, 147, 148, 0) 0%, ${theme.colorContainer} 34.25%)`,
    animationName: "fadeIn",
    animationDuration: "0.6s",
    animationFillMode: "forwards",
  },
}));
