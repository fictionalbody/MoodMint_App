import { createUseStyles } from 'react-jss';

export const useStyles = createUseStyles((theme) => ({
  mainHeader: {
    padding: [0, theme.marginMD],
    background: theme.colorPrimary,
    boxShadow: theme.boxShadow,
    zIndex: 1,
  },
  sider: {
    background: [theme.colorBgContainer, '!important'],
    paddingTop: theme.margin,
    boxShadow: theme.boxShadowTertiary,
  },
  collapseBtn: {
    fontSize: '16px',
    width: '64px!important',
    height: 64,
  },
  breadcrumb: {
    margin: [theme.marginLG, theme.marginMD],
  },
  mainContent: {
    margin: {
      left: theme.margin,
      right: theme.margin,
      bottom: theme.marginLG,
    },
    padding: theme.marginLG,
    background: theme.colorBgContainer,
    borderRadius: theme.borderRadiusLG,
    // boxShadow: theme.boxShadowTertiary,
  },
}));
