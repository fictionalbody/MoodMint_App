import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles((theme) => ({
  layoutRoot: {
    minHeight: "100vh",
    // backgroundImage: "linear-gradient(to top, #e6e9f0 0%, #eef1f5 100%)",
    // backgroundBlendMode: "normal, lighten, soft-light",
    //LOGIN
    backgroundImage:
      "linear-gradient( 109.6deg,  rgba(30,198,198,1) 11.3%, rgba(47,127,164,1) 50.1%, rgba(6,92,147,1) 100.2% )",
    // background:
    //   "linear-gradient(135deg, rgba(255, 0, 150, 0.2), rgba(0, 204, 255, 0.2))",

    // display: 'flex',
    // alignItems: 'center',
    // justifyContent: 'center',
    // padding: {
    //   left: theme.paddingSM,
    //   right: theme.paddingSM,
    // },
  },
}));
