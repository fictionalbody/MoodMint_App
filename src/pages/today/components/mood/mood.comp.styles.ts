import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  statistic: {
    [`@media (max-width: ${theme.screenMD}px)`]: {
      "& .ant-statistic-content": {
        fontSize: theme.fontSizeXL,
      },
    },
  },
}));
