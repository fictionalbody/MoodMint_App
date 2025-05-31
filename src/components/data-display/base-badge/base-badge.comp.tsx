import clsx from "clsx";
import { useStyles } from "./base-badge.comp.styles";

type TBaseBadgeProps = {
  value: string;
  className?: string;
};
export const BaseBadge: React.FC<TBaseBadgeProps> = ({ value, className }) => {
  const classes = useStyles();

  return <div className={clsx(className, classes.root)}>{value}</div>;
};
