import { theme } from "antd";

// const colorPrimaryHEX = "#FDF8A4";
const colorPrimaryHEX = "#E2D368";
const colorSecondaryHEX = "#476D6D";
const colorSecondaryTextHEX = "#305252";
const colorAccentHEX = "#5AA7A7";
const colorContainer = "#699394";

const colorMood1HEX = "#6B8CBF";
const colorMood2HEX = "#5AA8A7";
const colorMood3HEX = "#BBC74A";
const colorMood4HEX = "#FFDD95";
const colorMood5HEX = "#FFA384";

export const themeAntD = {
  token: {
    fontFamily: "Montserrat, sans-serif",
    colorPrimary: colorPrimaryHEX,
    colorSecondary: colorSecondaryHEX,
    colorSecondaryText: colorSecondaryTextHEX,
    colorAccent: colorAccentHEX,
    colorLink: colorPrimaryHEX,
    colorBgMask: "rgba(38, 46, 46, 0.8)",
    colorBgContainer: colorSecondaryHEX,
    colorMood1: colorMood1HEX,
    colorMood2: colorMood2HEX,
    colorMood3: colorMood3HEX,
    colorMood4: colorMood4HEX,
    colorMood5: colorMood5HEX,
    colorErrorText: "#f37370",
    colorInfo: colorMood1HEX,
    borderRadius: 32,
    colorContainer: colorContainer,
  },
  components: {
    Button: {
      primaryColor: colorSecondaryTextHEX,
      borderRadiusLG: 12,
    },
    Card: {
      colorBorderSecondary: "transparent",
      bodyPadding: theme.getDesignToken().marginMD,
    },
    Progress: {
      defaultColor: colorPrimaryHEX,
    },
    Slider: {
      // trackBg: Color(colorPrimaryHEX).lighten(0.3).string(),
      // trackHoverBg: Color(colorPrimaryHEX).lighten(0.1).string(),
    },
    Modal: {
      contentBg: colorSecondaryHEX,
    },
    Input: {
      colorBgContainer: "#FFFBF2",
      colorText: "#333",
      activeShadow: "none",
      colorTextPlaceholder: "#ccc",
      colorBorder: "transparent",
    },
    Menu: {
      activeBarBorderWidth: 0,
    },
  },
  algorithm: theme.darkAlgorithm,
};
