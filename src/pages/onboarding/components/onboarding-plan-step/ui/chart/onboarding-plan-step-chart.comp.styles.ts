import { createUseStyles } from "react-jss";
import { PLAN_STEP_BAR_CHART_MAX_HEIGHT_PX } from "../../model/onboarding-plan-step.const";

export const useOnboardingPlanStepChartStyles = createUseStyles(
  (theme: any) => ({
    chartCard: {
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      // backgroundColor: theme.colorBgMask,
    },
    barChartWrap: {
      width: "100%",
      maxHeight: PLAN_STEP_BAR_CHART_MAX_HEIGHT_PX,
      aspectRatio: 1,
    },
    barChart: {
      width: "100%",
      height: "100%",
    },
    monthLabels: {
      margin: [0, theme.marginLG],
    },
    monthLabel: {
      fontSize: theme.fontSize,
      fontWeight: 700,
    },
    disclaimer: {
      marginTop: theme.marginSM,
      textAlign: "center",
      display: "block",
      fontSize: theme.fontSizeSM,
      color: theme.colorTextDescription,
      lineHeight: 1.5,
    },
  }),
);
