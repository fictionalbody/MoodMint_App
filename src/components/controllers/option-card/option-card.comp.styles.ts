import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    position: "relative",
    padding: theme.paddingMD,
    background: theme.colorSecondary,
    borderRadius: theme.borderRadiusLG,
    border: `2px solid transparent`,
    cursor: "pointer",
    boxSizing: "border-box",
    "&.selected": {
      borderColor: theme.colorPrimary,
    },
  },
  wrapIcon: {
    width: 24,
    height: 24,
    color: theme.colorText,
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  subtitle: {
    marginTop: theme.marginXXS,
    fontSize: theme.fontSizeSM,
    color: theme.colorText,
  },
  wrapCircle: {
    width: 22,
    height: 22,
  },
  iconCircle: {
    color: theme.colorPrimary,
    fontSize: 23,
  },
  circle: {
    width: 22,
    height: 22,
    display: "inline-block",
    border: "2px solid #fff",
    borderRadius: "50%",
  },
  badge: {
    maxWidth: "50%",
    padding: [0, theme.paddingXS],
    position: "absolute",
    top: 0,
    right: 15,
    transform: "translateY(-50%)",
    borderRadius: 30,
    background: theme.colorPrimary,
    color: theme.colorSecondaryText,
    fontSize: theme.fontSizeSM,
    lineHeight: 1.3,
  },
}));

// display: "flex",
// alignItems: "center",
// padding: 16,
// background: disabled ? "#38686A99" : "#38686A",
// borderRadius: 12,
// border: checked ? "2px solid #E6DB9A" : "none",
// cursor: disabled ? "default" : "pointer",
// opacity: disabled ? 0.6 : 1,
