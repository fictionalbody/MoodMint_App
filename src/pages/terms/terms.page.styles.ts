import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles({
  root: {
    maxWidth: 800,
    margin: "0 auto",
    padding: "40px 24px",
    minHeight: "100vh",
    background: "#fff",
    color: "rgba(0,0,0,0.88)",
    "& h1, & h2, & h3, & h4, & h5, & h6": {
      color: "rgba(0,0,0,0.88)",
    },
    "& p, & li, & td, & th": {
      color: "rgba(0,0,0,0.88)",
    },
  },
  blockquote: {
    borderLeft: "4px solid #1677ff",
    margin: "16px 0",
    background: "#e6f4ff",
    borderRadius: "0 4px 4px 0",
    padding: "12px 16px",
  },
  noticeParagraph: {
    marginBottom: 0,
  },
});
