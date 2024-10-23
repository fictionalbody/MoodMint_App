import { Card, Flex, Typography } from 'antd';

import { TProps } from './CardHeadLogo.types';
import { useStyles } from './CardHeadLogo.styles';

export const CardHeadLogo: React.FC<TProps> = ({ children, ...props }) => {
  const classes = useStyles();

  const HeadLogo = (
    <Flex justify="center">
      <Typography.Text className={classes.logo}>LOGO</Typography.Text>
    </Flex>
  );

  return (
    <Card {...props} title={HeadLogo}>
      {children}
    </Card>
  );
};
