import { themeAntD } from '@/configs';
import { ConfigProvider } from 'antd';

export const AntDThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <ConfigProvider theme={themeAntD}>{children}</ConfigProvider>;
};
