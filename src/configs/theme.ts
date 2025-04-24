const primaryColorHEX = "#48a9c5",
  primaryColorRGB = hexToRgb(primaryColorHEX);

export const themeAntD = {
  token: {
    fontFamily: "Montserrat, sans-serif",
    // colorPrimary: '#8bc34a',
    // colorPrimary: '#4caf50',
    // colorPrimary: '#00bfa5',
    // colorPrimary: '#009688',
    // colorPrimary: '#0085ad',
    colorPrimary: primaryColorHEX,
    colorBgLayout: "#f7f7f7",
    colorText: "#333333",
    // colorSplit: 'red',
    // boxShadowPrimary: 'rgba(72, 169, 197, 0.2) 0px 8px 24px;',
    boxShadowPrimary: `rgba(${primaryColorRGB}, 0.2) 0px 2px 8px 0px`,
    colorLink: "#2563eb",
  },
  components: {
    Form: {
      labelFontSize: 16,
    },
    Divider: {
      colorSplit: primaryColorHEX,
    },
    Card: {
      boxShadowTertiary: `rgba(${primaryColorRGB}, 0.2) 0px 2px 8px 0px`,
    },
    Menu: {
      itemBg: "#333",
      itemColor: "#fff",
      itemHoverColor: "#fff",
    },
    Button: {
      textTextColor: primaryColorHEX,
      textTextHoverColor: primaryColorHEX,
    },
    Progress: {
      defaultColor: primaryColorHEX,
    },
  },
};

function hexToRgb(hex: string) {
  // Видалити #, якщо він є
  hex = hex.replace(/^#/, "");

  // Якщо коротка форма (#RGB), подвоїти кожен символ
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }

  // Перетворити в десяткові значення
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);

  // Повернути результат у форматі RGB
  return `${r}, ${g}, ${b}`;
}
