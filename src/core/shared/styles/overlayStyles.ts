export const getOverlayStyles = (theme: Jss.Theme) => ({
  backgroundColor: theme.colorBgMask,
  backdropFilter: "blur(7px)",
  WebkitBackdropFilter: "blur(7px)",
  padding: theme.paddingMD,
});
