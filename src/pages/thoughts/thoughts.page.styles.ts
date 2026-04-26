import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  cardList: {
    width: "100%",
    marginBottom: theme.marginXL,
  },
  cardListItem: {
    cursor: "pointer",
    transition: "transform .1s, box-shadow .2s",
    "&:hover": {
      transform: "scale(1.01)",
      boxShadow: theme.boxShadowTertiary,
    },
  },
  cardListBtn: {
    margin: [0, "auto"],
  },
  createModal: {
    width: "100%",
    maxWidth: 600,
  },
}));
