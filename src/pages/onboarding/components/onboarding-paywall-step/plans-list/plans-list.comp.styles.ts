import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  plans: {
    gap: theme.marginSM,
  },
  planBadge: {
    "& .ant-ribbon-content": {
      fontWeight: 700,
      color: theme.colorSecondary,
    },
  },
  planName: {
    textTransform: "uppercase",
    marginBottom: "0 !important",
  },
  planPriceRow: { gap: 5 },
  planOriginalPrice: {},
  planPrice: {
    fontSize: theme.fontSizeHeading3,
    marginRight: theme.marginXXS,
  },
  planInterval: {
    fontSize: theme.fontSizeLG,
  },
  planDescription: {
    color: theme.colorTextLabel,
  },

  planDiscountPill: {
    display: "inline-block",
    background: theme.colorPrimary,
    color: theme.colorSecondaryText,
    fontSize: theme.fontSizeSM,
    fontWeight: 700,
    padding: [2, theme.paddingXS],
    borderRadius: 20,
    marginBottom: theme.marginXXS,
  },
  consentText: {
    fontSize: theme.fontSizeSM,
    color: theme.colorTextDescription,
    textAlign: "center",
    "& .ant-typography-link": {
      color: theme.colorTextDescription,
      textDecoration: "underline",
      fontSize: theme.fontSizeSM,
    },
  },
}));
