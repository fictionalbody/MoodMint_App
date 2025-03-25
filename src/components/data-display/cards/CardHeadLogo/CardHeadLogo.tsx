import { Card } from "antd";
import { Logo } from "@/components/layout";
import { TProps } from "./CardHeadLogo.types";

export const CardHeadLogo: React.FC<TProps> = ({ children, ...props }) => {
  return (
    <Card {...props} title={<Logo />}>
      {children}
    </Card>
  );
};
