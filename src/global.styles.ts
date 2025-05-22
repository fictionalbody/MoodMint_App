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
    },
    ".mood2": {
      color: theme.colorMood2,
    },
    ".mood3": {
      color: theme.colorMood3,
    },
    ".mood4": {
      color: theme.colorMood4,
    },
    ".mood5": {
      color: theme.colorMood5,
    },
  },
}));
