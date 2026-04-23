import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  features: { marginTop: theme.marginSM },
  featureItem: {},
  featureIconWrap: {
    fontSize: 28,
    padding: 8,
    borderRadius: theme.borderRadiusLG,
    backgroundColor: theme.colorBgMask,
  },
  featureText: {
    textTransform: "uppercase",
  },
}));
