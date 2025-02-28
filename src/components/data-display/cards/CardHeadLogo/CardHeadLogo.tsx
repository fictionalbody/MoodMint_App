import { Card, Flex, Typography } from 'antd';

import { TProps } from './CardHeadLogo.types';
import { useStyles } from './CardHeadLogo.styles';

export const CardHeadLogo: React.FC<TProps> = ({ children, ...props }) => {
  const HeadLogo = (
    <Flex justify="center" style={{ padding: 20 }}>
      <img width="80px" src="log.png" alt="" />
    </Flex>
  );

  return (
    <Card {...props} title={HeadLogo} bordered={false}>
      {children}
    </Card>
  );
};
