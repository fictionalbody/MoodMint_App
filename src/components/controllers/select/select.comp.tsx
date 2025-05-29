import { Select as SelectAnt, SelectProps } from "antd";

import clsx from "clsx";
import { useStyles } from "./select.comp.styles";

export const Select = (props: SelectProps) => {
  const classes = useStyles();

  return (
    <SelectAnt {...props} className={clsx(props.className, classes.select)} />
  );
};
