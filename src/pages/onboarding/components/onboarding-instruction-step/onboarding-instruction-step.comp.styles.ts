import { createUseStyles } from "react-jss";

import {
  CLIPBOARD_OVERLAY,
  INSTRUCTION_STEP_MAX_WIDTH,
} from "./onboarding-instruction-step.constants";

export const useInstructionStepStyles = createUseStyles((theme) => ({
  // Shared layout
  container: {
    width: "100%",
    maxWidth: INSTRUCTION_STEP_MAX_WIDTH,
  },

  // Shared divider
  divider: {
    borderColor: `${theme.colorSecondary} !important`,
  },

  // Mobile install card
  mobileInstallCard: {
    background: theme.colorBgContainer,
    borderRadius: theme.borderRadiusLG,
    paddingTop: theme.paddingLG,
    width: "100%",
    boxShadow: theme.boxShadowTertiary,
    textAlign: "center",
    overflow: "hidden",
  },

  mobileInstallCardContent: {
    textAlign: "center",
    marginBottom: theme.marginMD,
  },

  mobileImageWrapper: {
    position: "relative",
    width: "100%",
  },

  mobileClipboardOverlay: {
    position: "absolute",
    top: CLIPBOARD_OVERLAY.top,
    right: CLIPBOARD_OVERLAY.right,
    width: CLIPBOARD_OVERLAY.width,
    height: CLIPBOARD_OVERLAY.height,
    cursor: "pointer",
  },

  mobileInstructionImage: {
    width: "100%",
    display: "block",
  },

  // Desktop install card
  desktopInstallCard: {
    textAlign: "center",
  },

  desktopNoPromptHint: {
    fontSize: theme.fontSizeSM,
    textAlign: "center",
  },
}));
