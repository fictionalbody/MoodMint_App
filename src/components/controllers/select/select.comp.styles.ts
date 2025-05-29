import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  select: {
    "& .ant-select-selector": {
      "& .ant-select-selection-item": {
        color: theme.colorPrimary,
      },
    },
    "& .ant-select-arrow": {
      color: theme.colorPrimary,
    },
  },
}));
