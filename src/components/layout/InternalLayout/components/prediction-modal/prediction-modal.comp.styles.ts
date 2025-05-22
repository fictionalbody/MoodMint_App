import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  modalContent: {
    "& .ant-modal-content": {
      background: "transparent",
      boxShadow: "none",
      textAlign: "center",
      padding: 0,
      "& .title": {
        marginBottom: theme.marginXXL,
      },
    },
  },
  actions: {
    marginTop: 20,
    display: "flex",
    justifyContent: "center",
    gap: 12,
  },
}));
