import { ESTIMATION_STEPS } from "./estimation-modal.comp.const";
import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  rootWrap: {
    [`&.${ESTIMATION_STEPS.init}`]: {
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-end !important",
      paddingBottom: 60,
    },
    [`&.${ESTIMATION_STEPS.full}`]: {
      "& .ant-modal-content": {
        background: "transparent !important",
        boxShadow: "none",
        padding: {
          left: theme.paddingXS,
          right: theme.paddingXS,
          top: theme.paddingXS,
          bottom: 80,
        },
      },
    },
    [`&.${ESTIMATION_STEPS.result}`]: {
      "& .ant-modal-content": {
        background: "transparent",
        boxShadow: "none",
      },
    },
  },
  root: {
    [`&.${ESTIMATION_STEPS.init}`]: {
      position: "static",
      paddingBottom: 0,
    },
    [`&.${ESTIMATION_STEPS.full}`]: {
      top: 0,
    },
  },
  moodEstimation: {
    position: "relative",
    paddingTop: 36,
  },
  moodImg: {
    height: 123,
    position: "absolute",
    top: "-100%",
    left: "50%",
    transform: "translate(-50%, 30%)",
  },
  moodHeader: {
    marginBottom: `${theme.marginSM}px !important`,
    textAlign: "center",
  },
  imprintIcon: {
    fontSize: 46,
  },
  imprintIconTitle: {
    color: theme.colorAccent,
  },
  moodResult: {
    marginTop: 15,
    position: "relative",
  },
  moodResultSticker: {
    width: 132,
    position: "absolute",
    top: "-100%",
  },
  moodResultRating: {
    fontSize: theme.fontSize,
    backgroundColor: theme.colorPrimary,
    color: theme.colorSecondaryText,
    fontWeight: 600,
    borderRadius: 30,
  },
  baseCard: {
    "& .ant-card-head": {
      padding: [0, theme.paddingMD],
    },
    "& .ant-card-body": {
      padding: {
        top: 0,
        left: theme.paddingMD,
        right: theme.paddingMD,
        bottom: theme.paddingMD,
      },
    },
  },
  wrapApplyBtn: {
    display: "flex",
    position: "fixed",
    bottom: "0 !important",
    left: "0 !important",
    right: "0 !important",
    justifyContent: "center",
    padding: theme.paddingMD,
    background: theme.colorAccent,
    borderTop: `3px solid ${theme.colorPrimary}`,
    zIndex: 999999,
    animationName: "$fadeIn",
    animationDuration: "1s",
    animationFillMode: "forwards",
  },
  applyBtn: {
    width: "288px!important",
  },
  estimationResult: {},
  resultSteps: {
    width: 210,
    height: 70,
    position: "relative",
    margin: "0 auto",
    marginBottom: 20,
  },
  "@keyframes fadeIn": {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  resultStep: {
    position: "absolute",
    fontSize: 32,
    opacity: 0,
    animationName: "$fadeIn",
    animationDuration: "0.6s",
    animationFillMode: "forwards",
    "&:nth-child(1)": {
      top: 5,
      left: 7,
      animationDelay: "0.1s",
    },
    "&:nth-child(2)": {
      left: 47,
      bottom: 5,
      transform: "rotate(56deg)",
      animationDelay: "0.4s",
    },
    "&:nth-child(3)": {
      top: 8,
      left: 87,
      transform: "rotate(20deg)",
      animationDelay: "0.7s",
    },
    "&:nth-child(4)": {
      left: 127,
      bottom: 8,
      transform: "rotate(75deg)",
      animationDelay: "1.0s",
    },
    "&:nth-child(5)": {
      top: 2,
      left: 167,
      transform: "rotate(30deg)",
      animationDelay: "1.3s",
    },
  },
  resultCard: {
    background: theme.colorAccent,
    animationName: "$fadeIn",
    animationDuration: ".8s",
  },
  resultCardTitle: {
    textAlign: "center",
  },
  resultCardBtn: {
    marginTop: theme.marginMD,
  },
}));
