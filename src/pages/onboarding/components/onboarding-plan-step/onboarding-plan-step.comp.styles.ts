import { createUseStyles } from "react-jss";

export const useOnboardingPlanStepStyles = createUseStyles((theme: any) => ({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: theme.marginLG,
  },
  disclaimer: {
    textAlign: "center",
    display: "block",
    fontSize: theme.fontSizeSM,
    opacity: 0.4,
    lineHeight: 1.5,
  },
}));
