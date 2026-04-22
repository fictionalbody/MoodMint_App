import type { GlobalToken } from "antd";
import { pickOnboardingRadarAccent } from "./pick-onboarding-radar-accent.util";

export function createOnboardingSummaryStepRadarSphereMarker(
  accentColors: string[],
  token: GlobalToken,
) {
  return function OnboardingSummaryStepRadarSphereMarker(
    props: Record<string, unknown>,
  ) {
    const cx = Number(props.cx);
    const cy = Number(props.cy);
    const index = Number(props.index);
    const color = pickOnboardingRadarAccent(accentColors, index, token);
    const r = 3;

    return (
      <g aria-hidden>
        <circle cx={cx} cy={cy} r={r * 2} fill={color} fillOpacity={0.5} />
        <circle cx={cx} cy={cy} r={r} fill={color} />
      </g>
    );
  };
}
