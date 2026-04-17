import { createUseStyles } from "react-jss";
import { getOverlayStyles } from "@/core/shared/styles/overlayStyles";

export const useStyles = createUseStyles((theme) => ({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.marginLG,
  },
  title: {
    textAlign: "center",
  },
  card: {
    width: "100%",
  },
  stepList: {
    width: "100%",
    marginTop: theme.marginMD,
    borderRadius: theme.borderRadiusSM,
    ...getOverlayStyles(theme),
  },
}));
