import { createUseStyles } from "react-jss";

export const useGlobalStyles = createUseStyles((theme) => ({
  "@global": {
    ".ant-modal-mask": {
      backdropFilter: "blur(7px)",
      WebkitBackdropFilter: "blur(7px)",
    },
    ".ant-btn-primary": {
      fontWeight: 800,
    },
    ".mood1": {
      color: theme.colorMood1,
      fill: theme.colorMood1,
    },
    ".mood2": {
      color: theme.colorMood2,
      fill: theme.colorMood2,
    },
    ".mood3": {
      color: theme.colorMood3,
      fill: theme.colorMood3,
    },
    ".mood4": {
      color: theme.colorMood4,
      fill: theme.colorMood4,
    },
    ".mood5": {
      color: theme.colorMood5,
      fill: theme.colorMood5,
    },
    "@keyframes fadeIn": {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    "@keyframes slideUp": {
      from: { transform: "translateY(20px)", opacity: 0 },
      to: { transform: "translateY(0)", opacity: 1 },
    },
    "@keyframes slideBottom": {
      from: { transform: "translateY(-20px)", opacity: 0 },
      to: { transform: "translateY(0)", opacity: 1 },
    },
    "@keyframes slideRight": {
      from: { transform: "translateX(-20px)", opacity: 0 },
      to: { transform: "translateX(0)", opacity: 1 },
    },
    "@keyframes slideLeft": {
      from: { transform: "translateX(20px)", opacity: 0 },
      to: { transform: "translateX(0)", opacity: 1 },
    },
    ".ant-select-selection-item": {
      textAlign: "right",
    },
    ".ant-btn-primary:focus, .ant-btn-primary:active, .ant-btn-primary:hover": {
      background: `${theme.colorPrimary} !important`,
      outline: "none !important",
    },
    ".ant-btn-primary:disabled": {
      background: "inherit !important",
    },
    ".ant-input-password-icon": {
      color: `#333 !important`,
    },
  },
}));
