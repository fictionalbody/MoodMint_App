import { ConfigProvider } from 'antd';
import { themeAntD } from '@/configs';

export const AntDThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <ConfigProvider theme={themeAntD}>{children}</ConfigProvider>;
};
