import { useStyles } from "./balloon-text.comp.styles";

type TProps = {
  phrase: string;
};

export const BalloonText = ({ phrase }: TProps) => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <div className={classes.content}>{phrase}</div>
      <img
        src="/elephant-stickers/balloon.webp"
        alt="Elephant"
        className={classes.balloon}
      />
    </div>
  );
};
