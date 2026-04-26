import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  baTabBar: {
    backgroundColor: theme.colorBgMask,
    borderRadius: theme.borderRadiusLG,
    padding: theme.paddingSM,
  },
  baTab: {
    flex: 1,
    textAlign: "center",
    gap: 2,
  },
  baTabTitle: {
    textTransform: "uppercase",
    fontWeight: 700,
    color: theme.colorText,
  },
  baTabScoreNow: {
    fontSize: `${theme.fontSizeLG}px !important`,
    fontWeight: "800 !important",
    color: `${theme.colorMood1} !important`,
    lineHeight: 1.1,
  },
  baTabScoreGoal: {
    fontSize: `${theme.fontSizeLG}px !important`,
    fontWeight: "800 !important",
    color: `${theme.colorMood5} !important`,
    lineHeight: 1.1,
  },
  baTabDivider: {
    width: 2,
    height: 28,
    background: theme.colorSecondary,
  },
  baImagesRow: {
    padding: [theme.paddingMD, 0],
  },
  baMascot: {
    flex: 1,
    width: 0,
    height: 140,
    objectFit: "contain",
  },
  baArrow: {
    fontSize: 28,
    color: theme.colorText,
  },
  baStats: {
    padding: theme.paddingMD,
    gap: theme.marginSM,
    backgroundColor: theme.colorBgMask,
    borderRadius: theme.borderRadiusLG,
  },
  baStatRow: {
    gap: theme.marginSM,
    paddingBottom: theme.marginSM,
    borderBottom: `1px solid ${theme.colorSecondary}`,
    "&:last-child": {
      borderBottom: "none",
      paddingBottom: 0,
    },
  },
  baStatSide: {
    flex: 1,
    gap: 2,
  },
  baStatDivider: {
    width: 1,
    background: theme.colorSecondary,
    alignSelf: "stretch",
    flexShrink: 0,
  },
  baStatLabel: {
    fontSize: `${theme.fontSizeSM}px !important`,
    textTransform: "uppercase",
  },
  baStatValueNow: {
    fontSize: `${theme.fontSize}px !important`,
    fontWeight: "700 !important",
    color: `${theme.colorMood1} !important`,
    textTransform: "uppercase",
  },
  baStatValueGoal: {
    fontSize: `${theme.fontSize}px !important`,
    fontWeight: "700 !important",
    color: `${theme.colorMood5} !important`,
    textTransform: "uppercase",
  },
}));
