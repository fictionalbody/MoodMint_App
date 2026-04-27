import { createUseStyles } from "react-jss";

export const useOnboardingPlanStepStyles = createUseStyles((theme: any) => ({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: theme.marginLG,
  },
  weekTitle: {
    marginBottom: "0 !important",
  },
  weekOneTitle: {
    color: `${theme.red7} !important`,
  },
  weekTwoTitle: {
    color: `${theme.red8} !important`,
  },
  weekThreeTitle: {
    color: `${theme.volcano8} !important`,
  },
  weekFourTitle: {
    color: `${theme.green8} !important`,
  },
}));
