import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    "& .ant-slider-handle": {
      backgroundImage: 'url("/imprint.svg")',
      backgroundSize: "contain",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      width: 40,
      height: 40,
      transform: "translate(-50%, -40%) !important",
      "&::before": {
        display: "none",
      },
      "&::after": {
        display: "none",
      },
    },
  },
}));
