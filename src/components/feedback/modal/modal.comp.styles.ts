import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  overlay: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "fixed",
    background: theme.colorBgMask,
    backdropFilter: "blur(7px)",
    WebkitBackdropFilter: "blur(7px)",
    animation: "$fadeIn 0.6s ease",
    inset: 0,
    zIndex: 1000,
  },
  modal: {
    width: "100%",
    maxWidth: 600,
    maxHeight: "100%",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  scrollArea: {
    overflowY: "auto",
    minHeight: 0,
    flex: 1,
    padding: 20,
    animation: "$slideUp 0.3s ease",
  },
  "@keyframes fadeIn": {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  "@keyframes slideUp": {
    from: { transform: "translateY(40px)", opacity: 0 },
    to: { transform: "translateY(0)", opacity: 1 },
  },
}));
