import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => {
  return {
    editor: {
      "& .tiptap": {
        minHeight: 150,
        overflowY: "auto",
        border: `1px solid ${theme.colorBorder}`,
        borderRadius: theme.borderRadiusLG,
        outline: "none",
        padding: theme.paddingSM,
      },
      "& ul[data-type=taskList]": {
        "& li": {
          display: "flex",
          alignItems: "center",
        },
        "& label": {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginRight: theme.marginXXS,
        },
        "& input": {
          // marginBottom: 0,
        },
      },
      "& strong": {
        fontWeight: 700,
      },
      "& em": {
        fontStyle: "italic",
      },
      "& p": {
        lineHeight: theme.lineHeight,
        marginBottom: theme.marginXS,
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
        "& p": {
          margin: 0,
        },
        "& li": {
          margin: [theme.marginXS, 0],
        },
      },
      "& ul": {
        listStyleType: "disc",
        "&:not([data-type=taskList])": {
          paddingInlineStart: 25,
        },
      },
      "& ol": {
        listStyleType: "decimal",
        paddingInlineStart: 23,
      },
    },
  };
});
