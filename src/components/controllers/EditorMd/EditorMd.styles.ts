import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  root: {
    boxShadow: theme.boxShadow,
  },
  notEditable: {
    pointerEvents: "none",
    // boxShadow: "none",
    "& .mdxeditor-toolbar": {
      display: "none",
    },
  },
  frame: {
    padding: theme.paddingMD,
    fontSize: theme.fontSize,
    lineHeight: theme.lineHeight,
    "& strong": {
      fontWeight: 700,
    },
    "& em": {
      fontStyle: "italic",
    },
    "& a": {
      color: theme.colorLink,
      "&:hover": {
        color: theme.colorLinkHover,
      },
    },
    "& p": {
      marginBottom: theme.margin,
    },
    "& h1": {
      fontSize: theme.fontSizeHeading3,
      lineHeight: theme.lineHeightSM,
    },
    "& h2": {
      fontSize: theme.fontSizeHeading4,
      lineHeight: theme.lineHeightSM,
    },
    "& ul, & ol": {
      marginBottom: theme.margin,
      listStylePosition: "inside",
      "& li": {
        margin: [theme.marginXS, 0],
        "&::before": {
          top: "50%",
          transform: "translateY(-50%)",
        },
        "&::after": {
          display: "none",
        },
      },
    },
    "& ul": {
      listStyleType: "disc",
    },
    "& ol": {
      listStyleType: "decimal",
    },
  },
}));
// frame: {
//     'ul': {
//         marginBottom: {theme.marginMD},
//         'li': {

//         }
//     }
//   },
