import type { GlobalToken } from "antd";

export function pickOnboardingRadarAccent(
  accentColors: string[],
  index: number,
  token: GlobalToken,
) {
  if (!accentColors.length) {
    return token.colorPrimary;
  }
  return (
    accentColors[Number(index) % accentColors.length] ?? token.colorPrimary
  );
}
