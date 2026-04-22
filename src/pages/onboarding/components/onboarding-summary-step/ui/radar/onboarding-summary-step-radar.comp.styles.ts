import { createUseStyles } from "react-jss";

export const useOnboardingSummaryStepRadarStyles = createUseStyles(() => ({
  figure: {
    margin: 0,
    width: "100%",
    outline: "none",
    // Avoid text selection box on axis labels; keep SR text via aria on figure.
    userSelect: "none",
    WebkitUserSelect: "none",
    // Mobile tap highlight (can read as a “frame”).
    WebkitTapHighlightColor: "transparent",
  },
  chartRoot: {
    width: "100%",
    aspectRatio: 1.8,
    touchAction: "manipulation",
    userSelect: "none",
    WebkitUserSelect: "none",
    // Recharts: outer div, SVG, and any inner focusable bits after click.
    "& .recharts-wrapper": {
      outline: "none",
      boxShadow: "none",
    },
    "& .recharts-wrapper:focus": {
      outline: "none",
      boxShadow: "none",
    },
    "& .recharts-surface": {
      outline: "none",
    },
    "& .recharts-surface:focus": {
      outline: "none",
    },
    "& *:focus, & *:focus-visible": {
      outline: "none",
      boxShadow: "none",
    },
  },
}));
