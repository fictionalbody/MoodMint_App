import { Slider, SliderSingleProps } from "antd";

import { useStyles } from "./slider-brand.comp.styles";

export const SliderBrand = ({ className, ...props }: SliderSingleProps) => {
  const classes = useStyles();
  return <Slider className={`${classes.root} ${className || ""}`} {...props} />;
};
