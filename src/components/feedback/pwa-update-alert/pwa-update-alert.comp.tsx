import { Button, Flex, Typography } from "antd";

import clsx from "clsx";
import { useStyles } from "./pwa-update-alert.com.styles";

type TProps = {
  className?: string;
  onUpdate: () => void;
  error?: string | null;
};
const { Text } = Typography;

export const PWAUpdateAlert: React.FC<TProps> = ({
  className,
  onUpdate,
  error,
}) => {
  const classes = useStyles();
  return (
    <div className={clsx(className, classes.root)}>
      <Flex
        className={classes.inner}
        gap={"large"}
        justify="space-between"
        align="center"
      >
        <Text type={!!error ? "danger" : undefined}>
          {error || 'New version available. Click "Update" to refresh.'}
        </Text>
        <Button type="primary" size="small" onClick={onUpdate}>
          Update
        </Button>
      </Flex>
    </div>
  );
};
